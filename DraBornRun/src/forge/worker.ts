import { makeRaw } from './raw.ts';
self.onmessage = (e: MessageEvent) => { const { id, def, mode, cell, skin } = e.data; const r = makeRaw(def, mode, cell, skin); const tr = [r.pos.buffer, r.nor.buffer, r.col.buffer, r.uv.buffer, r.fx.buffer]; if (r.idx) tr.push(r.idx.buffer); if (r.bones) tr.push(r.bones.buffer); (self as any).postMessage({ id, r }, tr); };
