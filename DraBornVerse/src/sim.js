import { Vector3 } from 'three'
import { World, N, clamp, dist, blocks, colors, people, id, atBase, climate, landmarks } from './world.js'
import { hp, gear, mobs, startData } from './content.js'
import { load, save, settings, toast, $, close } from './ui.js'
import { music, effect } from './audio.js'
import { api, auth } from './net.js'
const q = (n) => Math.round(n * 100) / 100
const newId = () => Math.floor(Math.random() * 100000000)
export class Simulation {
  constructor({ peer, fun, exit, menu }) {
    this.peer = peer
    this.fun = fun
    this.exit = exit
    this.menu = menu
    this.user = peer?.name || 'Gezgin'
    this.key = 'world:' + (peer ? peer.id + ':' + peer.name : 'local' + fun)
    const file = load(this.key, {}),
      snap = peer?.init?.frame || file.frame
    this.w = new World(peer?.init?.tiles || file.tiles)
    this.d = { ...startData(), ...(peer?.data || file.d) }
    if (!peer?.data && !file.d && settings.type === 1) this.d.inv.w2 = 1
    if (!peer?.data && !file.d && settings.type === 2) this.d.inv.w3 = 1
    this.p = { x: 80.5, y: 23, z: 90.5, yaw: 0, pitch: 0.032, vy: 0, ground: true }
    if (!peer && file.p && file.p.y > 0) Object.assign(this.p, file.p)
    this.flying = false
    this.engaged = new Map()
    this.rest = new Map()
    this.others = new Map()
    this.enemies = []
    this.t = 0
    this.time = 60
    this.step = 0
    this.walking = 0
    this.slot = 0
    this.build = 2
    this.cool = 0
    this.attackTime = -10
    this.damageAt = 0
    this.mined = null
    this.spawnAt = 5
    this.nextEdit = 0
    this.syncAt = 0
    this.lastSave = 0
    this.night = false
    this.song = 'wild'
    if (snap) this.frame(snap)
    else
      for (const [x, z] of [
        [56, 89],
        [97, 97],
        [75, 56],
        [44, 93],
        [52, 71],
        [104, 87],
        [98, 54],
        [34, 33],
        [74, 108],
        [99, 123],
      ])
        this.spawn(x % 2, x, z)
    if (!fun) this.enemies = this.enemies.filter((e) => !atBase(e.x, e.z) || e.kind >= 2)
    this.d.hp = clamp(this.d.hp, 1, this.maxHP)
    if (peer) {
      const seat = Math.max(0, peer.users.indexOf(peer.name))
      this.p.x += [0, -1.5, 1.5, -3, 3][seat] || 0
      peer.ondata = (m) => this.receive(m)
      peer.onlost = () => {
        this.disconnected = true
        this.menu()
      }
      peer.queue.splice(0).forEach(peer.ondata)
    }
    if (this.collision(this.p.x, this.p.y, this.p.z)) this.home()
  }
  get host() {
    return !this.peer || this.peer.users[0] === this.user
  }
  get maxHP() {
    return 100 + (settings.type === 0 ? 25 : 0) + (this.d.inv.heart ? 20 : 0) + (this.d.lv - 1) * 5
  }
  get next() {
    return 60 + (this.d.lv - 1) * 32
  }
  count(k) {
    return this.fun ? 999 : this.d.inv[k] || 0
  }
  gain(k, n = 1) {
    if (!this.fun) this.d.inv[k] = Math.max(0, this.count(k) + n)
    this.uiDirty = true
  }
  xp(n) {
    if (this.fun) return
    this.d.xp += n
    while (this.d.xp >= this.next) {
      this.d.xp -= this.next
      this.d.lv++
      this.d.hp = this.maxHP
      toast('Seviye ' + this.d.lv + ' • Canın yenilendi!')
    }
  }
  pack() {
    return {
      time: q(this.time),
      night: this.night,
      mobs: this.enemies.map((e) => [e.id, e.kind, q(e.x), q(e.y), q(e.z), e.hp, q(e.targetSeat)]),
    }
  }
  frame(s) {
    if (!s) return
    this.time = s.time
    this.night = s.night
    this.enemies = s.mobs
      .filter((r) => Number.isInteger(r[1]) && r[1] >= 0 && r[1] <= 4)
      .map(([id, kind, x, y, z, hp, targetSeat]) => ({
        id,
        kind,
        x,
        y,
        z,
        hp,
        targetSeat,
        flash: this.enemies.find((m) => m.id === id)?.flash || 0,
      }))
  }
  persist() {
    const local = !this.peer
    save(this.key, {
      d: this.d,
      ...(local ? { p: this.p, tiles: [...this.w.edits], frame: this.pack() } : null),
    })
    if (!this.fun) save('lv:' + (this.peer ? this.user : '-'), this.d.lv)
    if (!local && !this.disconnected)
      api('save', { fun: this.fun, data: this.d }).catch(() => toast('Bulut kaydı bekliyor.'))
  }
  toggleFlight() {
    if (!this.fun) return
    this.flying = !this.flying
    this.p.vy = 0
    this.p.ground = false
    if (this.flying && !this.collision(this.p.x, this.p.y + 0.5, this.p.z)) this.p.y += 0.5
  }
  home() {
    this.flying = false
    const p = this.p
    Object.assign(p, { x: 80.5, y: Math.max(23, this.w.floor(80, 90)), z: 90.5, yaw: 0, pitch: 0.04, vy: 0 })
  }
  receive(m) {
    const v = m.v || []
    if (m.t === 'p') {
      let [x, y, z, yaw, type, walk, swing, held] = v
      this.others.set(m.name, {
        name: m.name,
        x,
        y,
        z,
        yaw,
        type: clamp(Math.round(type), 0, 2),
        walk,
        swing,
        held: clamp(Math.round(held), 0, 4),
      })
    } else if (m.t === 'frame' && !this.host) this.frame(m.frame)
    else if (m.t === 'edit') this.w.change(m.id, m.b)
    else if (m.t === 'summon' && this.host && (this.fun || v[0] === 2) && v.length === 4) this.summon(...v)
    else if (m.t === 'hit') {
      const e = this.enemies.find((e) => e.id === v[0])
      if (e) {
        e.flash = this.t + 0.17
        if (this.host) this.strike(e, clamp(v[1], 1, 120), v[2], v[3])
      }
    } else if (m.t === 'kill') this.reward(v[0])
  }
  edit(x, y, z, b) {
    if (y < 1 || y > 63 || x < 0 || z < 0 || x >= N || z >= N) return
    const i = id(x, y, z)
    this.w.change(i, b)
    this.peer?.send({ t: 'edit', id: i, b })
  }
  sync() {
    if (!this.peer) return
    if (this.t >= this.syncAt) {
      const p = this.p
      this.peer.send({
        t: 'p',
        v: [p.x, p.y, p.z, p.yaw, settings.type, this.walking, this.swing(), this.slot].map(q),
        frame: this.host ? this.pack() : undefined,
      })
      this.syncAt = this.t + 0.135
    }
    for (const k of this.others.keys()) if (!this.peer.users.includes(k)) this.others.delete(k)
  }
  collision(x, y, z) {
    if (x < 0.31 || x > 159.69 || z < 0.31 || z > 159.69 || y < 0) return true
    for (let dx of [-0.286, 0.286])
      for (let dz of [-0.286, 0.286])
        for (let dy of [0.01, 0.88, 1.78]) if (this.w.solid(x + dx, y + dy, z + dz)) return true
    return false
  }
  move(dt) {
    const p = this.p,
      i = this.input,
      k = i.keys
    const swim = this.w.get(p.x | 0, (p.y + 0.6) | 0, p.z | 0) === 4
    let x = +!!k.KeyD - !!k.KeyA + i.x,
      z = +!!k.KeyS - !!k.KeyW + i.y
    let speed = (this.flying ? 10 : swim ? 3.2 : k.ShiftLeft || Math.hypot(i.x, i.y) > 0.95 ? 7.2 : 4.8) * dt
    this.walking = Math.min(1, Math.hypot(x, z))
    const scale = speed / Math.max(1, Math.hypot(x, z))
    let dx = (x * Math.cos(p.yaw) + z * Math.sin(p.yaw)) * scale,
      dz = (z * Math.cos(p.yaw) - x * Math.sin(p.yaw)) * scale
    this.step += this.walking * speed * 1.75
    if (!this.flying && (k.Space || i.jump) && (p.ground || swim)) {
      p.vy = swim ? 4.6 : 8.5
      p.ground = false
    }
    if (this.pull) {
      dx += this.pull.x * dt
      dz += this.pull.z * dt
      if (this.pull.y > 0) p.vy = Math.min(5, p.vy + this.pull.y * dt)
    }
    for (const [axis, v] of [
      ['x', dx],
      ['z', dz],
    ]) {
      if (!v) continue
      p[axis] += v
      if (this.collision(p.x, p.y, p.z)) {
        if (!this.flying && p.ground && settings.auto && !this.collision(p.x, p.y + 1.01, p.z)) {
          p.y = Math.floor(p.y + 0.05) + 1
          p.vy = 0
        } else p[axis] -= v
      }
    }
    if (this.flying) {
      const up = k.Space || i.jump,
        down = k.ShiftLeft || k.ShiftRight || i.descend
      const y = clamp(p.y + (Number(!!up) - Number(!!down)) * 8 * dt, 1, 68)
      if (!this.collision(p.x, y, p.z)) p.y = y
      p.ground = false
      p.vy = 0
      return
    }
    p.vy = Math.max(swim ? -2.5 : -33, p.vy - (swim ? 8 : 23) * dt)
    p.ground = false
    if (this.collision(p.x, p.y + p.vy * dt, p.z)) {
      if (p.vy < 0) {
        if (p.vy < -16 && !swim) this.hurt(Math.floor((-p.vy - 16) * 2))
        p.ground = true
        p.y = Math.floor(p.y + 0.02)
      }
      p.vy = 0
    } else p.y += p.vy * dt
    if (p.y < 0.1 || p.y > 70) this.home()
  }
  aimAt() {
    const p = this.p
    const origin = new Vector3(p.x, p.y + 1.55, p.z),
      dir = new Vector3(
        -Math.sin(p.yaw) * Math.cos(p.pitch),
        Math.sin(p.pitch),
        -Math.cos(p.yaw) * Math.cos(p.pitch),
      )
    let block,
      prev,
      limit = gear[this.slot].reach
    for (let d = 0.06; d < Math.max(5.7, limit); d += 0.082) {
      let x = Math.floor(origin.x + dir.x * d),
        y = Math.floor(origin.y + dir.y * d),
        z = Math.floor(origin.z + dir.z * d)
      if (this.w.solid(x, y, z)) {
        if (d < 5.7) block = [x, y, z]
        limit = Math.min(limit, d + 0.21)
        break
      }
      prev = [x, y, z]
    }
    let e = null,
      point = origin.clone().addScaledVector(dir, limit)
    for (let a of this.enemies) {
      const r = [0.79, 0.85, 4.2, 7.8, 2.78][a.kind],
        goal = new Vector3(a.x, a.y + [1, 0.5, 0, 0, 3][a.kind], a.z)
      const proj = goal.clone().sub(origin).dot(dir)
      if (
        proj > 0 &&
        proj < limit + r &&
        goal.distanceTo(origin.clone().addScaledVector(dir, proj)) < r + (this.slot === 2 ? 0.3 : 0)
      ) {
        e = a
        limit = proj
        point = goal
      }
    }
    this.aim = { block, prev, e, origin, dir, point }
    this.near = people.findIndex(
      ([, x, z]) => dist(p.x, p.z, x + 0.5, z + 0.5) < 4.55 && Math.abs(p.y - this.w.floor(x, z)) < 4,
    )
  }
  swing() {
    return Math.sin(clamp((this.t - this.attackTime) / gear[this.slot].cd, 0, 1) * Math.PI) ** 1.4
  }
  attack(place = false) {
    if (this.t < this.cool || !this.aim) return
    const { block, prev, e, dir, point, origin } = this.aim
    const w = this.w,
      s = this.slot,
      a = gear[s]
    if (place) {
      if (!block || !prev) return
      const [x, y, z] = prev
      this.cool = this.t + 0.23
      if (!this.count(this.build)) return toast('Çantadan bir blok seç.')
      if (
        y < 1 ||
        y > 63 ||
        (dist(this.p.x, this.p.z, x + 0.5, z + 0.5) < 0.96 && Math.abs(y - this.p.y) < 2)
      )
        return
      this.edit(x, y, z, this.build)
      this.gain(this.build, -1)
      effect('mine')
      return
    }
    const ranged = s === 2 || s === 3
    this.attackTime = this.t
    this.cool = this.t + a.cd
    effect('swing')
    if (ranged) this.view.projectile(origin.clone().add(new Vector3(0.2, -0.25, 0)), point, s)
    if (e) {
      const damage = Math.round(
        (a.dmg + 2 * this.d.lv) *
          (settings.type === 1 && s === 2 ? 1.25 : settings.type === 2 && s === 3 ? 1.3 : 1) *
          (Math.random() < 0.12 ? 1.65 : 1),
      )
      this.view.particlesAt(point.x, point.y, point.z, 0xff9356, 14)
      this.view.shake = 0.073
      effect('hit')
      e.flash = this.t + 0.16
      this.floatDamage(damage)
      if (this.host) this.strike(e, damage, dir.x, dir.z)
      this.peer?.send({ t: 'hit', v: [e.id, damage, dir.x, dir.z] })
    } else if (block && !ranged) {
      const [x, y, z] = block,
        b = w.get(x, y, z),
        key = id(x, y, z)
      if (y <= 0) return
      const tough = [3, 10, 12, 15, 19, 20].includes(b)
      const need = this.fun || (s === 1 && tough) || (s === 4 && b === 5) ? 1 : tough ? 4 : b === 5 ? 3 : 1
      let n = this.mined?.key === key ? this.mined.n + 1 : 1
      this.mined = { key, n }
      this.view.particlesAt(x + 0.5, y + 0.82, z + 0.5, '#' + colors[b])
      effect('mine')
      if (n >= need) {
        this.edit(x, y, z, 0)
        this.gain(b)
        this.xp(tough ? 4 : 2)
        this.mined = null
        if (!this.fun) toast('+1 ' + blocks[b], 900)
      } else toast(blocks[b] + '  ' + n + ' / ' + need, 600)
    }
  }
  strike(e, damage, x, z) {
    e.hp -= damage
    if (e.kind < 2) {
      e.x = clamp(e.x + x * 0.63, 1, 159)
      e.z = clamp(e.z + z * 0.63, 1, 159)
    }
    if (e.hp <= 0) {
      for (const [name, foe] of this.engaged) {
        if (foe === e.id) {
          this.rest.set(name, this.t + 3)
          this.engaged.delete(name)
        }
      }
      this.enemies.splice(this.enemies.indexOf(e), 1)
      this.reward(e.kind)
      this.peer?.send({ t: 'kill', v: [e.kind] })
    }
  }
  reward(kind) {
    this.d.kills++
    this.gain('meal')
    this.gain(15, kind > 1 ? 6 : 1)
    toast(mobs[kind] + ' yenildi!  +' + (kind > 1 ? 180 : 21) + ' XP')
    this.xp(kind > 1 ? 180 : 21)
  }
  hurt(n) {
    if (this.fun || this.t < this.damageAt || this.d.hp <= 0) return
    this.damageAt = this.t + 1.06
    this.d.hp -= n
    this.view.shake = 0.16
    effect('hit')
    $('#hurt').animate([{ opacity: 1 }, { opacity: 0 }], 550)
    if (this.d.hp <= 0) this.death()
  }
  spawn(kind, x, z) {
    const y = this.w.floor(x, z) + (kind === 2 ? 9 : kind === 3 ? 19 : 0)
    this.enemies.push({ id: newId(), kind, x, y, z, hp: hp[kind], targetSeat: 0 })
  }
  summon(kind, x = this.p.x, z = this.p.z, yaw = this.p.yaw) {
    if (![2, 3, 4].includes(kind)) return
    if (!this.host) {
      this.peer?.send({ t: 'summon', v: [kind, x, z, yaw] })
      return
    }
    this.enemies = this.enemies.filter((e) => e.kind !== kind)
    if (kind === 3) {
      this.time = 310
      this.night = true
    }
    const range = kind === 3 ? 32 : 16
    // Avoid stranding a summoned boss inside the sanctuary or across a biome boundary.
    for (let step = 0; step < 16; step++) {
      const angle = yaw + (step * Math.PI) / 8
      const bx = clamp(x - Math.sin(angle) * range, 4, 155)
      const bz = clamp(z - Math.cos(angle) * range, 4, 155)
      if (
        this.fun ||
        step === 15 ||
        (!atBase(bx, bz) && (atBase(x, z) || climate(bx, bz) === climate(x, z)))
      ) {
        this.spawn(kind, bx, bz)
        break
      }
    }
    toast(mobs[kind] + ' uyandı!')
  }
  // A room's first peer reserves one foe per explorer. The seventh numeric
  // field in the existing frame identifies the targeted roster seat (0 = idle).
  encounters(players) {
    const claims = new Map()
    const available = []
    for (const e of this.enemies) e.targetSeat = 0
    if (this.fun) return claims
    for (const [name, a] of players) {
      if (atBase(a.x, a.z)) {
        this.engaged.delete(name)
        continue
      }
      const last = this.engaged.get(name)
      if (this.t < (this.rest.get(name) || 0)) continue
      const region = climate(a.x, a.z)
      for (const e of this.enemies) {
        const d = dist(a.x, a.z, e.x, e.z)
        const reach = [11, 11, 30, 54, 20][e.kind] + (last === e.id ? 3 : 0)
        if (d > reach || atBase(e.x, e.z) || climate(e.x, e.z) !== region) continue
        if (e.kind < 2 && Math.abs(a.y - e.y) > 5) continue
        available.push({ e, name, a, score: (e.kind >= 2 ? -100 : 0) + (last === e.id ? -40 : 0) + d })
      }
    }
    this.engaged.clear()
    for (const { e, name, a } of available.sort((a, b) => a.score - b.score)) {
      if (claims.has(e) || this.engaged.has(name)) continue
      this.engaged.set(name, e.id)
      claims.set(e, a)
      e.targetSeat = this.peer ? this.peer.users.indexOf(name) + 1 : 1
    }
    return claims
  }
  mobs(dt) {
    const p = this.p
    if (this.focusTarget) {
      const e = this.enemies.find((a) => a.kind === this.focusTarget)
      if (e) {
        const theta = Math.atan2(p.x - e.x, p.z - e.z)
        p.yaw = theta
        p.pitch = Math.atan2(e.y + (e.kind === 4 ? 3 : 0) - p.y - 1.5, dist(p.x, p.z, e.x, e.z)) + 0.035
        this.focusTarget = null
      }
    }
    const players = new Map(this.others)
    players.set(this.user, p)
    if (this.host) {
      this.time = (this.time + dt) % 480
      if (!this.night && this.time >= 300) {
        this.summon(3, p.x, p.z, 0)
        this.night = true
      } else if (this.night && this.time < 300) {
        this.night = false
        this.enemies = this.enemies.filter((e) => e.kind !== 3)
        toast('Güneş doğdu. Dişay geri çekildi.')
      }
      for (const [i, k] of [
        [2, 4],
        [3, 2],
      ]) {
        const [, x, z] = landmarks[i]
        if (
          !this.enemies.some((e) => e.kind === k) &&
          !this.fun &&
          [...players.values()].some((a) => dist(x, z, a.x, a.z) < 8) &&
          this.t > (this['wait' + k] || 0)
        ) {
          this.spawn(k, x + 3, z)
          this['wait' + k] = this.t + 240
        }
      }
      if (!this.fun && this.t > this.spawnAt && this.enemies.length < (this.night ? 19 : 12)) {
        this.spawnAt = this.t + 12
        const explorers = [...players.values()].filter((a) => !atBase(a.x, a.z))
        const a = explorers[Math.floor(Math.random() * explorers.length)]
        for (let i = 0; a && i < 10; i++) {
          const angle = Math.random() * Math.PI * 2
          const x = a.x + Math.cos(angle) * 13,
            z = a.z + Math.sin(angle) * 13
          if (x < 2 || z < 2 || x > 157 || z > 157 || atBase(x, z) || climate(x, z) !== climate(a.x, a.z))
            continue
          if (explorers.some((b) => dist(x, z, b.x, b.z) < 9)) continue
          if (Math.abs(this.w.floor(x, z) - a.y) > 4) continue
          this.spawn(Math.random() < 0.5 ? 0 : 1, x, z)
          break
        }
      }
    } else this.time += dt
    this.pull = null
    const claims = this.host ? this.encounters(players) : null
    const seat = this.peer ? this.peer.users.indexOf(this.user) + 1 : 1
    let boss = null,
      range = Infinity
    for (const e of this.enemies) {
      const k = e.kind
      const goal = claims?.get(e)
      if (goal) {
        const d = dist(goal.x, goal.z, e.x, e.z)
        if (k === 2 || k === 3) {
          const speed = (k === 2 ? 0.89 : 0.21) * dt
          if (d > (k === 2 ? 4 : 8)) {
            const x = e.x + ((goal.x - e.x) / d) * speed
            const z = e.z + ((goal.z - e.z) / d) * speed
            if (!atBase(x, z) && climate(x, z) === climate(goal.x, goal.z)) {
              e.x = x
              e.z = z
            }
          }
          e.y += (goal.y + (k === 2 ? 7 : Math.max(6, 19 - (this.time - 300) * 0.093)) - e.y) * dt * 0.38
          if (k === 2 && this.t > this.nextEdit) {
            this.nextEdit = this.t + 1.35
            const x = clamp(Math.floor(e.x + Math.random() * 16 - 8), 0, 159),
              z = clamp(Math.floor(e.z + Math.random() * 16 - 8), 0, 159)
            const y = this.w.floor(x, z) - 1
            if (y > 1 && !atBase(x, z)) {
              this.view.particlesAt(
                x + 0.5,
                y + 0.6,
                z + 0.5,
                '#' + colors[this.w.get(x, y, z)],
                2,
                new Vector3(e.x, e.y, e.z),
                0.82,
              )
              this.edit(x, y, z, 0)
            }
          }
        } else if (d < (k === 4 ? 61 : this.night ? 26 : 15) && d > 1.09) {
          const speed = dt * [1.77, 2.57, 0, 0, 1.8][k],
            x = e.x + ((goal.x - e.x) * speed) / d,
            z = e.z + ((goal.z - e.z) * speed) / d
          const y = this.w.floor(x, z, e.y + 1.15)
          if (
            !atBase(x, z) &&
            climate(x, z) === climate(goal.x, goal.z) &&
            y > 0 &&
            Math.abs(e.y - y) < 4 &&
            !this.w.solid(x, y + 1, z)
          ) {
            e.x = x
            e.y = y
            e.z = z
          }
        }
      }
      const d = dist(p.x, p.z, e.x, e.z)
      const hostile =
        !this.fun &&
        seat > 0 &&
        e.targetSeat === seat &&
        !atBase(p.x, p.z) &&
        !atBase(e.x, e.z) &&
        climate(e.x, e.z) === climate(p.x, p.z)
      if (k >= 2 && d < range && d < 56 && (this.fun || hostile)) {
        range = d
        boss = e
      }
      if (!hostile) continue
      if (k === 2 && d < 29) {
        const speed = ((1 - d / 31) * 6.8) / Math.max(1, d)
        this.pull = { x: (e.x - p.x) * speed, z: (e.z - p.z) * speed, y: d < 7 && e.y > p.y + 1 ? 27 : 0 }
      }
      if (d < [1.53, 1.57, 4.5, 15, 4][k] && Math.abs(p.y - e.y) < [2, 1.8, 8, 15, 5][k])
        this.hurt([8, 6, 13, 6, 16][k])
    }
    this.boss = boss
    const song = boss ? 'rift' : 'wild'
    if (song !== this.song) {
      music(song)
      this.song = song
    }
  }
  tick(dt, paused) {
    if (this.disconnected || (!this.peer && paused)) return
    this.t += dt
    this.mobs(dt)
    if (!paused) {
      this.move(dt)
      this.aimAt()
      if (this.input.attack || this.input.place) this.attack(this.input.place)
      if (!this.fun) {
        this.d.food = clamp(this.d.food - dt * (0.11 + 0.086 * this.walking), 0, 100)
        if (!this.d.food) this.hurt(2)
        if (this.d.food > 75) this.d.hp = Math.min(this.maxHP, this.d.hp + 0.45 * dt)
      }
    }
    this.sync()
    if (this.t - this.lastSave > 16) {
      this.persist()
      this.lastSave = this.t
    }
  }
}
