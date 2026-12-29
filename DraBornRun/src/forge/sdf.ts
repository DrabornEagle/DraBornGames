/**
 * FORGE — modeller tek bir işaretli mesafe alanı (SDF) olarak tanımlanır.
 * Aynı tanımdan voxel, micro voxel, tuğla, low poly, pürüzsüz, kil ve neon örgüler üretilir.
 */
import { V3, RGB, hex, lin, clamp, lerp } from '../core/math.ts';

export type Shape = 'ball' | 'box' | 'cap' | 'cone' | 'cyl' | 'torus';
export interface Prim {
  t: Shape;
  /** merkez (cap/cone için başlangıç noktası) */
  p: V3;
  /** ball: yarıçaplar, box: yarı boyutlar, cyl: [r, yarıYükseklik, r], torus: [R, r, 0], cap/cone: [r1, r2, 0] */
  s: V3;
  /** cap/cone için bitiş noktası */
  b?: V3;
  /** euler dönüş (derece, XYZ) */
  r?: V3;
  /** yuvarlatma */
  rd?: number;
  c: number;
  /** yukarı doğru renk geçişi */
  c2?: number;
  /** yumuşak birleşim yarıçapı */
  k?: number;
  op?: 'add' | 'sub' | 'paint';
  /** ışıma */
  e?: number;
  /** parlaklık 0..1 */
  g?: number;
}
export interface Part { n: string; up?: string; at: V3; prims: Prim[]; /** çözünürlük çarpanı */ res?: number }
export interface ModelDef { id: string; parts: Part[] }

interface CPrim { t: Shape; op: number; px: number; py: number; pz: number; m: Float64Array | null; a: number; b: number; c: number; bx: number; by: number; bz: number; bl2: number; rd: number; k: number; c1: RGB; c2: RGB | null; e: number; g: number; cx: number; cy: number; cz: number; rad: number }

const D = Math.PI / 180;
function invRot(r: V3): Float64Array {
  const [x, y, z] = [r[0] * D, r[1] * D, r[2] * D];
  const cx = Math.cos(x), sx = Math.sin(x), cy = Math.cos(y), sy = Math.sin(y), cz = Math.cos(z), sz = Math.sin(z);
  // R = Rx*Ry*Rz (three.js XYZ), tersi = devriği
  const m = [cy * cz, -cy * sz, sy, sx * sy * cz + cx * sz, -sx * sy * sz + cx * cz, -sx * cy, -cx * sy * cz + sx * sz, cx * sy * sz + sx * cz, cx * cy];
  return new Float64Array([m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]]);
}

