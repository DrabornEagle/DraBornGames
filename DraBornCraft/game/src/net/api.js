// Hesap / arkadaş / dünya API'si ve canlı merkez bağlantısı
/* global __API__ */
const ls = { get: k => { try { return JSON.parse(localStorage.getItem('dbc.' + k)); } catch { return null; } }, set: (k, v) => { try { v === null ? localStorage.removeItem('dbc.' + k) : localStorage.setItem('dbc.' + k, JSON.stringify(v)); } catch { /* dolu/kapalı */ } } }; export { ls };
export class Api {
  constructor() { this.base = new URLSearchParams(location.search).get('api') || __API__; this.token = ls.get('token'); this.me = ls.get('me'); this.friends = []; this.worlds = []; this.on = {}; this.back = 1; this.online = false; this.at = ['', '']; }
  get logged() { return !!this.token; }
  emit(k, ...a) { this.on[k]?.(...a); }
  async call(op, body = {}) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 15000); let r, o; try { r = await fetch(this.base + '/api/' + op, { method: 'POST', headers: { 'content-type': 'application/json', ...(this.token ? { authorization: 'Bearer ' + this.token } : {}) }, body: JSON.stringify(body), signal: c.signal }); o = await r.json(); } catch { throw new Error('Sunucuya ulaşılamadı. İnternetini kontrol et.'); } finally { clearTimeout(t); }
    if (o.err) { if (r.status === 401 && this.token && !['login', 'recover', 'delete'].includes(op)) this.drop(); throw new Error(o.err); } if (o.me) { this.me = o.me; ls.set('me', o.me); } if (o.friends) { this.friends = o.friends; this.emit('friends'); } if (o.worlds) { this.worlds = o.worlds; this.emit('worlds'); } return o;
  }
  async auth(op, body) { const o = await this.call(op, body); this.token = o.token; ls.set('token', o.token); this.connect(); this.emit('me'); return o; }
  drop() { this.token = null; this.me = null; ls.set('token', null); ls.set('me', null); this.friends = []; this.worlds = []; this.close(); this.emit('me'); }
  async logout() { const t = this.token; try { await this.call('logout', { t }); } catch { /* yok say */ } this.drop(); }
  close() { clearTimeout(this.rt); clearInterval(this.hb); const w = this.ws; this.ws = null; if (w) { w.onclose = null; try { w.close(); } catch { /* kapalı */ } } this.online = false; }
  connect() {
    if (!this.token || this.ws || document.hidden) return; const w = this.ws = new WebSocket(this.base.replace(/^http/, 'ws') + '/ws/hub'); w.onopen = () => w.send(JSON.stringify({ t: 'auth', token: this.token }));
    w.onmessage = e => { if (e.data === 'pong') return; let o; try { o = JSON.parse(e.data); } catch { return; } if (o.t === 'ok') { this.back = 1; this.online = true; this.me = o.me; ls.set('me', o.me); this.friends = o.friends; this.worlds = o.worlds; if (this.at[0]) this.where(...this.at); this.emit('me'); this.emit('friends'); this.emit('worlds'); } else if (o.t === 'pres') { const f = this.friends.find(q => q.id === o.id); if (f) { const was = f.on; Object.assign(f, { on: o.on, w: o.w, wn: o.wn }); if (!was && o.on) this.emit('note', `${f.name} çevrimiçi`); this.emit('friends'); } } else if (o.t === 'inv') this.emit('invite', o); else { if (o.t === 'freq') this.emit('note', `${o.name} arkadaşlık isteği gönderdi`); if (o.t === 'fok') this.emit('note', `${o.name} isteğini kabul etti`); this.call('friends').catch(() => {}); } };
    w.onclose = e => { clearInterval(this.hb); if (this.ws !== w) return; this.ws = null; this.online = false; this.emit('friends'); if (e.code === 4001) { this.drop(); return; } this.back = Math.min(60, this.back * 2); this.rt = setTimeout(() => this.connect(), this.back * 1000 + Math.random() * 800); }; this.hb = setInterval(() => { if (w.readyState === 1) w.send('ping'); }, 50000);
  }
  where(w, wn) { this.at = [w, wn]; if (this.ws?.readyState === 1 && this.online) this.ws.send(JSON.stringify({ t: 'at', w, wn })); }
  async ticket(code) { const o = await this.call('world_join', { code }); return { url: this.base.replace(/^http/, 'ws') + '/ws/world/' + (o.code || o.world?.code || code) + '?t=' + o.ticket, world: o.world || o }; }
}
