import { ball, box, cap, cone, cyl, tor, sub, paint, mir, ModelDef, Part, Prim } from './sdf.ts';
import { Rng, V3 } from '../core/math.ts';
/** Boss modelleri 1 birim yarıçap ölçeğinde; oyunda büyütülür. Yüzleri +Z'ye bakar. */
const arc = (n: number, from: number, to: number, f: (a: number, i: number) => Prim[]): Prim[] => Array.from({ length: n }, (_, i) => f(((from + (to - from) * (i / (n - 1))) * Math.PI) / 180, i)).flat();

// ------------------------------------------------ KANLI AY
export const MOON: ModelDef = (() => {
  const B = 0xd9cfb4, B2 = 0xfff6d8, CR = 0x9c8f78, RED = 0xff1420, MAW = 0x4a0610, T = 0xfffbe8; const r = new Rng(77); const craters: Prim[] = [];
  for (let i = 0; i < 26; i++) { const u = r.range(-0.85, 0.95), a = r.range(0, 6.28), q = Math.sqrt(1 - u * u), s = r.range(0.07, 0.2); const p: V3 = [Math.cos(a) * q, u, Math.sin(a) * q]; if (p[2] > 0.45 && Math.abs(p[0]) < 0.62 && p[1] < 0.55) continue; craters.push(sub(ball([p[0] * 1.03, p[1] * 1.03, p[2] * 1.03], s, CR)), paint(ball(p, s * 1.18, CR))); }
  const cracks = (pts: V3[], w = 0.02): Prim[] => pts.slice(1).map((p, i) => cap(pts[i], p, w, RED, { e: 1 }));
  const eye = (s: number): Prim[] => [sub(ball([s * 0.4, 0.27, 0.92], [0.27, 0.2, 0.2], MAW, { k: 0.05 })), ball([s * 0.39, 0.27, 0.77], [0.235, 0.18, 0.16], 0x2a0208), ball([s * 0.38, 0.265, 0.86], [0.155, 0.15, 0.09], RED, { e: 1 }), ball([s * 0.38, 0.265, 0.925], [0.085, 0.1, 0.045], 0xffd23a, { e: 1 }), ball([s * 0.38, 0.265, 0.965], [0.026, 0.09, 0.02], 0x120003, {}), cap([s * 0.12, 0.38, 0.95], [s * 0.72, 0.62, 0.66], 0.075, CR, { r2: 0.1, k: 0.06, c2: B })];
  return { id: 'moon', parts: [
    { n: 'body', up: 'root', at: [0, 0, 0], res: 1, prims: [ball([0, 0, 0], 1, B, { c2: B2 }), ...craters, sub(box([0, -0.78, 0.55], [1.3, 0.66, 1.02], MAW, { r: [-9, 0, 0], rd: 0.03 })), ball([0, -0.02, -0.05], [0.86, 0.72, 0.84], MAW, { e: 0.12 }), ...eye(1), ...eye(-1), ...mir(sub(ball([0.09, 0.08, 1.0], [0.045, 0.075, 0.1], MAW))),
      ...cracks([[0.1, 0.98, 0.2], [0.18, 0.8, 0.6], [0.05, 0.62, 0.8]]), ...cracks([[0.86, 0.5, 0.2], [0.72, 0.3, 0.64], [0.86, 0.1, 0.52]]), ...cracks([[-0.7, 0.72, 0.1], [-0.62, 0.62, 0.52]]), ...cracks([[-0.95, 0.1, 0.35], [-0.8, 0.02, 0.62]]),
      ...arc(11, -72, 72, (a, i) => { const x = Math.sin(a) * 0.93, z = Math.cos(a) * 0.93, big = i === 3 || i === 7; return [cone([x, -0.1 - Math.cos(a) * 0.05, z], [x * 1.02, big ? -0.62 : -0.4 - (i % 2) * 0.08, z * 1.03], big ? 0.115 : 0.09, T, { g: 0.8, e: 0.12 })]; }), ...arc(11, -75, 75, a => [ball([Math.sin(a) * 0.9, -0.09 - Math.cos(a) * 0.05, Math.cos(a) * 0.9], [0.1, 0.07, 0.1], 0x8c1522, { k: 0.04 })])] },
    { n: 'jaw', up: 'root', at: [0, -0.12, -0.35], prims: [ball([0, -0.03, -0.01], [0.965, 0.95, 0.965], B, { c2: B }), sub(box([0, 0.62, 0.2], [1.3, 0.93, 1.6], MAW, { r: [-9, 0, 0], rd: 0.02 })), sub(ball([0, -0.12, 0.1], [0.74, 0.52, 0.72], MAW)), ball([0, -0.55, 0.2], [0.5, 0.14, 0.55], 0xc2203a, { k: 0.06, g: 0.8 }), ball([0, -0.47, 0.6], [0.28, 0.1, 0.35], 0xe23a52, { k: 0.08, g: 0.9 }), ...arc(10, -66, 66, (a, i) => { const x = Math.sin(a) * 0.86, z = Math.cos(a) * 0.86, big = i === 2 || i === 7; return [cone([x, -0.38 - Math.cos(a) * 0.05, z], [x * 1.05, big ? 0.06 : -0.12, z * 1.06], big ? 0.115 : 0.09, T, { g: 0.8, e: 0.12 })]; })] },
  ] };
})();