export class Field {
  prims: CPrim[];
  min: V3 = [1e9, 1e9, 1e9];
  max: V3 = [-1e9, -1e9, -1e9];
  // son örneğin rengi
  col: RGB = [0, 0, 0]; em = 0; gl = 0;
  /** @param thin bu değerden ince ilkelleri kalınlaştırır; kaba stillerde detay kaybolmasın */
  constructor(prims: Prim[], thin = 0) {
    if (thin > 0) { const keep = prims.filter(p => p.op === 'sub' || Math.max(p.s[0], p.t === 'ball' || p.t === 'box' ? p.s[1] : 0, p.t === 'torus' ? 9 : 0, p.b ? Math.hypot(p.b[0] - p.p[0], p.b[1] - p.p[1], p.b[2] - p.p[2]) / 2.6 : 0) > thin * 0.58); /* parça bütünüyle inceyse yok olmasın, kalınlaşsın */ prims = (keep.some(p => p.op !== 'sub') ? keep : prims).map(p => (p.op === 'sub' ? p : { ...p, s: p.t === 'torus' ? [p.s[0], Math.max(p.s[1], thin), 0] : p.t === 'cap' ? [Math.max(p.s[0], thin), Math.max(p.s[1], thin), 0] : p.t === 'cone' ? [Math.max(p.s[0], thin), Math.max(p.s[1], thin * 0.45), 0] : [Math.max(p.s[0], thin), Math.max(p.s[1], thin), Math.max(p.s[2], thin)] })); }
    this.prims = prims.map(p => {
      const line = p.t === 'cap' || p.t === 'cone';
      const b = p.b ?? p.p; const bx = b[0] - p.p[0], by = b[1] - p.p[1], bz = b[2] - p.p[2];
      const rd = p.rd ?? 0;
      let cx = p.p[0], cy = p.p[1], cz = p.p[2], rad: number;
      if (line) { cx += bx / 2; cy += by / 2; cz += bz / 2; rad = Math.hypot(bx, by, bz) / 2 + Math.max(p.s[0], p.s[1]); }
      else if (p.t === 'ball') rad = Math.max(...p.s);
      else if (p.t === 'torus') rad = p.s[0] + p.s[1];
      else rad = Math.hypot(p.s[0], p.s[1], p.t === 'cyl' ? 0 : p.s[2]) + rd * 0.3;
      const pad = (p.k ?? 0) * 0.4 + 0.02;
      if (p.op !== 'sub' && p.op !== 'paint') {
        // sıkı sınırlar: dönüşsüz kutu/küre için eksen bazlı
        const tight = !p.r && !line && p.t !== 'torus';
        const h: V3 = tight ? [p.s[0], p.s[1], p.t === 'cyl' ? p.s[0] : p.s[2]] : [rad, rad, rad];
        [cx, cy, cz].forEach((v, i) => { this.min[i] = Math.min(this.min[i], v - h[i] - pad); this.max[i] = Math.max(this.max[i], v + h[i] + pad); });
      }
      return {
        t: p.t, op: p.op === 'sub' ? 1 : p.op === 'paint' ? 2 : 0, px: p.p[0], py: p.p[1], pz: p.p[2], m: p.r ? invRot(p.r) : null,
        a: p.s[0], b: p.s[1], c: p.s[2], bx, by, bz, bl2: bx * bx + by * by + bz * bz || 1e-9, rd, k: p.k ?? 0,
        c1: lin(hex(p.c)), c2: p.c2 !== undefined ? lin(hex(p.c2)) : null, e: p.e ?? 0, g: p.g ?? 0.15, cx, cy, cz, rad,
      };
    });
  }
  private lt = 0;
  private one(q: CPrim, x: number, y: number, z: number): number {
    let lx = x - q.px, ly = y - q.py, lz = z - q.pz;
    if (q.t === 'cap' || q.t === 'cone') {
      const h = clamp((lx * q.bx + ly * q.by + lz * q.bz) / q.bl2, 0, 1); this.lt = h;
      const dx = lx - q.bx * h, dy = ly - q.by * h, dz = lz - q.bz * h;
      return Math.sqrt(dx * dx + dy * dy + dz * dz) - lerp(q.a, q.b, h);
    }
    if (q.m) { const m = q.m; const a = m[0] * lx + m[1] * ly + m[2] * lz, b = m[3] * lx + m[4] * ly + m[5] * lz, c = m[6] * lx + m[7] * ly + m[8] * lz; lx = a; ly = b; lz = c; }
    switch (q.t) {
      case 'ball': {
        this.lt = clamp(ly / q.b * 0.5 + 0.5, 0, 1);
        if (q.a === q.b && q.b === q.c) return Math.sqrt(lx * lx + ly * ly + lz * lz) - q.a;
        const k0 = Math.sqrt((lx / q.a) ** 2 + (ly / q.b) ** 2 + (lz / q.c) ** 2);
        const k1 = Math.sqrt((lx / (q.a * q.a)) ** 2 + (ly / (q.b * q.b)) ** 2 + (lz / (q.c * q.c)) ** 2);
        return k1 < 1e-9 ? -Math.min(q.a, q.b, q.c) : (k0 * (k0 - 1)) / k1;
      }
      case 'box': {
        this.lt = clamp(ly / q.b * 0.5 + 0.5, 0, 1);
        const dx = Math.abs(lx) - q.a + q.rd, dy = Math.abs(ly) - q.b + q.rd, dz = Math.abs(lz) - q.c + q.rd;
        const ox = Math.max(dx, 0), oy = Math.max(dy, 0), oz = Math.max(dz, 0);
        return Math.sqrt(ox * ox + oy * oy + oz * oz) + Math.min(Math.max(dx, dy, dz), 0) - q.rd;
      }
      case 'cyl': {
        this.lt = clamp(ly / q.b * 0.5 + 0.5, 0, 1);
        const dx = Math.sqrt(lx * lx + lz * lz) - q.a + q.rd, dy = Math.abs(ly) - q.b + q.rd;
        const ox = Math.max(dx, 0), oy = Math.max(dy, 0);
        return Math.sqrt(ox * ox + oy * oy) + Math.min(Math.max(dx, dy), 0) - q.rd;
      }
      default: { // torus (y ekseni)
        this.lt = 0.5; const w = Math.sqrt(lx * lx + lz * lz) - q.a; return Math.sqrt(w * w + ly * ly) - q.b;
      }
    }
  }
  /** Yalnız mesafe */
  dist(x: number, y: number, z: number): number {
    let d = 1e9;
    for (const q of this.prims) {
      if (q.op === 2) continue;
      const far = Math.sqrt((x - q.cx) ** 2 + (y - q.cy) ** 2 + (z - q.cz) ** 2) - q.rad;
      if (q.op === 0) {
        if (far > d + q.k) continue;
        const e = this.one(q, x, y, z);
        if (q.k > 0 && d < 1e8) { const h = Math.max(q.k - Math.abs(d - e), 0) / q.k; d = Math.min(d, e) - h * h * q.k * 0.25; } else if (e < d) d = e;
      } else { if (far > 0 && -far < d) { if (-far > d) d = -far; else if (far > q.k) continue; } const e = -this.one(q, x, y, z); if (q.k > 0) { const h = Math.max(q.k - Math.abs(d - e), 0) / q.k; d = Math.max(d, e) + h * h * q.k * 0.25; } else if (e > d) d = e; }
    }
    return d;
  }
  /** Mesafe + renk */
  sample(x: number, y: number, z: number): number {
    let d = 1e9; const col = this.col; this.em = 0; this.gl = 0.15;
    for (const q of this.prims) {
      const e0 = this.one(q, x, y, z); const t = this.lt;
      if (q.op === 1) { if (-e0 > d) d = -e0; continue; }
      if (q.op === 2) {
        if (e0 < 0) { this.set(q, t); }
        continue;
      }
      if (q.k > 0 && d < 1e8) {
        const h = clamp(0.5 + 0.5 * (d - e0) / q.k, 0, 1);
        const c = q.c2 ? [lerp(q.c1[0], q.c2[0], t), lerp(q.c1[1], q.c2[1], t), lerp(q.c1[2], q.c2[2], t)] : q.c1;
        const hh = h * h * (3 - 2 * h);
        col[0] = lerp(col[0], c[0], hh); col[1] = lerp(col[1], c[1], hh); col[2] = lerp(col[2], c[2], hh);
        this.em = lerp(this.em, q.e, hh); this.gl = lerp(this.gl, q.g, hh);
        d = lerp(d, e0, h) - q.k * h * (1 - h);
      } else if (e0 < d) { d = e0; this.set(q, t); }
    }
    return d;
  }
  private set(q: CPrim, t: number) {
    const col = this.col;
    if (q.c2) { col[0] = lerp(q.c1[0], q.c2[0], t); col[1] = lerp(q.c1[1], q.c2[1], t); col[2] = lerp(q.c1[2], q.c2[2], t); }
    else { col[0] = q.c1[0]; col[1] = q.c1[1]; col[2] = q.c1[2]; }
    this.em = q.e; this.gl = q.g;
  }
}

