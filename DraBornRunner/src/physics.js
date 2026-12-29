import { makeWorld, zoneAt, runners } from './worlds.js'
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
export const near = (t, x, z, r = 0.18) =>
  !t.gone && Math.abs(x - t.x) < t.width / 2 + r && Math.abs(z - t.z) < t.depth / 2 + r
export class Run {
  constructor(stage, character, notify = () => {}, age = 0) {
    this.w = makeWorld(stage)
    this.stats = runners[character]
    this.notify = notify
    this.time = age
    this.save = this.w.tiles[0]
    this.keys = 0
    this.count = 0
    this.deaths = 0
    this.reset()
  }
  reset() {
    const t = this.save
    Object.assign(this, {
      x: t === this.w.tiles[0] ? 0 : t.x,
      z: t.z,
      y: t.y,
      vx: 0,
      vy: 0,
      vz: 0,
      dir: Math.PI / 2,
      ground: t,
      grace: 0.1,
      dash: 0,
      cooldown: 0,
      jumps: 0,
      buffer: 0,
      zone: zoneAt(this.w, t.x),
      chaser: t.x - 13,
    })
    for (const tile of this.w.tiles) {
      tile.gone = false
      tile.breakAt = 0
    }
  }
  die() {
    this.deaths++
    this.reset()
    this.notify('death')
  }
  jump() {
    this.buffer = 0.16
  }
  burst() {
    if (this.cooldown > 0) return
    this.cooldown = this.stats.cd
    this.dash = 0.155
    this.vy = Math.max(0, this.vy)
    this.notify('dash')
  }
  step(dt, dx, dz) {
    if (this.done) return
    this.time += dt
    const w = this.w,
      t = this.time
    this.cooldown = Math.max(0, this.cooldown - dt)
    this.dash = Math.max(0, this.dash - dt)
    this.grace = Math.max(0, this.grace - dt)
    const zone = zoneAt(w, this.x)
    if (zone !== this.zone) {
      this.zone = zone
      this.notify('zone')
    }
    if (zone[1] === 'side') {
      dz = 0
      this.z *= Math.exp(-12 * dt)
      if (Math.abs(this.z) < 0.002) this.z = 0
    }
    for (const p of w.tiles) {
      if (p.kind === 'break' && p.breakAt) {
        p.gone = p.breakAt < t
        if (t - p.breakAt > 2.3) {
          p.breakAt = 0
          p.gone = false
        }
      }
      const old = p.z
      if (p.kind === 'lift') p.y = p.baseY + 0.46 * Math.sin(2.38 * t + p.x)
      if (p.kind === 'drift') p.z = p.baseZ + 1.32 * Math.sin(t * 1.58)
      if (this.ground === p) {
        if (p.gone) {
          this.ground = null
          continue
        }
        this.z += p.z - old
        this.y = p.y
      }
    }
    const mag = Math.max(1, Math.hypot(dx, dz)),
      spd = this.stats.speed
    if (this.dash <= 0) {
      const f = 1 - Math.exp(-(this.ground ? 28 : 16) * dt)
      this.vx += ((dx * spd) / mag - this.vx) * f
      this.vz += ((dz * spd) / mag - this.vz) * f
      if (Math.hypot(dx, dz) > 0.1) this.dir = Math.atan2(dx, dz)
    } else {
      this.vx = Math.sin(this.dir) * 16
      this.vz = Math.cos(this.dir) * 16
    }
    if (this.buffer > 0 && (this.jumps < 2 || this.grace > 0)) {
      if (!this.ground && !this.grace) this.jumps = Math.max(1, this.jumps)
      this.vy = this.stats.jump * (this.jumps ? 0.88 : 1)
      this.jumps++
      this.buffer = 0
      this.ground = null
      this.grace = 0
      this.notify('jump')
    }
    this.buffer -= dt
    this.x += this.vx * dt
    this.z += this.vz * dt
    if (this.ground && !near(this.ground, this.x, this.z)) {
      this.ground = null
      this.grace = 0.105
    }
    const oldY = this.y
    if (!this.ground) {
      this.vy -= 27 * dt
      this.y += dt * this.vy
      if (this.vy <= 0)
        for (const p of w.tiles) {
          if (near(p, this.x, this.z) && oldY >= p.y - 0.015 && this.y <= p.y) {
            this.ground = p
            this.y = p.y
            this.vy = 0
            this.jumps = 0
            if (p.kind === 'break' && !p.breakAt) p.breakAt = t + 1.12
            if (p.kind === 'save' && p !== this.save) {
              this.save = p
              this.notify('save')
            }
            this.notify('land')
            break
          }
        }
    }
    if (this.y < -5) return this.die()
    for (const h of w.hazards) {
      h.currentZ = h.kind === 'saw' ? h.z + Math.sin(t * 3) * 1.7 : h.z
      if (
        Math.abs(this.x - h.x) < 0.62 &&
        Math.abs(this.z - h.currentZ) < (h.kind === 'spike' ? 1.14 : 0.76) &&
        this.y < h.y + 0.7 &&
        this.y > h.y - 1 &&
        !this.dash
      )
        return this.die()
    }
    for (const item of w.items) {
      if (
        item.got ||
        Math.hypot(this.x - item.x, this.z - item.z) > 0.94 ||
        Math.abs(this.y + 0.86 - item.y) > 1.65
      )
        continue
      item.got = true
      this.count++
      if (item.key) this.keys++
      this.notify(item.key ? 'key' : 'gem')
    }
    if (w.boss) {
      this.chaser = Math.max(this.chaser + dt * w.speed, this.x - 11)
      if (this.chaser > this.x - 0.15) return this.die()
    }
    if (Math.hypot(this.x - w.exit.x, this.z - w.exit.z) < 1.32 && this.ground === w.exit) {
      if (this.keys >= w.keys) {
        this.done = true
        this.notify('finish')
      } else if (!this.locked) {
        this.locked = true
        this.notify('locked')
      }
    } else this.locked = false
  }
}
