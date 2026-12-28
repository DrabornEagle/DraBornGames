import { World, SPAWN, blocks, npcs, region, solid, valid, H, R, clamp, cast } from './world.js'
export const DAY = 480
export const phase = (t) => t % DAY
export const dark = (t) => phase(t) >= 320
export const weather = (t, r) =>
  r === 1
    ? 'Kar'
    : r === 2
      ? 'Kum rüzgârı'
      : r === 3 || Math.floor(t / 80) % 5 === 3
        ? 'Yağmur'
        : dark(t)
          ? 'Ay ışığı'
          : 'Açık'
export const xpFor = (l) => 40 + l * 20
export const recipes = [
  ['4 tahta', [[4, 1]], 11, 4],
  [
    '2 fener',
    [
      [4, 1],
      [3, 1],
    ],
    13,
    2,
  ],
  [
    '4 tuğla',
    [
      [3, 2],
      [2, 1],
    ],
    12,
    4,
  ],
  [
    '3 cam',
    [
      [6, 2],
      [4, 1],
    ],
    22,
    3,
  ],
  [
    'Kristal kılıç',
    [
      [10, 1],
      [4, 2],
      [3, 2],
    ],
    'sword',
    1,
  ],
  ['2 erzak', [[26, 1]], 'food', 2],
  [
    '4 mermer',
    [
      [3, 3],
      [7, 1],
    ],
    20,
    4,
  ],
  [
    '3 ay taşı',
    [
      [10, 1],
      [3, 1],
    ],
    28,
    3,
  ],
  ['6 koyu ahşap', [[4, 2]], 31, 6],
]
export const quests = [
  {
    n: 0,
    name: 'İlk kıvılcım',
    tip: '3 çam kütüğü topla',
    stat: 'wood',
    count: 3,
    xp: 65,
    info: 'Köyün dışında üç kütük kır. Karşılığında erzak ve bir gök kristali alacaksın.',
  },
  {
    n: 1,
    name: 'Yeni bir yuva',
    tip: '6 blok yerleştir',
    stat: 'placed',
    count: 6,
    xp: 90,
    info: 'Topladığın kütükleri çantanda tahtaya çevir. Altı blok yerleştir, kampı genişlet.',
  },
  {
    n: 2,
    name: 'Kayıp izler',
    tip: '3 düşman yen',
    stat: 'kills',
    count: 3,
    xp: 130,
    info: 'Vadiyi kuşatan yaratıkları avla. Takım arkadaşlarınla aynı hedefe vurabilirsiniz.',
  },
  {
    n: 0,
    name: 'Ufukların ötesi',
    tip: '4 farklı biyom keşfet',
    stat: 'visited',
    count: 4,
    xp: 170,
    info: 'Kuzeyde kar, batıda yağmur, doğuda kum var. Dört ayrı bölgeye ayak bas.',
  },
  {
    n: 2,
    name: 'Ay tutulması',
    tip: 'Ay Canavarı’nı yen',
    stat: 'moon',
    count: 1,
    xp: 240,
    info: 'Gece olunca kampın yakınında belirir. Gölgelerden çıkınca kristal kılıçla vur.',
  },
  {
    n: 1,
    name: 'Fırtınanın sonu',
    tip: 'Bir dev alt et',
    stat: 'boss',
    count: 1,
    xp: 350,
    info: 'Doğuda Girdap Devi, kuzeybatıda Kırağı Hükümdarı var. Geri sayım bitmeden kızıl halkadan uzaklaş.',
  },
]
export const mobNames = {
  husk: 'Kül zombisi',
  spider: 'Diken örümceği',
  moon: 'Ay Canavarı',
  storm: 'Girdap Devi',
  frost: 'Kırağı Hükümdarı',
}
export const giant = (k) => k === 'storm' || k === 'frost'
export const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const round = (x) => Math.round(x * 100) / 100
export const cleanName = (v) =>
  String(v || '')
    .replace(/[^0-9a-zA-ZçÇşŞİıöÖüÜğĞ _-]/g, '')
    .trim()
    .slice(0, 16) || 'Gezgin'
