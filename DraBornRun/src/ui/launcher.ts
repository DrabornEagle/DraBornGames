import { h, icon, face } from './dom.ts'; import { Logo } from './logo.ts'; import { NEWS } from './data.ts'; import { net, SRV } from '../net/net.ts'; import { audio } from '../audio/audio.ts';
import bosses from '../art/bosses.webp'; import a1 from '../art/lv-blok.webp'; import a2 from '../art/lv-neon.webp'; import a3 from '../art/lv-kil.webp'; import a4 from '../art/lv-ay.webp'; import a5 from '../art/lv-kristal.webp'; import a6 from '../art/lv-ada.webp';
/** Android kabuğu bu nesneyi sağlar; webde yoktur */
export interface Native { info(): string; check(): void; install(): void; ready(): void; share(t: string): void; vibrate?(ms: number): void; exit?(): void }
export const native = (window as any).DBR as Native | undefined; declare const __BUILD__: string, __VER__: string; export const BUILD = __BUILD__, VER = __VER__; /* tools/version.mjs okur */ (window as any).__mark = `__DBR_BUILD:${__BUILD__}__`;
type Upd = { k: 'none' | 'get' | 'verify' | 'done' | 'apk' | 'err'; got?: number; all?: number; v?: string; notes?: string[]; m?: string };
const mb = (n: number) => (n / 1048576).toFixed(1).replace('.', ',') + ' MB';
/** MMORPG istemcisi gibi: sürümü denetler, yamayı indirir, dünyayı kurar, sonra OYNA açılır */
export class Launcher {
  el: HTMLElement; logo = new Logo('big'); private bar: HTMLElement; private msg: HTMLElement; private sub: HTMLElement; private pct: HTMLElement; private go: HTMLButtonElement; private news: HTMLElement; private srv: HTMLElement; private p = 0; private raf = 0; private goal = 0; onGo: () => void = () => {};
  constructor() {
    this.bar = h('div.patch'); this.msg = h('b', 'Kapılar açılıyor'); this.sub = h('span', ''); this.pct = h('span.pct', '%0'); this.go = h<HTMLButtonElement>('button.pf.go', { disabled: true, 'data-first': '', onclick: () => this.onGo() }, h('span', 'Oyna')); this.news = h('div.news'); this.srv = h('div.srv', h('i.dot'), h('span', 'Sunucu aranıyor'));
    const strip = [a1, a2, a3, a4, a5, a6].map((u, i) => h('div.strip', { style: { '--n': i } }, h('i', { style: { backgroundImage: `url(${u})` } })));
    this.el = h('section.scr.launch', h('div.strips', { 'aria-hidden': 'true' }, strip), h('div.lmoon', { 'aria-hidden': 'true', style: { backgroundImage: `url(${bosses})` } }), h('div.lcast', { 'aria-hidden': 'true' }, ['granit', 'lumi', 'alaz', 'nyx', 'volt', 'pofu'].map(x => face(x, 'full'))), h('div.lshade'), this.logo.el, this.news, h('div.dock', this.srv, h('div.pwrap', h('div.pinfo', this.msg, this.sub), h('div.track', { role: 'progressbar', 'aria-label': 'Yükleme' }, this.bar, face('alaz', 'full'), h('i.flag')), this.pct), this.go), h('div.lver', `Sürüm ${VER}, yapı ${BUILD}`)); this.paper(NEWS[0].title, `Sürüm ${NEWS[0].v}`, NEWS[0].items);
  }
  private paper(t: string, v: string, items: string[]) { this.news.replaceChildren(h('h2', t), h('small', v), h('ul', items.map(x => h('li', x)))); }
  set(f: number, m?: string, s = '') { this.goal = Math.max(this.goal, f); if (m) { this.msg.textContent = m; this.sub.textContent = s; } if (!this.raf) { const run = () => { this.p += (this.goal - this.p) * 0.12; if (this.goal - this.p < 0.002) this.p = this.goal; this.el.style.setProperty('--p', String(this.p)); this.pct.textContent = '%' + Math.round(this.p * 100); this.raf = this.p < this.goal ? requestAnimationFrame(run) : 0; }; this.raf = requestAnimationFrame(run); } }
  private rewind() { this.goal = this.p = 0; }
  async status() { try { const d = await net.api<{ online: number }>('status', undefined, 7000); this.srv.className = 'srv ok'; this.srv.lastChild!.textContent = d.online > 0 ? `Sunucu açık, ${d.online} kişi çevrimiçi` : 'Sunucu açık'; } catch { this.srv.className = 'srv no'; this.srv.lastChild!.textContent = 'Sunucu kapalı, tek başına oynanır'; } }
  /** Yeni sürüm varsa kurar; true dönerse sayfa yeniden yüklenecek */
  async update(): Promise<boolean> {
    this.set(0.06, 'Sürüm denetleniyor');
    if (native) return new Promise(ok => { let done = false; const end = (v: boolean) => { if (!done) { done = true; ok(v); } }; const t = setTimeout(() => end(false), 12000); (window as any).dbrUpdate = (u: Upd) => {
      if (u.notes?.length) this.paper('Yeni yama', `Sürüm ${u.v}`, u.notes);
      if (u.k === 'none' || u.k === 'err') { clearTimeout(t); if (u.k === 'err' && u.m) this.set(0.1, u.m); end(false); } else if (u.k === 'get') { clearTimeout(t); if (!u.got) this.rewind(); this.el.classList.add('upd'); this.set((u.got ?? 0) / (u.all || 1) * 0.96, 'Yama indiriliyor', `${mb(u.got ?? 0)} / ${mb(u.all ?? 0)}`); } else if (u.k === 'verify') this.set(0.98, 'Dosyalar doğrulanıyor'); else if (u.k === 'done') { this.set(1, 'Yama kuruldu', 'Yeniden açılıyor'); clearTimeout(t); setTimeout(() => location.reload(), 700); done = true; }
      else if (u.k === 'apk') { clearTimeout(t); this.set(1, 'Yeni uygulama hazır', 'Kurmak için dokun'); this.go.disabled = false; this.go.firstChild!.textContent = 'Kur'; const old = this.onGo; this.onGo = () => { native!.install(); this.go.firstChild!.textContent = 'Oyna'; this.onGo = old; end(false); }; } }; native!.check(); });
    try { const c = new AbortController(); setTimeout(() => c.abort(), 4000); const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store', signal: c.signal }); if (r.ok) { const v = await r.json(); if (v.build && v.build !== BUILD && BUILD !== 'dev' && sessionStorage.getItem('dbr.y') !== v.build) { sessionStorage.setItem('dbr.y', v.build); this.set(0.9, 'Yeni sürüm bulundu', 'Yeniden açılıyor'); await new Promise(q => setTimeout(q, 700)); const u = new URL(location.href); u.searchParams.set('y', v.build); location.replace(u); return true; } } } catch {} return false;
  }
  ready() { this.set(1, 'Hazır', 'Koşu seni bekliyor'); this.go.disabled = false; this.el.classList.add('rdy'); this.go.focus({ preventScroll: true }); native?.ready(); }
  bye() { this.logo.stop(); this.el.classList.add('out'); setTimeout(() => this.el.remove(), 900); audio.sting('logo'); void SRV; void icon; }
}
