// Dünya bağlantısı: çevrimiçi (WebSocket) ya da cihazda (aynı çekirdek, IndexedDB kaydı)
import { WorldCore, MemStore } from '../../../shared/worldcore.js'; import { ls } from './api.js';
export class WsNet {
  constructor(api, code) { this.api = api; this.code = code; this.q = []; this.t = 0; this.onmsg = null; this.onclose = null; this.online = true; }
  async open() { const k = await this.api.ticket(this.code); this.world = k.world; await new Promise((ok, no) => { const w = this.ws = new WebSocket(k.url), t = setTimeout(() => { no(new Error('Dünya sunucusu yanıt vermiyor.')); try { w.close(); } catch { /* kapalı */ } }, 15000); w.onopen = () => { clearTimeout(t); ok(); }; w.onerror = () => { clearTimeout(t); no(new Error('Dünyaya bağlanılamadı.')); }; w.onmessage = e => { let a; try { a = JSON.parse(e.data); } catch { return; } for (const m of a) this.onmsg ? this.onmsg(m) : (this.pre ||= []).push(m); }; w.onclose = e => { if (!this.done) this.onclose?.(e.code); }; }); }
  start(f) { this.onmsg = f; for (const m of this.pre || []) f(m); this.pre = null; }
  send(m) { this.q.push(m); }
  flush(force) { if (!this.q.length || this.ws?.readyState !== 1) { if (this.q.length > 3000) this.q.length = 0; return; } void force; for (let i = 0; i < this.q.length; i += 350) this.ws.send(JSON.stringify(this.q.slice(i, i + 350))); this.q.length = 0; }
  close() { this.flush(); this.done = true; try { this.ws?.close(); } catch { /* kapalı */ } }
}
// ---- IndexedDB
let dbp = null; const db = () => dbp ||= new Promise((ok, no) => { const r = indexedDB.open('draborncraft', 1); r.onupgradeneeded = () => r.result.createObjectStore('w'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const tx = async (mode, f) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('w', mode), q = f(t.objectStore('w')); t.oncomplete = () => ok(q.result); t.onerror = () => no(t.error); }); };
export const Local = {
  list: () => ls.get('local') || [], save: l => ls.set('local', l),
  create(name, mode, seed) { const l = this.list(), w = { id: 'L' + Date.now().toString(36), name: name || 'Yerel Dünya', mode, seed: seed >>> 0 || (Math.random() * 2 ** 31) >>> 0, last: Date.now() }; l.unshift(w); this.save(l); return w; },
  async del(id) { this.save(this.list().filter(w => w.id !== id)); try { await tx('readwrite', s => s.delete(id)); } catch { /* yok */ } },
  touch(id) { const l = this.list(), w = l.find(q => q.id === id); if (w) { w.last = Date.now(); this.save(l.sort((a, b) => b.last - a.last)); } },
};
export class LocalNet {
  constructor(w, me) { this.w = w; this.me = me; this.online = false; this.out = []; this.world = w; }
  async open() { let d = null; try { d = await tx('readonly', s => s.get(this.w.id)); } catch { /* IDB kapalı: yalnız bellek */ } const S = this.store = new MemStore(d || {}); S.touch = () => { this.dirty = true; }; this.core = new WorldCore({ now: () => performance.now(), send: (id, m) => { for (const q of m) this.onmsg ? queueMicrotask(() => this.onmsg?.(q)) : this.out.push(q); }, store: S }, { seed: this.w.seed, name: this.w.name, mode: this.w.mode, owner: 'yerel', code: '' }); this.id = this.core.join({ uid: 'yerel', name: this.me.name, cls: this.me.cls, color: this.me.color, lvl: this.me.lvl || 1 }).id; Local.touch(this.w.id); this.iv = setInterval(() => this.persist(), 8000); }
  start(f) { this.onmsg = f; for (const m of this.out) f(m); this.out = []; }
  send(m) { if (this.core.P.has(this.id)) { this.core.P.get(this.id).rate = 0; this.core.on(this.id, [m]); } }
  flush() {}
  async persist() { this.core.flush(); if (!this.dirty) return; this.dirty = false; try { await tx('readwrite', s => s.put(this.store.d, this.w.id)); } catch { this.dirty = true; } }
  close() { this.done = true; clearInterval(this.iv); this.core.leave(this.id); this.dirty = true; this.onmsg = null; return this.persist(); }
}
