import type { HeroId, Input, Level } from './types.ts';
import { Sim, World, newPlayer, clonePlayer, PState, chaseStep, ChaseState } from './sim.ts';
/** Işın araması yapan bot: bölümün hasarsız ve yalnız temel zıplamayla bitirilebildiğini kanıtlar */
interface Node { p: PState; t: number; c: ChaseState | null; j: boolean; s: number; par: Node | null; a: number[] }
export interface BotResult { ok: boolean; time: number; x: number; seg: string; steps: number; trail: number[][] }
export function solve(lv: Level, o: { beam?: number; hero?: HeroId; maxT?: number; from?: number } = {}): BotResult {
  const w = new World(lv), sim = new Sim(w); sim.collect = false; const beam = o.beam ?? 26, F = 9, dt = 1 / 60, maxT = o.maxT ?? 240; const P = lv.path; let steps = 0;
  const p0 = newPlayer(o.hero ?? 'pofu', lv.spawn); let layer: Node[] = [{ p: p0, t: 0, c: null, j: false, s: 0, par: null, a: [0, 0, 0] }]; let best = layer[0];
  const target = (p: PState) => { let i = 0; while (i < P.length - 1 && P[i].x + P[i].w / 2 < p.x + 0.7) i++; return P[i]; };
  while (layer.length) {
    const next = new Map<string, Node>();
    for (const n of layer) {
      const seg = w.segAt(n.p.x); const lock = seg.lock || n.p.flat; const tg = target(n.p); const tz = Math.max(-1, Math.min(1, (tg.z - n.p.z) * 0.9)); const acts: number[][] = [];
      if (seg.auto) for (const mz of [tz, 0, 1, -1]) { acts.push([1, mz, 0], [1, mz, 1]); } else if (lock) for (const mx of [1, 0, -1]) acts.push([mx, 0, 0], [mx, 0, 1]); else for (const [mx, mz] of [[1, tz], [1, 0], [0.15, tz], [0.5, 1], [0.5, -1], [0, 0], [-0.8, 0]]) acts.push([mx, mz, 0], [mx, mz, 1]);
      for (const a of acts) {
        const j = a[2] === 1; if (j && !n.p.ground && n.p.coy <= 0 && !n.j && n.p.rail < 0) continue; const p = clonePlayer(n.p); const c = n.c ? { ...n.c } : null; const I: Input = { mx: a[0], mz: a[1], jump: j, jumpP: false, abil: false, abilP: false, shiftP: false }; let t = n.t, dead = false, cs = c; const hp = p.hp;
        for (let f = 0; f < F; f++) { I.jumpP = f === 0 && j && !n.j || (f === 0 && j && n.p.ground); sim.ev.length = 0; sim.step(p, I, t, dt); t += dt; steps++; if (p.hp < hp || p.dead) { dead = true; break; } if (p.done) break; const ch = w.chaseAt(p.x); if (ch && p.x > ch.x0 + 5) { if (!cs) cs = { on: true, x: ch.x0 - 13, v: 0, c: 0, roar: 0, done: false }; chaseStep(cs, ch, p.x, dt); if (cs.x > p.x - 0.9) { dead = true; break; } } else if (!ch) cs = null; }
        if (dead) continue; if (!p.ground && p.rail < 0 && p.vy < 0) { let lo = Infinity; for (const q of P) if (q.x + q.w / 2 > p.x - 1 && q.x - q.w / 2 < p.x + 12) lo = Math.min(lo, q.y); if (p.y < lo - 3.2) continue; } const g = target(p); const s = p.x + 0.12 * p.y - (lock ? 0 : 0.12 * Math.abs(p.z - g.z)) + (p.ground ? 0.3 : 0); const nn: Node = { p, t, c: cs, j: j && !p.ground, s, par: n, a };
        if (p.done) { const trail: number[][] = []; for (let q: Node | null = nn; q; q = q.par) trail.push([q.t, q.p.x, q.p.y, q.p.z, ...q.a]); return { ok: true, time: t, x: p.x, seg: '', steps, trail: trail.reverse() }; }
        const key = `${Math.round(p.x * 1.4)}|${Math.round(p.y * 1.2)}|${lock ? 0 : Math.round(p.z)}|${p.ground ? 1 : p.vy > 0 ? 2 : 3}`; const old = next.get(key); if (!old || old.s < s) next.set(key, nn);
      }
    }
    layer = [...next.values()].sort((a, b) => b.s - a.s).slice(0, beam); if (layer.length && layer[0].p.x > best.p.x) best = layer[0]; if (layer.length && layer[0].t > maxT) break;
  }
  return { ok: false, time: best.t, x: best.p.x, seg: w.segAt(best.p.x).name, steps, trail: [] };
}
