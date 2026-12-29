import * as THREE from 'three';
import { G } from '../render/material.ts';
import { hex, lin } from '../core/math.ts';
const N = 320; const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler();
/** Küçük küp/bilye parçacıkları: toz, patlama, prizma ışıltısı, boss'a uçan enkaz */
export class Fx {
  mesh: THREE.InstancedMesh; private d = Array.from({ length: N }, () => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, t: 1, l: 0, s: 0, g: 0, r: 0, to: null as THREE.Vector3 | null, sx: 0, sy: 0, sz: 0 })); private i = 0; private c = new THREE.Color(); private box = new THREE.BoxGeometry(1, 1, 1); private ball = new THREE.IcosahedronGeometry(0.62, 1);
  constructor() {
    this.mesh = new THREE.InstancedMesh(this.box, new THREE.ShaderMaterial({ uniforms: { uSunDir: G.uSunDir }, toneMapped: false, vertexShader: `varying vec3 vC; varying vec3 vN; void main(){ vC = instanceColor; vN = normalize(mat3(instanceMatrix)*normal); gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0); }`, fragmentShader: `varying vec3 vC; varying vec3 vN; uniform vec3 uSunDir; void main(){ gl_FragColor = vec4(vC*(0.72+0.38*max(dot(normalize(vN),normalize(uSunDir)),0.0)),1.0); }` }), N);
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * 3).fill(1), 3); this.mesh.frustumCulled = false; M.makeScale(0, 0, 0); for (let i = 0; i < N; i++) this.mesh.setMatrixAt(i, M);
  }
  shape(square: boolean) { this.mesh.geometry = square ? this.box : this.ball; }
  add(x: number, y: number, z: number, vx: number, vy: number, vz: number, s: number, l: number, col: number, bright = 1, g = 18, to: THREE.Vector3 | null = null) { const p = this.d[this.i]; p.x = p.sx = x; p.y = p.sy = y; p.z = p.sz = z; p.vx = vx; p.vy = vy; p.vz = vz; p.s = s; p.l = l; p.t = 0; p.g = g; p.r = Math.random() * 6; p.to = to; const q = lin(hex(col)); this.c.setRGB(q[0] * bright, q[1] * bright, q[2] * bright, THREE.LinearSRGBColorSpace); this.mesh.setColorAt(this.i, this.c); this.mesh.instanceColor!.needsUpdate = true; this.i = (this.i + 1) % N; }
  burst(x: number, y: number, z: number, n: number, col: number | number[], o: { v?: number; up?: number; s?: number; l?: number; b?: number; g?: number; flat?: boolean } = {}) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, e = o.flat ? 0.1 : Math.random() * 2 - 0.6, v = (o.v ?? 5) * (0.4 + Math.random() * 0.8); this.add(x, y, z, Math.cos(a) * v, e * v * 0.7 + (o.up ?? 2), Math.sin(a) * v * 0.7, (o.s ?? 0.16) * (0.6 + Math.random() * 0.8), (o.l ?? 0.6) * (0.7 + Math.random() * 0.6), Array.isArray(col) ? col[i % col.length] : col, o.b ?? 1, o.g ?? 16); } }
  update(dt: number) {
    for (let i = 0; i < N; i++) { const p = this.d[i]; if (p.t >= 1 || !p.l) { if (p.l) { M.makeScale(0, 0, 0); this.mesh.setMatrixAt(i, M); p.l = 0; } continue; } p.t = Math.min(1, p.t + dt / p.l);
      if (p.to) { const k = p.t * p.t, w = Math.sin(p.t * 3.14) * 1.6; V.set(p.sx + (p.to.x - p.sx) * k, p.sy + (p.to.y - p.sy) * k + w + p.t * 1.2, p.sz + (p.to.z - p.sz) * k + Math.sin(p.t * 6 + p.r) * (1 - p.t)); } else { p.vy -= p.g * dt; p.vx *= 1 - dt * 1.5; p.vz *= 1 - dt * 1.5; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; V.set(p.x, p.y, p.z); }
      const s = p.s * (p.to ? 1 - p.t * 0.6 : 1 - p.t * p.t); E.set(p.r + p.t * 5, p.r * 2 + p.t * 4, p.t * 3); Q.setFromEuler(E); S.set(s, s, s); M.compose(V, Q, S); this.mesh.setMatrixAt(i, M); }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
