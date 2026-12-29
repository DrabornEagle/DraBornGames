import { Field, Part } from './sdf.ts';
import { hash3, fbm, clamp, V3 } from '../core/math.ts';

/** Bir stilin modeli nasıl örgüye çevirdiği */
export type MeshMode = 'smooth' | 'clay' | 'low' | 'voxel' | 'brick' | 'wire' | 'fold';
export interface RawMesh { pos: number[]; nor: number[]; col: number[]; uv: number[]; fx: number[]; idx: number[] | null; }
export const emptyRaw = (indexed: boolean): RawMesh => ({ pos: [], nor: [], col: [], uv: [], fx: [], idx: indexed ? [] : null });

/** Yüzey ağları (surface nets). Dörtgen listesi + köşe verisi döner. */
function nets(f: Field, h: number, disp = 0) {
  const nx = Math.ceil((f.max[0] - f.min[0]) / h) + 3, ny = Math.ceil((f.max[1] - f.min[1]) / h) + 3, nz = Math.ceil((f.max[2] - f.min[2]) / h) + 3;
  const ox = f.min[0] - h, oy = f.min[1] - h, oz = f.min[2] - h;
  const g = new Float32Array(nx * ny * nz); const sx = 1, sy = nx, sz = nx * ny;
  for (let k = 0, i = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let l = 0; l < nx; l++, i++) {
    const x = ox + l * h, y = oy + j * h, z = oz + k * h;
    let d = f.dist(x, y, z);
    if (disp && Math.abs(d) < h * 2) d += (fbm(x * 5 + 7, y * 5, z * 5, 2) - 0.5) * disp;
    g[i] = d;
  }
  const vi = new Int32Array(nx * ny * nz).fill(-1); const verts: number[] = []; const quads: number[] = [];
  const co = [0, sx, sy, sx + sy, sz, sx + sz, sy + sz, sx + sy + sz];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let l = 0; l < nx - 1; l++) {
    const i = l + j * sy + k * sz; let m = 0; for (let c = 0; c < 8; c++) if (g[i + co[c]] < 0) m |= 1 << c;
    if (m === 0 || m === 255) continue;
    let x = 0, y = 0, z = 0, n = 0;
    for (const [a, b] of E) { const ia = (m >> a) & 1, ib = (m >> b) & 1; if (ia === ib) continue; const da = g[i + co[a]], db = g[i + co[b]], t = da / (da - db); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; n++; }
    vi[i] = verts.length / 3; verts.push(ox + (l + x / n) * h, oy + (j + y / n) * h, oz + (k + z / n) * h);
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let l = 1; l < nx - 1; l++) {
    const i = l + j * sy + k * sz, s0 = g[i] < 0;
    if (s0 !== g[i + sx] < 0) { const a = vi[i], b = vi[i - sy], c = vi[i - sy - sz], d = vi[i - sz]; s0 ? quads.push(a, b, c, d) : quads.push(a, d, c, b); }
    if (s0 !== g[i + sy] < 0) { const a = vi[i], b = vi[i - sz], c = vi[i - sx - sz], d = vi[i - sx]; s0 ? quads.push(a, b, c, d) : quads.push(a, d, c, b); }
    if (s0 !== g[i + sz] < 0) { const a = vi[i], b = vi[i - sx], c = vi[i - sx - sy], d = vi[i - sy]; s0 ? quads.push(a, b, c, d) : quads.push(a, d, c, b); }
  }
  return { verts, quads };
}