// ------------------------------------------------ KAOS FIRTINASI
const TENT = 6, TSEG = 4;
export const STORM: ModelDef = (() => {
  const K = 0x17131f, K2 = 0x3a2c55, G = 0xd23bff, G2 = 0xff8bff, T = 0xf3e6ff; const r = new Rng(5); const lumps: Prim[] = [];
  for (let i = 0; i < 34; i++) { const u = r.range(-0.9, 0.95), a = r.range(0, 6.28), q = Math.sqrt(1 - u * u); const p: V3 = [Math.cos(a) * q * 0.95, u * 0.8, Math.sin(a) * q * 0.8]; if (p[2] > 0.35 && Math.abs(p[0]) < 0.62) continue; const s = r.range(0.12, 0.28); lumps.push(box(p, [s, s, s], r.chance(0.3) ? K2 : K, { r: [r.range(0, 90), r.range(0, 90), 0], rd: 0.02 })); if (r.chance(0.35)) lumps.push(box([p[0] * 1.12, p[1] * 1.12, p[2] * 1.12], [s * 0.45, s * 0.45, s * 0.45], G, { e: 1, rd: 0 })); }
  const eye = (x: number, y: number, z: number, s: number): Prim[] => [ball([x, y, z], [s, s * 0.8, s * 0.55], 0x0a0612), ball([x, y, z + s * 0.32], [s * 0.74, s * 0.6, s * 0.4], G, { e: 1 }), ball([x, y, z + s * 0.62], [s * 0.4, s * 0.46, s * 0.18], G2, { e: 1 }), ball([x, y, z + s * 0.78], [s * 0.1, s * 0.4, s * 0.08], 0x0a0014)];
  const head = (n: string, s: number): Part => ({ n, up: 'body', at: [s * 0.85, 0.35, 0.1], prims: [cap([s * 0.8, 0.3, 0], [s * 1.3, 0.75, 0.35], 0.2, K), box([s * 1.42, 0.85, 0.45], [0.34, 0.3, 0.34], K, { r: [8, s * 18, 0], rd: 0.05, c2: K2 }), ...eye(s * 1.46, 0.9, 0.72, 0.21), box([s * 1.46, 0.62, 0.7], [0.24, 0.05, 0.1], 0x0a0612), ...[-1, 0, 1].map(i => cone([s * 1.46 + i * 0.13, 0.62, 0.78], [s * 1.46 + i * 0.13, 0.48, 0.82], 0.05, T, { g: 0.6 }))] });
  const tent = (i: number): Part[] => { const a = -1.2 + (i / (TENT - 1)) * 2.4 + (i % 2) * 0.1, z = i % 2 ? -0.2 : 0.15; return Array.from({ length: TSEG }, (_, j) => { const y0 = -0.55 - j * 0.42, x = Math.sin(a) * 0.75; const w = 0.19 - j * 0.035; return { n: `t${i}_${j}`, up: j ? `t${i}_${j - 1}` : 'body', at: [x, y0, z] as V3, prims: [box([x, y0 - 0.2, z], [w, 0.24, w], j % 2 ? K2 : K, { r: [0, 20 + j * 25, 0], rd: 0.02 }), ...(j === TSEG - 1 ? [cone([x, y0 - 0.4, z], [x, y0 - 0.85, z + 0.05], w * 0.9, G, { e: 0.9 })] : [box([x, y0 - 0.4, z], [w * 0.75, 0.05, w * 0.75], G, { e: 1, rd: 0 })])] }; }); };
  return { id: 'storm', parts: [
    { n: 'body', up: 'root', at: [0, 0, 0], prims: [ball([0, 0.05, 0], [0.92, 0.75, 0.72], K, { c2: K2 }), box([0, 0.05, 0.1], [0.72, 0.62, 0.62], K, { rd: 0.1 }), ...lumps, ...eye(0, 0.28, 0.66, 0.4), cap([-0.5, 0.62, 0.72], [-0.08, 0.5, 0.95], 0.09, K2), cap([0.5, 0.62, 0.72], [0.08, 0.5, 0.95], 0.09, K2), box([0, -0.18, 0.72], [0.52, 0.1, 0.12], 0x0a0612), ...arc(9, -30, 30, (a, i) => [cone([Math.sin(a) * 1.0, -0.1, 0.55 + Math.cos(a) * 0.27], [Math.sin(a) * 1.0, -0.34 - (i % 2) * 0.09, 0.62 + Math.cos(a) * 0.27], 0.065, T, { g: 0.6 })])] },
    { n: 'jaw', up: 'body', at: [0, -0.2, 0.2], prims: [box([0, -0.42, 0.5], [0.56, 0.13, 0.42], K, { rd: 0.05, c2: K2 }), ...arc(8, -27, 27, (a, i) => [cone([Math.sin(a) * 1.0, -0.36, 0.5 + Math.cos(a) * 0.33], [Math.sin(a) * 1.0, -0.12 - (i % 2) * 0.05, 0.55 + Math.cos(a) * 0.33], 0.06, T, { g: 0.6 })]), box([0, -0.34, 0.45], [0.4, 0.05, 0.3], G, { e: 0.7 })] },
    head('headL', 1), head('headR', -1), ...Array.from({ length: TENT }, (_, i) => tent(i)).flat(),
  ] };
})();
export const STORM_TENT = TENT, STORM_SEG = TSEG;

