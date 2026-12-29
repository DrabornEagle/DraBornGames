// DraBornRun sunucusu — Cloudflare Worker + SQLite Durable Objects. Hub: hesap/arkadaş/skor/durum · Room: canlı oda (en çok 8 kişi)
import { DurableObject } from 'cloudflare:workers';
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-max-age': '86400' };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...CORS } });
const E = (m, s = 400) => J({ err: m }, s);
const enc = new TextEncoder(); const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const rnd = n => hex(crypto.getRandomValues(new Uint8Array(n))); const sha = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const pbk = async (p, salt) => hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 100000 }, await crypto.subtle.importKey('raw', enc.encode(p), 'PBKDF2', false, ['deriveBits']), 256));
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; const code = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => ABC[x % ABC.length]).join('');
const NICK = /^[\p{L}\p{N}_]{3,16}$/u, HERO = ['alaz', 'lumi', 'granit', 'volt', 'nyx', 'pofu'], ROOM = /^[A-Z2-9]{5}$/, LV = /^[a-z0-9-]{2,24}$/;
const BAD = ['amk', 'orospu', 'sikis', 'yarrak', 'pezevenk', 'fuck', 'nigger', 'hitler', 'admin', 'moderator'];
const key = n => n.normalize('NFKC').replace(/[İIı]/g, 'i').toLowerCase(); const hero = h => (HERO.includes(h) ? h : 'alaz');
const PLAY = 'https://raw.githubusercontent.com/DrabornEagle/DraBornGames/';
const MIME = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', m4a: 'audio/mp4', woff2: 'font/woff2', webmanifest: 'application/manifest+json', ico: 'image/x-icon' };

