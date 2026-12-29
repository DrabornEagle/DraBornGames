import * as THREE from 'three';
import type { Biome } from '../forge/props.ts';
import type { StyleDef } from './styles.ts';
import { stud, RawMesh, emptyRaw } from '../forge/mesher.ts';
import { hex, lin, RGB, V3, Rng, noise3, clamp, mixC, scaleC, hash3 } from '../core/math.ts';
import { KINDS, Kind, WHITE_LAYER } from './tiles.ts';
import type { Block } from '../game/types.ts';
export type { Block };
interface Out extends RawMesh { tex: number[] }
const colors = (b: Biome, k: Kind): { top: RGB; top2: RGB; side: RGB; body: RGB; e: number } => {
  const c = (n: number) => lin(hex(n));
  switch (k) {
    case 'ground': return { top: c(b.top), top2: c(b.top2), side: c(b.side), body: c(b.body), e: 0 };
    case 'stone': return { top: c(b.alt2), top2: mixC(c(b.alt2), [1, 1, 1], 0.3), side: c(b.alt), body: c(b.alt), e: 0 };
    case 'brickw': return { top: c(b.side), top2: c(b.top2), side: c(b.side), body: c(b.body), e: 0 };
    case 'wood': return { top: scaleC(c(b.wood), 1.25), top2: scaleC(c(b.wood), 1.5), side: c(b.wood), body: scaleC(c(b.wood), 0.7), e: 0 };
    case 'metal': return { top: lin(hex(0xb8c4d8)), top2: lin(hex(0xe4ebf5)), side: lin(hex(0x8592ad)), body: lin(hex(0x59647f)), e: 0 };
    case 'ice': return { top: lin(hex(0x6cc6f0)), top2: lin(hex(0xb4e8ff)), side: lin(hex(0x4aa6e0)), body: lin(hex(0x3a86c8)), e: 0.08 };
    default: return { top: c(b.glow), top2: c(b.glow), side: c(b.glow), body: c(b.glow), e: 0.7 };
  }
};
export class BlockBuilder {
  o: Out; private r: Rng;
  constructor(private st: StyleDef, private b: Biome, seed: number | string) { this.o = { ...emptyRaw(true), tex: [] }; this.r = new Rng(seed); }
  private v(x: number, y: number, z: number, n: V3 | number[], c: RGB, s: number, u: number, v: number, e = 0, g = 0.12, t = WHITE_LAYER) { const o = this.o; o.pos.push(x, y, z); o.nor.push(n[0], n[1], n[2]); o.col.push(c[0] * s, c[1] * s, c[2] * s); o.uv.push(u, v); o.fx.push(e, g); o.tex.push(t); return o.pos.length / 3 - 1; }
  private quad(a: V3, b: V3, c: V3, d: V3, n: V3, col: RGB, sh: number[], uv: number[][], e = 0, g = 0.12, t = WHITE_LAYER) { const i = this.v(...a, n, col, sh[0], uv[0][0], uv[0][1], e, g, t); this.v(...b, n, col, sh[1], uv[1][0], uv[1][1], e, g, t); this.v(...c, n, col, sh[2], uv[2][0], uv[2][1], e, g, t); this.v(...d, n, col, sh[3], uv[3][0], uv[3][1], e, g, t); this.o.idx!.push(i, i + 1, i + 2, i, i + 2, i + 3); }
  private tri(a: V3, b: V3, c: V3, col: RGB, e = 0, g = 0.1) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const l = Math.hypot(n[0], n[1], n[2]) || 1; n[0] /= l; n[1] /= l; n[2] /= l; const i = this.v(...a, n, col, 1, 0, 0, e, g); this.v(...b, n, col, 1, 1, 0, e, g); this.v(...c, n, col, 1, 0, 1, e, g); this.o.idx!.push(i, i + 1, i + 2); }
  /** Basit kutu (dünya birimli uv) */
  cube(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, top: RGB, side: RGB, e = 0, g = 0.12, lay: [number, number] = [WHITE_LAYER, WHITE_LAYER], dark = 0.72, skipBottom = false, us = 1, vs = 1, uo = 0) {
    const U = (a: number) => a * us + uo, V = (a: number) => (a - y1) * vs;
    this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], top, [1, 1, 1, 1], [[x0, -z1], [x1, -z1], [x1, -z0], [x0, -z0]], e, g, lay[0]);
    if (!skipBottom) this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], side, [dark, dark, dark, dark].map(v => v * 0.8), [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], e, g, lay[1]);
    const s = [dark, dark, 1, 1];
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], side, s, [[U(x0), V(y0)], [U(x1), V(y0)], [U(x1), 0], [U(x0), 0]], e, g, lay[1]);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], side, s, [[U(-x1), V(y0)], [U(-x0), V(y0)], [U(-x0), 0], [U(-x1), 0]], e, g, lay[1]);
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], side, s, [[U(-z1), V(y0)], [U(-z0), V(y0)], [U(-z0), 0], [U(-z1), 0]], e, g, lay[1]);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], side, s, [[U(z0), V(y0)], [U(z1), V(y0)], [U(z1), 0], [U(z0), 0]], e, g, lay[1]);
  }
  /** Yuvarlatılmış, gürültülü kutu */
  private round(x: number, y: number, z: number, w: number, h: number, d: number, rad: number, amp: number, step: number, top: RGB, side: RGB, e = 0, g = 0.12, flatTop = true, tilt?: [number, number]) {
    const H = [w / 2, h / 2, d / 2], cy = y - h / 2; rad = Math.min(rad, H[0] * 0.98, H[1] * 0.98, H[2] * 0.98); const I = [H[0] - rad, H[1] - rad, H[2] - rad];
    const line = (a: number) => { const inner = I[a], L: number[] = [-H[a], -H[a] + rad * 0.3, -inner]; const n = Math.max(1, Math.round((inner * 2) / step)); for (let i = 1; i <= n; i++) L.push(-inner + (inner * 2 * i) / n); L.push(H[a] - rad * 0.3, H[a]); return L; };
    const Ls = [line(0), line(1), line(2)]; const o = this.o;
    const face = (a: number, b: number, c: number, s: number) => {
      const A = Ls[a], B = Ls[b]; const base = o.pos.length / 3; const flip = (((b - a + 3) % 3 === 1 ? 1 : -1) * s) < 0;
      for (const vb of B) for (const va of A) {
        const p: V3 = [0, 0, 0]; p[a] = va; p[b] = vb; p[c] = s * H[c]; const q = p.map((v, i) => clamp(v, -I[i], I[i])); const n = [p[0] - q[0], p[1] - q[1], p[2] - q[2]]; const l = Math.hypot(n[0], n[1], n[2]) || 1; n[0] /= l; n[1] /= l; n[2] /= l;
        let px = q[0] + n[0] * rad, py = q[1] + n[1] * rad, pz = q[2] + n[2] * rad; const wx = x + px, wy = cy + py, wz = z + pz;
        if (amp) { const f = flatTop && n[1] > 0.3 ? 0.08 : 1; const k = (noise3(wx * 0.9 + 5, wy * 0.9, wz * 0.9) - 0.45) * amp * f + (noise3(wx * 2.6, wy * 2.6 + 9, wz * 2.6) - 0.5) * amp * 0.4 * f; px += n[0] * k; py += n[1] * k; pz += n[2] * k; }
        const t = clamp(n[1] * 1.5, 0, 1); const ao = 0.66 + 0.34 * clamp((py + H[1]) / Math.max(1.2, h), 0, 1); const c2 = mixC(side, top, t);
        if (tilt) py += px * tilt[0] + pz * tilt[1];
        this.v(x + px, cy + py, z + pz, n, c2, ao, wx, wz + wy, e, g);
      }
      const W = A.length; for (let j = 0; j < B.length - 1; j++) for (let i = 0; i < W - 1; i++) { const p = base + j * W + i; flip ? o.idx!.push(p, p + W, p + 1, p + 1, p + W, p + W + 1) : o.idx!.push(p, p + 1, p + W, p + 1, p + W + 1, p + W); }
    };
    face(0, 1, 2, 1); face(0, 1, 2, -1); face(2, 0, 1, 1); face(2, 0, 1, -1); face(1, 2, 0, 1); face(1, 2, 0, -1);
  }
  private edges(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, t: number, c: RGB, e: number, g: number, jit = 0) {
    const r = this.r; const seg = (a: V3, b: V3) => { const n = jit ? Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 1.6)) : 1; let p = a; const ext = jit ? 0.12 : 0; const dir = [b[0] - a[0], b[1] - a[1], b[2] - a[2]].map(v => Math.sign(v) * ext); p = [a[0] - dir[0], a[1] - dir[1], a[2] - dir[2]]; const B: V3 = [b[0] + dir[0], b[1] + dir[1], b[2] + dir[2]];
      for (let i = 1; i <= n; i++) { const f = i / n; const q: V3 = [p[0] + 0, 0, 0]; const j = () => (i < n ? r.range(-jit, jit) : 0); q[0] = a[0] + (B[0] - a[0]) * f + j(); q[1] = a[1] + (B[1] - a[1]) * f + j(); q[2] = a[2] + (B[2] - a[2]) * f + j(); this.beam(p, q, t * (jit ? r.range(0.7, 1.35) : 1), c, e, g); p = q; } };
    const X = [x0, x1], Y = [y0, y1], Z = [z0, z1];
    for (const y of Y) { for (const z of Z) seg([x0, y, z], [x1, y, z]); for (const x of X) seg([x, y, z0], [x, y, z1]); }
    for (const x of X) for (const z of Z) seg([x, y0, z], [x, y1, z]);
  }
  /** start'tan sonraki köşeleri (cx,cz) çevresinde döndürüp taşı: kule bükümü */
  bend(start: number, cx: number, cz: number, nx: number, nz: number, a: number) { const o = this.o, c = Math.cos(a), s = Math.sin(a); for (let i = start; i < o.pos.length; i += 3) { const x = o.pos[i] - cx, z = o.pos[i + 2] - cz; o.pos[i] = nx + x * c + z * s; o.pos[i + 2] = nz - x * s + z * c; const a1 = o.nor[i], b1 = o.nor[i + 2]; o.nor[i] = a1 * c + b1 * s; o.nor[i + 2] = -a1 * s + b1 * c; } }
  beam(a: V3, b: V3, t: number, c: RGB, e: number, g: number) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dy, dz); if (l < 1e-5) return; const D = [dx / l, dy / l, dz / l]; const up = Math.abs(D[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]; const u = [D[1] * up[2] - D[2] * up[1], D[2] * up[0] - D[0] * up[2], D[0] * up[1] - D[1] * up[0]]; const ul = Math.hypot(u[0], u[1], u[2]); u.forEach((_, i) => (u[i] /= ul)); const w = [u[1] * D[2] - u[2] * D[1], u[2] * D[0] - u[0] * D[2], u[0] * D[1] - u[1] * D[0]];
    const P = (p: V3, i: number, j: number): V3 => [p[0] + (u[0] * i + w[0] * j) * t, p[1] + (u[1] * i + w[1] * j) * t, p[2] + (u[2] * i + w[2] * j) * t]; const C = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) { const [p, q] = [C[i], C[(i + 1) % 4]]; const n: V3 = [0, 0, 0]; const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; for (let k = 0; k < 3; k++) n[k] = u[k] * m[0] + w[k] * m[1]; this.quad(P(a, p[0], p[1]), P(b, p[0], p[1]), P(b, q[0], q[1]), P(a, q[0], q[1]), n, c, [1, 1, 1, 1], [[0, 0], [1, 0], [1, 1], [0, 1]], e, g); this.o.idx!.push(...this.o.idx!.splice(-6).reverse()); }
  }
  add(q: Block) {
    const st = this.st, r = this.r, { x, y, z, w, h, d, k } = q; const C = colors(this.b, k); const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, y0 = y - h; const ki = KINDS.indexOf(k) * 3; const gl = k === 'metal' || k === 'ice' ? 0.75 : 0.1;
    switch (st.block) {
      case 'tile': {
        const e = C.e, S: RGB = [1, 1, 1]; const cut = Math.max(y0, y - 1);
        this.cube(x0, cut, z0, x1, y, z1, S, S, e, 0.1, [ki, ki + 1], cut > y0 ? 0.94 : 0.8, cut > y0); if (cut > y0) this.cube(x0, y0, z0, x1, cut, z1, S, S, e, 0.1, [ki + 2, ki + 2], 0.6);
        if (q.isle && !q.bare) this.steps(q, (a, b2, c, d2, e2, f) => this.cube(a, b2, c, d2, e2, f, S, S, 0, 0.1, [ki + 2, ki + 2], 0.6));
        break; }
      case 'cell': {
        const s = st.den >= 6 ? 0.25 : 0.5; const lip = k === 'ground' ? s : 0;
        if (lip) { this.cube(x0, y - lip, z0, x1, y, z1, C.top, C.top, C.e, gl, undefined, 0.92, true); this.cube(x0, y0, z0, x1, y - lip, z1, C.side, C.body, C.e, gl, undefined, 0.62);
          const drip = (a: number, len: number, side: number) => { const t = 0.03; if (side === 0) this.quad([a, y - lip - len, z1 + t], [a + s, y - lip - len, z1 + t], [a + s, y - lip, z1 + t], [a, y - lip, z1 + t], [0, 0, 1], C.top, [0.82, 0.82, 0.95, 0.95], [[a, -lip - len], [a + s, -lip - len], [a + s, -lip], [a, -lip]]); else if (side === 1) this.quad([x1 + t, y - lip - len, a + s], [x1 + t, y - lip - len, a], [x1 + t, y - lip, a], [x1 + t, y - lip, a + s], [1, 0, 0], C.top, [0.82, 0.82, 0.95, 0.95], [[-a - s, -lip - len], [-a, -lip - len], [-a, -lip], [-a - s, -lip]]); else this.quad([x0 - t, y - lip - len, a], [x0 - t, y - lip - len, a + s], [x0 - t, y - lip, a + s], [x0 - t, y - lip, a], [-1, 0, 0], C.top, [0.82, 0.82, 0.95, 0.95], [[a, -lip - len], [a + s, -lip - len], [a + s, -lip], [a, -lip]]); };
          if (h > 0.8) { for (let a = x0; a < x1 - 0.01; a += s) if (r.chance(0.55)) drip(a, s * r.int(1, 2), 0); for (let a = z0; a < z1 - 0.01; a += s) { if (r.chance(0.5)) drip(a, s * r.int(1, 2), 1); if (r.chance(0.5)) drip(a, s * r.int(1, 2), 2); } }
          if (!q.bare) { const n = Math.min(60, Math.round(w * d * (s < 0.4 ? 1.6 : 0.7))); const u = s < 0.4 ? 0.125 : 0.25; for (let i = 0; i < n; i++) { const a = Math.floor(r.range(x0, x1 - u) / u) * u, c = Math.floor(r.range(z0, z1 - u) / u) * u, hh = u * (r.chance(0.3) ? 1 : 0.5); this.cube(a, y, c, a + u, y + hh, c + u, C.top2, C.top, 0, 0.1, undefined, 0.8, true); } }
        } else this.cube(x0, y0, z0, x1, y, z1, C.top, C.side, C.e, gl, undefined, 0.7);
        if (q.isle && !q.bare) this.steps(q, (a, b2, c, d2, e2, f) => this.cube(a, b2, c, d2, e2, f, C.body, C.body, 0, 0.1, undefined, 0.6)); break; }
      case 'brick': {
        const S = k === 'ground' ? [C.side, C.body] : [C.side, C.side]; const rh = 0.5; let yy = y, i = 0; while (yy > y0 + 0.01) { const b0 = Math.max(y0, yy - rh); const col = i === 0 ? C.top : S[i % 2]; this.cube(x0, b0, z0, x1, yy, z1, col, col, C.e, 0.55, undefined, 0.92, b0 > y0 + 0.01, 0.5, 1 / rh, (i % 2) * 0.5); yy = b0; i++; }
        const put = (a: number, b2: number, c: number, n: V3, cc: number[], s: number, u: number, v: number, e: number, g: number) => { this.v(a, b2, c, n, cc as RGB, s, u, v, e, g); }; const nx = Math.max(1, Math.round(w)), nz = Math.max(1, Math.round(d)); const seg = w * d > 60 ? 6 : 10; for (let a = 0; a < nx; a++) for (let c = 0; c < nz; c++) { const v = 0.94 + hash3(a + x0, c + z0, 3) * 0.12; stud(x0 + ((a + 0.5) * w) / nx, y - 0.005, z0 + ((c + 0.5) * d) / nz, Math.min(w / nx, d / nz), scaleC(C.top, v), C.e, put, this.o, seg); }
        if (q.isle && !q.bare) this.steps(q, (a, b2, c, d2, e2, f) => this.cube(a, b2, c, d2, e2, f, C.body, C.body, 0, 0.55, undefined, 0.6, false, 0.5, 2)); break; }
      case 'round': {
        const id = st.id; const amp = id === 'clay' ? 0.2 : id === 'iso' ? 0 : 0.42; const rad = id === 'clay' ? 0.3 : id === 'iso' ? 0.16 : 0.24; const step = id === 'iso' ? 2.5 : 0.8;
        if (k === 'ground' && h > 0.7) {
          this.round(x, y - 0.18, z, w - 0.1, h - 0.18, d - 0.1, rad, amp, step, C.side, C.body, 0, 0.1, false); if (q.isle && !q.bare) { const D = Math.min(w, d); let ww = w * 0.78, dd = d * 0.78, yy = y0 + 0.3; for (let i = 0; i < 2 + (D > 5 ? 1 : 0); i++) { const hh = 1.3 + D * 0.16; this.round(x + r.range(-0.4, 0.4), yy, z + r.range(-0.3, 0.3), ww, hh, dd, 0.5, amp * 1.6, step, C.body, scaleC(C.body, 0.8), 0, 0.1, false); yy -= hh * 0.7; ww *= 0.62; dd *= 0.62; } }
          this.round(x, y, z, w + 0.16, 0.42, d + 0.16, 0.19, id === 'iso' ? 0 : 0.1, id === 'iso' ? 2.5 : 0.7, C.top, mixC(C.top, C.side, 0.12), 0, 0.08);
          const n = Math.round((w + d) * 0.9); for (let i = 0; i < n; i++) { const s = r.next() * (w * 2 + d * 2); const l = r.range(0.25, 0.85), ww = r.range(0.3, 0.62); let px: number, pz: number; if (s < w) { px = x0 + s; pz = z1; } else if (s < w * 2) { px = x0 + s - w; pz = z0; } else if (s < w * 2 + d) { px = x1; pz = z0 + s - w * 2; } else { px = x0; pz = z0 + s - w * 2 - d; } px = clamp(px, x0 + ww / 2, x1 - ww / 2); pz = clamp(pz, z0 + ww / 2, z1 - ww / 2); if (s < w) pz = z1; else if (s < 2 * w) pz = z0; else if (s < 2 * w + d) px = x1; else px = x0; this.round(px, y - 0.14, pz, ww, l, ww * 0.55 + 0.1, 0.16, 0, 3, C.top, mixC(C.top, C.side, 0.15), 0, 0.08); }
          if (!q.bare && id !== 'clay') this.blades(x0, x1, z0, z1, y, id === 'iso' ? 0.5 : 1.7, C.top2, C.top);
        } else this.round(x, y, z, w, h, d, Math.min(rad, h * 0.42), k === 'metal' || k === 'ice' || k === 'glow' ? 0 : amp * 0.4, step, C.top, C.side, C.e, gl);
        break; }
      case 'poly': case 'fold': this.poly(q, C, st.block === 'fold'); break;
      case 'wire': {
        const i = 0.03; const tc = k === 'ground' ? C.top : C.top; this.cube(x0 + i, y0 + i, z0 + i, x1 - i, y - i, z1 - i, tc, C.side, C.e * 0.35, 0, undefined, 0.8); this.edges(x0, y0, z0, x1, y, z1, 0.045, tc, 0, 1); if (h > 1.4) this.edges(x0, y - 0.35, z0, x1, y - 0.35, z1, 0.02, C.side, 0, 1); break; }
      case 'sketch': {
        const K: RGB = [0.012, 0.013, 0.02]; const lip = k === 'ground' ? 0.35 : 0; if (lip) { this.cube(x0, y - lip, z0, x1, y, z1, C.top, C.top2, 0, 0, undefined, 0.98, true); this.cube(x0, y0, z0, x1, y - lip, z1, C.side, C.body, 0, 0, undefined, 0.92); this.edges(x0, y - lip, z0, x1, y, z1, 0.03, K, 0, 0, 0.035); } else this.cube(x0, y0, z0, x1, y, z1, C.top, C.side, C.e, 0, undefined, 0.94); this.edges(x0, y0, z0, x1, y, z1, 0.042, K, 0, 0, 0.05);
        if (lip && !q.bare) for (let i = 0; i < w * d * 0.35; i++) { const a = r.range(x0 + 0.2, x1 - 0.2), c = r.range(z0 + 0.2, z1 - 0.2); for (let j = -1; j <= 1; j++) this.beam([a + j * 0.08, y, c], [a + j * 0.2, y + r.range(0.18, 0.38), c], 0.02, K, 0, 0); } break; }
    }
    if ((st.block === 'tile') && k === 'ground' && !q.bare && st.den >= 16) this.tufts(x0, x1, z0, z1, y, C);
  }
  private steps(q: Block, f: (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => void) { const r = this.r; let { w, d } = q; let y = q.y - q.h; const n = Math.min(4, 1 + Math.floor(Math.min(w, d) / 2.2)); for (let i = 0; i < n; i++) { w = Math.max(1, Math.round(w * 0.72)); d = Math.max(1, Math.round(d * 0.74)); const h = r.int(1, 2); const x = Math.round((q.x + r.range(-0.6, 0.6) - w / 2) * 2) / 2, z = Math.round((q.z + r.range(-0.5, 0.5) - d / 2) * 2) / 2; f(x, y - h, z, x + w, y, z + d); y -= h; } }
  /** Taş, buz ve gece bölgelerinde ot olmaz: gri otlar yer dikeni gibi görünüyordu */ private get otsuz() { return ['castle', 'cave', 'core', 'crystal', 'nightcity', 'bloodmoon', 'dusk', 'neon', 'factory', 'furnace'].includes(this.b.id); }
  private tufts(x0: number, x1: number, z0: number, z1: number, y: number, C: ReturnType<typeof colors>) { if (this.otsuz) return; const r = this.r, u = 1 / 8; const n = Math.min(40, (x1 - x0) * (z1 - z0) * 0.5); for (let i = 0; i < n; i++) { const a = Math.floor(r.range(x0, x1 - u) / u) * u, c = Math.floor(r.range(z0, z1 - u) / u) * u; const e = r.chance(0.12); const col = e ? lin(hex(r.chance(0.5) ? this.b.accent : this.b.glow)) : C.top2; const h = e ? u * 3 : u * r.int(1, 3); this.cube(a, y, c, a + u, y + h, c + u, e ? col : C.top2, C.top, 0, 0.1, undefined, 0.8, true); if (e) this.cube(a - u, y + h, c - u, a + u * 2, y + h + u, c + u * 2, col, col, 0.1, 0.1, undefined, 0.85); } }
  private blades(x0: number, x1: number, z0: number, z1: number, y: number, den: number, c1: RGB, c2: RGB) { if (this.otsuz) return; const r = this.r; const n = Math.min(160, (x1 - x0) * (z1 - z0) * den); for (let i = 0; i < n; i++) { const a = r.range(x0 + 0.05, x1 - 0.05), c = r.range(z0 + 0.05, z1 - 0.05), t = r.next() * 6.28, w = r.range(0.03, 0.06), h = r.range(0.14, 0.42); const dx = Math.cos(t) * w, dz = Math.sin(t) * w, bx = r.range(-0.12, 0.12), bz = r.range(-0.12, 0.12); const col = mixC(c2, c1, r.next()); const n1: V3 = [bx, 1, bz]; for (const s of [1, -1]) { const i0 = this.v(a - dx * s, y - 0.03, c - dz * s, n1, col, 0.7, 0, 0); this.v(a + dx * s, y - 0.03, c + dz * s, n1, col, 0.7, 1, 0); this.v(a + bx, y + h, c + bz, n1, col, 1.15, 0.5, 1); this.o.idx!.push(i0, i0 + 1, i0 + 2); } } }
  private poly(q: Block, C: ReturnType<typeof colors>, fold: boolean) {
    const r = this.r, { x, y, z, w, h, d, k } = q; const nx = Math.max(2, Math.round(w / (fold ? 1.4 : 1.25))), nz = Math.max(2, Math.round(d / (fold ? 1.4 : 1.25))); const X0 = x - w / 2, Z0 = z - d / 2; const P: V3[][] = [];
    const flat = k !== 'ground'; const J = flat ? 0 : fold ? 0 : 0.22; for (let j = 0; j <= nz; j++) { P.push([]); for (let i = 0; i <= nx; i++) { const ed = i === 0 || j === 0 || i === nx || j === nz; P[j].push([X0 + (w * i) / nx + (ed && (i === 0 || i === nx) ? (flat ? 0 : r.range(0, 0.1) * (i ? 1 : -1)) : r.range(-J, J) * (w / nx)), y - (ed ? (flat ? 0 : 0.03) : 0) + (flat || ed ? 0 : fold ? ((i + j) % 2 ? 0.05 : -0.03) : r.range(-0.05, 0.05)), Z0 + (d * j) / nz + (ed && (j === 0 || j === nz) ? (flat ? 0 : r.range(0, 0.1) * (j ? 1 : -1)) : r.range(-J, J) * (d / nz))]); } }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = P[j][i], b = P[j][i + 1], c = P[j + 1][i + 1], e = P[j + 1][i]; const c1 = mixC(C.top, C.top2, r.next() * (fold ? 0.25 : 0.5)), c2 = fold ? scaleC(c1, 0.9) : mixC(C.top, C.top2, r.next() * 0.5); if ((i + j) % 2) { this.tri(a, e, b, c1, C.e); this.tri(b, e, c, c2, C.e); } else { this.tri(a, e, c, c1, C.e); this.tri(a, c, b, c2, C.e); } }
    const ring: V3[] = []; for (let i = 0; i <= nx; i++) ring.push(P[nz][i]); for (let j = nz - 1; j >= 0; j--) ring.push(P[j][nx]); for (let i = nx - 1; i >= 0; i--) ring.push(P[0][i]); for (let j = 1; j < nz; j++) ring.push(P[j][0]);
    const lv: { y: number; s: number; c: RGB }[] = []; const lip = Math.min(0.4, h * 0.3); if (k === 'ground') { lv.push({ y: y - lip, s: 1.0, c: C.top }); } lv.push({ y: y - h * (q.isle ? 0.85 : 1), s: q.isle ? 0.93 : 1, c: C.side }); if (q.isle && !q.bare) { const D = Math.min(w, d); lv.push({ y: y - h - D * 0.28, s: 0.66, c: C.body }, { y: y - h - D * 0.62 - 0.4, s: 0.26, c: C.body }); }
    let prev = ring; lv.forEach((L, li) => { const cur = ring.map((p, i): V3 => { const jy = li === 0 && k === 'ground' ? (fold ? (i % 2) * -0.18 : r.range(-0.22, 0.05)) : q.isle ? r.range(-0.25, 0.25) : 0; const s = L.s * (flat || li === 0 ? 1 : 1 + r.range(-0.06, 0.05)) * (fold && li > 0 && i % 2 ? 0.93 : 1); return [x + (p[0] - x) * s, L.y + jy, z + (p[2] - z) * s]; }); for (let i = 0; i < ring.length; i++) { const n = (i + 1) % ring.length; const s1 = r.range(0.9, 1.06), s2 = fold ? s1 * (i % 2 ? 0.86 : 1.05) : r.range(0.86, 1.02); this.tri(prev[i], cur[i], prev[n], scaleC(L.c, s1), C.e); this.tri(prev[n], cur[i], cur[n], scaleC(L.c, s2), C.e); } prev = cur; });
    const last = lv[lv.length - 1]; const tip: V3 = [x, last.y - (q.isle && !q.bare ? 0.7 : 0), z]; for (let i = 0; i < prev.length; i++) this.tri(prev[i], tip, prev[(i + 1) % prev.length], scaleC(C.body, 0.8), C.e);
    if (k === 'ground' && !q.bare && !this.otsuz) { const n = w * d * 0.5; for (let i = 0; i < n; i++) { const a = r.range(X0 + 0.2, X0 + w - 0.2), c = r.range(Z0 + 0.2, Z0 + d - 0.2), hh = r.range(0.15, 0.38), t = r.next() * 6.28; const dx = Math.cos(t) * 0.07, dz = Math.sin(t) * 0.07; for (const s of [1, -1]) this.tri([a - dx * s, y - 0.03, c - dz * s], [a + dx * s, y - 0.03, c + dz * s], [a + dz, y + hh, c + dx], C.top2); } }
  }
  geometry(): THREE.BufferGeometry | null {
    const o = this.o; if (!o.pos.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(o.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(o.nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(o.col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(o.uv, 2)); g.setAttribute('fx', new THREE.Float32BufferAttribute(o.fx, 2)); g.setAttribute('tex', new THREE.Float32BufferAttribute(o.tex, 1)); g.setIndex(o.idx!); g.computeBoundingSphere(); g.computeBoundingBox(); return g;
  }
}
