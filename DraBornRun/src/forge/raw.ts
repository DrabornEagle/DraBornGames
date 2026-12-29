import type { ModelDef, Part } from './sdf.ts';
import { meshPart, emptyRaw, MeshMode } from './mesher.ts';
/** three.js'siz saf üretim: hem ana iş parçacığında hem worker'da çalışır */
export interface RawGeo { pos: Float32Array; nor: Float32Array; col: Float32Array; uv: Float32Array; fx: Float32Array; idx: Uint32Array | null; bones: Uint8Array | null }
const indexed = (m: MeshMode) => m === 'smooth' || m === 'clay' || m === 'voxel' || m === 'brick';
export function boneIndex(def: ModelDef) { const m = new Map<string, number>([['root', 0]]); def.parts.forEach(p => { if (!m.has(p.n)) m.set(p.n, m.size); }); return m; }
export function makeRaw(def: ModelDef, mode: MeshMode, cell: number, skin: boolean): RawGeo {
  const raw = emptyRaw(indexed(mode)), bones: number[] = [];
  if (skin) { const map = boneIndex(def), vox = mode === 'voxel' || mode === 'brick'; for (const p of def.parts) { const b = map.get(p.n)!; meshPart(vox ? { ...p, res: 1 } : p, mode, cell, raw, () => bones.push(b)); } }
  else { const p: Part = { n: 'a', at: [0, 0, 0], prims: def.parts.flatMap(q => q.prims) }; meshPart(p, mode, cell, raw); }
  return { pos: new Float32Array(raw.pos), nor: new Float32Array(raw.nor), col: new Float32Array(raw.col), uv: new Float32Array(raw.uv), fx: new Float32Array(raw.fx), idx: raw.idx ? new Uint32Array(raw.idx) : null, bones: skin ? new Uint8Array(bones) : null };
}