export default {
  async fetch(rq, env, ctx) {
    const u = new URL(rq.url), p = u.pathname; if (rq.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (p.startsWith('/api/') || p === '/ws/hub') return env.HUB.getByName('hub').fetch(rq);
    if (p.startsWith('/ws/room/')) { const c = p.slice(9).toUpperCase(); if (!ROOM.test(c)) return E('Oda kodu 5 karakter olmalı.'); return env.ROOM.getByName(c).fetch(rq); }
    if (p === '/' || p === '/oyna') return Response.redirect(u.origin + '/oyna/', 302);
    if (p.startsWith('/oyna/') && rq.method === 'GET') { let f = p.slice(6) || 'index.html'; if (f.includes('..') || !/^[\w./-]+$/.test(f)) return E('Yok', 404); const ext = f.split('.').pop(); const hot = /index\.html$|version\.json$/.test(f); const r = await fetch(PLAY + (env.REF ?? 'main') + '/DraBornRun/dist/' + f, { cf: { cacheTtl: hot ? 60 : 86400, cacheEverything: true } }); if (!r.ok) return E('Bulunamadı', 404); return new Response(r.body, { headers: { 'content-type': MIME[ext] ?? 'application/octet-stream', 'cache-control': hot ? 'public, max-age=60' : 'public, max-age=31536000, immutable', 'x-robots-tag': 'noindex', ...CORS } }); }
    return E('Bulunamadı', 404);
  },
};

export class Hub extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.q = (s, ...a) => ctx.storage.sql.exec(s, ...a).toArray(); this.hits = new Map(); ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
    ctx.blockConcurrencyWhile(async () => { ctx.storage.sql.exec(`CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT, nick TEXT NOT NULL, k TEXT NOT NULL UNIQUE, salt TEXT NOT NULL, hash TEXT NOT NULL, rec TEXT NOT NULL, hero TEXT NOT NULL DEFAULT 'alaz', stars INTEGER NOT NULL DEFAULT 0, data TEXT NOT NULL DEFAULT '{}', at INTEGER NOT NULL, seen INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS sess(th TEXT PRIMARY KEY, uid INTEGER NOT NULL, at INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS sess_u ON sess(uid);
      CREATE TABLE IF NOT EXISTS fr(a INTEGER NOT NULL, b INTEGER NOT NULL, ok INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY(a, b)); CREATE INDEX IF NOT EXISTS fr_b ON fr(b);
      CREATE TABLE IF NOT EXISTS sc(lv TEXT NOT NULL, uid INTEGER NOT NULL, ms INTEGER NOT NULL, hero TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY(lv, uid)); CREATE INDEX IF NOT EXISTS sc_t ON sc(lv, ms);
      CREATE TABLE IF NOT EXISTS rooms(code TEXT PRIMARY KEY, n INTEGER NOT NULL, lv TEXT NOT NULL, host TEXT NOT NULL, pub INTEGER NOT NULL, at INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS rep(id INTEGER PRIMARY KEY AUTOINCREMENT, uid INTEGER, nick TEXT NOT NULL, why TEXT NOT NULL, yer TEXT NOT NULL, at INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS rep_t ON rep(at);`); });
  }
  lim(k, max, secs) { const n = Date.now(); if (this.hits.size > 5000) this.hits.clear(); let h = this.hits.get(k); if (!h || n > h.t) this.hits.set(k, (h = { c: 0, t: n + secs * 1000 })); return ++h.c > max; }
  async who(tok) { if (!tok || !/^[0-9a-f]{48}$/.test(tok)) return null; return this.q('SELECT u.id, u.nick, u.hero, u.stars, u.data FROM sess s JOIN users u ON u.id = s.uid WHERE s.th = ?', await sha(tok))[0] ?? null; }
  async whois(tok) { const u = await this.who(tok); return u ? { id: u.id, nick: u.nick } : null; }
  async open(uid) { const t = rnd(24), n = Date.now(); this.q('INSERT INTO sess(th, uid, at) VALUES(?,?,?)', await sha(t), uid, n); this.q('DELETE FROM sess WHERE uid = ? AND th NOT IN (SELECT th FROM sess WHERE uid = ? ORDER BY at DESC LIMIT 8)', uid, uid); return t; }
  pub(u) { let d = {}; try { d = JSON.parse(u.data); } catch {} return { nick: u.nick, hero: u.hero, stars: u.stars, data: d }; }
  pres(uid) { const w = this.ctx.getWebSockets('u' + uid)[0]; return w ? w.deserializeAttachment() : null; }
  friends(uid) { const o = []; for (const r of this.q('SELECT f.b AS id, u.nick, u.hero, u.stars FROM fr f JOIN users u ON u.id = f.b WHERE f.a = ? AND f.ok = 1 ORDER BY u.nick', uid)) { const p = this.pres(r.id); o.push({ nick: r.nick, hero: r.hero, stars: r.stars, on: !!p, room: p?.room ?? null, lv: p?.lv ?? null }); } const inc = this.q('SELECT u.nick, u.hero FROM fr f JOIN users u ON u.id = f.a WHERE f.b = ? AND f.ok = 0', uid), out = this.q('SELECT u.nick, u.hero FROM fr f JOIN users u ON u.id = f.b WHERE f.a = ? AND f.ok = 0', uid); return { list: o, inc, out }; }
  tell(uid, m) { const s = JSON.stringify(m); for (const w of this.ctx.getWebSockets('u' + uid)) try { w.send(s); } catch {} }
  sync(uid) { if (this.ctx.getWebSockets('u' + uid).length) this.tell(uid, { k: 'friends', ...this.friends(uid) }); }
  around(uid) { for (const r of this.q('SELECT b FROM fr WHERE a = ? AND ok = 1', uid)) this.sync(r.b); }
  roomUpdate(r) { if (r.n > 0) this.q('INSERT INTO rooms(code, n, lv, host, pub, at) VALUES(?,?,?,?,?,?) ON CONFLICT(code) DO UPDATE SET n = excluded.n, lv = excluded.lv, host = excluded.host, pub = excluded.pub, at = excluded.at', r.code, r.n, r.lv, r.host, r.pub ? 1 : 0, Date.now()); else this.q('DELETE FROM rooms WHERE code = ?', r.code); }
  async fetch(rq) {
    const u = new URL(rq.url), p = u.pathname, ip = rq.headers.get('cf-connecting-ip') ?? '0', now = Date.now();
    if (p === '/ws/hub') { if (rq.headers.get('upgrade') !== 'websocket') return E('WebSocket gerekli', 426); const tok = (rq.headers.get('sec-websocket-protocol') ?? '').split(',').map(s => s.trim())[1]; const me = await this.who(tok); if (!me) return E('Oturum geçersiz', 401); const [c, s] = Object.values(new WebSocketPair()); this.ctx.acceptWebSocket(s, ['u' + me.id]); s.serializeAttachment({ uid: me.id, nick: me.nick, room: null, lv: null }); this.q('UPDATE users SET seen = ? WHERE id = ?', now, me.id); s.send(JSON.stringify({ k: 'friends', ...this.friends(me.id) })); this.around(me.id); return new Response(null, { status: 101, webSocket: c, headers: { 'sec-websocket-protocol': 'dbr' } }); }
    if (this.lim('ip' + ip, 240, 60)) return E('Çok hızlısın, biraz bekle.', 429);
    if (p === '/api/status') { const r = this.q('SELECT COUNT(*) AS c, COALESCE(SUM(n), 0) AS n FROM rooms WHERE at > ?', now - 7200000)[0]; return J({ ok: 1, now, online: Math.max(this.ctx.getWebSockets().length, r.n), rooms: r.c, players: this.q('SELECT COUNT(*) AS c FROM users')[0].c }); }
    if (p === '/api/rooms') return J({ rooms: this.q('SELECT code, n, lv, host FROM rooms WHERE pub = 1 AND n < 8 AND at > ? ORDER BY n DESC, at DESC LIMIT 20', now - 7200000) });
    if (p === '/api/top') { const lv = u.searchParams.get('lv') ?? ''; if (!LV.test(lv)) return E('Bölüm yok'); return J({ lv, top: this.q('SELECT u.nick, s.ms, s.hero FROM sc s JOIN users u ON u.id = s.uid WHERE s.lv = ? ORDER BY s.ms LIMIT 50', lv) }); }
    let b = {}; if (rq.method === 'POST') { const t = await rq.text(); if (t.length > 20000) return E('Çok büyük', 413); try { b = JSON.parse(t || '{}'); } catch { return E('Bozuk istek'); } if (typeof b !== 'object' || !b) return E('Bozuk istek'); }
    if (rq.method === 'POST' && (p === '/api/register' || p === '/api/login' || p === '/api/recover')) {
      const nick = String(b.nick ?? '').trim(), pass = String(b.pass ?? ''); if (!NICK.test(nick)) return E('Takma ad 3-16 karakter olmalı; harf, rakam ve _ kullanabilirsin.'); if (pass.length < 6 || pass.length > 72) return E('Şifre en az 6 karakter olmalı.'); const k = key(nick);
      if (p === '/api/register') { if (BAD.some(w => k.includes(w))) return E('Bu takma adı kullanamazsın.'); if (this.q('SELECT 1 FROM users WHERE k = ?', k).length) return E('Bu takma ad alınmış.', 409); if (this.lim('reg' + ip, 6, 3600)) return E('Çok fazla kayıt denemesi. Bir saat sonra tekrar dene.', 429); const salt = rnd(16), rec = `${code(4)}-${code(4)}-${code(4)}`; const [h, r] = await Promise.all([pbk(pass, salt), pbk(rec, salt)]); let id; try { id = this.q('INSERT INTO users(nick, k, salt, hash, rec, hero, at, seen) VALUES(?,?,?,?,?,?,?,?) RETURNING id', nick, k, salt, h, r, hero(b.hero), now, now)[0].id; } catch { return E('Bu takma ad alınmış.', 409); } return J({ token: await this.open(id), rec, me: { nick, hero: hero(b.hero), stars: 0, data: {} } }); }
      if (this.lim('log' + ip, 20, 600) || this.lim('lk' + k, 12, 600)) return E('Çok fazla deneme. 10 dakika sonra tekrar dene.', 429); const w = this.q('SELECT * FROM users WHERE k = ?', k)[0];
      if (p === '/api/login') { const h = await pbk(pass, w?.salt ?? 'yok'); if (!w || !same(h, w.hash)) return E('Takma ad veya şifre yanlış.', 401); return J({ token: await this.open(w.id), me: this.pub(w) }); }
      const r = await pbk(String(b.code ?? '').trim().toUpperCase(), w?.salt ?? 'yok'); if (!w || !same(r, w.rec)) return E('Takma ad veya kurtarma kodu yanlış.', 401); const rec = `${code(4)}-${code(4)}-${code(4)}`; const [h, r2] = await Promise.all([pbk(pass, w.salt), pbk(rec, w.salt)]); this.q('UPDATE users SET hash = ?, rec = ? WHERE id = ?', h, r2, w.id); this.q('DELETE FROM sess WHERE uid = ?', w.id); return J({ token: await this.open(w.id), rec, me: this.pub(w) });
    }
    const tok = (rq.headers.get('authorization') ?? '').replace(/^Bearer /, ''); const me = await this.who(tok);
    // Oyuncu bildirimi: misafir de gönderebilir, 180 gün saklanır. Okumak: docs/GELISTIRME.md, "Bildirimler"
    if (rq.method === 'POST' && p === '/api/report') { const nick = String(b.nick ?? '').trim().slice(0, 24), why = String(b.why ?? ''); if (!nick || !['ad', 'taciz', 'hile', 'diger'].includes(why)) return E('Eksik bildirim'); if (this.lim('rep' + ip, 10, 3600)) return E('Çok fazla bildirim gönderdin. Bir saat sonra tekrar dene.', 429); this.q('DELETE FROM rep WHERE at < ?', now - 180 * 86400000); this.q('INSERT INTO rep(uid, nick, why, yer, at) VALUES(?,?,?,?,?)', me?.id ?? null, nick, why, String(b.at ?? '').slice(0, 40), now); return J({ ok: 1 }); }
    if (!me) return E('Oturum geçersiz', 401);
    if (p === '/api/me') return J({ me: this.pub(me), fr: this.friends(me.id) }); if (rq.method !== 'POST') return E('Yok', 404);
    if (p === '/api/logout') { this.q('DELETE FROM sess WHERE th = ?', await sha(tok)); return J({ ok: 1 }); }
    if (p === '/api/save') { const d = JSON.stringify(b.data ?? {}); if (d.length > 12000) return E('Kayıt çok büyük', 413); this.q('UPDATE users SET data = ?, hero = ?, stars = ?, seen = ? WHERE id = ?', d, hero(b.hero), Math.max(0, Math.min(60, b.stars | 0)), now, me.id); return J({ ok: 1 }); }
    if (p === '/api/score') { const ms = b.ms | 0; if (!LV.test(b.lv ?? '') || ms < 18000 || ms > 3600000) return E('Skor geçersiz'); if (b.lv.startsWith('gunluk-')) { const d = Date.parse(b.lv.slice(7)); if (!(Math.abs(now - d) < 2 * 86400000)) return E('Bu karma kapandı'); this.q("DELETE FROM sc WHERE lv LIKE 'gunluk-%' AND at < ?", now - 14 * 86400000); } this.q('INSERT INTO sc(lv, uid, ms, hero, at) VALUES(?,?,?,?,?) ON CONFLICT(lv, uid) DO UPDATE SET ms = excluded.ms, hero = excluded.hero, at = excluded.at WHERE excluded.ms < sc.ms', b.lv, me.id, ms, hero(b.hero), now); const best = this.q('SELECT ms FROM sc WHERE lv = ? AND uid = ?', b.lv, me.id)[0].ms; return J({ best, rank: this.q('SELECT COUNT(*) AS c FROM sc WHERE lv = ? AND ms < ?', b.lv, best)[0].c + 1 }); }
    if (p === '/api/delete') { if (this.lim('lk' + key(me.nick), 12, 600)) return E('Çok fazla deneme.', 429); const w = this.q('SELECT salt, hash FROM users WHERE id = ?', me.id)[0]; if (!same(await pbk(String(b.pass ?? ''), w.salt), w.hash)) return E('Şifre yanlış.', 401); const fr = this.q('SELECT b FROM fr WHERE a = ? AND ok = 1', me.id); for (const t of ['DELETE FROM sess WHERE uid = ?', 'DELETE FROM sc WHERE uid = ?', 'DELETE FROM fr WHERE a = ?', 'DELETE FROM fr WHERE b = ?', 'DELETE FROM rep WHERE uid = ?', 'DELETE FROM users WHERE id = ?']) this.q(t, me.id); for (const w2 of this.ctx.getWebSockets('u' + me.id)) try { w2.close(4001, 'hesap silindi'); } catch {} fr.forEach(f => this.sync(f.b)); return J({ ok: 1 }); }
    if (p === '/api/friend') {
      const o = this.q('SELECT id, nick FROM users WHERE k = ?', key(String(b.nick ?? '').trim()))[0]; if (!o) return E('Böyle bir oyuncu yok.', 404); if (o.id === me.id) return E('Kendini ekleyemezsin.'); const x = this.q('SELECT ok FROM fr WHERE a = ? AND b = ?', me.id, o.id)[0], y = this.q('SELECT ok FROM fr WHERE a = ? AND b = ?', o.id, me.id)[0]; let msg = '';
      if (b.op === 'add') { if (x?.ok) return E('Zaten arkadaşsınız.'); if (this.lim('fr' + me.id, 30, 3600)) return E('Çok fazla istek gönderdin.', 429); if (this.q('SELECT COUNT(*) AS c FROM fr WHERE a = ?', me.id)[0].c >= 100) return E('Arkadaş listen dolu.'); if (y) { this.q('UPDATE fr SET ok = 1 WHERE a = ? AND b = ?', o.id, me.id); this.q('INSERT OR REPLACE INTO fr(a, b, ok, at) VALUES(?,?,1,?)', me.id, o.id, now); msg = `${o.nick} artık arkadaşın!`; this.tell(o.id, { k: 'note', m: `${me.nick} isteğini kabul etti!` }); } else { this.q('INSERT OR IGNORE INTO fr(a, b, ok, at) VALUES(?,?,0,?)', me.id, o.id, now); msg = 'İstek gönderildi.'; this.tell(o.id, { k: 'note', m: `${me.nick} seni arkadaş eklemek istiyor.` }); } }
      else if (b.op === 'accept') { if (!y || y.ok) return E('İstek bulunamadı.'); this.q('UPDATE fr SET ok = 1 WHERE a = ? AND b = ?', o.id, me.id); this.q('INSERT OR REPLACE INTO fr(a, b, ok, at) VALUES(?,?,1,?)', me.id, o.id, now); msg = `${o.nick} artık arkadaşın!`; this.tell(o.id, { k: 'note', m: `${me.nick} isteğini kabul etti!` }); }
      else if (b.op === 'remove') { this.q('DELETE FROM fr WHERE (a = ? AND b = ?) OR (a = ? AND b = ?)', me.id, o.id, o.id, me.id); msg = 'Kaldırıldı.'; } else return E('Bilinmeyen işlem');
      this.sync(o.id); return J({ msg, fr: this.friends(me.id) });
    }
    return E('Yok', 404);
  }
  webSocketMessage(ws, m) { if (typeof m !== 'string' || m.length > 400) return; let d; try { d = JSON.parse(m); } catch { return; } const a = ws.deserializeAttachment(); if (!a || this.lim('ws' + a.uid, 60, 60)) return; if (d.k === 'st') { const room = ROOM.test(d.room ?? '') ? d.room : null, lv = LV.test(d.lv ?? '') ? d.lv : null; if (room === a.room && lv === a.lv) return; ws.serializeAttachment({ ...a, room, lv }); this.around(a.uid); } else if (d.k === 'inv' && a.room) { const o = this.q('SELECT u.id FROM users u JOIN fr f ON f.b = u.id AND f.a = ? AND f.ok = 1 WHERE u.k = ?', a.uid, key(String(d.nick ?? '')))[0]; if (o) this.tell(o.id, { k: 'inv', from: a.nick, room: a.room, lv: a.lv }); } }
  gone(ws) { const a = ws.deserializeAttachment(); if (!a) return; const left = this.ctx.getWebSockets('u' + a.uid).filter(w => w !== ws && w.readyState === 1); if (!left.length) for (const r of this.q('SELECT b FROM fr WHERE a = ? AND ok = 1', a.uid)) this.tell(r.b, { k: 'off', nick: a.nick }); }
  webSocketClose(ws, c) { this.gone(ws); try { ws.close(c === 1005 || c === 1006 ? 1000 : c); } catch {} }
  webSocketError(ws) { this.gone(ws); }
}

