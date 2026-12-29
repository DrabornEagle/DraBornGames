import test from 'node:test'; import assert from 'node:assert/strict';
import { getLevel, LEVEL_IDS } from '../src/game/levels/index.ts'; import { solve } from '../src/game/bot.ts'; import { STYLES, STYLE_IDS } from '../src/render/styles.ts'; import { BIOMES } from '../src/render/biomes.ts'; import { World } from '../src/game/sim.ts'; import { stage } from '../src/game/menu.ts';
import { Field } from '../src/forge/sdf.ts'; import { propDef, PROPS } from '../src/forge/props.ts'; import { makeRaw } from '../src/forge/raw.ts';
import { clean } from '../src/core/save.ts';
const days = ['gunluk-2026-12-29', 'gunluk-2026-12-30', 'gunluk-2027-01-14'];
for (const id of [...LEVEL_IDS, ...days]) test('bölüm bitirilebilir: ' + id, () => { const L = getLevel(id); let r = solve(L); for (const beam of [90, 160]) if (!r.ok) r = solve(L, { beam }); assert.ok(r.ok, id + ' bitmedi: ' + JSON.stringify(r).slice(0, 200)); });
test('bölümler geçerli stil ve bölge kullanır', () => { for (const id of [...LEVEL_IDS, ...days, 'ada']) for (const s of getLevel(id).segs) { assert.ok(STYLES[s.style], s.style); assert.ok(BIOMES[s.biome], s.biome); assert.ok(s.x1 > s.x0); } });
test('istenen bütün çizim stilleri bölümlerde var', () => { const used = new Set(LEVEL_IDS.flatMap(id => getLevel(id).segs.map(s => s.style))); for (const s of ['blocky', 'micro', 'lowpoly', 'highpoly', 'brick', 'retro', 'clay', 'bit8', 'bit16', 'hdpixel', 'iso', 'hand', 'cine', 'neon', 'premium']) assert.ok(used.has(s as any), s + ' hiçbir bölümde yok'); assert.ok(STYLE_IDS.length >= 15); });
test('her bölümde prizma, hedef ve kontrol noktası var', () => { for (const id of LEVEL_IDS) { const L = getLevel(id); const k = L.segs.flatMap(s => s.ents.map(e => e.k)); assert.equal(L.prisms, 3, id); assert.ok(k.includes('goal')); assert.ok(k.filter(x => x === 'check').length >= 3); } });
test('hiçbir bölümde yer dikeni yok, eski kayıtlardaki prizma numaraları aynı', () => {
  for (const id of [...LEVEL_IDS, ...days, 'ada']) assert.ok(!getLevel(id).segs.some(s => s.ents.some(e => (e.k as string) === 'spike')), id);
  const eski: Record<string, number[]> = { blok: [23, 55, 83], tugla: [21, 32, 55], neon: [34, 57, 89], firtina: [13, 40, 89], kil: [12, 47, 64], ay: [18, 37, 83], eskiz: [19, 34, 48], kale: [19, 41, 71], kristal: [27, 50, 72], cekirdek: [24, 45, 93], 'gunluk-2026-12-29': [16, 54, 107] };
  for (const [id, p] of Object.entries(eski)) assert.deepEqual(getLevel(id).segs.flatMap(s => s.ents.filter(e => e.k === 'prism').map(e => e.id)), p, id);
});
test('beş bossun hepsi bir bölümde kovalar', () => { const b = new Set(LEVEL_IDS.flatMap(id => getLevel(id).chases.map(c => c.boss))); assert.deepEqual([...b].sort(), ['drill', 'eater', 'moon', 'scrib', 'storm']); });
test('günlük karma aynı gün herkese aynıdır', () => { const a = JSON.stringify(getLevel(days[0]).path); assert.equal(a, JSON.stringify(getLevel(days[0]).path)); assert.notEqual(a, JSON.stringify(getLevel(days[1]).path)); });
test('menü sahnesi kurulur', () => { const w = new World(stage()); assert.equal(w.segs.length, 8); });
test('bozuk kayıt temizlenir', () => { assert.deepEqual(clean({ hero: 'x', gems: -4, lv: { blok: { b: '5', s: 9, p: [1, 'a'], d: 1, n: 2 }, kotu: { b: 1 } } }), { v: 1, lv: { blok: { b: 5, s: 3, p: [1], d: 1, n: 2 } }, gems: 0, hero: 'alaz', cat: 0 }); });
test('her dekor her stil ve kalitede kurulabilir', () => {
  const small = ['bush', 'flower', 'rock', 'mushroom', 'crystal']; let n = 0;
  for (const b of Object.values(BIOMES)) for (const id of new Set([...b.props, ...b.far, ...small, 'isle'])) { assert.ok(PROPS[id], `${b.id}: ${id} diye bir dekor yok`); const d = propDef(id, b); for (const st of Object.values(STYLES)) for (const q of [0, 1, 2]) for (const far of [1, 2.4]) { const h = (st.id === 'hdpixel' || st.id === 'bit16' ? 1.35 : 1) * st.prop * (st.mode === 'smooth' || st.mode === 'clay' ? [1.8, 1.45, 1.15][q] : [1.25, 1.25, 1][q]) * far; for (const p of d.parts) { const f = new Field(p.prims, st.mode === 'smooth' ? 0 : st.mode === 'clay' ? h * 0.5 : st.mode === 'voxel' || st.mode === 'brick' ? h * 0.48 : h * 0.56); n++; assert.ok(f.min.every((v, i) => Number.isFinite(v) && v < f.max[i] && f.max[i] - v < 80), `${id}@${b.id} ${st.id} kalite ${q}: ${f.min} ${f.max}`); } } }
  assert.ok(n > 5000, String(n)); const r = makeRaw(propDef('flower', BIOMES.meadow), 'low', 0.525, false); assert.ok(r.pos.length > 0);
});