export function meshPart(part: Part, mode: MeshMode, cell: number, out: RawMesh, onVert?: () => void) {
  if (!part.prims.length) return;
  const [ax, ay, az] = part.at; const h = cell * (part.res ?? 1);
  const f = new Field(part.prims, mode === 'smooth' ? 0 : mode === 'clay' ? h * 0.5 : mode === 'voxel' || mode === 'brick' ? h * 0.48 : h * 0.56);
  const put = (x: number, y: number, z: number, n: V3 | number[], c: number[], s: number, u: number, v: number, e: number, gl: number) => {
    out.pos.push(x - ax, y - ay, z - az); out.nor.push(n[0], n[1], n[2]); out.col.push(c[0] * s, c[1] * s, c[2] * s); out.uv.push(u, v); out.fx.push(e, gl); onVert?.();
  };
  if (mode === 'voxel' || mode === 'brick') return voxels(f, mode, h, put, out);
  const { verts, quads } = nets(f, h, mode === 'clay' ? h * 1.3 : 0);
  if (mode === 'smooth' || mode === 'clay') {
    const base = out.pos.length / 3, e = h * 0.6;
    for (let i = 0; i < verts.length; i += 3) {
      let x = verts[i], y = verts[i + 1], z = verts[i + 2];
      let nx = f.dist(x + e, y, z) - f.dist(x - e, y, z), ny = f.dist(x, y + e, z) - f.dist(x, y - e, z), nz = f.dist(x, y, z + e) - f.dist(x, y, z - e);
      const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
      if (mode === 'smooth') { const d = f.dist(x, y, z); x -= nx * d; y -= ny * d; z -= nz * d; }
      f.sample(x - nx * 0.004, y - ny * 0.004, z - nz * 0.004);
      // boşluk gölgesi: normal boyunca örnek
      const ao = clamp(0.55 + f.dist(x + nx * 0.12, y + ny * 0.12, z + nz * 0.12) / 0.12 * 0.45, 0.45, 1);
      put(x, y, z, [nx, ny, nz], f.col, ao, x, y, f.em, f.gl);
    }
    for (let q = 0; q < quads.length; q += 4) out.idx!.push(base + quads[q], base + quads[q + 1], base + quads[q + 2], base + quads[q], base + quads[q + 2], base + quads[q + 3]);
    return;
  }
  // low / wire / fold: düz gölgeli dörtgenler
  const V = (i: number): V3 => [verts[i * 3], verts[i * 3 + 1], verts[i * 3 + 2]];
  const UV = [[0, 0], [1, 0], [1, 1], [0, 1]];
  for (let q = 0; q < quads.length; q += 4) {
    const P = [V(quads[q]), V(quads[q + 1]), V(quads[q + 2]), V(quads[q + 3])];
    const cx = (P[0][0] + P[1][0] + P[2][0] + P[3][0]) / 4, cy = (P[0][1] + P[1][1] + P[2][1] + P[3][1]) / 4, cz = (P[0][2] + P[1][2] + P[2][2] + P[3][2]) / 4;
    const flip = hash3(q, 3, 1) > 0.5;
    for (const T of flip ? [[0, 1, 2], [0, 2, 3]] : [[0, 1, 3], [1, 2, 3]]) {
      const [a, b, c] = [P[T[0]], P[T[1]], P[T[2]]];
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz); if (l < 1e-9) continue; nx /= l; ny /= l; nz /= l;
      const mxx = mode === 'low' ? (a[0] + b[0] + c[0]) / 3 : cx, my = mode === 'low' ? (a[1] + b[1] + c[1]) / 3 : cy, mz = mode === 'low' ? (a[2] + b[2] + c[2]) / 3 : cz;
      const dd = f.dist(mxx, my, mz) + h * 0.12; f.sample(mxx - nx * dd, my - ny * dd, mz - nz * dd);
      const j = mode === 'low' ? 0.93 + hash3(q, T[1], 9) * 0.14 : 1;
      for (const t of T) put(P[t][0], P[t][1], P[t][2], [nx, ny, nz], f.col, j, UV[t][0], UV[t][1], f.em, f.gl);
    }
  }
}

const FACES: { n: V3; u: V3; v: V3 }[] = [
  { n: [1, 0, 0], u: [0, 0, -1], v: [0, 1, 0] }, { n: [-1, 0, 0], u: [0, 0, 1], v: [0, 1, 0] },
  { n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] }, { n: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1] },
  { n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }, { n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0] },
];