// ------------------------------------------------ DEMİRYUTAN: tuğla matkap ejderi
export const DRILL: ModelDef = (() => {
  const R = 0xe02b20, Y = 0xffc81f, K = 0x23283a, S = 0xc6cfdd, E = 0x7dff3a;
  return { id: 'drill', parts: [
    { n: 'body', up: 'root', at: [0, 0, 0], prims: [box([0, 0.05, -0.35], [0.72, 0.66, 0.6], R, { rd: 0.1, c2: 0xff5a3c }), box([0, 0.72, -0.35], [0.3, 0.12, 0.5], Y), box([0, 0.35, 0.18], [0.66, 0.3, 0.3], R, { rd: 0.08 }), ...mir(ball([0.42, 0.45, 0.46], [0.18, 0.15, 0.1], K), ball([0.42, 0.45, 0.53], [0.12, 0.1, 0.07], E, { e: 1 }), box([0.42, 0.64, 0.46], [0.24, 0.05, 0.14], Y, { r: [0, 0, 22] }), cone([0.5, 0.75, -0.3], [0.85, 1.35, -0.75], 0.16, Y), cyl([0.8, -0.5, -0.35], 0.3, 0.12, K, { r: [0, 0, 90] }), cyl([0.92, -0.5, -0.35], 0.13, 0.04, Y, { r: [0, 0, 90] })), box([0, -0.5, -0.3], [0.6, 0.2, 0.55], K), tor([0, 0.0, 0.42], 0.55, 0.13, Y, { r: [90, 0, 0] })] },
    { n: 'jaw', up: 'body', at: [0, 0, 0.4], prims: [{ t: 'cap', p: [0, 0, 0.5], b: [0, 0, 1.45], s: [0.5, 0.06, 0], c: S, g: 0.9 }, ...Array.from({ length: 22 }, (_, i) => { const a = i * 0.85, t = i / 22, q = 0.52 * (1 - t) + 0.08; return box([Math.cos(a) * q, Math.sin(a) * q, 0.5 + t * 0.95], [0.1, 0.1, 0.09], i % 2 ? K : Y, { r: [0, 0, (a * 180) / Math.PI], rd: 0.01 }); })] },
  ] };
})();
export const DRILL_SEG: ModelDef = { id: 'drillseg', parts: [{ n: 'a', at: [0, 0, 0], prims: [box([0, 0.02, 0], [0.6, 0.56, 0.52], 0xe02b20, { rd: 0.08, c2: 0xff5a3c }), box([0, 0.6, 0], [0.22, 0.1, 0.4], 0xffc81f), cone([0, 0.62, 0], [0, 1.05, -0.15], 0.17, 0xffc81f), box([0, 0.0, 0], [0.64, 0.12, 0.44], 0x23283a), ...mir(cyl([0.66, -0.42, 0], 0.28, 0.1, 0x23283a, { r: [0, 0, 90] }), cyl([0.77, -0.42, 0], 0.12, 0.03, 0xffc81f, { r: [0, 0, 90] }), box([0.62, 0.02, 0.2], [0.05, 0.06, 0.06], 0x7dff3a, { e: 1 }))] }] };

