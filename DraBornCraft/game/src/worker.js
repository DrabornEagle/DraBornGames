import { Gen, mapTile } from './world/gen.js';
import { mesh } from './world/mesher.js';
let gen = null, seed = -1;
self.onmessage = e => {
  const m = e.data;
  if (m.seed !== undefined && m.seed !== seed) { seed = m.seed; gen = new Gen(seed); }
  if (m.t === 'gen') { const { D, bios } = gen.chunk(m.x, m.z); self.postMessage({ j: m.j, t: 'gen', x: m.x, z: m.z, D, bios }, [D.buffer, bios.buffer]); }
  else if (m.t === 'mesh') {
    const r = mesh(m.c), tr = [r.L.buffer]; for (const g of r.g) if (g) tr.push(g.p.buffer, g.u.buffer, g.d.buffer);
    self.postMessage({ j: m.j, t: 'mesh', x: m.x, z: m.z, v: m.v, g: r.g, L: r.L }, tr);
  } else if (m.t === 'map') { const px = mapTile(gen, m.x, m.z, m.s); self.postMessage({ j: m.j, t: 'map', x: m.x, z: m.z, s: m.s, px }, [px.buffer]); }
};
