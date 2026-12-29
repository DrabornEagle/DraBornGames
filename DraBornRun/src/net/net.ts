import type { HeroId } from '../game/types.ts'; import type { NetLink } from '../game/game.ts';
import { keepSet, set } from '../core/save.ts';
export const SRV = 'https://draborn-run.draborneagle.workers.dev'; const WS = SRV.replace('http', 'ws'); const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export interface Me { nick: string; hero: HeroId; stars: number; data: any } export interface Friend { nick: string; hero: HeroId; stars: number; on: boolean; room: string | null; lv: string | null } export interface Friends { list: Friend[]; inc: { nick: string; hero: HeroId }[]; out: { nick: string; hero: HeroId }[] }
export interface Mate { id: number; name: string; hero: HeroId } export interface PosMsg { t: number; x: number; y: number; z: number; vx: number; vy: number; vz: number; yaw: number; fl: number }
export class ApiError extends Error { constructor(m: string, public code: number) { super(m); } }
export interface NetHooks { friends(): void; note(m: string): void; invite(from: string, room: string, lv: string): void; room(): void; start(lv: string, first: boolean): void; mate(k: 'in' | 'out', m: Mate): void; hero(id: number, h: HeroId): void; emote(id: number, n: number): void; fin(id: number, ms: number, st: number): void; want(id: number, lv: string): void; pos(id: number, p: PosMsg): void; left(m: string): void }
/** Sunucu bağlantısı: hesap (REST), arkadaş kanalı ve oda (WebSocket) */
export class Net implements NetLink {
  me: Me | null = null; fr: Friends = { list: [], inc: [], out: [] }; hooks!: NetHooks; code = ''; id = 0; hostId = 0; lv = ''; at = 0; pub = false; mates = new Map<number, Mate>(); up = false; ping = 0;
  private hub: WebSocket | null = null; private rm: WebSocket | null = null; private hubTry = 0; private off = 0; private best = 1e9; private bs: { x: number; on: boolean; c: number } | null = null; private tick = 0; private want = 0; private hubT: any = 0; private lastS = 0; private retry = 0; private quiet = false;
  get token() { return set.token; } get inRoom() { return !!this.id; } get group() { return this.mates.size > 0; }
  async api<T = any>(path: string, body?: unknown, ms = 9000): Promise<T> { const c = new AbortController(); const t = setTimeout(() => c.abort(), ms); try { const r = await fetch(SRV + '/api/' + path, { method: body ? 'POST' : 'GET', headers: { ...(this.token ? { authorization: 'Bearer ' + this.token } : {}), ...(body ? { 'content-type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined, signal: c.signal }); const d: any = await r.json().catch(() => null); if (!r.ok || !d) throw new ApiError(d?.err ?? 'Sunucu yanıt vermedi. Biraz sonra tekrar dene.', r.status); this.up = true; return d; } catch (e) { if (e instanceof ApiError) throw e; this.up = false; throw new ApiError('Sunucuya ulaşılamadı. İnternetini kontrol et.', 0); } finally { clearTimeout(t); } }
  private login(d: { token: string; me: Me }) { set.token = d.token; keepSet(); this.me = d.me; this.openHub(); }
  async register(nick: string, pass: string, hero: HeroId) { const d = await this.api('register', { nick, pass, hero }); this.login(d); return d.rec as string; } async signIn(nick: string, pass: string) { this.login(await this.api('login', { nick, pass })); } async recover(nick: string, code: string, pass: string) { const d = await this.api('recover', { nick, code, pass }); this.login(d); return d.rec as string; }
  /** true: oturum geçerli, false: yok/geçersiz, null: çevrimdışı */
  async resume(): Promise<boolean | null> { if (!this.token) return false; try { const d = await this.api('me', undefined, 6000); this.me = d.me; this.fr = d.fr; this.openHub(); return true; } catch (e) { if ((e as ApiError).code === 401) { set.token = ''; keepSet(); return false; } return null; } }
  async logout() { try { await this.api('logout', {}); } catch {} this.forget(); } forget() { set.token = ''; keepSet(); this.me = null; this.fr = { list: [], inc: [], out: [] }; clearTimeout(this.hubT); const h = this.hub; this.hub = null; h?.close(); }
  async friend(op: 'add' | 'accept' | 'remove', nick: string) { const d = await this.api('friend', { op, nick }); this.fr = d.fr; this.hooks.friends(); return d.msg as string; }
  invite(nick: string) { this.hub?.readyState === 1 && this.hub.send(JSON.stringify({ k: 'inv', nick })); }
  private openHub() { if (!this.token || this.hub) return; const w = new WebSocket(WS + '/ws/hub', ['dbr', this.token]); this.hub = w; w.onopen = () => { this.hubTry = 0; this.state(); };
    w.onmessage = e => { if (e.data === 'pong') return; const d = JSON.parse(e.data); if (d.k === 'friends') { this.fr = { list: d.list, inc: d.inc, out: d.out }; this.hooks.friends(); } else if (d.k === 'off') { const f = this.fr.list.find(q => q.nick === d.nick); if (f) { f.on = false; f.room = f.lv = null; this.hooks.friends(); } } else if (d.k === 'note') this.hooks.note(d.m); else if (d.k === 'inv') this.hooks.invite(d.from, d.room, d.lv); };
    w.onclose = e => { if (this.hub !== w) return; this.hub = null; if (e.code !== 4001 && this.token) this.hubT = setTimeout(() => this.openHub(), Math.min(30000, 1500 * 2 ** this.hubTry++)); }; }
  private state() { if (this.hub?.readyState === 1) this.hub.send(JSON.stringify({ k: 'st', room: this.id ? this.code : null, lv: this.id ? this.lv : null })); }
  // ------------------------------------------------------------ oda
  private url(code: string, o: Record<string, string>) { return `${WS}/ws/room/${code}?` + new URLSearchParams(o); }
  /** Oda aç (create) ya da koda katıl */
  enter(o: { code?: string; create?: boolean; pub?: boolean; lv?: string; hero: HeroId }): Promise<void> {
    this.leave(true); const n = ++this.want; const code = (o.code ?? [...crypto.getRandomValues(new Uint8Array(5))].map(x => ABC[x % ABC.length]).join('')).toUpperCase(); const w = new WebSocket(this.url(code, { h: o.hero, n: set.guest || 'Misafir', ...(o.create ? { new: '1', lv: o.lv ?? 'ada', pub: o.pub ? '1' : '0' } : {}) }), ['dbr', this.token || 'misafir']);
    return new Promise((ok, no) => { let done = false; const fail = (m: string) => { if (!done) { done = true; no(new Error(m)); } }; const to = setTimeout(() => { fail('Oda yanıt vermedi.'); w.close(); }, 9000);
      w.onmessage = e => { if (n !== this.want) { w.close(); return; } if (e.data === 'pong') return; const d = JSON.parse(e.data); if (Array.isArray(d)) { if (d[0] === 'p') this.hooks.pos(d[1], { t: d[2], x: d[3], y: d[4], z: d[5], vx: d[6], vy: d[7], vz: d[8], yaw: d[9], fl: d[10] }); else if (d[0] === 'b') this.bs = { x: d[1], on: !!d[2], c: d[3] }; return; }
        switch (d.k) {
          case 'room': clearTimeout(to); done = true; this.rm = w; this.up = true; this.id = d.id; this.code = d.code; this.hostId = d.host; this.lv = d.lv; this.at = d.at; this.pub = d.pub; this.off = d.now - performance.now(); this.best = 400; this.mates.clear(); for (const m of d.ps) this.mates.set(m.id, m); this.retry = 0; [0, 400, 900, 1600, 2600].forEach(t => setTimeout(() => this.sync(), t)); this.state(); this.hooks.room(); ok(); break;
          case 't': { const now = performance.now(), rt = now - d.c; if (rt < this.best * 1.15) { this.best = Math.min(this.best, rt); this.off = d.s + rt / 2 - now; } this.ping = rt; break; }
          case 'in': this.mates.set(d.p.id, d.p); this.hooks.mate('in', d.p); this.hooks.room(); break;
          case 'out': { const m = this.mates.get(d.id); this.mates.delete(d.id); this.hostId = d.host; this.bs = null; if (m) this.hooks.mate('out', m); this.hooks.room(); break; }
          case 'start': this.lv = d.lv; this.at = d.at; this.bs = null; this.state(); this.hooks.start(d.lv, false); this.hooks.room(); break;
          case 'hero': { const m = this.mates.get(d.id); if (m) { m.hero = d.h; this.hooks.hero(d.id, d.h); } break; } case 'em': this.hooks.emote(d.id, d.n); break; case 'fin': this.hooks.fin(d.id, d.ms, d.st); break; case 'want': this.hooks.want(d.id, d.lv); break; case 'pub': this.pub = d.v; this.hooks.room(); break; case 'bye': this.quiet = true; this.drop(); this.hooks.left(d.m); break;
        } };
      w.onclose = e => { clearTimeout(to); fail(({ 4404: 'Bu oda artık yok.', 4403: 'Oda dolu.', 4409: 'Kod dolu, tekrar dene.' } as any)[e.code] ?? 'Odaya bağlanılamadı.'); if (this.rm !== w) return; this.drop(); if (this.quiet) return; const back = () => { if (n !== this.want || this.id) return; if (this.retry++ > 5) { this.hooks.left('Oda bağlantısı koptu.'); return; } this.enterAgain({ ...o, code, create: this.retry > 1 && !!o.create, lv: this.lv || o.lv }).catch(() => setTimeout(back, 1500 * this.retry)); }; setTimeout(back, 700); this.hooks.room(); };
    });
  }
  private async enterAgain(o: Parameters<Net['enter']>[0]) { const r = this.retry; const lv = this.lv; await this.enter(o); this.retry = r; if (this.lv !== lv) this.hooks.start(this.lv, true); }
  private drop() { this.rm = null; this.id = 0; this.bs = null; const l = [...this.mates.values()]; this.mates.clear(); l.forEach(m => this.hooks.mate('out', m)); this.state(); }
  leave(silent = false) { this.want++; const w = this.rm; this.quiet = false; if (w) { this.drop(); w.close(1000); } if (!silent) this.hooks.room(); }
  private send(o: unknown) { if (this.rm?.readyState === 1) this.rm.send(JSON.stringify(o)); } private sync() { this.send({ k: 't', c: performance.now() }); }
  start(lv: string) { this.send({ k: 'start', lv }); } ask(lv: string) { this.send({ k: 'want', lv }); } setHero(h: HeroId) { this.send({ k: 'hero', h }); } emote(n: number) { this.send({ k: 'em', n }); } fin(ms: number, st: number) { this.send({ k: 'fin', ms: Math.round(ms), st }); } setPub(v: boolean) { this.send({ k: 'pub', v }); } kick(id: number) { this.send({ k: 'kick', id }); }
  // NetLink
  time() { return this.id ? Math.max(0, (performance.now() + this.off - this.at) / 1000) : null; } host() { return !this.id || this.id === this.hostId; } boss() { return this.bs; } sendBoss(x: number, on: boolean, c: number) { if (this.group) this.send(['b', +x.toFixed(2), on ? 1 : 0, c]); }
  /** Her karede çağrılır: 12 Hz konum, 20 sn'de bir canlılık */
  pump(p: PosMsg | null) { const n = performance.now(); if (n - this.tick > 20000) { this.tick = n; for (const w of [this.hub, this.rm]) if (w?.readyState === 1) w.send('ping'); this.sync(); } if (p && this.group && n - this.lastS > 82) { this.lastS = n; const r = (v: number) => Math.round(v * 100) / 100; this.send(['p', Math.round(p.t * 1000) / 1000, r(p.x), r(p.y), r(p.z), r(p.vx), r(p.vy), r(p.vz), r(p.yaw), p.fl]); } }
}
export const net = new Net();
