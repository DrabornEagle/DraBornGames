// Chunk yöneticisi: üretim/mesh kuyruğu, blok erişimi, ışın izleme, çarpışma
import * as THREE from 'three';
import { BLOCKS, CS, CH, ID, OPAQUE, LIGHT, SOLID, boxesOf } from './blocks.js';
import { Gen } from './gen.js';
import { mats } from '../gfx/materials.js';
const KEY = (x, z) => (x + 2048) * 4096 + z + 2048;
let quadIndex = null;
function getIndex(quads) {
  if (!quadIndex || quadIndex.count < quads * 6) { const n = Math.max(quads, quadIndex ? quadIndex.count / 3 : 8192), a = new Uint32Array(n * 6); for (let i = 0; i < n; i++) { const k = i * 6, v = i * 4; a[k] = v; a[k + 1] = v + 1; a[k + 2] = v + 2; a[k + 3] = v; a[k + 4] = v + 2; a[k + 5] = v + 3; } quadIndex = new THREE.BufferAttribute(a, 1); }
  return quadIndex;
}
export class Pool {
  constructor(code, n) { const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' })); this.w = Array.from({ length: n }, () => { const w = new Worker(url); w.busy = 0; w.onmessage = e => { w.busy--; const f = this.cb.get(e.data.j); this.cb.delete(e.data.j); f && f(e.data); }; return w; }); this.cb = new Map(); this.j = 0; }
  free() { let n = 0; for (const w of this.w) n += Math.max(0, 2 - w.busy); return n; }
  run(m, cb) { let b = this.w[0]; for (const w of this.w) if (w.busy < b.busy) b = w; m.j = ++this.j; this.cb.set(m.j, cb); b.busy++; b.postMessage(m); }
}
export class World {
  constructor(scene, pool, seed) { this.scene = scene; this.pool = pool; this.seed = seed; this.gen = new Gen(seed); this.ch = new Map(); this.edits = new Map(); this.dist = 6; this.queue = []; this.cx = this.cz = 1e9; this.epoch = 0; this.onChunk = null; this.dead = false; this.pending = 0; this.lastSort = 0; }
  get(x, y, z) { if (y < 0) return ID.bedrock; if (y >= CH) return 0; const c = this.ch.get(KEY(x >> 4, z >> 4)); return c && c.D ? c.D[(y << 8) | ((z & 15) << 4) | (x & 15)] : 0; }
  loaded(x, z) { const c = this.ch.get(KEY(x >> 4, z >> 4)); return !!(c && c.D); }
  meshed(x, z) { const c = this.ch.get(KEY(x >> 4, z >> 4)); return !!(c && c.L); }
  lightAt(x, y, z) { x = Math.floor(x); y = Math.floor(y); z = Math.floor(z); if (y >= CH) return 240; const c = this.ch.get(KEY(x >> 4, z >> 4)); return c && c.L && y >= 0 ? c.L[(y << 8) | ((z & 15) << 4) | (x & 15)] : 240; }
  biome(x, z) { const c = this.ch.get(KEY(Math.floor(x) >> 4, Math.floor(z) >> 4)); return c && c.bios ? c.bios[((Math.floor(z) & 15) << 4) | (Math.floor(x) & 15)] : this.gen.biome(x, z); }
  topY(x, z) { for (let y = CH - 1; y > 0; y--) { const v = this.get(x, y, z) & 1023; if (v && SOLID[v]) return y; } return 0; }
  loadEdits(list) { for (const [k, arr] of list) { const [x, z] = k.split(',').map(Number), K = KEY(x, z); let m = this.edits.get(K); if (!m) this.edits.set(K, m = new Map()); for (let i = 0; i < arr.length; i += 2) m.set(arr[i], arr[i + 1]); const c = this.ch.get(K); if (c && c.D) { for (const [i, v] of m) c.D[i] = v; this.dirty3(x, z); } } }
  dirty3(cx, cz) { for (let z = -1; z < 2; z++) for (let x = -1; x < 2; x++) { const c = this.ch.get(KEY(cx + x, cz + z)); if (c) c.dirty = true; } }
  // Yerel yazma. Ağ yayını çağıranın işi.
  set(x, y, z, v) {
    if (y < 1 || y >= CH) return false; const cx = x >> 4, cz = z >> 4, K = KEY(cx, cz), i = (y << 8) | ((z & 15) << 4) | (x & 15);
    let m = this.edits.get(K); if (!m) this.edits.set(K, m = new Map()); m.set(i, v);
    const c = this.ch.get(K); if (!c || !c.D) return true; const old = c.D[i]; if (old === v) return false; c.D[i] = v; c.urgent = c.dirty = true; c.topDirty = true;
    const a = old & 1023, b = v & 1023, em = Math.max(LIGHT[a], LIGHT[b]), op = OPAQUE[a] !== OPAQUE[b] || BLOCKS[a].filter !== BLOCKS[b].filter; const L = op ? Math.max(em, ...[[0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 0, 0], [0, -1, 0]].map(([p, q, r]) => { const l = this.lightAt(x + p, y + q, z + r); return Math.max(l >> 4, l & 15); })) : em;
    const lx = x & 15, lz = z & 15;
    for (let dz = -1; dz < 2; dz++) for (let dx = -1; dx < 2; dx++) { if (!dx && !dz) continue; const d = (dx < 0 ? lx + 1 : dx > 0 ? 16 - lx : 0) + (dz < 0 ? lz + 1 : dz > 0 ? 16 - lz : 0); const n = this.ch.get(KEY(cx + dx, cz + dz)); if (!n) continue; if (d <= 1 || (d <= 2 && dx && dz)) n.dirty = n.urgent = true; else if (L - d > 2) n.dirty = true; }
    return true;
  }
  update(px, pz, force) {
    const cx = Math.floor(px) >> 4, cz = Math.floor(pz) >> 4, R = this.dist;
    if (cx !== this.cx || cz !== this.cz || this.R !== R || force) {
      this.cx = cx; this.cz = cz; this.R = R; const q = [];
      for (let z = -R - 1; z <= R + 1; z++) for (let x = -R - 1; x <= R + 1; x++) { const d = x * x + z * z; if (d <= (R + 1.5) ** 2) q.push([d, cx + x, cz + z]); }
      q.sort((a, b) => a[0] - b[0]); this.queue = q;
      for (const [k, c] of this.ch) { const dx = c.x - cx, dz = c.z - cz; if (dx * dx + dz * dz > (R + 3) ** 2) { this.drop(c); this.ch.delete(k); } }
    }
    let free = this.pool.free(), genN = 0; if (free <= 0) return; const R2 = (R + .5) ** 2;
    for (let pass = 0; pass < 2; pass++) for (const [d, x, z] of this.queue) {
      if (free <= 0) return; let c = this.ch.get(KEY(x, z));
      if (pass === 0) { if (c && c.urgent && !c.meshing && c.D && this.ready(x, z)) { this.mesh(c); free--; } continue; }
      if (!c) { c = { x, z, D: null, L: null, bios: null, dirty: true, urgent: false, meshing: false, g: [null, null, null], ver: 0 }; this.ch.set(KEY(x, z), c); this.pending++; this.pool.run({ t: 'gen', x, z, seed: this.seed }, r => { this.pending--; if (this.dead || this.ch.get(KEY(x, z)) !== c) return; c.D = r.D; c.bios = r.bios; const m = this.edits.get(KEY(x, z)); if (m) for (const [i, v] of m) c.D[i] = v; if (this.onChunk) this.onChunk(c); }); free--; genN++; continue; }
      if (d <= R2 && c.D && c.dirty && !c.meshing && this.ready(x, z)) { this.mesh(c); free--; }
    }
  }
  ready(x, z) { for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const c = this.ch.get(KEY(x + a, z + b)); if (!c || !c.D) return false; } return true; }
  mesh(c) {
    c.dirty = c.urgent = false; c.meshing = true; const a = []; for (let z = -1; z < 2; z++) for (let x = -1; x < 2; x++) a.push(this.ch.get(KEY(c.x + x, c.z + z)).D);
    this.pool.run({ t: 'mesh', x: c.x, z: c.z, c: a, v: ++c.ver, seed: this.seed }, r => { c.meshing = false; if (this.dead || this.ch.get(KEY(c.x, c.z)) !== c) return; c.L = r.L; this.apply(c, r.g); });
  }
  apply(c, g) {
    const M = [mats.solid, mats.cut, mats.trans];
    for (let i = 0; i < 3; i++) {
      const s = g[i]; let m = c.g[i]; if (!s) { if (m) { this.scene.remove(m); m.geometry.dispose(); c.g[i] = null; } continue; }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('aP', new THREE.BufferAttribute(s.p, 4)); geo.setAttribute('aU', new THREE.BufferAttribute(s.u, 2)); geo.setAttribute('aD', new THREE.BufferAttribute(s.d, 4)); geo.setIndex(getIndex(s.n / 4)); geo.setDrawRange(0, s.n / 4 * 6);
      let lo = 1e9, hi = 0; for (let k = 1; k < s.p.length; k += 4) { const y = s.p[k]; if (y < lo) lo = y; if (y > hi) hi = y; } lo /= 16; hi /= 16; geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(8, (lo + hi) / 2, 8), Math.hypot(8.5, 8.5, (hi - lo) / 2 + .5));
      if (m) { m.geometry.dispose(); m.geometry = geo; } else { m = c.g[i] = new THREE.Mesh(geo, M[i]); m.position.set(c.x * 16, 0, c.z * 16); m.matrixAutoUpdate = false; m.updateMatrix(); m.renderOrder = i === 2 ? 5 : i; if (i < 2) m.layers.enable(1); this.scene.add(m); }
    }
  }
  refreshMats() { const M = [mats.solid, mats.cut, mats.trans]; for (const c of this.ch.values()) c.g.forEach((m, i) => { if (m) m.material = M[i]; }); }
  drop(c) { for (const m of c.g) if (m) { this.scene.remove(m); m.geometry.dispose(); } c.g = [null, null, null]; }
  progress() { let n = 0, t = 0; const R2 = Math.min(this.dist, 4) ** 2; for (const [d, x, z] of this.queue) if (d <= R2) { t++; const c = this.ch.get(KEY(x, z)); if (c && c.L) n++; } return t ? n / t : 0; }
  dispose() { this.dead = true; for (const c of this.ch.values()) this.drop(c); this.ch.clear(); }
  // AABB çarpışması: kutu içindeki katı kutuları listeler
  boxes(x0, y0, z0, x1, y1, z1, out = []) {
    out.length = 0; for (let y = Math.floor(y0) - 1; y <= Math.floor(y1); y++) for (let z = Math.floor(z0); z <= Math.floor(z1); z++) for (let x = Math.floor(x0); x <= Math.floor(x1); x++) {
      const v = this.get(x, y, z); if (!v || !SOLID[v & 1023]) continue; for (const b of boxesOf(v)) { const q = [x + b[0] / 16, y + b[1] / 16, z + b[2] / 16, x + b[3] / 16, y + b[4] / 16, z + b[5] / 16]; if (q[0] < x1 && q[3] > x0 && q[1] < y1 && q[4] > y0 && q[2] < z1 && q[5] > z0) out.push(q); }
    } return out;
  }
  // e: {x,y,z,vx,vy,vz,w,h} ayak merkezli
  move(e, dt, step = .55) {
    const r = e.w / 2; let dx = e.vx * dt, dy = e.vy * dt, dz = e.vz * dt; e.hitX = e.hitZ = false; const L = [];
    if (!this.loaded(Math.floor(e.x), Math.floor(e.z))) { return; }
    const wasG = e.ground; e.ground = false;
    this.boxes(e.x - r + Math.min(0, dx), e.y + Math.min(0, dy), e.z - r + Math.min(0, dz), e.x + r + Math.max(0, dx), e.y + e.h + Math.max(0, dy) + step, e.z + r + Math.max(0, dz), L);
    const ov = (b, x, y, z) => x + r > b[0] + 1e-5 && x - r < b[3] - 1e-5 && y + e.h > b[1] + 1e-5 && y < b[4] - 1e-5 && z + r > b[2] + 1e-5 && z - r < b[5] - 1e-5;
    for (const b of L) if (ov(b, e.x, e.y + dy, e.z)) { if (dy <= 0 && e.y >= b[4] - .3) { dy = Math.max(dy, b[4] - e.y); e.ground = true; } else if (dy > 0) dy = Math.min(dy, b[1] - e.y - e.h); if (Math.abs(dy) < 1e-4) dy = 0; }
    if (e.ground || (dy !== e.vy * dt)) e.vy = 0; e.y += dy;
    const tryAxis = (ax, d) => { if (!d) return; const nx = ax ? e.x : e.x + d, nz = ax ? e.z + d : e.z; let hit = null; for (const b of L) if (ov(b, nx, e.y, nz)) { hit = b; break; } if (!hit) { e.x = nx; e.z = nz; return; }
      if ((e.ground || wasG) && step > 0) { let t = 0; for (const b of L) if (ov(b, nx, e.y, nz)) t = Math.max(t, b[4] - e.y); if (t > 0 && t <= step && !L.some(b => ov(b, nx, e.y + t, nz))) { e.y += t; e.x = nx; e.z = nz; e.stepped = t; return; } }
      if (ax) { e.z = d > 0 ? hit[2] - r - 1e-4 : hit[5] + r + 1e-4; if (L.some(b => ov(b, e.x, e.y, e.z))) e.z = nz - d; e.vz = 0; e.hitZ = true; } else { e.x = d > 0 ? hit[0] - r - 1e-4 : hit[3] + r + 1e-4; if (L.some(b => ov(b, e.x, e.y, e.z))) e.x = nx - d; e.vx = 0; e.hitX = true; } };
    tryAxis(0, dx); tryAxis(1, dz);
  }
  ray(ox, oy, oz, dx, dy, dz, max, liquid) {
    let x = Math.floor(ox), y = Math.floor(oy), z = Math.floor(oz); const sx = Math.sign(dx), sy = Math.sign(dy), sz = Math.sign(dz), tx = dx ? Math.abs(1 / dx) : 1e9, ty = dy ? Math.abs(1 / dy) : 1e9, tz = dz ? Math.abs(1 / dz) : 1e9;
    let mx = dx ? (sx > 0 ? x + 1 - ox : ox - x) * tx : 1e9, my = dy ? (sy > 0 ? y + 1 - oy : oy - y) * ty : 1e9, mz = dz ? (sz > 0 ? z + 1 - oz : oz - z) * tz : 1e9, t = 0;
    while (t <= max) {
      const v = this.get(x, y, z);
      if (v) { const B = liquid && (v & 1023) === ID.water ? [[0, 0, 0, 16, 14, 16]] : boxesOf(v); let best = null; for (const b of B) { const h = slab(ox - x, oy - y, oz - z, dx, dy, dz, b); if (h && h.t <= max && (!best || h.t < best.t)) best = h; } if (best) return { x, y, z, v, t: best.t, n: best.n, px: ox + dx * best.t, py: oy + dy * best.t, pz: oz + dz * best.t }; }
      if (mx < my && mx < mz) { x += sx; t = mx; mx += tx; } else if (my < mz) { y += sy; t = my; my += ty; } else { z += sz; t = mz; mz += tz; }
    } return null;
  }
  los(a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], d = Math.hypot(dx, dy, dz) || 1; const h = this.ray(a[0], a[1], a[2], dx / d, dy / d, dz / d, d); return !h || !OPAQUE[h.v & 1023]; }
}
function slab(ox, oy, oz, dx, dy, dz, b) {
  let t0 = -1e9, t1 = 1e9, ax = 0, sg = 0; const O = [ox, oy, oz], D = [dx, dy, dz];
  for (let i = 0; i < 3; i++) { const lo = b[i] / 16, hi = b[i + 3] / 16; if (Math.abs(D[i]) < 1e-9) { if (O[i] < lo || O[i] > hi) return null; continue; } let a = (lo - O[i]) / D[i], c = (hi - O[i]) / D[i], s = -1; if (a > c) { const q = a; a = c; c = q; s = 1; } if (a > t0) { t0 = a; ax = i; sg = s; } if (c < t1) t1 = c; }
  if (t0 > t1 || t1 < 0) return null; const n = [0, 0, 0]; n[ax] = sg; return { t: Math.max(0, t0), n };
}
