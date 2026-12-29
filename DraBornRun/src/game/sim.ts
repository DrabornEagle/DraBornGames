import type { Block, Chase, Ent, HeroId, Input, Level, Seg } from './types.ts';
import type { V3 } from '../core/math.ts';
import { clamp, TAU, smooth } from '../core/math.ts';

export const PHY = { run: 8.5, auto: 9.6, acc: 72, air: 44, fric: 62, gUp: 38, gDown: 46, jump: 14.5, fall: 25, coy: 0.11, buf: 0.13, r: 0.34, h: 1.5, step: 0.45, beat: 0.5 };
export const frac = (v: number) => v - Math.floor(v);
export interface Box { x0: number; y0: number; z0: number; x1: number; y1: number; z1: number; k: string; ow: boolean; e: Ent | null; b: Block | null }

/** Varlığın t anındaki yer değiştirmesi */
export function pose(e: Ent, t: number, o: V3 = [0, 0, 0]): V3 {
  o[0] = e.x; o[1] = e.y; o[2] = e.z; const f = t / e.T + e.p;
  switch (e.k) {
    case 'move': case 'saw': { const s = 0.5 - 0.5 * Math.cos(f * TAU); if (e.a) { o[0] += e.a[0] * s; o[1] += e.a[1] * s; o[2] += e.a[2] * s; } break; }
    case 'crush': { const q = frac(f); const s = q < 0.46 ? 0 : q < 0.54 ? ((q - 0.46) / 0.08) ** 2 : q < 0.68 ? 1 : 1 - smooth((q - 0.68) / 0.32); o[0] += e.a![0] * s; o[1] += e.a![1] * s; o[2] += e.a![2] * s; break; }
    case 'pend': { const an = Math.sin(f * TAU) * (e.a?.[0] ?? 1.05); const L = e.h; const s = Math.sin(an) * L; o[1] -= Math.cos(an) * L; if (e.ax === 'zy') o[2] += s; else o[0] += s; break; }
    case 'mob': { const q = frac(f) * 2; const s = q < 1 ? q : 2 - q; o[0] += (e.a?.[0] ?? 0) * s; o[2] += (e.a?.[2] ?? 0) * s; break; }
    case 'bat': { o[0] += Math.cos(f * TAU) * (e.a?.[0] ?? 1.5); o[1] += Math.sin(f * TAU * 2) * (e.a?.[1] ?? 0.6); o[2] += Math.sin(f * TAU) * (e.a?.[2] ?? 0); break; }
    case 'cannon': { const q = frac(f); o[0] += e.a![0] * q; o[1] += e.a![1] * q; o[2] += e.a![2] * q; break; }
    case 'gem': case 'prism': break;
  }
  return o;
}
export const phaseOn = (e: Ent, t: number) => ((Math.floor(t / e.T + e.p) % 2) + 2) % 2 === e.n;
export const laserOn = (e: Ent, t: number) => frac(t / e.T + e.p) < 0.46;
export const laserWarn = (e: Ent, t: number) => { const f = frac(t / e.T + e.p); return f > 0.84; };
const SOLID = new Set(['move', 'fall', 'phase', 'crush', 'belt', 'cloud']);

