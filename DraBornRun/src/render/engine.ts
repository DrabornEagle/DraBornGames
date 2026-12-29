import * as THREE from 'three';
import { Post, Quality } from './post.ts';
import { Sky, Floor, Weather } from './sky.ts';
import { G, noiseTexture } from './material.ts';
import { STYLES, StyleDef, StyleId } from './styles.ts';
import type { Biome } from '../forge/props.ts';
import { BIOMES } from './biomes.ts';
import { clamp, damp, dampAngle, hex, lin, lerp, smoother } from '../core/math.ts';

export interface View { yaw: number; pitch: number; fov: number; frame: number; ox: number; oy: number; /** dünya x ekseninde bakış ötelemesi */ fx?: number }
export type { Dim } from '../game/types.ts'; import type { Dim } from '../game/types.ts';
export const VIEWS: Record<Dim, View> = {
  side: { yaw: 0, pitch: 0.04, fov: 3.5, frame: 13.5, ox: 2.6, oy: 1.8 }, cine: { yaw: -0.16, pitch: 0.17, fov: 33, frame: 11.5, ox: 2.4, oy: 1.6 },
  iso: { yaw: -0.72, pitch: 0.62, fov: 7, frame: 17, ox: 0, oy: 0.8 }, back: { yaw: -Math.PI / 2, pitch: 0.36, fov: 62, frame: 11, ox: 0, oy: 1.6, fx: 2.5 },
  front: { yaw: Math.PI / 2, pitch: 0.33, fov: 58, frame: 14, ox: 0, oy: 2.8, fx: -2.5 }, top: { yaw: 0, pitch: 1.12, fov: 9, frame: 17, ox: 1, oy: 0 }, tower: { yaw: 0, pitch: 0.2, fov: 34, frame: 14, ox: 0, oy: 1.8 }, orbit: { yaw: 0.5, pitch: 0.34, fov: 58, frame: 11, ox: 0, oy: 1.7 },
};
export const DIM_LABEL: Record<Dim, string> = { side: '2D', cine: '2.5D', iso: '2.5D İZO', back: '3D', front: '3D KAÇIŞ', top: 'KUŞBAKIŞI', tower: '2.5D KULE', orbit: '3D' };
const setLin = (c: THREE.Color, n: number, s = 1) => { const q = lin(hex(n)); c.setRGB(q[0] * s, q[1] * s, q[2] * s, THREE.LinearSRGBColorSpace); };

