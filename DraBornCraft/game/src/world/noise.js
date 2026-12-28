// Tohumlu gradyan gürültü + yardımcılar
export function hash2(x, z, s = 0) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(z | 0, 668265263) + Math.imul(s | 0, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
export const hash3 = (x, y, z, s = 0) => hash2(x + Math.imul(y, 7919), z + Math.imul(y, 104729), s);
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function strSeed(s) { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; }
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const F2 = .5 * (Math.sqrt(3) - 1), G2 = (3 - Math.sqrt(3)) / 6;
const GX = [1, -1, 1, -1, 1, -1, 1, -1, 0, 0, 0, 0], GY = [1, 1, -1, -1, 0, 0, 0, 0, 1, -1, 1, -1], GZ = [0, 0, 0, 0, 1, 1, -1, -1, 1, 1, -1, -1];
export class Noise {
  constructor(seed) {
    const r = rng(seed), p = Uint8Array.from({ length: 256 }, (_, i) => i);
    for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0, t = p[i]; p[i] = p[j]; p[j] = t; }
    this.p = new Uint8Array(512); this.m = new Uint8Array(512);
    for (let i = 0; i < 512; i++) { this.p[i] = p[i & 255]; this.m[i] = this.p[i] % 12; }
  }
  n2(x, y) {
    const { p, m } = this, s = (x + y) * F2, i = Math.floor(x + s), j = Math.floor(y + s), t = (i + j) * G2;
    const x0 = x - i + t, y0 = y - j + t, i1 = x0 > y0 ? 1 : 0, j1 = 1 - i1;
    const x1 = x0 - i1 + G2, y1 = y0 - j1 + G2, x2 = x0 - 1 + 2 * G2, y2 = y0 - 1 + 2 * G2, ii = i & 255, jj = j & 255;
    let n = 0, q = .5 - x0 * x0 - y0 * y0, g;
    if (q > 0) { g = m[ii + p[jj]]; q *= q; n += q * q * (GX[g] * x0 + GY[g] * y0); }
    q = .5 - x1 * x1 - y1 * y1; if (q > 0) { g = m[ii + i1 + p[jj + j1]]; q *= q; n += q * q * (GX[g] * x1 + GY[g] * y1); }
    q = .5 - x2 * x2 - y2 * y2; if (q > 0) { g = m[ii + 1 + p[jj + 1]]; q *= q; n += q * q * (GX[g] * x2 + GY[g] * y2); }
    return 70 * n;
  }
  n3(x, y, z) { // klasik gradyan
    const { p, m } = this, X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), fx = x - X, fy = y - Y, fz = z - Z, i = X & 255, j = Y & 255, k = Z & 255;
    const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10), w = fz * fz * fz * (fz * (fz * 6 - 15) + 10);
    const G = (a, b, c, dx, dy, dz) => { const g = m[i + a + p[j + b + p[k + c]]]; return GX[g] * dx + GY[g] * dy + GZ[g] * dz; };
    const a = lerp(G(0, 0, 0, fx, fy, fz), G(1, 0, 0, fx - 1, fy, fz), u), b = lerp(G(0, 1, 0, fx, fy - 1, fz), G(1, 1, 0, fx - 1, fy - 1, fz), u);
    const c = lerp(G(0, 0, 1, fx, fy, fz - 1), G(1, 0, 1, fx - 1, fy, fz - 1), u), d = lerp(G(0, 1, 1, fx, fy - 1, fz - 1), G(1, 1, 1, fx - 1, fy - 1, fz - 1), u);
    return lerp(lerp(a, b, v), lerp(c, d, v), w);
  }
  fbm(x, y, o = 4) { let a = 1, f = 1, s = 0, n = 0; while (o--) { s += a * this.n2(x * f, y * f); n += a; a *= .5; f *= 2.03; } return s / n; }
  ridge(x, y, o = 4) { let a = 1, f = 1, s = 0, n = 0; while (o--) { const v = 1 - Math.abs(this.n2(x * f, y * f)); s += a * v * v; n += a; a *= .5; f *= 2.1; } return s / n; }
}
