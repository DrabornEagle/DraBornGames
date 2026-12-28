import test from 'node:test'; import assert from 'node:assert';
import { Gen } from '../game/src/world/gen.js'; import { mesh } from '../game/src/world/mesher.js'; import { ID, NB, TEX, CH, val } from '../game/src/world/blocks.js';
const NRM = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const winding = r => { let bad = {}; for (const g of r.g) if (g) for (let i = 0; i < g.n; i += 4) { const P = k => [0, 1, 2].map(a => g.p[(i + k) * 4 + a]), n = g.p[i * 4 + 3] & 7; if (n > 5) continue; const [a, b, c] = [P(0), P(1), P(2)], u = b.map((v, j) => v - a[j]), w = c.map((v, j) => v - a[j]); const cr = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; if (cr[0] * NRM[n][0] + cr[1] * NRM[n][1] + cr[2] * NRM[n][2] <= 0) bad[n] = (bad[n] || 0) + 1; } return bad; };
test('yüz sarımı dışa bakar', () => { const g = new Gen(5), c = []; for (let z = -1; z < 2; z++) for (let x = -1; x < 2; x++) c.push(g.chunk(x, z).D); assert.deepEqual(winding(mesh(c)), {}); });
test('tüm bloklar mesh üretir', () => { const D = new Uint16Array(16 * 16 * CH); let i = 0; for (let id = 1; id < NB; id++, i++) D[((2 + (i >> 6) * 3) << 8) | (((i >> 3) & 7) * 2 << 4) | (i & 7) * 2] = val(id, i & 3); const r = mesh(Array(9).fill(D)); assert.deepEqual(winding(r), {}); });
test('üretim deterministik', () => { const a = new Gen(77).chunk(3, -4).D, b = new Gen(77).chunk(3, -4).D; assert.deepEqual(a, b); });
test('blok sınırları', () => { assert.ok(NB < 1024 && TEX.length <= 255); });