// ------------------------------------------------ KARALAMA: defteri yutan çizim
export const SCRIB: ModelDef = (() => {
  const K = 0x0d0f16, W = 0xffffff, R = 0xe8202a; const r = new Rng(41); const hair: Prim[] = [];
  for (let i = 0; i < 30; i++) { const u = r.range(-0.7, 1), a = r.range(0, 6.28), q = Math.sqrt(1 - u * u); const p: V3 = [Math.cos(a) * q, u * 0.92, Math.sin(a) * q]; if (p[2] > 0.45 && p[1] < 0.75) continue; const l = r.range(1.18, 1.5); hair.push(cap([p[0] * 0.8, p[1] * 0.8, p[2] * 0.8], [p[0] * l + r.range(-0.12, 0.12), p[1] * l + 0.1, p[2] * l], 0.055, K, { r2: 0.012 })); }
  for (let i = 0; i < 9; i++) hair.push(tor([r.range(-0.12, 0.12), r.range(-0.2, 0.2), r.range(-0.12, 0.05)], r.range(0.85, 1.02), 0.035, K, { r: [r.range(0, 180), r.range(0, 180), 0] }));
  const eye = (x: number, y: number, z: number, s: number, dx = 0): Prim[] => [ball([x, y, z], [s, s, s * 0.5], W, { e: 0.6 }), ball([x + dx * s, y - s * 0.1, z + s * 0.42], [s * 0.4, s * 0.4, s * 0.18], R, { e: 0.5 }), ball([x + dx * s, y - s * 0.1, z + s * 0.56], s * 0.16, K)];
  const arm = (n: string, s: number): Part[] => [{ n, up: 'body', at: [s * 0.8, -0.1, 0.1], prims: [cap([s * 0.8, -0.1, 0.1], [s * 1.55, 0.35, 0.4], 0.13, K, { r2: 0.09 })] }, { n: n + '2', up: n, at: [s * 1.55, 0.35, 0.4], prims: [cap([s * 1.55, 0.35, 0.4], [s * 1.5, -0.25, 1.0], 0.1, K, { r2: 0.13 }), ...[-1, 0, 1].map(i => cone([s * 1.5 + i * 0.13, -0.3, 1.05], [s * 1.45 + i * 0.2, -0.62, 1.35], 0.075, K, {}))] }];
  return { id: 'scrib', parts: [{ n: 'body', up: 'root', at: [0, 0, 0], prims: [ball([0, 0, 0], [0.95, 0.88, 0.8], K), ...hair, ...eye(-0.34, 0.3, 0.68, 0.27, 0.15), ...eye(0.3, 0.36, 0.7, 0.2, -0.2), ...eye(0.02, 0.66, 0.56, 0.12), ...eye(0.62, 0.05, 0.6, 0.11, 0.2), ...eye(-0.68, 0.02, 0.56, 0.1, 0.1), sub(ball([0, -0.28, 0.85], [0.52, 0.24, 0.4], K)), ball([0, -0.3, 0.5], [0.5, 0.24, 0.2], R, { e: 0.3 }), ...arc(9, -32, 32, (a, i) => [cone([Math.sin(a) * 0.86, -0.1, 0.02 + Math.cos(a) * 0.8], [Math.sin(a) * 0.86, -0.27 - (i % 2) * 0.05, 0.06 + Math.cos(a) * 0.8], 0.055, W, { e: 0.3 })])] },
    { n: 'jaw', up: 'body', at: [0, -0.3, 0.2], prims: [ball([0, -0.55, 0.42], [0.55, 0.16, 0.4], K), ...arc(8, -30, 30, (a, i) => [cone([Math.sin(a) * 0.86, -0.48, 0.02 + Math.cos(a) * 0.76], [Math.sin(a) * 0.86, -0.27 - (i % 2) * 0.05, 0.05 + Math.cos(a) * 0.78], 0.055, W, { e: 0.3 })])] }, ...arm('armL', 1), ...arm('armR', -1)] };
})();