export class Engine {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(50, 1, 0.1, 500); post: Post; sky = new Sky(); floor = new Floor(); weather = new Weather(); sun = new THREE.DirectionalLight(0xffffff, 2); hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1); glow = new THREE.PointLight(0xffffff, 0, 14, 1.6);
  style: StyleDef = STYLES.premium; biome: Biome = BIOMES.meadow; quality: Quality = 2; scale = 1; time = 0; target = new THREE.Vector3(); view: View = { ...VIEWS.orbit }; goal: View = { ...VIEWS.orbit }; shake = 0; kick = 0; wipeT = 1; W = 1; H = 1; auto = true; floorY = -14; dim: Dim = 'orbit'; yawAdd = 0; pitchAdd = 0; abyssH = 9; portrait = 0; blend = 6;
  private envs = new Map<string, THREE.Texture>(); private pm: THREE.PMREMGenerator; private acc = 0; private frames = 0; private look = new THREE.Vector3(); private ready = false; flash = 0; irisT = 1; irisDir = 0; focus = new THREE.Vector3(); danger = 0; hurt = 0;
  constructor(public canvas: HTMLCanvasElement) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false }); this.r.outputColorSpace = THREE.LinearSRGBColorSpace; this.r.toneMapping = THREE.NoToneMapping; this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap; this.r.info.autoReset = false;
    this.post = new Post(this.r); this.post.setStyle(this.style); this.pm = new THREE.PMREMGenerator(this.r); noiseTexture(); this.scene.add(this.sky.mesh, this.floor.mesh, this.weather.pts, this.sun, this.sun.target, this.hemi, this.glow); this.scene.fog = new THREE.Fog(0xffffff, 40, 200);
    this.sun.castShadow = true; const s = this.sun.shadow; s.mapSize.set(2048, 2048); s.bias = -0.0006; s.normalBias = 0.045; const c = s.camera; c.near = 1; c.far = 130; c.left = c.bottom = -26; c.right = c.top = 26;
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); location.reload(); }); this.setQuality(2); this.setLook('premium', 'meadow', false);
  }
  setQuality(q: Quality) { this.quality = q; this.post.bloomOn = q > 0; this.post.dofOn = q > 1; this.post.samples = q === 2 ? 4 : q === 1 ? 2 : 0; this.scale = q === 2 ? 1 : q === 1 ? 0.85 : 0.65; const m = q === 2 ? 2048 : 1024; if (this.sun.shadow.mapSize.x !== m) { this.sun.shadow.mapSize.set(m, m); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null as any; } this.sun.castShadow = true; }
  private env(b: Biome) {
    let t = this.envs.get(b.id); if (t) return t; const s = new THREE.Scene(); const geo = new THREE.SphereGeometry(40, 24, 16); const col = new Float32Array(geo.attributes.position.count * 3); const A = lin(hex(b.sky[0])), B = lin(hex(b.sky[1])), C = lin(hex(b.sky[2])), D = lin(hex(b.gnd)); for (let i = 0; i < col.length / 3; i++) { const y = geo.attributes.position.getY(i) / 40; const m = y > 0 ? [0, 1, 2].map(k => lerp(lerp(C[k], B[k], clamp(y * 3, 0, 1)), A[k], clamp(y * 1.4 - 0.3, 0, 1)) * 1.25) : [0, 1, 2].map(k => lerp(C[k], D[k], clamp(-y * 4, 0, 1)) * 0.8); col.set(m, i * 3); } geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); s.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    const lamp = (x: number, y: number, z: number, w: number, h: number, i: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(i, i * 0.96, i * 0.88), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }; lamp(14, 20, 16, 11, 11, 7); lamp(-18, 14, 10, 5, 12, 3.4); lamp(4, 12, -20, 14, 5, 2.4);
    const rt = this.pm.fromScene(s, 0.03, 0.1, 100); t = rt.texture; this.envs.set(b.id, t); return t;
  }
  /** Stil + bölge değiştir; geçişte eski kare dondurulup oyuncudan başlayan silme ile açılır */
  setLook(style: StyleId, biome: string, wipe = true) {
    const st = STYLES[style], b = BIOMES[biome] ?? BIOMES.meadow; if (this.ready && wipe && this.post.rt) { this.post.run(this.cam, this.time, this.focusDist(), 9, true); this.wipeT = 0; this.post.comp.uniforms.uWK.value = { bit8: 1, bit16: 1, hdpixel: 1, blocky: 1, micro: 1, premium: 0, neon: 4, retro: 4, hand: 3, origami: 3, ink: 3, highpoly: 2, cine: 2, brick: 1, clay: 0, iso: 0, lowpoly: 2 }[style]; setLin(this.post.comp.uniforms.uWCol.value, b.glow); this.kick = 1; }
    this.style = st; this.biome = b; this.post.setStyle(st); this.sky.set(b, st); this.floor.set(b); this.weather.set(b, st); this.scene.environment = this.env(b); setLin(G.uAbyss.value, b.abyss); setLin(G.uRim.value, b.rim); G.uSunDir.value.set(...b.sunDir).normalize();
    setLin(this.sun.color, b.sun); this.sun.intensity = b.sunI; setLin(this.hemi.color, b.amb); setLin(this.hemi.groundColor, b.gnd); this.hemi.intensity = b.ambI; const f = this.scene.fog as THREE.Fog; setLin(f.color, b.fog); setLin(G.uSunCol.value, b.sun, 1); setLin(G.uAmb.value, b.amb, Math.min(1.15, b.ambI)); if (st.shade === 'unlit') G.uAmb.value.lerp(new THREE.Color(1, 1, 1), b.ambI > 1.05 ? 0.85 : 0.25); setLin(this.glow.color, b.glow); this.glow.intensity = b.skyKind === 2 || b.skyKind === 5 || b.id === 'cave' || b.id === 'dusk' || b.id === 'castle' ? 9 : 0; this.resize();
  }
  setDim(d: Dim, over: Partial<View> = {}, snap = false) { const o = Object.fromEntries(Object.entries(over).filter(e => e[1] !== undefined)); this.goal = { ...VIEWS[d], ...o }; this.dim = d; if (snap) this.view = { ...this.goal }; }
  resize(w = innerWidth, h = innerHeight) { this.W = w; this.H = h; const dpr = Math.min(devicePixelRatio || 1, this.quality === 2 ? 2 : this.quality === 1 ? 1.5 : 1); this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.portrait = clamp((1.1 - w / h) / 0.65, 0, 1); this.post.size(Math.round(w * dpr), Math.round(h * dpr), this.scale); G.uRes.value.set(this.post.sw, this.post.sh); this.weather.u.uPx.value = this.post.sh; }
  focusDist() { return this.cam.position.distanceTo(this.focus); }
  iris(dir: 1 | -1) { this.irisDir = dir; if (dir < 0) this.irisT = 1; else this.irisT = 0; }
  update(dt: number) {
    this.time += dt; G.uTime.value = this.time; G.uStep.value = Math.floor(this.time * 6) % 32; const v = this.view, g = this.goal, k = this.blend; v.yaw = dampAngle(v.yaw, g.yaw, k, dt); v.pitch = damp(v.pitch, g.pitch, k, dt); v.fov = Math.exp(damp(Math.log(v.fov), Math.log(g.fov), k * 0.9, dt)); v.frame = damp(v.frame, g.frame, k * 0.8, dt); v.ox = damp(v.ox, g.ox, k * 0.5, dt); v.oy = damp(v.oy, g.oy, k * 0.6, dt); v.fx = damp(v.fx ?? 0, g.fx ?? 0, k * 0.5, dt);
    this.shake = Math.max(0, this.shake - dt * 1.9); this.kick = damp(this.kick, 0, 4, dt); this.flash = damp(this.flash, 0, 7, dt); this.hurt = damp(this.hurt, 0, 3, dt); if (this.wipeT < 1) this.wipeT = Math.min(1, this.wipeT + dt / 0.85); if (this.irisDir) { this.irisT = clamp(this.irisT + this.irisDir * dt / 0.42, 0, 1); if (this.irisT === 1) this.irisDir = 0; }
    // yumuşak ortografik ↔ perspektif: görüş açısı küçülürken uzaklık artar
    const fov = (v.fov + this.kick * Math.min(9, v.fov * 0.18)) * Math.PI / 180, frame = v.frame * (1 + this.portrait * 0.42); const dist = frame / 2 / Math.tan(fov / 2); const pit = clamp(v.pitch + this.pitchAdd, 0.02, 1.35), yw = v.yaw + this.yawAdd; const cp = Math.cos(pit), sp = Math.sin(pit), sy = Math.sin(yw), cy = Math.cos(yw); const T = this.look.copy(this.target); T.x += v.ox * cy; T.z -= v.ox * sy; T.y += v.oy;
    T.x += v.fx ?? 0;
    if (this.shake > 0) { const s = this.shakeK * this.shake * this.shake * 0.7 * frame / 12, t = this.time * 31; T.x += Math.sin(t * 1.1) * s; T.y += Math.sin(t * 1.7 + 2) * s; T.z += Math.sin(t * 1.3 + 4) * s; }
    const c = this.cam; c.position.set(T.x + sy * cp * dist, T.y + sp * dist, T.z + cy * cp * dist); c.fov = fov * 180 / Math.PI; c.near = Math.max(0.25, dist - 95); c.far = dist + this.biome.fogF + 60; c.lookAt(T); c.updateProjectionMatrix(); c.updateMatrixWorld();
    if (this.post.style.post.px && v.fov < 5) { const u = frame / this.post.sh; const right = new THREE.Vector3().setFromMatrixColumn(c.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(c.matrixWorld, 1); const a = c.position.dot(right), b = c.position.dot(up); c.position.addScaledVector(right, Math.round(a / u) * u - a).addScaledVector(up, Math.round(b / u) * u - b); c.updateMatrixWorld(); }
    const f = this.scene.fog as THREE.Fog; f.near = dist + this.biome.fogN * 0.6; f.far = dist + this.biome.fogF; const n = G.uAbyssY.value; n.set(this.floorY + this.abyssH, this.floorY + 0.5);
    const S = this.sun.shadow.camera, tx = 52 / this.sun.shadow.mapSize.x; const sx = Math.round(T.x / tx) * tx, sz = Math.round(T.z / tx) * tx, syy = Math.round(this.target.y / tx) * tx; this.sun.target.position.set(sx, syy, sz); this.sun.position.set(sx, syy, sz).addScaledVector(G.uSunDir.value, 62); void S;
    this.floor.mesh.position.set(T.x, this.floorY, T.z); this.floor.u.uCenter.value.copy(T); this.weather.u.uC.value.copy(T); this.sky.update(c, T);
    const u = this.post.comp.uniforms; u.uWipe.value = this.wipeT < 1 ? smoother(this.wipeT) * 0.999 : 1; u.uIris.value = this.irisT; u.uFlash.value = this.flash * this.flashK; u.uHurt.value = this.hurt; u.uDanger.value = this.danger; const p = this.focus.clone().project(c); u.uWC.value.set(clamp(p.x * 0.5 + 0.5, -0.2, 1.2), clamp(p.y * 0.5 + 0.5, -0.2, 1.2));
  }
  render(dt: number) {
    this.r.info.reset(); this.r.setRenderTarget(this.post.rt); this.r.render(this.scene, this.cam); this.post.run(this.cam, this.time, this.focusDist(), this.view.frame * 0.75); this.ready = true;
    this.acc += dt; this.frames++; if (this.acc > 1.5) { const fps = this.frames / this.acc; this.fps = fps; if (this.auto && !document.hidden) { if (fps < 34) this.slow++; else this.slow = Math.max(0, this.slow - 1); if (this.slow >= 2) { this.slow = 0; if (this.scale > 0.6) { this.scale *= 0.82; this.resize(); } else if (this.quality > 0) { this.setQuality((this.quality - 1) as Quality); this.resize(); } } } this.acc = 0; this.frames = 0; }
  }
  fps = 60; private slow = 0; flashK = 1; shakeK = 1;
}