function voxels(f: Field, mode: MeshMode, h: number, put: (x: number, y: number, z: number, n: V3, c: number[], s: number, u: number, v: number, e: number, g: number) => void, out: RawMesh) {
  // ızgarayı dünya kökenine hizala ki simetrik parçalar simetrik kalsın
  const lo = f.min.map((v, i) => Math.floor(v / h - (i === 0 ? 0 : 0)) - 1), hi = f.max.map(v => Math.ceil(v / h) + 1);
  const nx = hi[0] - lo[0], ny = hi[1] - lo[1], nz = hi[2] - lo[2]; const occ = new Uint8Array(nx * ny * nz);
  const at = (i: number, j: number, k: number) => (i < 0 || j < 0 || k < 0 || i >= nx || j >= ny || k >= nz ? 0 : occ[i + j * nx + k * nx * ny]);
  const bias = h * 0.12;
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++)
    if (f.dist((lo[0] + i + 0.5) * h, (lo[1] + j + 0.5) * h, (lo[2] + k + 0.5) * h) < bias) occ[i + j * nx + k * nx * ny] = 1;
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    if (!at(i, j, k)) continue;
    const x = (lo[0] + i + 0.5) * h, y = (lo[1] + j + 0.5) * h, z = (lo[2] + k + 0.5) * h; let c: number[] = [0, 0, 0], e = 0, g = 0; const j2 = 0.95 + hash3(lo[0] + i, lo[1] + j, lo[2] + k) * 0.1;
    for (const F of FACES) {
      const [a, b, d] = F.n; if (at(i + a, j + b, k + d)) continue;
      f.sample(x + a * h * 0.42, y + b * h * 0.42, z + d * h * 0.42); c = [f.col[0] * j2, f.col[1] * j2, f.col[2] * j2]; e = f.em; g = f.gl;
      const base = out.pos.length / 3; const ao: number[] = [];
      for (let q = 0; q < 4; q++) {
        const su = q === 1 || q === 2 ? 1 : -1, sv = q >= 2 ? 1 : -1;
        const s1 = at(i + a + F.u[0] * su, j + b + F.u[1] * su, k + d + F.u[2] * su), s2 = at(i + a + F.v[0] * sv, j + b + F.v[1] * sv, k + d + F.v[2] * sv);
        const co = at(i + a + F.u[0] * su + F.v[0] * sv, j + b + F.u[1] * su + F.v[1] * sv, k + d + F.u[2] * su + F.v[2] * sv);
        const v = s1 && s2 ? 0 : 3 - (s1 + s2 + co); ao.push(v);
        put(x + (a + F.u[0] * su + F.v[0] * sv) * h / 2, y + (b + F.u[1] * su + F.v[1] * sv) * h / 2, z + (d + F.u[2] * su + F.v[2] * sv) * h / 2, F.n, c, 0.58 + v * 0.14, (su + 1) / 2, (sv + 1) / 2, e, g);
      }
      if (ao[0] + ao[2] > ao[1] + ao[3]) out.idx!.push(base, base + 1, base + 2, base, base + 2, base + 3); else out.idx!.push(base + 1, base + 2, base + 3, base + 1, base + 3, base);
      if (mode === 'brick' && b === 1) stud(x, y + h / 2, z, h, c, e, put, out);
    }
  }
}

/** Tuğla dişi */
export function stud(x: number, y: number, z: number, h: number, c: number[], e: number, put: (x: number, y: number, z: number, n: V3, c: number[], s: number, u: number, v: number, e: number, g: number) => void, out: RawMesh, seg = 8) {
  const r = h * 0.3, t = h * 0.2; const base = out.pos.length / 3;
  for (let i = 0; i < seg; i++) { const a = (i / seg) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); put(x + ca * r, y, z + sa * r, [ca, 0, sa], c, 0.7, 0.5, 0.5, e, 0.6); put(x + ca * r, y + t, z + sa * r, [ca * 0.7, 0.7, sa * 0.7], c, 1.08, 0.5, 0.5, e, 0.6); }
  const m = out.pos.length / 3; put(x, y + t, z, [0, 1, 0], c, 1.05, 0.5, 0.5, e, 0.6);
  for (let i = 0; i < seg; i++) { const n = (i + 1) % seg; out.idx!.push(base + i * 2, base + i * 2 + 1, base + n * 2, base + n * 2, base + i * 2 + 1, base + n * 2 + 1, base + i * 2 + 1, m, base + n * 2 + 1); }
}