// ---- Tanım yardımcıları ----
type Opt = Partial<Omit<Prim, 't' | 'p' | 's' | 'c'>>;
const v3 = (s: number | V3): V3 => (typeof s === 'number' ? [s, s, s] : s);
export const ball = (p: V3, s: number | V3, c: number, o: Opt = {}): Prim => ({ t: 'ball', p, s: v3(s), c, ...o });
export const box = (p: V3, s: number | V3, c: number, o: Opt = {}): Prim => ({ t: 'box', p, s: v3(s), c, rd: 0.04, ...o });
export const cyl = (p: V3, r: number, h: number, c: number, o: Opt = {}): Prim => ({ t: 'cyl', p, s: [r, h, r], c, ...o });
export const cap = (p: V3, b: V3, r: number, c: number, o: Opt & { r2?: number } = {}): Prim => { const { r2, ...q } = o; return { t: 'cap', p, b, s: [r, r2 ?? r, 0], c, ...q }; };
export const cone = (p: V3, b: V3, r: number, c: number, o: Opt = {}): Prim => ({ t: 'cone', p, b, s: [r, 0.012, 0], c, ...o });
export const tor = (p: V3, R: number, r: number, c: number, o: Opt = {}): Prim => ({ t: 'torus', p, s: [R, r, 0], c, ...o });
export const sub = (p: Prim): Prim => ({ ...p, op: 'sub' });
export const paint = (p: Prim): Prim => ({ ...p, op: 'paint' });
export const mir = (...ps: Prim[]): Prim[] => ps.flatMap(p => [p, mx(p)]);
export const mx = (p: Prim): Prim => ({ ...p, p: [-p.p[0], p.p[1], p.p[2]], b: p.b ? [-p.b[0], p.b[1], p.b[2]] : undefined, r: p.r ? [p.r[0], -p.r[1], -p.r[2]] : undefined });