function fresh(name, id, mode) {
  return {
    id,
    name,
    x: SPAWN[0],
    y: SPAWN[1],
    z: SPAWN[2],
    yaw: 0,
    hp: 100,
    food: 6,
    hunger: 100,
    max: 100,
    lvl: 1,
    xp: 0,
    inv: mode === 'creative' ? Object.fromEntries(blocks.map((b) => [b, 999])) : { 11: 8, 3: 3, 13: 2 },
    sword: mode === 'creative' ? 1 : 0,
    stats: { wood: 0, placed: 0, kills: 0, moon: 0, boss: 0, visited: 1 },
    seen: [0],
    q: 0,
    active: false,
    base: 0,
    down: false,
    shield: 4,
  }
}
export const progress = (p) => {
  let q = quests[p.q]
  return q && p.active ? Math.min(q.count, p.stats[q.stat] - p.base) : 0
}
function makeMob(k, x, z, w, i) {
  const max = { husk: 48, spider: 32, moon: 240, storm: 550, frost: 680 }[k],
    y = w.floor(x, z)
  return { i, k, x, y, z, hx: x, hz: z, hp: max, max, cd: 1.2, wind: 0, tx: x, tz: z, hits: [], yaw: 0 }
}
export class Session {
  constructor(mode = 'survival', data = {}, emit = () => {}) {
    this.mode = mode
    this.creative = mode === 'creative'
    this.emit = emit
    this.w = new World(data.edits)
    this.t = data.t ?? 65
    this.lastMoon = data.lastMoon ?? -1
    this.players = new Map()
    this.timers = new Map()
    this.mobs = data.mobs || []
    if (!data.mobs && !this.creative) {
      const places = [
        [14, 14],
        [-16, 6],
        [3, 22],
        [-11, 23],
        [21, -9],
        [-21, -7],
        [5, -27],
        [-19, 32],
        [30, 19],
        [-29, 2],
        [15, 32],
        [-3, 43],
        [-36, 19],
        [32, -25],
      ]
      places.forEach(([x, z], i) =>
        this.mobs.push(makeMob(i % 2 ? 'spider' : 'husk', x + 0.5, z + 0.5, this.w, i)),
      )
      this.mobs.push(makeMob('storm', 36.5, 8.5, this.w, 50), makeMob('frost', -34.5, -30.5, this.w, 51))
    }
  }
  save() {
    return { mode: this.mode, edits: this.w.edits, t: this.t, lastMoon: this.lastMoon, mobs: this.mobs }
  }
  join(id, name, saved) {
    let p = saved || fresh(name, id, this.mode)
    p.name = cleanName(name)
    p.id = id
    if (!saved || !this.w.free(p.x, p.y, p.z)) this.spawn(p, false)
    this.players.set(id, p)
    this.timers.set(id, { action: 0, chat: 0, warp: 0, move: 0, budget: 3 })
    return p
  }
  leave(id) {
    this.players.delete(id)
    this.timers.delete(id)
  }
  spawn(p, announce = true) {
    p.x = SPAWN[0]
    p.z = SPAWN[2]
    p.y = SPAWN[1]
    for (const off of [0, -1.5, 1.5, -3, 3]) {
      const x = SPAWN[0] + off
      if (!this.w.free(x, p.y, p.z) || !solid(this.w.get(Math.floor(x), 12, 10))) continue
      if ([...this.players.values()].every((u) => u.id === p.id || Math.hypot(u.x - x, u.z - p.z) > 1.1)) {
        p.x = x
        break
      }
    }
    while (p.y < H && !this.w.free(p.x, p.y, p.z)) p.y++
    p.shield = 4
    p.yaw = 0
    if (announce) this.emit({ type: 'warp', x: p.x, y: p.y, z: p.z }, p.id)
  }
  notice(p, text) {
    this.emit({ type: 'note', text }, p?.id)
  }
  xp(p, x) {
    p.xp += x
    while (p.xp >= xpFor(p.lvl)) {
      p.xp -= xpFor(p.lvl)
      p.lvl++
      p.max += 5
      p.hp = p.max
      this.notice(p, 'Seviye ' + p.lvl + '  •  Can +5')
    }
  }
  injury(p, amount) {
    if (p.shield > 0 || p.down || this.creative) return
    p.hp = Math.max(0, p.hp - amount)
    if (!p.hp) {
      p.down = true
      this.notice(null, p.name + ' düştü.')
    }
  }
  act(id, a) {
    const p = this.players.get(id),
      cool = this.timers.get(id),
      w = this.w
    if (!p || !a || typeof a !== 'object') return
    if (a.op === 'revive' && p.down) {
      p.down = false
      p.hunger = 80
      p.hp = p.max
      this.spawn(p)
      return
    }
    if (p.down) return
    switch (a.op) {
      case 'move': {
        const { x, y, z, yaw } = a
        if (![x, y, z, yaw].every(Number.isFinite)) return
        const d = Math.hypot(x - p.x, y - p.y, z - p.z)
        const budget = Math.min(14, cool.budget + (this.t - cool.move) * (this.creative ? 16 : 12))
        if (
          Math.abs(x) > R - 0.3 ||
          Math.abs(z) > R - 0.3 ||
          y < 0.95 ||
          y > H + 4 ||
          d > budget + 0.5 ||
          !w.free(x, y, z)
        ) {
          this.emit({ type: 'adjust', x: p.x, y: p.y, z: p.z }, id)
          return
        }
        cool.budget = Math.max(0, budget - d)
        cool.move = this.t
        Object.assign(p, { x, y, z, yaw: clamp(yaw, -10000, 10000) })
        const r = region(x, z)
        if (!p.seen.includes(r)) {
          p.seen.push(r)
          p.stats.visited++
          this.xp(p, 20)
          this.notice(p, 'Yeni bölge  +20 XP')
        }
        return
      }
      case 'chat': {
        if (cool.chat > this.t || typeof a.text !== 'string') return
        const text = a.text
          .replace(/[\x00-\x1F\u202a-\u202e]/g, ' ')
          .trim()
          .slice(0, 120)
        if (text) this.emit({ type: 'chat', name: p.name, text })
        cool.chat = this.t + 0.8
        return
      }
      case 'home':
        if (cool.warp > this.t) return this.notice(p, 'Kampa dönmek için biraz bekle.')
        this.spawn(p)
        cool.warp = this.t + 12
        return
      case 'eat':
        if (!p.food && !this.creative) return this.notice(p, 'Erzak için çiçekli çalı topla.')
        if (!this.creative) p.food--
        p.hunger = clamp(p.hunger + 34, 0, 100)
        p.hp = Math.min(p.max, p.hp + 18)
        return
      case 'craft': {
        const r = Number.isInteger(a.i) && recipes[a.i]
        if (!r || this.creative) return
        const [label, cost, out, num] = r
        if (out === 'sword' && p.sword) return this.notice(p, 'Kristal kılıç zaten kuşanıldı.')
        if (cost.some(([b, n]) => !(p.inv[b] >= n))) return this.notice(p, 'Malzeme eksik.')
        cost.forEach(([b, n]) => (p.inv[b] -= n))
        if (typeof out === 'string') p[out] += num
        else p.inv[out] = (p.inv[out] || 0) + num
        this.notice(p, label + ' hazır!')
        this.xp(p, 3)
        return
      }
      case 'quest': {
        const q = quests[p.q],
          npc = q && npcs[q.n]
        if (!q || q.n !== a.i || distance(p, npc) > 5 || Math.abs(p.y - 13) > 4 || this.creative) return
        if (!p.active) {
          p.active = true
          p.base = q.stat === 'visited' ? 0 : p.stats[q.stat]
          return this.notice(p, q.name + ' başladı.')
        }
        if (progress(p) < q.count) return this.notice(p, q.tip)
        this.xp(p, q.xp)
        p.food += 3
        p.inv[10] = (p.inv[10] || 0) + 1
        p.active = false
        p.q++
        this.notice(p, 'Görev tamamlandı  +' + q.xp + ' XP')
        return
      }
      case 'hit': {
        const m = this.mobs.find((m) => m.i === a.i)
        if (!m || m.hp <= 0 || cool.action > this.t) return
        const big = giant(m.k),
          range = big ? 7 : m.k === 'moon' ? 5 : 3.9
        if (distance(p, m) > range || Math.abs(p.y - m.y) > (big ? 8 : 4)) return
        const dx = m.x - p.x,
          dy = m.y + (big ? 3 : 1) - p.y - 1.55,
          dz = m.z - p.z,
          len = Math.hypot(dx, dy, dz) || 0.001
        if (cast(w, p.x, p.y + 1.55, p.z, dx / len, dy / len, dz / len, len - (big ? 2 : 0.8))) return
        cool.action = this.t + 0.32
        m.hp = Math.max(0, m.hp - (p.sword ? 29 : 12) - p.lvl * 2)
        if (!m.hits.includes(id)) {
          m.hits.push(id)
          if (m.hits.length > 12) m.hits.shift()
        }
        this.emit({ type: 'impact', i: m.i })
        if (m.hp === 0) {
          for (const u of this.players.values())
            if (!u.down && (m.hits.includes(u.id) || ((big || m.k === 'moon') && distance(u, m) < 15))) {
              u.stats.kills++
              if (big) u.stats.boss++
              if (m.k === 'moon') u.stats.moon++
              const reward = big ? 220 : m.k === 'moon' ? 130 : 28
              this.xp(u, reward)
              u.food += 2
              u.inv[10] = (u.inv[10] || 0) + (big ? 6 : 1)
              this.notice(u, mobNames[m.k] + ' yenildi  +' + reward + ' XP')
            }
          m.respawn = this.t + (big ? 200 : 35)
          m.wind = 0
        }
        return
      }
      case 'dig':
      case 'put': {
        const { x, y, z, b } = a
        if (![x, y, z].every(Number.isInteger) || !valid(x, y, z) || !y || cool.action > this.t) return
        if (Math.hypot(x + 0.5 - p.x, y + 0.5 - p.y - 1.55, z + 0.5 - p.z) > (this.creative ? 10 : 6.8))
          return
        if (
          (Math.abs(x) <= 1 && Math.abs(z - 10) <= 1 && y >= 12 && y <= 15) ||
          npcs.some((n) => Math.floor(n.x) === x && Math.floor(n.z) === z && y >= 12 && y <= 15)
        )
          return this.notice(p, 'Bu alan korunuyor.')
        if (w.count >= 32000 && !Object.hasOwn(w.edits, (y * 128 + z + 64) * 128 + x + 64))
          return this.notice(p, 'Dünya düzenleme sınırına ulaştı.')
        let old = w.get(x, y, z),
          tile = 0
        if (a.op === 'put') {
          if (solid(old) || !blocks.includes(b) || (!this.creative && !(p.inv[b] > 0))) return
          if (
            ![
              [0, 1, 0],
              [0, -1, 0],
              [1, 0, 0],
              [-1, 0, 0],
              [0, 0, 1],
              [0, 0, -1],
            ].some(([i, j, k]) => solid(w.get(x + i, y + j, z + k)))
          )
            return
          for (const u of this.players.values())
            if (
              Math.abs(u.x - x - 0.5) < 0.8 &&
              Math.abs(u.z - z - 0.5) < 0.8 &&
              u.y < y + 1 &&
              u.y + 1.76 > y
            )
              return
          if (!this.creative) p.inv[b]--
          tile = b
          p.stats.placed++
        } else {
          if (!old || old === 27) return
          if (!this.creative) {
            p.inv[old] = (p.inv[old] || 0) + 1
            if (old === 4) p.stats.wood++
            if (old === 26) p.food++
            this.xp(p, old === 10 ? 8 : 1)
          }
        }
        cool.action = this.t + (this.creative ? 0.09 : 0.2)
        w.change(x, y, z, tile)
        this.emit({ type: 'block', x, y, z, b: tile, old, by: id })
      }
    }
  }
  step(dt) {
    const before = this.t
    this.t += dt
    const second = Math.floor(before) !== Math.floor(this.t),
      night = dark(this.t),
      day = Math.floor(this.t / DAY)
    for (const p of this.players.values()) {
      if (p.down) continue
      p.shield = Math.max(0, p.shield - dt)
      if (!this.creative && second) {
        const sec = Math.floor(this.t)
        if (sec % 5 === 0) p.hunger = Math.max(0, p.hunger - 1)
        if (p.hunger >= 78 && sec % 3 === 0) p.hp = Math.min(p.max, p.hp + 1)
        if (!p.hunger && sec % 2 === 0) this.injury(p, 3)
      }
    }
    if (this.creative || !this.players.size) return
    if (night && day !== this.lastMoon) {
      this.lastMoon = day
      const q = this.players.values().next().value
      this.mobs.push(makeMob('moon', clamp(q.x + 9, -60, 60), clamp(q.z - 7, -60, 60), this.w, 99))
      this.notice(null, 'Ay Canavarı uyandı!')
    }
    if (!night && dark(before)) this.mobs = this.mobs.filter((m) => m.k !== 'moon')
    for (let m of this.mobs) {
      const big = giant(m.k),
        moon = m.k === 'moon'
      if (m.hp <= 0) {
        if (!moon && this.t >= m.respawn) Object.assign(m, makeMob(m.k, m.hx, m.hz, this.w, m.i))
        continue
      }
      let target,
        d = moon ? 240 : big ? 20 : night ? 24 : 10
      for (let p of this.players.values())
        if (!p.down && distance(p, m) < d) {
          d = distance(p, m)
          target = p
        }
      if (m.wind > 0) {
        m.wind -= dt
        if (m.wind <= 0) {
          for (const p of this.players.values())
            if (distance(p, { x: m.tx, z: m.tz }) < (big ? 4.2 : 3) && Math.abs(p.y - m.y) < 9)
              this.injury(p, big ? 27 : 19)
          this.emit({ type: 'blast', x: m.tx, y: m.y, z: m.tz })
          m.cd = big ? 3.2 : 2.4
          m.wind = 0
        }
        continue
      }
      if (!target) continue
      const dx = target.x - m.x,
        dz = target.z - m.z
      m.yaw = Math.atan2(dx, dz)
      m.cd -= dt
      if (d > (big ? 3.4 : moon ? 2.3 : 1.45)) {
        const v = ((moon ? 3.4 : big ? 1.65 : m.k === 'spider' ? 2.35 : 1.55) * (night ? 1.16 : 1) * dt) / d
        const x = m.x + dx * v,
          z = m.z + dz * v
        const floor = (x, z) => {
          let y = Math.floor(m.y + 1.1)
          if (solid(this.w.get(Math.floor(x), y, Math.floor(z))))
            return big || moon ? this.w.floor(x, z) : Infinity
          while (y > 1 && !solid(this.w.get(Math.floor(x), y - 1, Math.floor(z)))) y--
          return y
        }
        let y = floor(x, z)
        if (Number.isFinite(y)) {
          m.x = x
          m.z = z
          m.y = y
        } else if (Number.isFinite((y = floor(x, m.z)))) {
          m.x = x
          m.y = y
        } else if (Number.isFinite((y = floor(m.x, z)))) {
          m.z = z
          m.y = y
        }
      }
      if (
        m.cd <= 0 &&
        d < (big ? 10 : moon ? 7 : 1.9) &&
        Math.abs(m.y - target.y) < (big || moon ? 9 : 2.2)
      ) {
        if (moon || big) {
          m.wind = 1.45
          m.tx = target.x
          m.tz = target.z
        } else {
          this.injury(target, m.k === 'spider' ? 7 : 10)
          m.cd = 1.55
        }
      }
    }
  }
  frame() {
    return {
      type: 'frame',
      t: round(this.t),
      players: Array.from(this.players.values(), (p) => [
        p.id,
        p.name,
        round(p.x),
        round(p.y),
        round(p.z),
        round(p.yaw),
        p.lvl,
        p.down,
      ]),
      mobs: this.mobs
        .filter((m) => m.hp > 0)
        .map((m) => [
          m.i,
          m.k,
          round(m.x),
          round(m.y),
          round(m.z),
          round(m.yaw),
          m.hp,
          m.max,
          round(m.wind),
          round(m.tx),
          round(m.tz),
        ]),
    }
  }
}
