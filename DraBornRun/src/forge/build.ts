import * as THREE from 'three';
import type { ModelDef } from './sdf.ts';
import type { MeshMode } from './mesher.ts';
import { makeRaw, boneIndex, RawGeo } from './raw.ts';
export { boneIndex };
import type { StyleDef } from '../render/styles.ts';

const cache = new Map<string, THREE.BufferGeometry>();
type StM = Pick<StyleDef, 'mode'>;
function toGeometry(r: RawGeo): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry(); const A = (n: string, a: THREE.TypedArray, k: number) => g.setAttribute(n, new THREE.BufferAttribute(a, k)); A('position', r.pos, 3); A('normal', r.nor, 3); A('color', r.col, 3); A('uv', r.uv, 2); A('fx', r.fx, 2); if (r.idx) g.setIndex(new THREE.BufferAttribute(r.idx, 1));
  if (r.bones) { const n = r.bones.length, si = new Uint8Array(n * 4), sw = new Float32Array(n * 4); for (let i = 0; i < n; i++) { si[i * 4] = r.bones[i]; sw[i * 4] = 1; } A('skinIndex', si, 4); A('skinWeight', sw, 4); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 3); } else g.computeBoundingSphere();
  return g;
}
const kSkin = (def: ModelDef, st: Pick<StyleDef, 'mode' | 'cell'>) => `${def.id}|${st.mode}|${st.cell}`, kStat = (def: ModelDef, st: StM, cell: number) => `${def.id}|S|${st.mode}|${cell}`;
/** Eklemli model: tüm parçalar tek örgüde, her köşe tek kemiğe bağlı */
export function skinGeometry(def: ModelDef, st: Pick<StyleDef, 'mode' | 'cell'>): THREE.BufferGeometry { const key = kSkin(def, st); let g = cache.get(key); if (!g) { g = toGeometry(makeRaw(def, st.mode, st.cell, true)); cache.set(key, g); } return g; }
/** Tek parça sabit model */
export function staticGeometry(def: ModelDef, st: StM, cell: number): THREE.BufferGeometry { const key = kStat(def, st, cell); let g = cache.get(key); if (!g) { g = toGeometry(makeRaw(def, st.mode, cell, false)); cache.set(key, g); } return g; }

// ---- worker havuzu: örgüler oyuncu kapıya varmadan arka planda dövülür
let pool: Worker[] | null = null, wn = 0, nid = 0; const wait = new Map<number, { key: string; ok: () => void }>(), going = new Map<string, Promise<void>>();
function workers() { if (pool) return pool; pool = []; try { const n = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 4) - 2)); for (let i = 0; i < n; i++) { const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' }); w.onmessage = e => { const q = wait.get(e.data.id); if (!q) return; wait.delete(e.data.id); if (!cache.has(q.key)) cache.set(q.key, toGeometry(e.data.r)); going.delete(q.key); q.ok(); }; w.onerror = () => { pool = []; wait.forEach(q => q.ok()); wait.clear(); going.clear(); }; pool.push(w); } } catch { pool = []; } return pool; }
export interface Need { def: ModelDef; mode: MeshMode; cell: number; skin: boolean }
export function prefetch(n: Need): Promise<void> { const st = { mode: n.mode, cell: n.cell } as StyleDef; const key = n.skin ? kSkin(n.def, st) : kStat(n.def, st, n.cell); if (cache.has(key)) return Promise.resolve(); const g = going.get(key); if (g) return g; const w = workers(); if (!w.length) return Promise.resolve(); const p = new Promise<void>(ok => { const id = nid++; wait.set(id, { key, ok }); w[wn++ % w.length].postMessage({ id, ...n }); }); going.set(key, p); return p; }
export const forgeStats = () => ({ count: cache.size });

/** İskelet + deri: stil değişince yalnız geometri ve malzeme değişir */
export class Rig {
  root = new THREE.Group(); bones: Record<string, THREE.Bone> = {}; rest: Record<string, THREE.Vector3> = {}; mesh: THREE.SkinnedMesh; skeleton: THREE.Skeleton;
  constructor(public def: ModelDef, geo: THREE.BufferGeometry, mat: THREE.Material) {
    const idx = boneIndex(def); const list: THREE.Bone[] = []; const abs = new Map<string, THREE.Vector3>();
    const rb = new THREE.Bone(); rb.name = 'root'; list[0] = rb; abs.set('root', new THREE.Vector3()); this.bones.root = rb; this.rest.root = new THREE.Vector3();
    for (const p of def.parts) { const b = new THREE.Bone(); b.name = p.n; const at = new THREE.Vector3(...p.at); abs.set(p.n, at); const up = p.up && abs.has(p.up) ? p.up : 'root'; b.position.copy(at).sub(abs.get(up)!); this.bones[up].add(b); this.bones[p.n] = b; this.rest[p.n] = b.position.clone(); list[idx.get(p.n)!] = b; }
    this.skeleton = new THREE.Skeleton(list, list.map(() => new THREE.Matrix4()));
    this.mesh = new THREE.SkinnedMesh(geo, mat); this.mesh.add(rb); this.mesh.bind(this.skeleton, new THREE.Matrix4()); this.mesh.castShadow = true; this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.root.add(this.mesh);
  }
  restyle(geo: THREE.BufferGeometry, mat: THREE.Material) { this.mesh.geometry = geo; this.mesh.material = mat; }
  dispose() { this.skeleton.dispose(); }
}