export class Room extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.rate = new Map(); this.s = null; ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong')); ctx.blockConcurrencyWhile(async () => { this.s = (await ctx.storage.get('s')) ?? null; }); }
  all(x) { return this.ctx.getWebSockets().filter(w => w !== x && w.readyState === 1); }
  cast(m, x) { const s = typeof m === 'string' ? m : JSON.stringify(m); for (const w of this.all(x)) try { w.send(s); } catch {} }
  list(x) { return this.all(x).map(w => w.deserializeAttachment()).filter(Boolean); }
  drop(w, c, m) { try { w.send(JSON.stringify({ k: 'bye', c, m })); w.close(c, m); } catch {} }
  save() { return this.ctx.storage.put('s', this.s); }
  async dir(x) { const l = this.list(x), h = l.find(p => p.id === this.s.host); try { await this.env.HUB.getByName('hub').roomUpdate({ code: this.s.code, n: l.length, lv: this.s.lv, host: h?.name ?? l[0]?.name ?? '', pub: this.s.pub }); } catch {} }
  async fetch(rq) {
    if (rq.headers.get('upgrade') !== 'websocket') return E('WebSocket gerekli', 426); const u = new URL(rq.url), q = u.searchParams, cd = u.pathname.slice(9).toUpperCase(); const [c, s] = Object.values(new WebSocketPair()); const H = { status: 101, webSocket: c, headers: { 'sec-websocket-protocol': 'dbr' } }; const no = (k, m) => { s.accept(); s.close(k, m); return new Response(null, H); };
    const tok = (rq.headers.get('sec-websocket-protocol') ?? '').split(',').map(x => x.trim())[1]; const me = tok && tok !== 'misafir' ? await this.env.HUB.getByName('hub').whois(tok) : null; const live = this.list(); const mk = q.get('new') === '1';
    if (mk && live.length) return no(4409, 'Kod dolu'); if (!mk && (!this.s || !live.length)) return no(4404, 'Oda bulunamadı'); if (live.length >= 8) return no(4403, 'Oda dolu');
    if (mk) { const lv = q.get('lv') ?? ''; this.s = { code: cd, host: 1, next: 1, lv: LV.test(lv) ? lv : 'ada', at: Date.now(), pub: q.get('pub') === '1' }; await this.ctx.storage.deleteAlarm(); }
    const g = (q.get('n') ?? '').replace(/[^\p{L}\p{N}_ ]/gu, '').slice(0, 12) || 'Misafir'; const id = this.s.next++; const a = { id, name: me ? me.nick : '~' + g, hero: hero(q.get('h')), uid: me?.id ?? 0 }; if (me) for (const w of this.all()) if (w.deserializeAttachment()?.uid === me.id) { this.drop(w, 4000, 'Başka yerden bağlandın') }
    if (!live.some(p => p.id === this.s.host)) this.s.host = id; await this.save(); this.ctx.acceptWebSocket(s); s.serializeAttachment(a); s.send(JSON.stringify({ k: 'room', id, code: cd, host: this.s.host, lv: this.s.lv, at: this.s.at, now: Date.now(), pub: this.s.pub, ps: this.list(s).map(({ id, name, hero }) => ({ id, name, hero })) })); this.cast({ k: 'in', p: { id, name: a.name, hero: a.hero } }, s); this.ctx.waitUntil(this.dir()); return new Response(null, H);
  }
  async webSocketMessage(ws, m) {
    if (typeof m !== 'string' || m.length > 600) return; const a = ws.deserializeAttachment(); if (!a) return; const n = Date.now(); let r = this.rate.get(a.id); if (!r || n > r.t) this.rate.set(a.id, (r = { c: 0, t: n + 1000 })); if (++r.c > 45) return;
    let d; try { d = JSON.parse(m); } catch { return; }
    if (Array.isArray(d)) { if (d[0] === 'p' && d.length === 10 && d.every((v, i) => !i || Number.isFinite(v))) this.cast(JSON.stringify(['p', a.id, ...d.slice(1)]), ws); else if (d[0] === 'b' && a.id === this.s.host && d.length === 4) this.cast(JSON.stringify(['b', +d[1] || 0, d[2] ? 1 : 0, d[3] | 0]), ws); return; }
    if (d.k === 't') { ws.send(JSON.stringify({ k: 't', c: d.c, s: n })); return; }
    if (d.k === 'hero') { a.hero = hero(d.h); ws.serializeAttachment(a); this.cast({ k: 'hero', id: a.id, h: a.hero }, ws); }
    else if (d.k === 'em' && Number.isInteger(d.n) && d.n >= 0 && d.n < 16) this.cast({ k: 'em', id: a.id, n: d.n }, ws);
    else if (d.k === 'fin') this.cast({ k: 'fin', id: a.id, ms: d.ms | 0, st: d.st | 0 }, ws);
    else if (d.k === 'want' && LV.test(d.lv ?? '')) this.cast({ k: 'want', id: a.id, lv: d.lv }, ws);
    else if (d.k === 'start' && a.id === this.s.host && LV.test(d.lv ?? '')) { this.s.lv = d.lv; this.s.at = n; await this.save(); this.cast({ k: 'start', lv: d.lv, at: n, now: n }); this.ctx.waitUntil(this.dir()); }
    else if (d.k === 'pub' && a.id === this.s.host) { this.s.pub = !!d.v; await this.save(); this.cast({ k: 'pub', v: this.s.pub }); this.ctx.waitUntil(this.dir()); }
    else if (d.k === 'kick' && a.id === this.s.host) { const w = this.all(ws).find(w => w.deserializeAttachment()?.id === d.id); if (w) this.drop(w, 4005, 'Oda sahibi seni çıkardı'); }
  }
  async bye(ws) { const a = ws.deserializeAttachment(); if (!a || !this.s) return; this.rate.delete(a.id); const l = this.list(ws); if (this.s.host === a.id && l.length) { this.s.host = Math.min(...l.map(p => p.id)); await this.save(); } this.cast({ k: 'out', id: a.id, host: this.s.host }, ws); if (!l.length) await this.ctx.storage.setAlarm(Date.now() + 600000); await this.dir(ws); }
  async webSocketClose(ws, c) { await this.bye(ws); try { ws.close(c === 1005 || c === 1006 ? 1000 : c); } catch {} }
  async webSocketError(ws) { await this.bye(ws); }
  async alarm() { if (!this.all().length) { this.s = null; await this.ctx.storage.deleteAll(); } }
}
