// 3x3 chunk komşuluğundan ışık + AO + greedy mesh üretir (worker içinde çalışır)
import { BLOCKS, OPAQUE, LIGHT, FILTER, FULLCUBE, PASS, CS, CH, ID, boxesOf, texId } from './blocks.js';
const W = 48, A = W * W, SZ = A * CH;
const vox = new Uint16Array(SZ), sky = new Uint8Array(SZ), blk = new Uint8Array(SZ), q = new Int32Array(SZ), low = new Int16Array(A);
const WATER = ID.water, LAVA = ID.lava;

export function light(chunks) {
  let top = 1;
  for (let cz = 0; cz < 3; cz++) for (let cx = 0; cx < 3; cx++) {
    const D = chunks[cz * 3 + cx];
    for (let y = 0; y < CH; y++) for (let z = 0; z < 16; z++) {
      const s = (y << 8) | (z << 4), d = y * A + (cz * 16 + z) * W + cx * 16;
      if (!D) { for (let x = 0; x < 16; x++) vox[d + x] = 0; continue; }
      for (let x = 0; x < 16; x++) { const v = D[s + x]; vox[d + x] = v; if (v && y > top) top = y; }
    }
  }
  top = Math.min(CH - 1, top + 1);
  sky.fill(15, (top + 1) * A); sky.fill(0, 0, (top + 1) * A); blk.fill(0);
  let qh = 0, qt = 0;
  for (let i = 0; i < A; i++) {
    let l = 15, y = top;
    for (; y >= 0; y--) { const f = FILTER[vox[y * A + i] & 1023]; if (f > 1) break; sky[y * A + i] = 15; }
    low[i] = y + 1;
    for (; y >= 0 && l > 0; y--) { const k = y * A + i, f = FILTER[vox[k] & 1023]; if (f >= 15) break; l -= f > 1 ? f - 1 : 1; if (l <= 0) break; sky[k] = l; q[qt++] = k; }
  }
  for (let z = 1; z < W - 1; z++) for (let x = 1; x < W - 1; x++) {
    const i = z * W + x, m = Math.max(low[i - 1], low[i + 1], low[i - W], low[i + W]);
    for (let y = low[i]; y < m; y++) q[qt++] = y * A + i;
  }
  const spread = L => {
    while (qh !== qt) {
      const k = q[qh++]; if (qh === SZ) qh = 0; const l = L[k]; if (l < 2) continue;
      const y = (k / A) | 0, r = k - y * A, z = (r / W) | 0, x = r - z * W;
      if (x > 0) go(L, k - 1, l); if (x < W - 1) go(L, k + 1, l); if (z > 0) go(L, k - W, l); if (z < W - 1) go(L, k + W, l); if (y > 0) go(L, k - A, l); if (y < CH - 1) go(L, k + A, l);
    }
  };
  const go = (L, n, l) => { const f = FILTER[vox[n] & 1023]; if (f >= 15) return; const nl = l - f; if (nl > L[n]) { L[n] = nl; q[qt++] = n; if (qt === SZ) qt = 0; } };
  spread(sky); qh = qt = 0;
  for (let k = 0, e = (top + 1) * A; k < e; k++) { const l = LIGHT[vox[k] & 1023]; if (l) { blk[k] = l; q[qt++] = k; } }
  spread(blk);
  return top;
}

class Buf {
  constructor() { this.cap = 4096; this.n = 0; this.p = new Int16Array(this.cap * 4); this.u = new Uint16Array(this.cap * 2); this.d = new Uint8Array(this.cap * 4); }
  grow() { this.cap *= 2; const g = (o, T, k) => { const a = new T(this.cap * k); a.set(o); return a; }; this.p = g(this.p, Int16Array, 4); this.u = g(this.u, Uint16Array, 2); this.d = g(this.d, Uint8Array, 4); }
  v(x, y, z, n, u, v, tex, ao, s, b) { if (this.n >= this.cap) this.grow(); const i = this.n++, k = i * 4; const { p, d } = this; p[k] = x; p[k + 1] = y; p[k + 2] = z; p[k + 3] = n; this.u[i * 2] = u; this.u[i * 2 + 1] = v; d[k] = tex; d[k + 1] = ao; d[k + 2] = s; d[k + 3] = b; }
  out() { return this.n ? { p: this.p.slice(0, this.n * 4), u: this.u.slice(0, this.n * 2), d: this.d.slice(0, this.n * 4), n: this.n } : null; }
}
// yön: [eksen, işaret, u ekseni, v ekseni]
const F = [[0, 1, 2, 1], [0, -1, 2, 1], [1, 1, 0, 2], [1, -1, 0, 2], [2, 1, 0, 1], [2, -1, 0, 1]];
const ST = [1, A, W];
const AO = [90, 150, 205, 255];

