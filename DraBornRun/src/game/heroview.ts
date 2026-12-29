import * as THREE from 'three';
import { HEROES } from '../forge/heroes.ts';
import { Rig, skinGeometry } from '../forge/build.ts';
import { styledMaterial } from '../render/material.ts';
import type { StyleDef } from '../render/styles.ts';
import type { HeroId } from './types.ts';
import { damp, dampAngle } from '../core/math.ts';
export interface Pose { vx: number; vy: number; vz: number; yaw: number; ground: boolean; rail: boolean; dash: boolean; glide: boolean; pound: boolean; dead: boolean; done: boolean; bubble: boolean; wall: boolean; ice?: boolean }
export const heroDef = (id: HeroId) => HEROES[['alaz', 'lumi', 'granit', 'volt', 'nyx', 'pofu'].indexOf(id)];
/** Kahraman: tek deri örgüsü, kodla canlandırılan eklemler */
export class HeroView {
  rig: Rig; root = new THREE.Group(); private ph = 0; private sq = 1; private sqv = 0; yaw = 0; private lean = 0; private wasG = true; private st!: StyleDef; private acc = 0; private idle = 0; private blink = 0; vis = 1; hop = 0; emote = 0;
  constructor(public id: HeroId, st: StyleDef) { this.st = st; this.rig = new Rig(heroDef(id), skinGeometry(heroDef(id), st), styledMaterial(st, { solid: true })); this.root.add(this.rig.root); }
  style(st: StyleDef) { this.st = st; this.rig.restyle(skinGeometry(heroDef(this.id), st), styledMaterial(st, { solid: true })); }
  setHero(id: HeroId) { if (id === this.id) return; this.root.remove(this.rig.root); this.rig.dispose(); this.id = id; this.rig = new Rig(heroDef(id), skinGeometry(heroDef(id), this.st), styledMaterial(this.st, { solid: true })); this.root.add(this.rig.root); }
  kick(v: number) { this.sqv += v; }
  update(p: Pose, dt: number, t: number) {
    const sp = Math.hypot(p.vx, p.vz); if (p.ground && !this.wasG) this.sqv -= Math.min(9, 4 + Math.abs(p.vy) * 0.2); if (!p.ground && this.wasG && p.vy > 2) this.sqv += 6; this.wasG = p.ground;
    for (let n = Math.ceil(dt / 0.012), h = dt / n; n > 0; n--) { this.sqv += ((1 - this.sq) * 260 - this.sqv * 17) * h; this.sq += this.sqv * h; } this.sq = Math.max(0.55, Math.min(1.5, this.sq)); this.yaw = dampAngle(this.yaw, p.yaw, 16, dt); this.ph += (p.ground ? sp * 1.55 : 4) * dt; this.lean = damp(this.lean, p.ground ? Math.min(0.32, sp * 0.03) : p.dash ? 0.9 : 0.12, 10, dt); this.idle = sp < 0.4 && p.ground ? this.idle + dt : 0; if (this.emote > 0) this.emote -= dt;
    this.root.rotation.y = this.yaw; const s = this.sq; this.root.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s)).multiplyScalar(this.vis);
    // kare kare stiller: eklemler düşük hızda güncellenir
    if (this.st.fps) { this.acc += dt; if (this.acc < 1 / this.st.fps) return; this.acc %= 1 / this.st.fps; }
    const b = this.rig.bones, R = this.rig.rest; const c = Math.sin(this.ph), c2 = Math.cos(this.ph); const run = p.ground ? Math.min(1, sp / 7) : 0; const set = (n: string, x: number, y = 0, z = 0) => { const q = b[n]; if (q) q.rotation.set(x, y, z); }; const body = b.body; body.position.copy(R.body);
    const br = Math.sin(t * 2.4) * 0.015; body.position.y += p.ground ? Math.abs(c2) * 0.09 * run + br * (1 - run) : 0; let armL = [0, 0, 0.18], armR = [0, 0, -0.18], legL = 0, legR = 0, hx = 0, hy = 0, hz = 0, bx = this.lean, bz = 0, by = 0;
    if (p.done || this.emote > 0) { const w = Math.sin(t * 9); body.position.y += Math.abs(w) * 0.22; armL = [-2.6 + w * 0.3, 0, 0.5]; armR = [-2.6 - w * 0.3, 0, -0.5]; legL = w * 0.35; legR = -w * 0.35; bx = 0; hz = w * 0.18; by = Math.sin(t * 4.5) * 0.4; }
    else if (p.rail) { bx = 0.25; bz = Math.sin(t * 5) * 0.12; armL = [-0.4, 0, 1.4 + Math.sin(t * 5) * 0.2]; armR = [-0.4, 0, -1.4 + Math.sin(t * 5) * 0.2]; legL = -0.7; legR = 0.5; body.position.y -= 0.12; }
    else if (p.glide) { bx = 0.9; armL = [0.3, 0, 1.55 + Math.sin(t * 7) * 0.1]; armR = [0.3, 0, -1.55 - Math.sin(t * 7) * 0.1]; legL = 0.5; legR = 0.7; hx = -0.7; }
    else if (p.pound) { bx = 0.2; armL = [-3, 0, 0.3]; armR = [-3, 0, -0.3]; legL = -0.9; legR = -0.9; }
    else if (p.dash) { armL = [1.2, 0, 0.2]; armR = [1.2, 0, -0.2]; legL = 0.9; legR = 0.5; hx = -0.6; }
    else if (p.wall) { bx = -0.1; armL = [-2.2, 0, 0.3]; armR = [-2.2, 0, -0.3]; legL = -0.7; legR = -0.2; }
    else if (!p.ground) { if (p.vy > 0) { armL = [-2.4, 0, 0.35]; armR = [0.7, 0, -0.35]; legL = -1.0; legR = 0.6; hx = -0.15; } else { const f = Math.sin(t * 16) * 0.25; armL = [-1.2, 0, 1.0 + f]; armR = [-1.2, 0, -1.0 - f]; legL = -0.35; legR = 0.35; hx = 0.2; } }
    else if (run > 0.05) { armL = [c * 1.15 * run, 0, 0.22]; armR = [-c * 1.15 * run, 0, -0.22]; legL = -c * 1.1 * run; legR = c * 1.1 * run; bz = c * 0.05 * run; by = c * 0.12 * run; hx = -this.lean * 0.7; hz = -bz; }
    else { armL = [br * 3, 0, 0.16 + br]; armR = [br * 3, 0, -0.16 - br]; hx = Math.sin(t * 1.2) * 0.04; const k = this.idle; if (k > 3) { const m = Math.sin((k - 3) * 1.1); hy = m * 0.6; if (((k / 4) | 0) % 3 === 2) { armR = [-2.5, 0, -0.5 + Math.sin(t * 10) * 0.35]; hz = 0.12; } } }
    body.rotation.set(bx, by, bz); set('head', hx, hy, hz); set('armL', armL[0], armL[1], armL[2]); set('armR', armR[0], armR[1], armR[2]); set('legL', legL); set('legR', legR);
    const drag = Math.min(1.25, sp * 0.1 + Math.max(0, -p.vy) * 0.05), fl = Math.sin(t * 9) * 0.12 * (0.3 + run); const up = p.vy < -3 ? 0.35 : 0; set('cape1', drag * 0.55 + fl * 0.5 + up, c * 0.08 * run); set('cape2', drag * 0.4 + fl + up, c * 0.12 * run); set('cape3', drag * 0.3 + fl * 1.4 + up, c * 0.16 * run); set('earL', -drag * 0.3 + Math.sin(t * 3) * 0.05 + (p.vy < -2 ? -0.4 : 0), 0, 0); set('earR', -drag * 0.3 + Math.sin(t * 3 + 1) * 0.05 + (p.vy < -2 ? -0.4 : 0), 0, 0); this.blink += dt;
  }
}
