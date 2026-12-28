// Kutu tabanlı iskelet modeller: tek çizim çağrısı, kemik matrisleri uniform ile
import * as THREE from 'three';
import { entityMaterial, entityDepth } from './materials.js';
const FACES = [[[1, 0, 0], [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]]], [[-1, 0, 0], [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]]], [[0, 1, 0], [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]]], [[0, -1, 0], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]], [[0, 0, 1], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]], [[0, 0, -1], [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]]]];
const col = c => typeof c === 'number' ? [(c >> 16 & 255), (c >> 8 & 255), (c & 255)] : [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
// def: { px?, bones: [{ n, p?, at:[x,y,z], b:[[x,y,z,w,h,d,renk,parlama?], ...] }] }
export class RigDef {
  constructor(def) {
    this.bones = def.bones; this.index = {}; def.bones.forEach((b, i) => { this.index[b.n] = i; b.pi = b.p === undefined ? -1 : this.index[b.p]; });
    const P = [], N = [], C = [], B = [], I = []; let n = 0, R = 0;
    def.bones.forEach((b, i) => { for (const [x, y, z, w, h, d, c, g = 0] of b.b || []) { const q = col(c); for (const [nn, vs] of FACES) { for (const v of vs) { P.push(x + v[0] * w, y + v[1] * h, z + v[2] * d); N.push(...nn); C.push(...q); B.push(i, g); } I.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4; } R = Math.max(R, Math.hypot(x, y, z) + Math.hypot(w, h, d) + Math.hypot(...b.at) * 1.6); } });
    const g = this.geo = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('aC', new THREE.BufferAttribute(new Uint8Array(C), 3, true)); g.setAttribute('aB', new THREE.Float32BufferAttribute(B, 2)); g.setIndex(I);
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), (def.radius || R + 24) / 16 * 1.2); this.px = def.px || 1;
  }
}
const m1 = new THREE.Matrix4(), e1 = new THREE.Euler(), v1 = new THREE.Vector3(), q1 = new THREE.Quaternion(), s1 = new THREE.Vector3();
export class Rig {
  constructor(def, o = {}) {
    this.def = def; const nb = def.bones.length; this.mat = entityMaterial(nb, { px: def.px, ...o }); this.mesh = new THREE.Mesh(def.geo, this.mat); if (o.shadow !== false) { this.mesh.userData.depth = entityDepth(nb, this.mat); this.mesh.layers.enable(2); } if (o.noCull) this.mesh.frustumCulled = false;
    this.r = Array.from({ length: nb }, () => [0, 0, 0]); this.o = Array.from({ length: nb }, () => [0, 0, 0]); this.s = Array.from({ length: nb }, () => [1, 1, 1]); this.w = Array.from({ length: nb }, () => new THREE.Matrix4()); this.pose();
  }
  i(n) { return this.def.index[n]; }
  rot(n, x = 0, y = 0, z = 0) { const i = this.def.index[n]; if (i === undefined) return; const r = this.r[i]; r[0] = x; r[1] = y; r[2] = z; }
  off(n, x = 0, y = 0, z = 0) { const o = this.o[this.def.index[n]]; if (o) { o[0] = x; o[1] = y; o[2] = z; } }
  scale(n, k, y = k, z = k) { const s = this.s[this.def.index[n]]; if (s) { s[0] = Math.max(.0001, k); s[1] = Math.max(.0001, y); s[2] = Math.max(.0001, z); } }
  pose() { const u = this.mat.uniforms.uB.value; this.def.bones.forEach((b, i) => { const r = this.r[i], o = this.o[i], s = this.s[i]; q1.setFromEuler(e1.set(r[0], r[1], r[2], 'YXZ')); m1.compose(v1.set((b.at[0] + o[0]) / 16, (b.at[1] + o[1]) / 16, (b.at[2] + o[2]) / 16), q1, s1.set(s[0], s[1], s[2])); if (b.pi >= 0) this.w[i].multiplyMatrices(this.w[b.pi], m1); else this.w[i].copy(m1); u[i].copy(this.w[i]); }); }
  boneWorld(n, out, x = 0, y = 0, z = 0) { return out.set(x / 16, y / 16, z / 16).applyMatrix4(this.w[this.def.index[n]]).applyMatrix4(this.mesh.matrixWorld); }
  light(v) { const u = this.mat.uniforms.uL.value; u.x += ((v >> 4) / 15 - u.x) * .2; u.y += ((v & 15) / 15 - u.y) * .2; }
  hit(a, r = 1, g = .12, b = .06) { this.mat.uniforms.uHit.value.set(r, g, b, a); }
  dispose() { this.mat.dispose(); this.mesh.userData.depth?.dispose(); this.mesh.removeFromParent(); }
}
