import * as THREE from 'three';
import { BOSSES, DRILL_SEG, STORM_SEG, STORM_TENT } from '../forge/bosses.ts';
import { Rig, skinGeometry, staticGeometry } from '../forge/build.ts';
import { styledMaterial } from '../render/material.ts';
import type { StyleDef } from '../render/styles.ts';
import type { BossId, Dim } from './types.ts';
import { damp, dampAngle, clamp } from '../core/math.ts';
export const BOSS: Record<BossId, { name: string; line: string; r: number; col: number; y: number }> = {
  moon: { name: 'KANLI AY', line: 'Akşam oldu. Dişleri var.', r: 5.6, col: 0xff2030, y: 3.6 }, storm: { name: 'KAOS FIRTINASI', line: 'Üç baş. Tek açlık.', r: 5.8, col: 0xd23bff, y: 4.6 }, drill: { name: 'DEMİRYUTAN', line: 'Vardiya bitmez. O da durmaz.', r: 4.4, col: 0xffa01f, y: 1.6 },
  scrib: { name: 'KARALAMA', line: 'Seni de çizer, sonra üstünü karalar.', r: 5.0, col: 0xff2a30, y: 3.2 }, eater: { name: 'PRİZMA YUTAN', line: 'Bütün çizgileri yuttu. Sıra sende.', r: 5.4, col: 0xff3dbb, y: 4.0 },
};
const bossStyle = (st: StyleDef, r: number) => ({ mode: st.mode, cell: st.mode === 'smooth' || st.mode === 'clay' ? 0.055 : Math.max(0.05, (st.cell * 1.25) / Math.sqrt(r) * 1.25) });
export class BossView {
  rig: Rig; root = new THREE.Group(); segs: THREE.Mesh[] = []; mouth = new THREE.Vector3(); private hist: THREE.Vector3[] = []; light = new THREE.PointLight(0xff2030, 0, 30, 1.4); private jaw = 0.2; private yaw = Math.PI / 2; private st: StyleDef; roar = 0; private y = 0; lunge = 0; private acc = 0; private k = 1.2;
  constructor(public id: BossId, st: StyleDef) { this.st = st; const B = BOSS[id]; this.rig = new Rig(BOSSES[id], skinGeometry(BOSSES[id], bossStyle(st, B.r)), styledMaterial(st, { boss: true })); this.rig.root.scale.setScalar(B.r); this.rig.mesh.receiveShadow = false; this.root.add(this.rig.root); if (id === 'drill') for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(staticGeometry(DRILL_SEG, st, bossStyle(st, B.r).cell), styledMaterial(st, { boss: true })); m.scale.setScalar(B.r * (0.98 - i * 0.06)); m.castShadow = true; this.segs.push(m); } this.light.color.setHex(B.col); }
  style(st: StyleDef) { this.st = st; const B = BOSS[this.id], s = bossStyle(st, B.r); this.rig.restyle(skinGeometry(BOSSES[this.id], s), styledMaterial(st, { boss: true })); this.segs.forEach(m => { m.geometry = staticGeometry(DRILL_SEG, st, s.cell); m.material = styledMaterial(st, { boss: true }); }); }
  addTo(sc: THREE.Object3D) { sc.add(this.root, ...this.segs, this.light); }
  remove() { this.root.removeFromParent(); this.segs.forEach(m => m.removeFromParent()); this.light.removeFromParent(); this.rig.dispose(); }
  /** bx: yutma cephesi */
  update(bx: number, py: number, near: number, dim: Dim, dt: number, t: number, pz = 0) {
    const B = BOSS[this.id]; this.k = damp(this.k, dim === 'front' ? 1.75 : dim === 'side' || dim === 'cine' ? 1.22 : 1.35, 3, dt); const r = B.r * this.k; this.rig.root.scale.setScalar(r); this.segs.forEach((m, i) => m.scale.setScalar(r * (0.98 - i * 0.06))); this.y = damp(this.y || py, py, 2.2, dt); this.roar = Math.max(0, this.roar - dt); this.lunge = damp(this.lunge, near < 5 ? 1 : 0, 3, dt); const side = dim === 'side' || dim === 'cine' || dim === 'tower'; const bob = this.id === 'drill' ? Math.sin(t * 2.2) * 1.6 : Math.sin(t * 1.5) * 0.7;
    const x = bx - r * 0.42 + this.lunge * 1.2, y = this.y + B.y * (0.4 + this.k * 0.6) + bob - this.lunge * 0.8, z = side ? -0.6 : damp(this.root.position.z, pz * 0.6, 2, dt) + Math.sin(t * 0.9) * 0.8; this.root.position.set(x, y, z); this.yaw = dampAngle(this.yaw, side ? Math.PI / 2 - 0.62 : Math.PI / 2, 4, dt);
    const shake = this.roar > 0 ? Math.sin(t * 60) * 0.03 : 0; this.root.rotation.set(0, this.yaw + shake + Math.sin(t * 0.8) * 0.1, Math.sin(t * 1.1) * 0.06 + shake, 'YXZ');
    this.light.position.set(x + r * 0.9, y, z + 2); this.light.intensity = 46 + Math.sin(t * 7) * 14 + this.roar * 60; this.mouth.set(x + r * 0.55, y - r * 0.35, z);
    if (this.st.fps) { this.acc += dt; if (this.acc < 1 / this.st.fps) { return; } this.acc %= 1 / this.st.fps; }
    const b = this.rig.bones; const open = clamp(0.18 + this.lunge * 0.35 + (this.roar > 0 ? 0.45 : 0) + Math.max(0, Math.sin(t * 2.1)) * 0.22, 0, 0.85); this.jaw = damp(this.jaw, open, 9, 1 / 30);
    if (this.id === 'moon') { b.jaw.rotation.x = this.jaw * 0.75; this.rig.root.rotation.z = Math.sin(t * 0.6) * 0.16; this.rig.root.rotation.x = -0.08 + Math.sin(t * 1.3) * 0.06; }
    else if (this.id === 'storm') { b.jaw.rotation.x = this.jaw * 0.7; b.headL.rotation.set(Math.sin(t * 1.7) * 0.2, Math.sin(t * 1.1) * 0.3, 0); b.headR.rotation.set(Math.sin(t * 1.5 + 2) * 0.2, Math.sin(t * 1.3 + 1) * 0.3, 0); for (let i = 0; i < STORM_TENT; i++) for (let j = 0; j < STORM_SEG; j++) { const q = b[`t${i}_${j}`]; if (q) q.rotation.set(Math.sin(t * 2 + i * 1.3 - j * 0.7) * 0.3 - 0.12 * this.lunge, 0, Math.cos(t * 1.6 + i * 2.1 - j * 0.6) * 0.28); } }
    else if (this.id === 'drill') { b.jaw.rotation.z = t * 9; this.rig.root.rotation.x = Math.cos(t * 2.2) * 0.22; }
    else if (this.id === 'scrib') { b.jaw.rotation.x = this.jaw * 0.6; this.rig.root.rotation.z = Math.sin(t * 3) * 0.08; for (const [n, s] of [['armL', 1], ['armR', -1]] as const) { b[n].rotation.set(Math.sin(t * 3 + s) * 0.45 - 0.3, 0, Math.sin(t * 2.3 + s) * 0.35 * s); b[n + '2'].rotation.set(Math.sin(t * 3.4 + s) * 0.5 - 0.4, 0, 0); } }
    else { b.jaw.rotation.x = this.jaw * 0.7; b.ring1.rotation.z = t * 0.9; b.ring2.rotation.z = -t * 0.5; b.ring1.rotation.x = Math.sin(t * 0.7) * 0.25; b.ring2.rotation.y = Math.cos(t * 0.6) * 0.25; }
    if (this.segs.length) { this.hist.unshift(this.root.position.clone()); if (this.hist.length > 90) this.hist.pop(); this.segs.forEach((m, i) => { const k = (i + 1) * r * 0.92; m.position.set(x - k, this.y + B.y + Math.sin(t * 2.2 - (i + 1) * 0.55) * 1.8, z - (side ? (i + 1) * 0.9 : Math.sin(t + i * 0.6) * 1.2)); m.rotation.set(0, this.yaw, 0); m.rotation.z = 0; m.rotateX(Math.cos(t * 2.2 - (i + 1) * 0.55) * 0.3); }); }
  }
}
