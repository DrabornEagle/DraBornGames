import { box, cyl, ModelDef, paint, Prim, sub } from './sdf.ts';
/** Logo harfleri: oyunun kendi motoruyla modellenir, her stilde yeniden örülür */
const Z = 0.24; const B = (x: number, y: number, w: number, h: number, c: number, o: Partial<Prim> = {}) => box([x, y, 0], [w, h, Z], c, { rd: 0.05, ...o }); const C = (x: number, y: number, r: number, c: number, z = Z) => cyl([x, y, 0], r, z, c, { r: [90, 0, 0], rd: 0.05 });
const hole = (x: number, y: number, w: number, h: number) => sub(box([x, y, 0], [w, h, 1], 0)); const ring = (x: number, y: number, r: number) => sub(cyl([x, y, 0], r, 1, 0, { r: [90, 0, 0] }));
const G: Record<string, (c: number) => Prim[]> = {
  D: c => [C(-0.12, 0.65, 0.65, c), ring(-0.12, 0.65, 0.29), hole(-1.02, 0.65, 0.55, 1), B(-0.3, 0.65, 0.17, 0.65, c)],
  R: c => [B(-0.08, 0.91, 0.24, 0.39, c), C(0.12, 0.91, 0.39, c), hole(0, 0.91, 0.12, 0.14), ring(0.12, 0.91, 0.14), B(0.25, 0.3, 0.17, 0.42, c, { r: [0, 0, 18] }), hole(0, -0.5, 1, 0.5), B(-0.3, 0.65, 0.17, 0.65, c)],
  A: c => [B(-0.23, 0.66, 0.17, 0.74, c, { r: [0, 0, -17] }), B(0.23, 0.66, 0.17, 0.74, c, { r: [0, 0, 17] }), B(0, 0.42, 0.26, 0.13, c), B(0, 1.12, 0.2, 0.16, c), hole(0, -0.5, 1, 0.5), hole(0, 1.8, 1, 0.5)],
  B: c => [B(-0.08, 0.95, 0.24, 0.35, c), C(0.1, 0.95, 0.35, c), B(-0.06, 0.37, 0.26, 0.37, c), C(0.15, 0.37, 0.37, c), hole(0, 0.95, 0.12, 0.1), ring(0.1, 0.95, 0.1), hole(0.02, 0.37, 0.14, 0.11), ring(0.14, 0.37, 0.11), B(-0.3, 0.65, 0.17, 0.65, c)],
  O: c => [C(0, 0.65, 0.65, c), ring(0, 0.65, 0.28)],
  N: c => [B(0, 0.65, 0.17, 0.72, c, { r: [0, 0, 33] }), hole(0, -0.5, 1, 0.5), hole(0, 1.8, 1, 0.5), B(-0.36, 0.65, 0.165, 0.65, c), B(0.36, 0.65, 0.165, 0.65, c)],
  U: c => [C(0, 0.52, 0.52, c), B(0, 0.92, 0.52, 0.38, c), ring(0, 0.52, 0.19), hole(0, 1.1, 0.19, 0.58)],
};
export const LOGO = [...'DRABORNRUN']; export const LOGO_COL: [number, number, number][] = [[0xff2f6d, 0xff6f91, 0xffd6df], [0xff6a1f, 0xff9a3d, 0xffe2b8], [0xffb400, 0xffd23f, 0xfff6c4], [0x35c94b, 0x7de06a, 0xdcffc9], [0x00bfa8, 0x35e6c8, 0xcffff3], [0x1e9bff, 0x55c4ff, 0xd4f1ff], [0x6a4dff, 0x9a80ff, 0xe4dcff], [0xff2f6d, 0xff9a3d, 0xfff0d0], [0xffb400, 0xffe14d, 0xffffff], [0x00a8ff, 0x35e6c8, 0xeaffff]];
export const letterDef = (i: number): ModelDef => { const [a, b, t] = LOGO_COL[i]; const g = G[LOGO[i]](a).map(p => (p.op === 'sub' ? p : { ...p, c2: b, g: 0.6 })); return { id: 'logo' + i, parts: [{ n: 'body', at: [0, 0, 0], prims: [...g, paint(box([0, 1.24, 0], [0.9, 0.1, 0.6], t))] }] }; };