/** Mekânsal indeks: bölüm verisinden sorgulanabilir dünya */
export class World {
  segs: Seg[]; private st = new Map<number, Block[]>(); private en = new Map<number, Ent[]>(); ents: Ent[] = []; byId = new Map<number, Ent>(); checks: Ent[] = []; rails: Ent[] = []; killY: number[] = [];
  constructor(public lv: Level) {
    this.segs = lv.segs; const add = <T>(m: Map<number, T[]>, a: number, b: number, v: T) => { for (let i = Math.floor(a / 8); i <= Math.floor(b / 8); i++) { let l = m.get(i); if (!l) m.set(i, (l = [])); l.push(v); } };
    for (const s of lv.segs) { this.killY.push(s.yMin - 9); for (const b of s.blocks) add(this.st, b.x - b.w / 2, b.x + b.w / 2, b); for (const e of s.ents) { this.ents.push(e); this.byId.set(e.id, e); let a = e.x - e.w / 2 - 1.5, b = e.x + e.w / 2 + 1.5; if (e.a) { const k = e.k === 'bat' ? Math.abs(e.a[0]) : 0; a = Math.min(a, a + e.a[0]) - k; b = Math.max(b, b + e.a[0]) + k; } if (e.k === 'pend') { a -= e.h; b += e.h; } if (e.k === 'rotor') { a -= e.w; b += e.w; } if (e.pts) { a = Math.min(...e.pts.map(p => p[0])) - 1; b = Math.max(...e.pts.map(p => p[0])) + 1; } add(this.en, a, b, e); if (e.k === 'check') this.checks.push(e); if (e.k === 'rail') this.rails.push(e); } }
    this.checks.sort((a, b) => a.x - b.x);
  }
  segAt(x: number): Seg { const s = this.segs; let i = 0; while (i < s.length - 1 && x >= s[i].x1) i++; return s[i]; }
  near(x: number): Ent[] { return this.en.get(Math.floor(x / 8)) ?? []; }
  statics(x: number): Block[] { return this.st.get(Math.floor(x / 8)) ?? []; }
  chaseAt(x: number): Chase | null { for (const c of this.lv.chases) if (x >= c.x0 && x < c.x1) return c; return null; }
}

export interface PState {
  x: number; y: number; z: number; vx: number; vy: number; vz: number; yaw: number; ground: boolean; gk: string; gid: number; gx: number; gy: number; gz: number;
  coy: number; buf: number; rising: boolean; air: number; wall: number; wallT: number; dash: number; dvx: number; dvz: number; cd: number; glide: number; glideOn: boolean; pound: boolean; shield: number; inv: number; hp: number; dead: number;
  rail: number; rs: number; rv: number; railCd: number; flat: boolean; cp: number; stun: number; cloud: { x: number; y: number; z: number; t: number } | null; fall: Record<number, number>; kill: Record<number, number>; hero: HeroId; done: boolean; airT: number; boost: number; seg: number; bubble: number;
}
export type Ev = { k: 'jump' | 'djump' | 'land' | 'hurt' | 'die' | 'spring' | 'gem' | 'prism' | 'check' | 'stomp' | 'dash' | 'blink' | 'pound' | 'quake' | 'shield' | 'cloud' | 'rail' | 'boost' | 'goal' | 'crumble' | 'shift' | 'wall' | 'step' | 'glide' | 'portal' | 'block'; id?: number; v?: number; x: number; y: number; z: number };
export function newPlayer(hero: HeroId, at: V3): PState { return { x: at[0], y: at[1], z: at[2], vx: 0, vy: 0, vz: 0, yaw: Math.PI / 2, ground: false, gk: '', gid: -1, gx: 0, gy: 0, gz: 0, coy: 0, buf: 0, rising: false, air: 0, wall: 0, wallT: 0, dash: 0, dvx: 0, dvz: 0, cd: 0, glide: 0, glideOn: false, pound: false, shield: 0, inv: 0, hp: 3, dead: 0, rail: -1, rs: 0, rv: 0, railCd: 0, flat: false, cp: -1, stun: 0, cloud: null, fall: {}, kill: {}, hero, done: false, airT: 0, boost: 0, seg: 0, bubble: 0 }; }
export const clonePlayer = (p: PState): PState => ({ ...p, cloud: p.cloud ? { ...p.cloud } : null, fall: { ...p.fall }, kill: { ...p.kill } });

