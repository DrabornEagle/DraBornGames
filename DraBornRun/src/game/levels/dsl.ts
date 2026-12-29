import type { Block, BossId, Chase, Ent, EntKind, Level, Seg } from '../types.ts';
import type { Kind } from '../../render/tiles.ts';
import type { V3 } from '../../core/math.ts';
export interface P { gap?: number; dy?: number; dz?: number; z?: number; d?: number; h?: number; k?: Kind; isle?: boolean; ow?: boolean; bare?: boolean; keep?: boolean }
type SegO = Partial<Pick<Seg, 'lock' | 'flat' | 'shift' | 'auto' | 'frame' | 'yaw' | 'pitch' | 'fov' | 'ox' | 'oy' | 'dark'>> & { laps?: number };
const LOCK = new Set(['side', 'cine', 'tower']);
/** Bölüm yazma dili: imleç ilerledikçe platform ve tuzak ekler */
export class LB {
  x = 0; y = 0; z = 0; segs: Seg[] = []; chases: Chase[] = []; private nid = 1; s!: Seg; b!: Block; private laps = 0; gems = 0; prisms = 0; path: Level['path'] = []; private openChase: Partial<Chase> | null = null;
  seg(name: string, style: Seg['style'], biome: string, dim: Seg['dim'], o: SegO = {}) { this.close(); this.laps = o.laps ?? 0; const { laps, ...r } = o; void laps; this.s = { i: this.segs.length, x0: this.x, x1: this.x, style, biome, dim, name, lock: LOCK.has(dim), flat: false, shift: false, auto: false, off: 0, blocks: [], ents: [], yMin: this.y, yMax: this.y, ...r }; if (dim === 'tower') this.s.tower = { R: 1 }; this.segs.push(this.s); if (this.s.lock) this.z = 0; return this; }
  private close() { const s = this.s; if (!s) return; s.x1 = this.x; if (s.tower) s.tower.R = (s.x1 - s.x0) / (Math.PI * 2 * (this.laps || 1)); }
  /** Zemin */
  g(w: number, o: P = {}) { const s = this.s; const x = this.x + (o.gap ?? 0) + w / 2; this.y += o.dy ?? 0; this.z = o.z ?? this.z + (o.dz ?? 0); const k = o.k ?? 'ground'; const h = o.h ?? (k === 'ground' ? 2 : 0.7); this.b = { x, y: this.y, z: this.z, w, h, d: o.d ?? (s.lock ? (k === 'ground' ? 6 : 3) : 5), k, isle: o.isle ?? (k === 'ground' && w >= 3), ow: o.ow, bare: o.bare }; s.blocks.push(this.b); this.way(); if (!o.keep) this.x = x + w / 2; return this; }
  private way() { const b = this.b; this.path.push({ x: b.x, y: b.y, z: b.z, w: b.w, d: b.d }); }
  /** İmleci oynatmadan ek blok (u: son bloğun soluna göre) */
  add(u: number, dy: number, w: number, o: P & { dz?: number } = {}) { const b = this.b; const k = o.k ?? 'stone'; this.s.blocks.push({ x: b.x - b.w / 2 + u + w / 2, y: b.y + dy, z: (o.z ?? b.z) + (o.dz ?? 0), w, h: o.h ?? 0.8, d: o.d ?? (this.s.lock ? 2.4 : 2), k, ow: o.ow, isle: o.isle, bare: true }); return this; }
  ent(k: EntKind, x: number, y: number, z: number, o: Partial<Ent> = {}) { const e: Ent = { id: this.nid++, seg: this.s.i, k, x, y, z, w: 1, h: 1, d: 1, T: 3, p: 0, n: 0, ...o }; this.s.ents.push(e); if (k === 'gem') this.gems++; if (k === 'prism') this.prisms++; return e; }
  private L(u: number) { return this.b.x - this.b.w / 2 + u; }
  /** Hareketli platform: imleç rotanın sonuna geçer */
  mv(w: number, a: V3, T: number, o: P & { p?: number } = {}) { const x = this.x + (o.gap ?? 2.5) + w / 2; this.y += o.dy ?? 0; this.z += o.dz ?? 0; const d = o.d ?? 3; this.ent('move', x, this.y, this.z, { w, h: 0.6, d, a, T, p: o.p ?? 0, m: o.k ?? 'metal', ow: o.ow ?? this.s.lock }); this.b = { x, y: this.y, z: this.z, w, h: 0.6, d, k: 'metal' }; this.way(); if (a[2]) this.path.push({ x, y: this.y, z: this.z + a[2], w, d }); this.x = x + w / 2 + Math.max(0, a[0]); this.y += Math.max(0, a[1]) * (o.keep ? 0 : 1); if (!this.s.lock) this.z += a[2]; return this; }
  private pl(k: EntKind, w: number, o: P, e: Partial<Ent>) { const x = this.x + (o.gap ?? 2.4) + w / 2; this.y += o.dy ?? 0; this.z = o.z ?? this.z + (o.dz ?? 0); const d = o.d ?? 3; const h = o.h ?? 0.6; this.ent(k, x, this.y, this.z, { w, h, d, ...e }); this.b = { x, y: this.y, z: this.z, w, h, d, k: e.m ?? 'wood' }; this.way(); if (!o.keep) this.x = x + w / 2; return this; }
  fall(w: number, o: P = {}) { return this.pl('fall', w, o, { m: o.k ?? 'wood', ow: this.s.lock }); }
  phase(w: number, n: number, T: number, o: P = {}) { return this.pl('phase', w, o, { m: 'glow', n, T }); }
  belt(w: number, v: number, o: P = {}) { return this.pl('belt', w, { gap: 0, ...o }, { m: 'metal', a: [v, 0, 0], h: o.h ?? 1 }); }
  // --- son platformun üstüne ---
  gem(n: number, u: number, du = 1.1, dy = 1.1, dz = 0) { for (let i = 0; i < n; i++) this.ent('gem', this.L(u + i * du), this.b.y + dy, this.b.z + dz); return this; }
  /** Son boşluğun üzerinde kavisli değerli taş dizisi */
  arc(n: number, span: number, top = 2.6) { const x1 = this.b.x - this.b.w / 2 + 0.4, x0 = x1 - span - 0.8; for (let i = 0; i < n; i++) { const f = (i + 0.5) / n; this.ent('gem', x0 + (x1 - x0) * f, this.b.y + 0.9 + Math.sin(f * Math.PI) * top, this.b.z); } return this; }
  prism(u: number, dy = 1.3, dz = 0) { this.ent('prism', this.L(u), this.b.y + dy, this.b.z + dz); return this; }
  check(u = 1.6) { this.ent('check', this.L(u), this.b.y, this.b.z); return this; }
  sign(u: number, txt: string, dz = -1.5) { this.ent('sign', this.L(u), this.b.y, this.b.z + dz, { txt }); return this; }
  /** Kaldırılan yer dikenlerinin numarası boş kalır; eski kayıtlardaki prizma numaraları kaymaz */
  skip() { this.nid++; return this; }
  spring(u: number, v = 21, a?: V3, dz = 0) { this.ent('spring', this.L(u), this.b.y, this.b.z + dz, { n: v, a }); return this; }
  mob(u: number, r = 3, T = 3, p = 0, dz = 0) { this.ent('mob', this.L(u), this.b.y, this.b.z + dz, { a: [r, 0, 0], T, p }); return this; }
  mobz(u: number, r = 3, T = 3, p = 0) { this.ent('mob', this.L(u), this.b.y, this.b.z - r / 2, { a: [0, 0, r], T, p }); return this; }
  bat(u: number, dy = 1.4, r = 1.2, T = 3, p = 0, dz = 0) { this.ent('bat', this.L(u), this.b.y + dy, this.b.z + dz, { a: [r, 0.5, 0], T, p }); return this; }
  saw(u: number, a: V3, T: number, p = 0, dy = 0.25, size = 1.7, dz = 0) { this.ent('saw', this.L(u), this.b.y + dy, this.b.z + dz, { a, T, p, w: size }); return this; }
  pend(u: number, L = 5, T = 2.6, p = 0, zy = false, amp = 1.0, dz = 0) { this.ent('pend', this.L(u), this.b.y + L + 0.55, this.b.z + dz, { h: L, T, p, w: 1.7, ax: zy ? 'zy' : 'xy', a: [amp, 0, 0] }); return this; }
  rotor(u: number, len = 2.6, n = 2, T = 3.2, dy = 2.2, flat = false, p = 0, dz = 0) { this.ent('rotor', this.L(u), this.b.y + dy, this.b.z + dz, { w: len, n, T, p, ax: flat ? 'xz' : 'xy' }); return this; }
  laser(u: number, h = 3.2, T = 2.4, p = 0) { this.ent('laser', this.L(u), this.b.y + h / 2, this.b.z, { w: 0.3, h, d: this.s.lock ? 2.4 : this.b.d, T, p, ax: 'xy' }); return this; }
  /** Alçak yatay lazer: üzerinden zıplanır */
  beam(u: number, dy = 0.6, T = 2.4, p = 0, dz = 0, len = 0) { this.ent('laser', this.L(u), this.b.y + dy + 0.12, this.b.z + dz, { w: 0.3, h: 0.24, d: len || this.b.d, T, p, ax: 'xz' }); return this; }
  fire(u: number, h = 3, T = 2.4, p = 0, dz = 0) { this.ent('fire', this.L(u), this.b.y, this.b.z + dz, { h, T, p }); return this; }
  crush(u: number, w = 2.2, T = 2.6, p = 0, up = 4.2, d = 0, dz = 0) { this.ent('crush', this.L(u) + w / 2, this.b.y + up + 2, this.b.z + dz, { w, h: 2, d: d || Math.min(this.b.d, 3), a: [0, -up, 0], T, p, m: 'metal' }); return this; }
  boost(u: number, w = 3) { this.ent('boost', this.L(u) + w / 2, this.b.y, this.b.z, { w, d: Math.min(this.b.d, 2.4) }); return this; }
  wind(u: number, w: number, h: number, a: V3, d = 0) { this.ent('wind', this.L(u) + w / 2, this.b.y, this.b.z, { w, h, d: d || (this.s.lock ? 3 : this.b.d), a }); return this; }
  cannon(u: number, dy: number, a: V3, T: number, p = 0, dz = 0) { this.ent('cannon', this.L(u), this.b.y + dy, this.b.z + dz, { a, T, p }); return this; }
  /** Işık rayı: imlece göre göreli noktalar; imleç son noktaya gider */
  rail(pts: V3[], gems = 0) { const C = pts.map((p): V3 => [this.x + p[0], this.y + p[1], this.z + p[2]]); const P: V3[] = []; for (let i = 0; i < C.length - 1; i++) { const a = C[Math.max(0, i - 1)], b = C[i], c = C[i + 1], d = C[Math.min(C.length - 1, i + 2)]; const n = Math.max(2, Math.round((c[0] - b[0]) / 1.8)); for (let j = 0; j < n; j++) { const t = j / n; P.push([0, 1, 2].map(k => k === 0 ? b[0] + (c[0] - b[0]) * t : 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (-a[k] + 3 * b[k] - 3 * c[k] + d[k]) * t * t * t)) as V3); } } P.push(C[C.length - 1]); this.ent('rail', P[0][0], P[0][1], P[0][2], { pts: P }); if (gems) for (let i = 2; i < P.length - 1; i += Math.max(1, Math.round(gems / 1.2))) this.ent('gem', P[i][0], P[i][1] + 1, P[i][2]); for (const p of P) this.path.push({ x: p[0], y: p[1], z: p[2], w: 1, d: 0.6 }); const e = P[P.length - 1]; this.x = e[0]; this.y = e[1]; this.z = e[2]; return this; }
  goal(u?: number) { this.ent('goal', this.L(u ?? this.b.w - 3), this.b.y, this.b.z); return this; }
  chase(boss: BossId, speed = 7, gap = 9) { this.openChase = { boss, speed, gap, x0: this.x }; return this; }
  endChase() { this.chases.push({ ...this.openChase, x1: this.x } as Chase); this.openChase = null; return this; }
  // --- kalıplar ---
  steps(n: number, w: number, gap: number, dy: number, o: P = {}) { for (let i = 0; i < n; i++) { this.g(w, { gap, dy, ...o }); if (i % 2 === 0) this.gem(1, w / 2); } return this; }
  zig(n: number, w: number, gap: number, dz: number, dy = 0, o: P = {}) { for (let i = 0; i < n; i++) { this.g(w, { gap, dz: i % 2 ? -dz : dz, dy, ...o }); this.gem(1, w / 2); } return this; }
  falls(n: number, w: number, gap: number, dy = 0, o: P = {}) { for (let i = 0; i < n; i++) { this.fall(w, { gap, dy, ...o }); if (i % 2) this.gem(1, w / 2, 1, 1.3); } return this; }
  rhythm(n: number, w: number, gap: number, T: number, dy = 0, o: P = {}) { for (let i = 0; i < n; i++) { this.phase(w, i % 2, T, { gap, dy, ...o }); if (i % 2) this.gem(1, w / 2, 1, 1.4); } return this; }
  done(m: Omit<Level, 'segs' | 'chases' | 'spawn' | 'gems' | 'prisms' | 'path'> & { spawn?: V3 }): Level {
    this.close(); let off = 0; for (const s of this.segs) { s.off = off; if (s.tower) off += s.x1 - s.x0; const ys = [...s.blocks.map(b => b.y), ...s.ents.filter(e => e.k === 'move' || e.k === 'fall' || e.k === 'phase' || e.k === 'belt').map(e => Math.min(e.y, e.y + (e.a?.[1] ?? 0) * (e.k === 'move' ? 1 : 0)))]; const ps = s.ents.filter(e => e.pts).flatMap(e => e.pts!.map(p => p[1])); const all = [...ys, ...ps]; if (all.length) { s.yMin = Math.min(...all); s.yMax = Math.max(...all); } }
    return { spawn: [this.segs[0].x0 + 2.5, this.segs[0].blocks[0].y + 0.2, 0], ...m, segs: this.segs, chases: this.chases, gems: this.gems, prisms: this.prisms, path: this.path };
  }
}
