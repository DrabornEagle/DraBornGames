import * as THREE from 'three';
import type { Biome } from '../forge/props.ts';
import { hex, RGB, mixC, scaleC, lin, clamp, hash3 } from '../core/math.ts';
export const KINDS = ['ground', 'stone', 'wood', 'metal', 'ice', 'glow', 'brickw'] as const;
export type Kind = (typeof KINDS)[number];
export const LAYER = { top: 0, side: 1, body: 2 };
export const WHITE_LAYER = KINDS.length * 3;
const cache = new Map<string, THREE.DataArrayTexture>();
/** Prosedürel piksel dokuları: her tür için üst / kenar / gövde katmanı */
export function tileTexture(b: Biome, n: number, steps: number): THREE.DataArrayTexture {
  const key = `${b.id}|${n}|${steps}`; const c = cache.get(key); if (c) return c;
  const L = KINDS.length * 3 + 1, data = new Uint8Array(n * n * 4 * L); const H = (x: number, y: number, s: number) => hash3(((x % n) + n) % n, ((y % n) + n) % n, s);
  const put = (l: number, x: number, y: number, col: RGB) => { const o = (l * n * n + (n - 1 - y) * n + x) * 4; const q = lin(col.map(v => clamp(steps ? Math.round(v * steps) / steps : v, 0, 1)) as RGB); for (let i = 0; i < 3; i++) data[o + i] = Math.round(Math.pow(q[i], 1 / 2.2) * 255); data[o + 3] = 255; };
  const sc = n / 16; const px = (v: number) => Math.floor(v / sc);
  const ground = (x: number, y: number, base: RGB, s: number) => { const v = H(px(x), px(y), s); let c = scaleC(base, 0.93 + H(x, y, s + 9) * 0.12); if (v > 0.86) c = scaleC(base, 0.78); else if (v < 0.1) c = scaleC(base, 1.16); return c; };
  KINDS.forEach((k, ki) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const X = px(x), Y = px(y); let T: RGB, S: RGB, D: RGB; // y=0 üst satır
    if (k === 'ground') {
      const t = hex(b.top), t2 = hex(b.top2); const v = H(X, Y, 1); T = v > 0.72 ? mixC(t, t2, 0.55) : v < 0.18 ? scaleC(t, 0.84) : scaleC(t, 0.97 + H(x, y, 2) * 0.08);
      const drip = 3 + Math.floor(H(X, 0, 5) * 4); D = ground(x, y, hex(b.body), 3); const bd = ground(x, y, hex(b.side), 4); if (H(X >> 2, Y >> 2, 6) > 0.8) D = mixC(D, hex(b.alt), 0.55);
      S = Y < drip ? (Y === 0 ? mixC(t, t2, 0.8) : Y === drip - 1 ? scaleC(t, 0.72) : scaleC(t, 0.95 + H(X, Y, 7) * 0.12)) : Y === drip ? scaleC(bd, 0.6) : mixC(bd, D, clamp((Y - 5) / 11, 0, 1));
    } else if (k === 'stone' || k === 'brickw') {
      const bb = hex(k === 'stone' ? b.alt : b.side), hi = hex(b.alt2); const row = Math.floor(Y / 8), ox = (X + (row % 2) * 8) % 16; const e = Y % 8 === 7 || ox === 15, l = Y % 8 === 0 || ox === 0; const m = ground(x, y, mixC(bb, hi, 0.25 + 0.2 * H(Math.floor((X + (row % 2) * 8) / 16), row, 11)), 12);
      D = e ? scaleC(bb, 0.55) : l ? mixC(m, hi, 0.45) : m; S = D; const e2 = X === 0 || Y === 0, e3 = X === 15 || Y === 15; T = e3 ? scaleC(bb, 0.7) : e2 ? mixC(hi, [1, 1, 1], 0.2) : ground(x, y, mixC(bb, hi, 0.6), 13);
    } else if (k === 'wood') {
      const w = hex(b.wood); const p = Y % 5 === 4; const g = H(X >> 2, Y, 21); D = p ? scaleC(w, 0.55) : scaleC(w, 0.88 + g * 0.26); if ((X === 1 || X === 14) && Y % 5 === 2) D = scaleC(w, 0.4); S = D; T = p ? scaleC(w, 0.65) : scaleC(w, 1.02 + g * 0.24);
    } else if (k === 'metal') {
      const w = mixC(hex(b.alt), [0.62, 0.68, 0.78], 0.45); const e = X === 0 || Y === 0, e2 = X === 15 || Y === 15, rv = (X === 2 || X === 13) && (Y === 2 || Y === 13); D = rv ? scaleC(w, 1.5) : e ? scaleC(w, 1.3) : e2 ? scaleC(w, 0.55) : scaleC(w, 0.92 + H(X >> 3, Y, 31) * 0.12); S = Y < 4 ? ((X + Y) % 8 < 4 ? hex(0xffc81f) : hex(0x23262f)) : D; T = (X + Y) % 4 === 0 && (X - Y) % 4 === 0 ? scaleC(w, 1.3) : D;
    } else if (k === 'ice') { const w: RGB = [0.5, 0.78, 0.95]; const d = (X + Y * 2) % 11 < 2 && H(X >> 2, Y >> 2, 41) > 0.45; T = d ? [1, 1, 1] : scaleC(w, 0.94 + H(X, Y, 42) * 0.08); D = Y > 13 || X === 0 ? scaleC(w, 0.72) : d ? [0.92, 0.98, 1] : scaleC(w, 0.85); S = D;
    } else { const w = hex(b.glow); const r = Math.max(Math.abs(X - 7.5), Math.abs(Y - 7.5)); D = r > 7 ? scaleC(w, 0.5) : r > 5 ? scaleC(w, 0.85) : mixC(w, [1, 1, 1], 0.45); S = D; T = D; }
    put(ki * 3, x, y, T); put(ki * 3 + 1, x, y, S); put(ki * 3 + 2, x, y, D);
  } });
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) put(WHITE_LAYER, x, y, [1, 1, 1]);
  const t = new THREE.DataArrayTexture(data, n, n, L); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestMipmapLinearFilter; t.generateMipmaps = true; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; cache.set(key, t); return t;
}