const T3: V3 = [0, 0, 0], T4: V3 = [0, 0, 0];
export class Sim {
  boxes: Box[] = []; private pool: Box[] = []; ev: Ev[] = []; got = new Set<number>(); collect = true;
  constructor(public w: World) {}
  private box(x: number, yTop: number, z: number, w: number, h: number, d: number, k: string, ow: boolean, e: Ent | null, b: Block | null) { let q = this.pool[this.boxes.length]; if (!q) { q = { x0: 0, y0: 0, z0: 0, x1: 0, y1: 0, z1: 0, k: '', ow: false, e: null, b: null }; this.pool.push(q); } q.x0 = x - w / 2; q.x1 = x + w / 2; q.y1 = yTop; q.y0 = yTop - h; q.z0 = z - d / 2; q.z1 = z + d / 2; q.k = k; q.ow = ow; q.e = e; q.b = b; this.boxes.push(q); }
  /** Oyuncu çevresindeki katı kutuları topla */
  gather(p: PState, t: number) {
    this.boxes.length = 0; const w = this.w; const X = p.x; const seen = new Set<unknown>();
    for (const s of [-1.2, 1.2]) for (const b of w.statics(X + s)) { if (seen.has(b)) continue; seen.add(b); if (Math.abs(b.y - p.y) < 7 + b.h) this.box(b.x, b.y, b.z, b.w, b.h, b.d, b.k, !!b.ow, null, b); }
    for (const s of [-1.2, 1.2]) for (const e of w.near(X + s)) { if (!SOLID.has(e.k) || seen.has(e)) continue; seen.add(e); if (e.k === 'phase' && !phaseOn(e, t)) continue; if (e.k === 'fall') { const f = p.fall[e.id]; if (f !== undefined && t - f > 0.55 && t - f < 3.4) continue; } pose(e, t, T3); this.box(T3[0], T3[1], T3[2], e.w, e.h, e.d, e.m ?? 'wood', !!e.ow, e, null); }
    if (p.cloud && t - p.cloud.t < 2.2) this.box(p.cloud.x, p.cloud.y, p.cloud.z, 2.4, 0.4, 2.4, 'cloud', true, null, null);
  }
  private emit(k: Ev['k'], p: PState, id?: number, v?: number) { this.ev.push({ k, id, v, x: p.x, y: p.y, z: p.z }); }
  hurt(p: PState, t: number, dx = 0, dz = 0, fatal = false) {
    if (p.dead || p.bubble > 0) return; if (!fatal && p.inv > 0) return;
    if (!fatal && p.shield > 0) { p.shield = 0; p.inv = 0.9; p.vy = 8; this.emit('block', p); return; }
    p.hp -= fatal ? 3 : 1; p.inv = 1.3; p.rail = -1; p.dash = 0; if (p.hp <= 0) { p.dead = 0.0001; p.hp = 0; this.emit('die', p); return; }
    p.vy = 9; const l = Math.hypot(dx, dz) || 1; p.vx = (dx / l) * 7; p.vz = (dz / l) * 7; p.stun = 0.22; p.ground = false; p.coy = 0; this.emit('hurt', p);
  }
  respawn(p: PState, at?: V3) { const c = this.w.checks.find(e => e.id === p.cp); const s = at ?? (c ? [c.x, c.y + 0.1, c.z] as V3 : this.w.lv.spawn); const n = newPlayer(p.hero, s); n.cp = p.cp; n.inv = 1.4; n.seg = this.w.segAt(s[0]).i; Object.assign(p, n); }

