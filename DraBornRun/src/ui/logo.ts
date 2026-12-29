import { h } from './dom.ts'; import url from '../art/logo.webp'; import type { StyleId } from '../render/styles.ts';
/** Her harfi başka stilde duran, dokununca ya da dünya değişince dönüşen logo */
const ROWS = ['premium', 'brick', 'bit8', 'clay', 'neon', 'hand', 'lowpoly', 'highpoly']; const MIX = [0, 1, 6, 2, 3, 4, 7, 5, 1, 0]; const MAP: Partial<Record<StyleId, number>> = { premium: 0, brick: 1, blocky: 0, micro: 0, bit8: 2, bit16: 2, retro: 6, hdpixel: 2, clay: 3, iso: 3, neon: 4, hand: 5, ink: 5, origami: 6, lowpoly: 6, highpoly: 7, cine: 7 };
export class Logo {
  el: HTMLElement; private L: HTMLElement[] = []; private T: any = 0; private n = 0;
  constructor(cls = '') { const mk = (i: number) => { const e = h('span.lt', { style: { '--c': i, '--r': MIX[i], '--d': i } }); e.addEventListener('pointerdown', () => this.flip(i, (Number(e.style.getPropertyValue('--r')) + 1) % ROWS.length)); this.L.push(e); return e; }; const a = h('span.w1', [0, 1, 2, 3, 4, 5, 6].map(mk)), b = h('span.w2', [7, 8, 9].map(mk)); this.el = h('div.logo' + (cls ? '.' + cls : ''), { role: 'img', 'aria-label': 'DraBornRun', style: { '--sheet': `url(${url})` } }, a, b); }
  flip(i: number, r: number) { const e = this.L[i]; if (Number(e.style.getPropertyValue('--r')) === r) return; e.classList.remove('fl'); void e.offsetWidth; e.classList.add('fl'); setTimeout(() => e.style.setProperty('--r', String(r)), 150); }
  /** Dünya hangi stildeyse harfler sırayla ona döner, sonra yine karışır */
  wave(s: StyleId) { clearTimeout(this.T); const r = MAP[s] ?? 0, n = ++this.n; this.L.forEach((_, i) => setTimeout(() => n === this.n && this.flip(i, r), i * 45)); this.T = setTimeout(() => this.mix(), 2600); }
  mix() { const n = this.n; this.L.forEach((_, i) => setTimeout(() => n === this.n && this.flip(i, MIX[i]), i * 60)); }
  stop() { clearTimeout(this.T); this.n++; }
}
