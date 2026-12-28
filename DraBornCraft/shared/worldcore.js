// Dünya oturum çekirdeği: hem Cloudflare Durable Object'te hem de çevrimdışı modda tarayıcıda çalışır.
// io: { send(pid, msgs), now(), store:{ meta(), putMeta(o), edits(), putEdits(k,arr), player(uid), putPlayer(uid,o), chest(k), putChest(k,v|null) } }
export const DAY = 1080, NIGHT0 = .66, NIGHT1 = .965, CH = 96;
const num = (v, lo, hi) => { v = +v; return Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : 0; };
const int = (v, lo, hi) => Math.round(num(v, lo, hi)), size = o => { try { return JSON.stringify(o).length; } catch { return 1e9; } };
const cleanItem = i => i && typeof i === 'object' && typeof i.k === 'string' && i.k.length < 32 ? { k: i.k, n: int(i.n, 1, 999), ...(i.u ? { u: int(i.u, 1, 9) } : {}), ...(typeof i.r === 'string' ? { r: i.r.slice(0, 12) } : {}) } : null;
export class WorldCore {
  constructor(io, o = {}) {
    this.io = io; const m = io.store.meta() || {}; this.meta = { seed: 1, name: 'Dünya', mode: 'survival', owner: '', T: DAY * .06, flags: {}, night: -1, moonHp: 0, moonBeat: 0, ...m, ...o }; this.T = this.meta.T; this.at = io.now(); this.P = new Map(); this.next = 1 + ((this.meta.pn || 0) % 9000);
    this.ed = new Map(); for (const [k, a] of io.store.edits()) { const q = new Map(); for (let i = 0; i < a.length; i += 2) q.set(a[i], a[i + 1]); this.ed.set(k, q); } this.dirty = new Set(); this.locks = new Map(); this.drops = new Map(); this.did = 1; this.metaDirty = false; this.max = o.max || 8;
  }
  time() { return this.P.size ? this.T + (this.io.now() - this.at) / 1000 : this.T; }
  setTime(T) { this.T = T; this.at = this.io.now(); this.metaDirty = true; this.all(['time', T]); }
  all(msg, not) { for (const p of this.P.values()) if (p.id !== not) this.io.send(p.id, [msg]); }
  get night() { return Math.floor(this.time() / DAY); } get phase() { return (this.time() % DAY) / DAY; }
  moon() { const n = this.night, m = this.meta; if (m.night !== n) { m.night = n; m.moonBeat = 0; m.moonDmg = 0; this.metaDirty = true; } const max = 600 + 350 * Math.max(0, this.P.size - 1); return { hp: Math.max(0, max - (m.moonDmg || 0)), max, beat: m.moonBeat, night: n }; }
  join(u) {
    if (this.P.size === 0) this.at = this.io.now(); if (this.P.size >= this.max) return null; const id = this.next++; this.meta.pn = this.next; const p = { id, uid: u.uid, name: u.name, cls: u.cls || 'knight', color: u.color || '', lvl: u.lvl || 1, st: null, rate: 0, rt: 0, bed: false };
    const old = [...this.P.values()].filter(q => q.uid === u.uid).map(q => q.id); this.P.set(id, p); this.metaDirty = true; const m = this.meta;
    this.io.send(id, [['init', { you: id, uid: p.uid, T: this.time(), seed: m.seed, name: m.name, code: m.code || '', mode: m.mode, owner: m.owner === p.uid, flags: m.flags, moon: this.moon(), players: [...this.P.values()].filter(q => q.id !== id && !old.includes(q.id)).map(q => this.pub(q)), profile: this.io.store.player(p.uid) || null, drops: [...this.drops.values()].map(d => [d.id, d.it, d.p, [0, 0, 0]]) }]]);
    let batch = [], n = 0; for (const [k, q] of this.ed) { const a = []; for (const [i, v] of q) a.push(i, v); batch.push([k, a]); n += a.length; if (n > 40000) { this.io.send(id, [['edits', batch]]); batch = []; n = 0; } } if (batch.length) this.io.send(id, [['edits', batch]]); this.io.send(id, [['ready']]);
    this.all(['join', this.pub(p)], id); return { id, old };
  }
  pub(q) { return { id: q.id, uid: q.uid, name: q.name, cls: q.cls, color: q.color, lvl: q.lvl, st: q.st }; }
  leave(id) {
    const p = this.P.get(id); if (!p) return; const T = this.time(); this.P.delete(id); for (const [k, v] of this.locks) if (v === id) this.locks.delete(k); this.T = T; this.at = this.io.now(); let heir = 0; if (p.st) { let b = 1e18; for (const q of this.P.values()) if (q.st) { const d = (q.st[0] - p.st[0]) ** 2 + (q.st[2] - p.st[2]) ** 2; if (d < b) { b = d; heir = q.id; } } } else heir = this.P.keys().next().value || 0;
    this.all(['leave', id, heir]); this.metaDirty = true; if (!this.P.size) { this.drops.clear(); this.flush(); }
  }
  on(id, batch) {
    const p = this.P.get(id); if (!p || !Array.isArray(batch)) return; const t = this.io.now(); if (t - p.rt > 1000) { p.rt = t; p.rate = 0; } if (++p.rate > 60 || batch.length > 400) return; const out = [], S = this.io.store;
    for (const m of batch) {
      if (!Array.isArray(m)) continue; const [k, a, b, c] = m;
      switch (k) {
        case 'p': if (Array.isArray(a) && a.length < 24) { p.st = a.map(v => typeof v === 'number' ? Math.round(v * 1000) / 1000 : typeof v === 'string' ? v.slice(0, 40) : 0); out.push(['p', id, p.st]); } break;
        case 'b': { if (!Array.isArray(a) || a.length > 24000) break; const ok = []; for (let i = 0; i + 3 < a.length; i += 4) { const x = a[i] | 0, y = a[i + 1] | 0, z = a[i + 2] | 0, v = a[i + 3] & 0xffff; if (y < 1 || y >= CH || Math.abs(x) > 4000 || Math.abs(z) > 4000) continue; const K = (x >> 4) + ',' + (z >> 4); let q = this.ed.get(K); if (!q) this.ed.set(K, q = new Map()); q.set((y << 8) | ((z & 15) << 4) | (x & 15), v); this.dirty.add(K); ok.push(x, y, z, v); } if (ok.length) out.push(['b', id, ok]); break; }
        case 'm': if (size(a) < 24000) out.push(['m', id, a]); break;
        case 'x': if (size(a) < 6000) out.push(['x', id, a]); break;
        case 'to': if (this.P.has(a) && size(b) < 8000) this.io.send(a, [['x', id, b]]); break;
        case 'chat': { const s = String(a || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 160); if (s && t - (p.ct || 0) > 500) { p.ct = t; this.all(['chat', id, p.name, s]); } break; }
        case 'save': if (a && typeof a === 'object' && size(a) < 90000) { p.lvl = int(a.lvl, 1, 99) || p.lvl; S.putPlayer(p.uid, a); } break;
        case 'look': if (a && typeof a === 'object') { p.cls = String(a.cls || p.cls).slice(0, 12); p.color = String(a.color || '').slice(0, 9); p.lvl = int(a.lvl, 1, 99); out.push(['look', id, { cls: p.cls, color: p.color, lvl: p.lvl }]); } break;
        case 'co': { const key = String(a).slice(0, 32), h = this.locks.get(key); if (h && h !== id && this.P.has(h)) this.io.send(id, [['co', key, 0, this.P.get(h).name]]); else { this.locks.set(key, id); this.io.send(id, [['co', key, 1, S.chest(key) || null]]); } break; }
        case 'cw': { const key = String(a).slice(0, 32); if (this.locks.get(key) === id && Array.isArray(b) && b.length <= 60) S.putChest(key, b.map(cleanItem)); break; }
        case 'cc': { const key = String(a).slice(0, 32); if (this.locks.get(key) === id) this.locks.delete(key); break; }
        case 'cx': { const key = String(a).slice(0, 32), h = this.locks.get(key); if (h && h !== id && this.P.has(h)) break; const it = S.chest(key) || null; S.putChest(key, null); this.locks.delete(key); this.io.send(id, [['cx', key, it]]); break; }
        case 'd': { const it = cleanItem(a); if (!it || !Array.isArray(b) || this.drops.size > 200) break; const d = { id: this.did++, it, p: b.slice(0, 3).map(v => num(v, -5000, 5000)), at: t }; this.drops.set(d.id, d); this.all(['d', d.id, it, d.p, (c || [0, 0, 0]).slice(0, 3).map(v => num(v, -20, 20))]); break; }
        case 't': { const d = this.drops.get(a); if (d) { this.drops.delete(a); this.all(['t', a, id, d.it]); } break; }
        case 'moon': { const s = this.moon(); if (s.beat || this.phase < NIGHT0 - .03 || this.phase > NIGHT1 + .01) break; this.meta.moonDmg = (this.meta.moonDmg || 0) + num(a, 0, 90); this.metaDirty = true; const q = this.moon(); if (q.hp <= 0) this.meta.moonBeat = 1; this.all(['moon', { ...q, beat: this.meta.moonBeat, by: id }]); break; }
        case 'flag': if (typeof a === 'string' && a.length < 48 && (b === null || size(b) < 600)) { const F = this.meta.flags; if ((a === 'pvp' || a === 'mode') && this.meta.owner !== p.uid) break; if (a.startsWith('base:') && a !== 'base:' + p.uid) break; if (b === null) delete F[a]; else if (a in F || Object.keys(F).length < 400) F[a] = b; this.metaDirty = true; this.all(['flag', a, b]); } break;
        case 'bed': { p.bed = !!a; const n = [...this.P.values()].filter(q => q.bed).length; this.all(['beds', n, this.P.size]); if (n && n === this.P.size) { for (const q of this.P.values()) q.bed = false; this.setTime((this.night + (this.phase > .2 ? 1 : 0)) * DAY + DAY * .03); } break; }
        case 'time': if (this.meta.mode === 'creative' || this.meta.owner === p.uid) { const f = num(a, 0, .999); this.setTime((this.night + (f <= this.phase ? 1 : 0)) * DAY + f * DAY); } break;
        case 'ping': this.io.send(id, [['pong', a, this.time()]]); break;
      }
    }
    if (out.length) for (const q of this.P.values()) if (q.id !== id) this.io.send(q.id, out);
  }
  flush() {
    const S = this.io.store, t = this.io.now(); for (const k of this.dirty) { const a = []; for (const [i, v] of this.ed.get(k)) a.push(i, v); S.putEdits(k, a); } this.dirty.clear(); this.meta.T = this.time(); if (this.metaDirty || this.P.size) S.putMeta(this.meta); this.metaDirty = false;
    for (const [i, d] of this.drops) if (t - d.at > 300000) { this.drops.delete(i); this.all(['t', i, 0, null]); }
  }
}
// Bellek deposu (testler ve çevrimdışı mod)
export class MemStore { constructor(d = {}) { this.d = { meta: null, edits: {}, players: {}, chests: {}, ...d }; this.touch = () => {}; } meta() { return this.d.meta; } putMeta(o) { this.d.meta = JSON.parse(JSON.stringify(o)); this.touch(); } edits() { return Object.entries(this.d.edits); } putEdits(k, a) { this.d.edits[k] = a; this.touch(); } player(u) { return this.d.players[u]; } putPlayer(u, o) { this.d.players[u] = JSON.parse(JSON.stringify(o)); this.touch(); } chest(k) { return this.d.chests[k]; } putChest(k, v) { if (v) this.d.chests[k] = v; else delete this.d.chests[k]; this.touch(); } }