export function mesh(chunks) {
  const top = light(chunks), out = [new Buf(), new Buf(), new Buf()], base = 16 * W + 16;
  const at = (x, y, z) => base + y * A + z * W + x;
  const maskKey = new Int32Array(16 * CH), maskV = new Uint16Array(16 * CH);
  const c = [0, 0, 0], ao = [0, 0, 0, 0], sl = [0, 0, 0, 0], bl = [0, 0, 0, 0];
  for (let f = 0; f < 6; f++) {
    const [ax, sg, ua, va] = F[f], step = ST[ax] * sg, du = ST[ua], dv = ST[va], nu = 16, nv = va === 1 ? top + 1 : 16, nd = ax === 1 ? top + 1 : 16;
    for (let d = 0; d < nd; d++) {
      let any = false;
      for (let v = 0; v < nv; v++) for (let u = 0; u < nu; u++) {
        c[ax] = d; c[ua] = u; c[va] = v; const m = v * nu + u; maskKey[m] = 0;
        const k = at(c[0], c[1], c[2]), w = vox[k], id = w & 1023; if (!id || !FULLCUBE[id]) continue;
        if (c[1] === 0 && f === 3) continue;
        const nk = k + step, ni = c[1] === CH - 1 && f === 2 ? 0 : vox[nk] & 1023; if (OPAQUE[ni] || (ni === id && BLOCKS[id].selfCull && !BLOCKS[id].wave)) continue;
        // köşe AO + ışık
        let uni = true;
        for (let q2 = 0; q2 < 4; q2++) {
          const su = q2 & 1 ? du : -du, sv = q2 & 2 ? dv : -dv, a = nk + su, b = nk + sv, e = a + sv;
          const oa = OPAQUE[vox[a] & 1023], ob = OPAQUE[vox[b] & 1023], oe = OPAQUE[vox[e] & 1023];
          ao[q2] = oa && ob ? 0 : 3 - oa - ob - oe;
          let s = sky[nk], t = blk[nk], n = 1; if (!oa) { s += sky[a]; t += blk[a]; n++; } if (!ob) { s += sky[b]; t += blk[b]; n++; } if (!oe && !(oa && ob)) { s += sky[e]; t += blk[e]; n++; }
          sl[q2] = (s * 17 / n) | 0; bl[q2] = (t * 17 / n) | 0;
          if (q2 && (ao[q2] !== ao[0] || sl[q2] !== sl[0] || bl[q2] !== bl[0])) uni = false;
        }
        const B = BLOCKS[id], tex = B.front >= 0 && f === [0, 1, 4, 5][w >> 10 & 3] ? B.front : B.tex[f], fl = B.wave ? 8 : 0;
        if (uni) { maskKey[m] = 1 + (tex | (ao[0] << 8) | ((sl[0] >> 2) << 10) | ((bl[0] >> 2) << 16) | (PASS[id] << 22) | (fl ? 1 << 24 : 0)); maskV[m] = 1; any = true; }
        else quad(out[PASS[id]], f, d, u, v, 1, 1, tex, fl, ao, sl, bl);
      }
      if (!any) continue;
      for (let v = 0; v < nv; v++) for (let u = 0; u < nu;) {
        const m = v * nu + u, key = maskKey[m]; if (!key) { u++; continue; }
        let w = 1, h = 1; while (u + w < nu && maskKey[m + w] === key) w++;
        out2: while (v + h < nv && h < 32) { for (let i = 0; i < w; i++) if (maskKey[m + h * nu + i] !== key) break out2; h++; }
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) maskKey[m + j * nu + i] = 0;
        const K = key - 1, a = (K >> 8) & 3, s = Math.min(255, ((K >> 10) & 63) << 2 | 3), b = ((K >> 16) & 63) << 2;
        ao.fill(a); sl.fill(s); bl.fill(b); quad(out[(K >> 22) & 3], f, d, u, v, w, h, K & 255, (K >> 24) & 1 ? 8 : 0, ao, sl, bl); u += w;
      }
    }
  }
  // özel şekiller
  for (let y = 0; y <= top; y++) for (let z = 0; z < 16; z++) for (let x = 0; x < 16; x++) {
    const k = at(x, y, z), w = vox[k], id = w & 1023; if (!id || FULLCUBE[id]) continue;
    const b = BLOCKS[id], m = w >> 10, o = out[b.pass], s = sky[k] * 17, l = blk[k] * 17;
    switch (b.shape) {
      case 'liquid': liquid(o, k, x, y, z, w); break;
      case 'cross': cross(o, x, y, z, b.tex[0], s, l, b.wave ? 8 : 0); break;
      case 'crop': for (const t of [4, 12]) { plane(o, x, y, z, t, 0, 16, b.tex[0], s, l); plane(o, x, y, z, t, 1, 16, b.tex[0], s, l); } break;
      case 'torch': torch(o, x, y, z, m, b.tex[0], s, l); break;
      case 'fence': { box(o, k, x, y, z, 6, 0, 6, 10, 16, 10, b, s, l); const cn = i => { const e = vox[i] & 1023; return e === id || OPAQUE[e]; }; for (const [i, X0, Z0, X1, Z1] of [[k + 1, 10, 7, 16, 9], [k - 1, 0, 7, 6, 9], [k + W, 7, 10, 9, 16], [k - W, 7, 0, 9, 6]]) if (cn(i)) for (const Y of [6, 12]) box(o, k, x, y, z, X0, Y, Z0, X1, Y + 3, Z1, b, s, l); break; }
      case 'anvil': box(o, k, x, y, z, 2, 0, 2, 14, 4, 14, b, s, l); box(o, k, x, y, z, 5, 4, 4, 11, 9, 12, b, s, l); box(o, k, x, y, z, 1, 9, 3, 15, 15, 13, b, s, l); break;
      case 'banner': { box(o, k, x, y, z, 7, 0, 7, 9, 32, 9, { tex: Array(6).fill(texId('oak_log')) }, s, l); const t = b.tex[0]; for (const [zz, n, a, e] of [[9.2, 4, 1, 15], [6.8, 5, 15, 1]]) { const p = (X, Y, u, v) => o.v(x * 16 + X, y * 16 + Y, z * 16 + zz, n, u, v, t, 255, s, l); p(a, 6, 0, 0); p(e, 6, 16, 0); p(e, 30, 16, 16); p(a, 30, 0, 16); } break; }
      default: for (const B of boxesOf(w)) box(o, k, x, y, z, B[0], B[1], B[2], B[3], B[4], B[5], b, s, l, m);
    }
  }
  // merkez chunk ışığı (varlıklar için)
  const L = new Uint8Array(CS * CS * CH);
  for (let y = 0; y < CH; y++) for (let z = 0; z < 16; z++) for (let x = 0; x < 16; x++) { const k = at(x, y, z); L[(y << 8) | (z << 4) | x] = (sky[k] << 4) | blk[k]; }
  return { g: out.map(b => b.out()), L };
}
const C = [0, 0, 0];
function quad(o, f, d, u, v, w, h, tex, fl, ao, sl, bl) {
  const [ax, sg, ua, va] = F[f], n = f | fl, D = (d + (sg > 0 ? 1 : 0)) * 16;
  const put = (q) => { C[ax] = D; C[ua] = (u + (q & 1 ? w : 0)) * 16; C[va] = (v + (q & 2 ? h : 0)) * 16; o.v(C[0], C[1], C[2], n, C[ua], C[va], tex, AO[ao[q]], sl[q], bl[q]); };
  // sarım yönü: dışarı bakan yüz CCW
  const flip = ao[0] + ao[3] + (sl[0] + sl[3]) / 170 < ao[1] + ao[2] + (sl[1] + sl[2]) / 170;
  const ord = (f === 1 || f === 3 || f === 4) ? [0, 1, 3, 2] : [0, 2, 3, 1];
  if (flip) { put(ord[1]); put(ord[2]); put(ord[3]); put(ord[0]); } else { put(ord[0]); put(ord[1]); put(ord[2]); put(ord[3]); }
}
function box(o, k, x, y, z, x0, y0, z0, x1, y1, z1, b, s, l, m = 0) {
  const X = x * 16, Y = y * 16, Z = z * 16, T = i => b.front >= 0 && i === [0, 1, 4, 5][m & 3] ? b.front : b.tex[i];
  const lit = (d, e) => { const n = k + d; if (!e || OPAQUE[vox[n] & 1023]) return [s, l]; return [Math.max(s, sky[n] * 17), Math.max(l, blk[n] * 17)]; };
  const hid = (d, e) => e && OPAQUE[vox[k + d] & 1023];
  const Q = (n, d, e, a) => { if (hid(d, e)) return; const [S, L2] = lit(d, e), t = T(n), sh = n === 3 ? 170 : 245; for (const [px, py, pz, u, v] of a) o.v(X + px, Y + py, Z + pz, n, u, v, t, sh, S, L2); };
  Q(0, 1, x1 === 16, [[x1, y0, z1, 16 - z1, y0], [x1, y0, z0, 16 - z0, y0], [x1, y1, z0, 16 - z0, y1], [x1, y1, z1, 16 - z1, y1]]);
  Q(1, -1, x0 === 0, [[x0, y0, z0, z0, y0], [x0, y0, z1, z1, y0], [x0, y1, z1, z1, y1], [x0, y1, z0, z0, y1]]);
  Q(2, A, y1 === 16, [[x0, y1, z1, x0, z1], [x1, y1, z1, x1, z1], [x1, y1, z0, x1, z0], [x0, y1, z0, x0, z0]]);
  Q(3, -A, y0 === 0, [[x0, y0, z0, x0, z0], [x1, y0, z0, x1, z0], [x1, y0, z1, x1, z1], [x0, y0, z1, x0, z1]]);
  Q(4, W, z1 === 16, [[x0, y0, z1, x0, y0], [x1, y0, z1, x1, y0], [x1, y1, z1, x1, y1], [x0, y1, z1, x0, y1]]);
  Q(5, -W, z0 === 0, [[x1, y0, z0, 16 - x1, y0], [x0, y0, z0, 16 - x0, y0], [x0, y1, z0, 16 - x0, y1], [x1, y1, z0, 16 - x1, y1]]);
}
function cross(o, x, y, z, t, s, l, fl) {
  const j = ((x * 7 + z * 13 + y) & 3) - 1.5, X = x * 16 + j, Y = y * 16, Z = z * 16 - j, n = 6 | fl;
  for (const [a, b, c, d] of [[1, 1, 15, 15], [15, 1, 1, 15]]) for (const r of [0, 1]) {
    const [x0, z0, x1, z1] = r ? [c, d, a, b] : [a, b, c, d];
    o.v(X + x0, Y, Z + z0, n & 7, 0, 0, t, 200, s, l); o.v(X + x1, Y, Z + z1, n & 7, 16, 0, t, 200, s, l); o.v(X + x1, Y + 16, Z + z1, n, 16, 16, t, 255, s, l); o.v(X + x0, Y + 16, Z + z0, n, 0, 16, t, 255, s, l);
  }
}
function plane(o, x, y, z, t, ax, h, tex, s, l) {
  const X = x * 16, Y = y * 16, Z = z * 16; for (const r of [0, 1]) { const a = r ? 16 : 0, b = 16 - a; const P = ax ? [[t, a], [t, b]] : [[a, t], [b, t]]; o.v(X + P[0][0], Y - 1, Z + P[0][1], 6, 0, 0, tex, 220, s, l); o.v(X + P[1][0], Y - 1, Z + P[1][1], 6, 16, 0, tex, 220, s, l); o.v(X + P[1][0], Y + h - 1, Z + P[1][1], 14, 16, 16, tex, 255, s, l); o.v(X + P[0][0], Y + h - 1, Z + P[0][1], 14, 0, 16, tex, 255, s, l); }
}
function torch(o, x, y, z, m, t, s, l) {
  const X = x * 16, Y = y * 16 + (m ? 3 : 0), Z = z * 16, D = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]][m] || [0, 0]; // m: duvarın yönü (+x,-x,+z,-z)
  const P = (px, py, pz) => { const k = m ? 7 - py * .42 : 0; return [X + px + D[0] * k, Y + py, Z + pz + D[1] * k]; };
  const Q = (n, a) => { for (const [px, py, pz, u, v] of a) { const p = P(px, py, pz); o.v(p[0], p[1], p[2], n, u, v, t, 255, 255, 255); } };
  Q(0, [[9, 0, 9, 7, 0], [9, 0, 7, 9, 0], [9, 11, 7, 9, 11], [9, 11, 9, 7, 11]]); Q(1, [[7, 0, 7, 7, 0], [7, 0, 9, 9, 0], [7, 11, 9, 9, 11], [7, 11, 7, 7, 11]]);
  Q(2, [[7, 11, 9, 7, 9], [9, 11, 9, 9, 9], [9, 11, 7, 9, 11], [7, 11, 7, 7, 11]]); Q(4, [[7, 0, 9, 7, 0], [9, 0, 9, 9, 0], [9, 11, 9, 9, 11], [7, 11, 9, 7, 11]]); Q(5, [[9, 0, 7, 7, 0], [7, 0, 7, 9, 0], [7, 11, 7, 9, 11], [9, 11, 7, 7, 11]]);
}
function liquid(o, k, x, y, z, w) {
  const id = w & 1023, t = BLOCKS[id].tex[0], same = i => (vox[i] & 1023) === id, X = x * 16, Y = y * 16, Z = z * 16, up = y < CH - 1 && same(k + A), h = up ? 16 : 14 - (w >> 10) * 2;
  const vis = i => { const e = vox[i] & 1023; return e !== id && !OPAQUE[e]; };
  const Q = (n, i, a) => { const S = Math.max(sky[k], sky[i]) * 17, L2 = Math.max(blk[k], blk[i]) * 17; for (const [px, py, pz, u, v] of a) o.v(X + px, Y + py, Z + pz, n | (n === 2 ? 16 : 0), u, v, t, 255, S, L2); };
  if (!up) { const i = y < CH - 1 ? k + A : k; Q(2, i, [[0, h, 16, X, Z + 16], [16, h, 16, X + 16, Z + 16], [16, h, 0, X + 16, Z], [0, h, 0, X, Z]]); }
  if (y > 0 && vis(k - A)) Q(3, k - A, [[0, 0, 0, 0, 0], [16, 0, 0, 16, 0], [16, 0, 16, 16, 16], [0, 0, 16, 0, 16]]);
  if (vis(k + 1)) Q(0, k + 1, [[16, 0, 16, 0, 0], [16, 0, 0, 16, 0], [16, h, 0, 16, h], [16, h, 16, 0, h]]); if (vis(k - 1)) Q(1, k - 1, [[0, 0, 0, 0, 0], [0, 0, 16, 16, 0], [0, h, 16, 16, h], [0, h, 0, 0, h]]);
  if (vis(k + W)) Q(4, k + W, [[0, 0, 16, 0, 0], [16, 0, 16, 16, 0], [16, h, 16, 16, h], [0, h, 16, 0, h]]); if (vis(k - W)) Q(5, k - W, [[16, 0, 0, 0, 0], [0, 0, 0, 16, 0], [0, h, 0, 16, h], [16, h, 0, 0, h]]);
}
