import { LB } from './levels/dsl.ts'; import type { Game } from './game.ts'; import type { Level, Dim, HeroId } from './types.ts'; import type { StyleId } from '../render/styles.ts'; import { clamp, lerp, smooth } from '../core/math.ts';
/** Ana menü sahnesi: kahraman hiç durmadan stilden stile koşar. */
const TOUR: [string, StyleId, string, Dim, number][] = [['Ada', 'premium', 'island', 'back', 10], ['Tepe', 'bit8', 'pixelhill', 'side', 13], ['Bahçe', 'clay', 'claygarden', 'cine', 11.5], ['Şehir', 'neon', 'neon', 'side', 13], ['Kasaba', 'brick', 'factory', 'iso', 15], ['Defter', 'hand', 'notebook', 'side', 13], ['Kristal', 'highpoly', 'crystal', 'back', 10], ['Gece', 'hdpixel', 'nightcity', 'cine', 11.5]];
export function stage(): Level {
  const b = new LB(); TOUR.forEach(([n, st, bi, dim, frame], i) => { b.seg(n, st, bi, dim, { frame }); const L = b.s.lock; const d = L ? 6 : 7; b.g(9, { gap: i ? 2.6 : 0, d, z: 0 }).gem(3, 4, 1.5).g(5, { gap: 2.8, dy: 1, d }).gem(2, 1.6, 1.6).g(6, { gap: 3, dy: 0.8, d, dz: L ? 0 : 1.6 }).gem(3, 1, 1.6).g(7, { gap: 2.8, dy: -1.8, d, z: 0 }).gem(3, 2, 1.6); }); b.g(16, { gap: 0, d: 7 });
  return b.done({ id: 'sahne', n: 0, name: '', sub: '', story: [], par: 0, music: 'menu' });
}
export class MenuRun {
  private lv = stage(); private x = 3; private end: number; mode: 'run' | 'hero' = 'run'; /** arayüz nerede: 1 sol, 0 iki yan */ side = 1; on = false; private want = ''; onSeg: (s: StyleId) => void = () => {};
  constructor(private g: Game) { this.end = this.lv.segs[this.lv.segs.length - 1].x1 - 14; }
  async load(on: (f: number) => void) { this.on = false; await this.g.load(this.lv, on); this.g.paused = false; this.x = 3; this.g.warp(3, 0.02, 0); this.on = true; this.want = ''; this.g.E.iris(1); this.frame(true); }
  private frame(snap = false) {
    const g = this.g, E = g.E, s = g.w.segAt(this.x), wide = E.W / E.H > 1.05; const key = `${this.mode}${this.side}${s.i}${wide}${Math.round((E.W / E.H) * 10)}`; if (key === this.want && !snap) return; this.want = key; const A = E.W / E.H;
    if (this.mode === 'hero') { const f = wide ? 3.1 : 3.4; E.setDim('orbit', { yaw: 0.35, pitch: 0.08, fov: 26, frame: f, ox: wide ? f * A * 0.2 : 0, oy: wide ? 0.95 : -0.2 }, snap); }
    else { const f = s.frame ?? 12; const k = wide ? -f * A * 0.17 * this.side : 0; E.setDim(s.dim, { yaw: s.dim === 'back' ? -Math.PI / 2 + 0.42 : s.dim === 'front' ? s.yaw : s.yaw, pitch: s.pitch, fov: s.fov, frame: f, ox: s.dim === 'back' ? k * 0.9 : k, oy: wide ? 1.1 : s.dim === 'back' ? 0.4 : 0.6, fx: s.dim === 'back' ? 3 : 0 }, snap); }
  }
  setHero(h: HeroId) { this.g.setHero(h); this.g.hero.kick(7); this.g.hero.emote = 1.2; }
  update(dt: number) {
    const g = this.g; if (!this.on || g.lv !== this.lv) return; const p = g.p, P = this.lv.path; dt = Math.min(dt, 0.05); g.t += dt; p.hp = 3; p.inv = 0;
    if (this.mode === 'run') {
      const V = 7.2; this.x += V * dt; if (this.x > this.end) { this.x = 3; g.sim.got.clear(); g.warp(3, 0.02, 0); g.enterSeg(0, false); this.want = ''; }
      let i = P.findIndex(q => q.x + q.w / 2 >= this.x); if (i < 0) i = P.length - 1; const b = P[i], a = P[Math.max(0, i - 1)]; const x0 = a.x + a.w / 2, x1 = b.x - b.w / 2; const oy = p.y, oz = p.z; let y = b.y, air = false; const T0 = x0 - 0.35, T1 = x1 + 0.35; if (i && this.x < T1 && x1 - x0 > 0.5) { const f = clamp((this.x - T0) / (T1 - T0), 0, 1); air = true; y = lerp(a.y, b.y, f) + (1.5 + Math.max(0, b.y - a.y) * 0.5) * 4 * f * (1 - f); }
      const z = a === b ? b.z : lerp(a.z, b.z, smooth((this.x - a.x) / (b.x - a.x || 1))); p.x = this.x; p.y = y + 0.02; p.z = z; p.vx = V; p.vy = air ? (p.y - oy) / dt : 0; p.vz = (z - oz) / dt; p.ground = !air; p.yaw = Math.atan2(p.vx, clamp(p.vz, -4, 4));
      for (const e of g.w.near(this.x)) if (e.k === 'gem' && !g.sim.got.has(e.id) && Math.hypot(e.x - p.x, e.y - p.y - 0.8) < 1.1) { g.sim.got.add(e.id); g.onEv({ k: 'gem', id: e.id, x: e.x, y: e.y, z: e.z }, { mx: 0, mz: 0, jump: false, jumpP: false, abil: false, abilP: false, shiftP: false }); }
    } else { p.vx = p.vy = p.vz = 0; const b = P.reduce((q, r) => (Math.abs(r.x - this.x) < Math.abs(q.x - this.x) ? r : q)); this.x += (b.x - this.x) * Math.min(1, dt * 5); p.x = this.x; p.y += (b.y + 0.02 - p.y) * Math.min(1, dt * 12); p.z += (b.z - p.z) * Math.min(1, dt * 5); p.ground = Math.abs(p.y - b.y) < 0.2; p.yaw = 0.35 + Math.sin(g.E.time * 0.5) * 0.18; for (const e of g.w.near(this.x)) if (e.k === 'gem' && Math.abs(e.x - p.x) < 5) g.sim.got.add(e.id); }
    const s = g.w.segAt(p.x); if (s.i !== (g as any).seg) { g.enterSeg(s.i, false); this.want = ''; this.onSeg(s.style); } this.frame();
  }
}