  step(p: PState, I: Input, t: number, dt: number) {
    if (p.dead) { p.dead += dt; return; } if (p.done) { p.vx *= 0.9; p.vz *= 0.9; I = { ...I, mx: 0, mz: 0, jumpP: false, abilP: false }; }
    const w = this.w, seg = w.segAt(p.x); if (seg.i !== p.seg) { p.seg = seg.i; p.flat = seg.flat; }
    if (seg.shift && I.shiftP) { p.flat = !p.flat; this.emit('shift', p, undefined, p.flat ? 1 : 0); }
    const lock = seg.lock || p.flat; let mx = I.mx, mz = lock ? 0 : I.mz; if (seg.auto && !p.done) mx = 1 + clamp(I.mx, -1, 1) * 0.12;
    p.inv = Math.max(0, p.inv - dt); p.cd = Math.max(0, p.cd - dt); p.stun = Math.max(0, p.stun - dt); p.shield = Math.max(0, p.shield - dt); p.railCd = Math.max(0, p.railCd - dt); p.boost = Math.max(0, p.boost - dt); p.coy = Math.max(0, p.coy - dt); p.wallT = Math.max(0, p.wallT - dt);
    if (I.jumpP) p.buf = PHY.buf; else p.buf = Math.max(0, p.buf - dt);
    if (p.bubble > 0) { p.bubble -= dt; p.vx += (mx * 7 - p.vx) * 4 * dt; p.vz += (mz * 7 - p.vz) * 4 * dt; p.vy += (1.2 - p.vy) * 4 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (I.jumpP || p.bubble <= 0) { p.bubble = 0; p.inv = 1; p.vy = 6; } return; }
    // --- ray ---
    if (p.rail >= 0) { this.railStep(p, I, dt); this.touch(p, t, seg); return; }
    const kx = p.ground ? p.gk : ''; const ice = kx === 'ice'; const top = (seg.auto ? PHY.auto : PHY.run) * (p.boost > 0 ? 1.55 : 1);
    if (p.stun <= 0 && p.dash <= 0) {
      const ml = Math.hypot(mx, mz); const cap = seg.auto ? 1.12 : 1; if (ml > cap) { mx *= cap / ml; mz *= cap / ml; } const tx = mx * top, tz = mz * top; const moving = ml > 0.05; const a = (p.ground ? (ice ? 16 : moving ? PHY.acc : PHY.fric) : moving ? PHY.air : 22) * (p.boost > 0 ? 1.6 : 1) * dt; const dx = tx - p.vx, dz = tz - p.vz, dl = Math.hypot(dx, dz); if (dl <= a) { p.vx = tx; p.vz = tz; } else { p.vx += (dx / dl) * a; p.vz += (dz / dl) * a; }
      if (moving) p.yaw = Math.atan2(mx, mz);
    }
    // --- zıplama ---
    const doJump = (v: number, k: Ev['k']) => { p.vy = v; p.buf = 0; p.coy = 0; p.ground = false; p.gid = -1; p.rising = true; p.pound = false; this.emit(k, p); };
    if (p.buf > 0 && p.stun <= 0) {
      if (p.ground || p.coy > 0) doJump(PHY.jump, 'jump');
      else if (p.hero === 'nyx' && p.wallT > 0) { doJump(PHY.jump * 0.96, 'wall'); if (p.wall === 1 || p.wall === -1) p.vx = p.wall * 8.5; else p.vz = (p.wall / 2) * 8.5; p.yaw = Math.atan2(p.vx, p.vz); p.wallT = 0; }
      else if (p.hero === 'lumi' && p.air < 1) { p.air++; doJump(PHY.jump * 0.92, 'djump'); }
    }
    if (I.abilP && p.stun <= 0) this.ability(p, I, t);
    // --- yerçekimi ---
    let g = p.vy > 0 ? (p.rising && !I.jump ? PHY.gUp * 2.1 : PHY.gUp) : PHY.gDown; if (p.vy <= 0) p.rising = false; let fall = PHY.fall;
    p.glideOn = false; if (p.hero === 'alaz' && !p.ground && p.vy < 0 && (I.jump || I.abil) && p.glide < 1.5 && !p.pound) { p.glideOn = true; if (p.glide === 0) this.emit('glide', p); p.glide += dt; fall = 2.1; g = 60; if (p.vy < -2.1) p.vy = -2.1; }
    if (p.pound) { fall = 34; g = 130; p.vx *= 0.9; p.vz *= 0.9; }
    if (p.dash > 0) { p.dash -= dt; p.vx = p.dvx; p.vz = p.dvz; p.vy = 0; if (p.dash <= 0) { p.vx *= 0.5; p.vz *= 0.5; } } else p.vy = Math.max(-fall, p.vy - g * dt);
    // --- taşıyan zemin ---
    this.gather(p, t); if (p.ground && p.gid >= 0) { const e = w.byId.get(p.gid); if (e) { pose(e, t, T3); pose(e, t - dt, T4); const mx2 = T3[0] - T4[0], my = T3[1] - T4[1], mz2 = T3[2] - T4[2]; p.x += mx2; p.z += lock ? 0 : mz2; p.y += my; if (e.k === 'belt') { p.x += e.a![0] * dt; if (!lock) p.z += e.a![2] * dt; } } }
    const R = PHY.r, H = PHY.h; const wasG = p.ground, vy0 = p.vy; p.wall = p.wallT > 0 ? p.wall : 0;
    const zHit = (b: Box) => p.z + R > b.z0 && p.z - R < b.z1;
    // x
    const ax = (axis: 0 | 2) => {
      const v = axis === 0 ? p.vx : p.vz; if (axis === 0) p.x += v * dt; else p.z += v * dt;
      for (const b of this.boxes) { if (b.ow || !(p.x + R > b.x0 && p.x - R < b.x1 && zHit(b) && p.y < b.y1 - 0.03 && p.y + H > b.y0 + 0.03)) continue;
        if (b.y1 - p.y <= PHY.step && p.vy <= 0.1 && !this.blocked(p, b.y1)) { p.y = b.y1; continue; }
        const l = p.x + R - b.x0, r = b.x1 - (p.x - R), n = p.z + R - b.z0, f = b.z1 - (p.z - R);
        if (axis === 0) { if (Math.min(l, r) > 0.9) continue; if (l < r) { p.x = b.x0 - R; if (p.vx > 0) { p.vx = 0; p.wall = -1; p.wallT = 0.14; } } else { p.x = b.x1 + R; if (p.vx < 0) { p.vx = 0; p.wall = 1; p.wallT = 0.14; } } }
        else { if (Math.min(n, f) > 0.9) continue; if (n < f) { p.z = b.z0 - R; if (p.vz > 0) { p.vz = 0; p.wall = -2; p.wallT = 0.14; } } else { p.z = b.z1 + R; if (p.vz < 0) { p.vz = 0; p.wall = 2; p.wallT = 0.14; } } } }
    };
    ax(0); if (lock && !p.flat) { p.z += (0 - p.z) * Math.min(1, 9 * dt); p.vz = 0; } else if (!p.flat) ax(2);
    if (p.wallT > 0 && p.hero === 'nyx' && p.vy < -4) p.vy = -4;
    // y
    const y0 = p.y; p.y += p.vy * dt; let g2 = false; let best: Box | null = null;
    for (const b of this.boxes) { if (!(p.x + R > b.x0 && p.x - R < b.x1)) continue; const zz = zHit(b); if (!zz && !p.flat) continue; const only = b.ow || !zz;
      const slack = b.e ? 0.35 : 0.12; if (p.vy <= 0.01 && y0 >= b.y1 - slack - Math.max(0, -p.vy * dt) * 0 && p.y <= b.y1 + (wasG ? 0.08 : 0.001)) { if (y0 < b.y1 - slack) continue; if (!best || b.y1 > best.y1) best = b; }
      else if (!only && p.y + H > b.y0 && p.y < b.y0 && p.vy > 0) { p.y = b.y0 - H; p.vy = b.e?.k === 'crush' ? -4 : 0; p.rising = false; }
      else if (!only && b.e?.k === 'crush' && p.y + H > b.y0 && p.y < b.y0 && p.ground) this.hurt(p, t, p.x - (b.x0 + b.x1) / 2, 0, true); }
    if (best) { p.y = best.y1; g2 = true; p.gk = best.e?.k === 'belt' ? 'belt' : best.k; p.gid = best.e ? best.e.id : -1; if (p.flat && !zHit(best)) p.z = clamp(p.z, best.z0 + R + 0.1, best.z1 - R - 0.1); if (best.e?.k === 'fall' && (p.fall[best.e.id] === undefined || t - p.fall[best.e.id] > 3.4 || t < p.fall[best.e.id])) { p.fall[best.e.id] = t; this.emit('crumble', p, best.e.id); } p.vy = 0; }
    if (g2 && !wasG) { this.emit('land', p, undefined, -vy0); if (p.pound) { p.pound = false; this.emit('quake', p); for (const e of w.near(p.x)) if ((e.k === 'mob' || e.k === 'bat') && this.alive(p, e, t)) { pose(e, t, T3); if (Math.hypot(T3[0] - p.x, T3[1] - p.y, T3[2] - p.z) < 3.6) { p.kill[e.id] = t; this.emit('stomp', p, e.id); } } } }
    if (wasG && !g2 && p.vy <= 0) p.coy = PHY.coy; p.ground = g2; if (g2) { p.air = 0; p.glide = 0; p.airT = 0; } else { p.airT += dt; p.gid = -1; }
    // boşluk
    if (p.y < Math.min(w.killY[seg.i], w.killY[Math.max(0, seg.i - 1)])) { p.hp = 0; p.dead = 0.0001; this.emit('die', p, undefined, 1); return; }
    if (this.w.lv.open && this.w.lv.bounds) { const l = Math.hypot(p.x, p.z), B = this.w.lv.bounds; if (l > B) { p.x *= B / l; p.z *= B / l; } }
    this.touch(p, t, seg);
  }
  private blocked(p: PState, y: number) { const R = PHY.r - 0.04; for (const b of this.boxes) if (!b.ow && p.x + R > b.x0 && p.x - R < b.x1 && p.z + R > b.z0 && p.z - R < b.z1 && y < b.y1 - 0.02 && y + PHY.h > b.y0 + 0.02) return true; return false; }
  alive(p: PState, e: Ent, t: number) { const k = p.kill[e.id]; return k === undefined || t - k > 8 || t < k; }
  private ability(p: PState, I: Input, t: number) {
    if (p.cd > 0) return; const l = Math.hypot(I.mx, I.mz); const dx = l > 0.1 ? I.mx / l : Math.sin(p.yaw), dz = l > 0.1 ? I.mz / l : Math.cos(p.yaw);
    switch (p.hero) {
      case 'lumi': if (!p.ground && p.air < 1) { p.air++; p.vy = PHY.jump * 0.92; p.rising = false; this.emit('djump', p); } break;
      case 'volt': p.dash = 0.2; p.dvx = dx * 20; p.dvz = dz * 20; p.cd = 0.9; p.inv = Math.max(p.inv, 0.2); p.yaw = Math.atan2(dx, dz); this.emit('dash', p); break;
      case 'granit': if (!p.ground) { if (!p.pound) { p.pound = true; p.vy = -10; this.emit('pound', p); } } else { p.shield = 3.2; p.cd = 5; this.emit('shield', p); } break;
      case 'nyx': { this.emit('blink', p); let k = 3.4; this.gather(p, t); for (; k > 0.4; k -= 0.3) { const q = { x: p.x + dx * k, z: p.z + dz * k }; const R = PHY.r; if (!this.boxes.some(b => !b.ow && q.x + R > b.x0 && q.x - R < b.x1 && q.z + R > b.z0 && q.z - R < b.z1 && p.y < b.y1 - 0.05 && p.y + PHY.h > b.y0 + 0.05)) break; } p.x += dx * Math.max(0, k); p.z += dz * Math.max(0, k); p.vy = Math.max(p.vy, 2.5); p.cd = 1.5; p.inv = Math.max(p.inv, 0.25); this.emit('blink', p); break; }
      case 'pofu': p.cloud = { x: p.x + dx * 0.4, y: p.y - 0.12, z: p.z + dz * 0.4, t }; p.cd = 2.4; if (p.vy < 0) p.vy = 0; this.emit('cloud', p); break;
      case 'alaz': break;
    }
  }
  private railStep(p: PState, I: Input, dt: number) {
    const e = this.w.byId.get(p.rail)!; const P = e.pts!; p.rv += (13.5 - p.rv) * dt * 2; p.rs += p.rv * dt; let s = p.rs, i = 0; let L = 0; for (; i < P.length - 1; i++) { L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1], P[i + 1][2] - P[i][2]); if (s <= L) break; s -= L; }
    const end = i >= P.length - 1; const j = Math.min(i, P.length - 2); const a = P[j], b = P[j + 1]; L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const f = end ? 1 : s / L; const d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, (b[2] - a[2]) / L]; p.x = a[0] + (b[0] - a[0]) * f; p.y = a[1] + (b[1] - a[1]) * f + 0.12; p.z = a[2] + (b[2] - a[2]) * f; p.vx = d[0] * p.rv * 0.8; p.vz = d[2] * p.rv * 0.8; p.vy = d[1] * p.rv; p.yaw = Math.atan2(d[0], d[2]); p.ground = false; p.air = 0; p.glide = 0;
    if (p.buf > 0) { p.buf = 0; p.rail = -1; p.railCd = 0.35; p.vy = PHY.jump; p.rising = true; this.emit('jump', p); } else if (end) { p.rail = -1; p.railCd = 0.5; p.vy = Math.max(p.vy, 9); p.rising = false; } void I;
  }
  /** Dokunulan her şey: tuzak, toplanabilir, kapı */
  private touch(p: PState, t: number, seg: Seg) {
    const R = PHY.r, H = PHY.h; const cy = p.y + H / 2; const fz = p.flat;
    const inBox = (x: number, y: number, z: number, w: number, h: number, d: number, m = 0) => Math.abs(p.x - x) < w / 2 + R - m && p.y < y + h - m && p.y + H > y + m && (fz || Math.abs(p.z - z) < d / 2 + R - m);
    const ball = (x: number, y: number, z: number, r: number) => { const dx = p.x - x, dy = clamp(y, p.y + 0.2, p.y + H - 0.2) - y, dz = fz ? 0 : p.z - z; return dx * dx + dy * dy + dz * dz < (r + R * 0.7) ** 2; };
    for (const e of this.w.near(p.x)) {
      switch (e.k) {
        case 'gem': if (this.collect && !this.got.has(e.id) && ball(e.x, e.y, e.z, 0.62)) { this.got.add(e.id); this.emit('gem', p, e.id); } break;
        case 'prism': if (this.collect && !this.got.has(e.id) && ball(e.x, e.y, e.z, 0.75)) { this.got.add(e.id); this.emit('prism', p, e.id); } break;
        case 'check': if (p.cp !== e.id && inBox(e.x, e.y, e.z, 2.4, 5, 12)) { const c = this.w.byId.get(p.cp); if (!c || e.x > c.x) { p.cp = e.id; p.hp = 3; this.emit('check', p, e.id); } } break;
        case 'spring': if (p.vy <= 0.5 && inBox(e.x, e.y, e.z, 1.3, 0.62, 1.3)) { p.vy = e.n; p.rising = false; p.ground = false; p.gid = -1; p.air = 0; p.glide = 0; p.pound = false; p.coy = 0; if (e.a) { p.vx = e.a[0]; p.vz = e.a[2]; } this.emit('spring', p, e.id); } break;
        case 'saw': pose(e, t, T3); if (ball(T3[0], T3[1], T3[2], e.w * 0.5 - 0.12)) this.hurt(p, t, p.x - T3[0], p.z - T3[2]); break;
        case 'pend': pose(e, t, T3); if (ball(T3[0], T3[1], T3[2], e.w * 0.5 - 0.1)) this.hurt(p, t, p.x - T3[0], p.z - T3[2]); break;
        case 'cannon': if (frac(t / e.T + e.p) < 0.96) { pose(e, t, T3); if (ball(T3[0], T3[1], T3[2], 0.34)) this.hurt(p, t, e.a![0], e.a![2]); } break;
        case 'rotor': { const an = (t / e.T + e.p) * TAU; for (let i = 0; i < e.n; i++) { const a = an + (i * TAU) / e.n, c = Math.cos(a), s = Math.sin(a); for (let r = 0.7; r <= e.w; r += 0.62) if (ball(e.x + c * r, e.y + (e.ax === 'xz' ? 0 : s * r), e.z + (e.ax === 'xz' ? s * r : 0), 0.2)) { this.hurt(p, t, p.x - e.x, p.z - e.z); i = 99; break; } } break; }
        case 'laser': if (laserOn(e, t) && inBox(e.x, e.y - e.h / 2, e.z, e.w, e.h, e.d, 0.1)) this.hurt(p, t, -p.vx || 1, -p.vz); break;
        case 'fire': if (laserOn(e, t) && inBox(e.x, e.y, e.z, 0.8, e.h, 0.8, 0.1)) this.hurt(p, t, -p.vx || 1, -p.vz); break;
        case 'wind': if (inBox(e.x, e.y, e.z, e.w, e.h, e.d)) { const a = e.a!; p.vx += a[0] / 60; p.vz += a[2] / 60; if (a[1]) { p.vy = Math.min(p.vy + a[1] / 60, 11); p.air = 0; p.glide = 0; } } break;
        case 'boost': if (p.ground && p.boost < 0.6 && inBox(e.x, e.y, e.z, e.w, 0.4, e.d)) { if (p.boost <= 0) this.emit('boost', p, e.id); p.boost = 0.9; p.vx = Math.max(p.vx, 15); } break;
        case 'mob': case 'bat': if (this.alive(p, e, t)) { pose(e, t, T3); const top = T3[1] + (e.k === 'mob' ? 0.95 : 0.4); const cyE = T3[1] + (e.k === 'mob' ? 0.45 : 0); if (Math.abs(p.x - T3[0]) < 0.52 + R && (fz || Math.abs(p.z - T3[2]) < 0.52 + R) && p.y < top && p.y + H > cyE - 0.45) { if ((p.vy < -1 && p.y > cyE - 0.15) || p.dash > 0 || p.pound) { p.kill[e.id] = t; if (p.dash <= 0) { p.vy = I_JUMP; p.rising = true; p.air = 0; p.glide = 0; p.pound = false; } this.emit('stomp', p, e.id); } else this.hurt(p, t, p.x - T3[0], p.z - T3[2]); } } break;
        case 'rail': if (p.rail < 0 && p.railCd <= 0 && p.vy <= 2 && p.dash <= 0) { const P = e.pts!; let acc = 0; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dy, dz); const f = clamp(((p.x - a[0]) * dx + (p.y - a[1]) * dy + (p.z - a[2]) * dz) / (L * L), 0, 1); const qx = a[0] + dx * f, qy = a[1] + dy * f, qz = a[2] + dz * f; if (Math.hypot(p.x - qx, fz ? 0 : p.z - qz) < 0.95 && p.y - qy < 0.7 && p.y - qy > -0.65 && !(i === P.length - 2 && f > 0.9)) { p.rail = e.id; p.rs = acc + f * L; p.rv = Math.max(9, Math.hypot(p.vx, p.vz)); this.emit('rail', p, e.id); break; } acc += L; } } break;
        case 'goal': if (!p.done && inBox(e.x, e.y - 1, e.z, 2.4, 7, 14)) { p.done = true; this.emit('goal', p, e.id); } break;
        case 'portal': if (inBox(e.x, e.y, e.z, 1.6, 3, 1.6)) this.emit('portal', p, e.id); break;
      }
      if (p.dead) return;
    } void cy; void seg;
  }
}
const I_JUMP = 12.5;

/** Boss takibi: en gerideki canlı oyuncuya göre hızını ayarlayan kovalayıcı */
export interface ChaseState { on: boolean; x: number; v: number; c: number; roar: number; done: boolean }
export function chaseStep(s: ChaseState, c: Chase, rear: number, dt: number, easy = 1) {
  const gap = rear - s.x; const want = gap > c.gap * 1.6 ? c.speed * 2.2 : gap > c.gap * 1.12 ? c.speed * 1.45 : gap > c.gap * 0.85 ? c.speed * 1.1 : gap > c.gap * 0.45 ? c.speed * 0.97 : c.speed * 0.86; s.v += (want * easy - s.v) * Math.min(1, dt * 2.4); s.x += s.v * dt; s.roar = Math.max(0, s.roar - dt);
}