// ------------------------------------------------ PRİZMA YUTAN: son boss
export const EATER: ModelDef = (() => {
  const W = 0xf1f3ff, V = 0x120a2e, C = 0x35f0ff, M = 0xff3dbb, Y = 0xffe14d; const cols = [0xff3d5a, 0xff9a2e, Y, 0x4dff7a, C, 0x5b6bff, M];
  return { id: 'eater', parts: [
    { n: 'body', up: 'root', at: [0, 0, 0], prims: [ball([0, 0.05, -0.12], [0.82, 1.0, 0.6], V, { c2: 0x3b1f86 }), ball([0, 0.12, 0.12], [0.7, 0.92, 0.5], W, { c2: 0xffffff, g: 0.6 }), sub(box([0, -0.62, 0.6], [0.5, 0.36, 0.7], V, { rd: 0.1 })), ball([0, -0.42, 0.1], [0.5, 0.4, 0.34], V), ...mir(sub(ball([0.28, 0.25, 0.62], [0.2, 0.13, 0.2], V, { r: [0, 0, 24] })), ball([0.28, 0.24, 0.42], [0.2, 0.14, 0.12], V, { r: [0, 0, 24] }), ball([0.28, 0.24, 0.52], [0.09, 0.1, 0.05], C, { e: 1 }), cap([0.3, 0.08, 0.58], [0.34, -0.28, 0.5], 0.025, M, { e: 1 }), cone([0.34, 0.85, 0], [0.75, 1.55, -0.15], 0.17, W, { g: 0.6, c2: M }), cone([0.6, 0.6, 0], [1.15, 1.0, -0.2], 0.14, W, { g: 0.6, c2: C })), cone([0, 0.95, 0.1], [0, 1.75, -0.1], 0.2, W, { g: 0.6, c2: Y }), box([0, 0.66, 0.52], [0.13, 0.13, 0.08], Y, { r: [0, 0, 45], e: 1, g: 1 }), ...arc(9, -38, 38, (a, i) => [cone([Math.sin(a) * 0.72, -0.24, 0.02 + Math.cos(a) * 0.5], [Math.sin(a) * 0.72, -0.5 - (i % 2) * 0.09, 0.06 + Math.cos(a) * 0.5], 0.065, cols[i % 7], { e: 0.8, g: 1 })])] },
    { n: 'jaw', up: 'body', at: [0, -0.4, -0.05], prims: [ball([0, -0.72, 0.12], [0.46, 0.2, 0.4], W, { g: 0.6 }), ...arc(8, -36, 36, (a, i) => [cone([Math.sin(a) * 0.66, -0.66, 0.02 + Math.cos(a) * 0.46], [Math.sin(a) * 0.66, -0.4 + (i % 2) * 0.05, 0.05 + Math.cos(a) * 0.46], 0.06, cols[(i + 3) % 7], { e: 0.8, g: 1 })])] },
    { n: 'ring1', up: 'root', at: [0, 0, 0], prims: Array.from({ length: 14 }, (_, i) => { const a = i * 0.4488; return box([Math.cos(a) * 1.7, Math.sin(a) * 1.7, -0.3], [0.13, 0.26, 0.09], cols[i % 7], { r: [0, 0, (a * 180) / Math.PI - 90], e: 0.9, g: 1, rd: 0.02 }); }) },
    { n: 'ring2', up: 'root', at: [0, 0, 0], prims: Array.from({ length: 20 }, (_, i) => { const a = i * 0.31416; return box([Math.cos(a) * 2.25, Math.sin(a) * 2.25, -0.5], [0.09, 0.16, 0.07], i % 2 ? W : V, { r: [0, 0, (a * 180) / Math.PI - 90 + 30], e: i % 2 ? 0.4 : 0, g: 1, rd: 0.02 }); }) },
  ] };
})();
export const BOSSES: Record<string, ModelDef> = { moon: MOON, storm: STORM, drill: DRILL, scrib: SCRIB, eater: EATER };
