import { World, clamp, R, H, npcs, region, regions, names, blocks, rand } from './world.js'
import { Session, mobNames, giant, phase, weather, dark, quests, progress, xpFor } from './rules.js'
import { icon } from './tiles.js'
import { svg } from './icons.js'
import { View } from './view.js'
const $ = (id) => document.getElementById(id)
const buttons = () => Array.from(document.querySelectorAll('[data-hold]'))
const touch = navigator.maxTouchPoints > 0 || matchMedia('(pointer:coarse)').matches
export const endpoint = 'https://drabornworld.draborneagle.workers.dev'
const read = (key, def) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? def
  } catch {
    return def
  }
}
export const settings = read('dbw.options', { sound: true, quality: 1, sense: 100, name: 'Gezgin', touch })
export const saveSettings = () => localStorage.setItem('dbw.options', JSON.stringify(settings))
let audio, timer
export function sound(n = 420, d = 0.08, type = 'sine') {
  if (!settings.sound) return
  try {
    audio ??= new AudioContext()
    if (audio.state === 'suspended') audio.resume()
    const osc = audio.createOscillator(),
      g = audio.createGain()
    osc.type = type
    osc.frequency.value = n
    osc.frequency.exponentialRampToValueAtTime(n * 0.45, audio.currentTime + d)
    g.gain.value = 0.086
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + d)
    osc.connect(g).connect(audio.destination)
    osc.start()
    osc.stop(audio.currentTime + d)
  } catch {}
}
export function notify(text) {
  $('toast').hidden = false
  $('toast').textContent = text
  clearTimeout(timer)
  timer = setTimeout(() => ($('toast').hidden = true), 2500)
}
const saveKey = (mode) => 'dbw.local.' + mode
export const hasSave = (mode) => !!localStorage.getItem(saveKey(mode))
export const clearSave = (mode) => localStorage.removeItem(saveKey(mode))
export function tokenFor(id) {
  const k = 'dbw.key.' + id
  let token = localStorage.getItem(k)
  if (!token) {
    token = Array.from(crypto.getRandomValues(new Uint8Array(24)), (v) =>
      v.toString(16).padStart(2, '0'),
    ).join('')
    localStorage.setItem(k, token)
  }
  return token
}
export class Play {
  constructor(route) {
    this.route = route
    this.abort = new AbortController()
    this.idle = 0
    this.keys = {}
    this.joy = [0, 0]
    this.slots = []
    this.pick = 0
    this.messages = []
    this.fps = 0
    this.last = performance.now()
    this.walk = 0
    this.vy = 0
    this.grounded = false
    this.lastUi = 0
    this.saveClock = 0
    this.sendTime = 0
    this.wait = 0
    this.simTime = 0
  }
  solo(mode) {
    const data = read(saveKey(mode), {})
    this.session = new Session(mode, data, (m) => this.event(m))
    const player = this.session.join('solo', settings.name, data.player)
    this.start({ p: player, mode, frame: this.session.frame() }, this.session.w)
  }
  online(code, ws, msg) {
    this.code = code
    this.ws = ws
    ws.onmessage = (e) => this.event(JSON.parse(e.data))
    ws.onclose = () => {
      if (!this.closed) {
        this.lost = true
        this.route('lost')
      }
    }
    this.start(msg, new World(msg.edits))
  }
  start({ p, mode, frame }, world) {
    this.w = world
    this.mode = mode
    this.creative = mode === 'creative'
    this.me = p
    this.place(p)
    this.pos.pitch = -0.125
    this.pos.creative = this.creative
    this.slots = read('dbw.bar.' + mode, this.creative ? [1, 3, 11, 22, 10, 13] : [11, 3, 13, 4, 1, 10])
    this.view = new View($('world'), world, settings)
    this.view.land.update(this.pos, this.view.range, 9)
    $('home').hidden = true
    $('world').hidden = false
    $('hud').hidden = false
    $('peers').hidden = $('chat').hidden = !this.code
    $('messages').replaceChildren()
    this.options()
    this.event(frame)
    this.listen()
    this.hud()
    this.last = performance.now()
    this.loop(this.last)
  }
  options() {
    this.view.resize()
    $('touch').hidden = !settings.touch
    document.querySelector('[data-hold=down]').hidden = !this.creative
  }
  place(p) {
    this.pos = { ...this.pos, x: p.x, y: p.y, z: p.z, yaw: p.yaw ?? 0 }
    this.vy = 0
  }
  event(a) {
    if (this.closed) return
    switch (a.type) {
      case 'frame':
        this.frame = a
        this.time = a.t
        this.view.frame(a, this.me.id)
        break
      case 'state':
        if (a.p.hp < this.me.hp) this.hurt()
        Object.assign(this.me, a.p)
        break
      case 'block':
        if (this.code) this.w.change(a.x, a.y, a.z, a.b)
        if (!a.b) this.view.burst(a.x + 0.5, a.y + 0.5, a.z + 0.5, a.old)
        if (a.by === this.me.id && a.old && !a.b && !this.creative && !this.slots.includes(a.old)) {
          const slot = this.slots.findIndex((i) => !this.me.inv[i])
          if (slot !== -1) this.slots[slot] = a.old
        }
        if (a.by === this.me.id) sound(a.b ? 176 : 105, 0.13, 'triangle')
        break
      case 'note':
        notify(a.text)
        break
      case 'impact': {
        const u = this.view.units.get('m' + a.i)
        if (u) {
          u.flash = 0.22
          this.view.burst(u.pos.x, u.pos.y + 1, u.pos.z, 12)
          sound(135, 0.17, 'sawtooth')
        }
        break
      }
      case 'blast':
        this.view.burst(a.x, a.y + 0.5, a.z, 23, 22)
        sound(75, 0.32, 'triangle')
        break
      case 'chat': {
        let el = document.createElement('div')
        el.textContent = a.name + ' • ' + a.text
        this.messages.push(el.textContent)
        if (this.messages.length > 16) this.messages.shift()
        $('messages').append(el)
        if ($('messages').children.length > 4) $('messages').firstChild.remove()
        setTimeout(() => el.remove(), 6500)
        break
      }
      case 'warp':
        this.place(a)
        break
      case 'adjust':
        if (Math.hypot(a.x - this.pos.x, a.y - this.pos.y, a.z - this.pos.z) > 0.7)
          this.place({ ...a, yaw: this.pos.yaw })
        break
      case 'reject':
        this.reason = a.why
        break
    }
  }
  hurt() {
    sound(87, 0.18, 'triangle')
    $('hud').animate(
      [{ boxShadow: 'inset 0 0 70px #f32d24' }, { boxShadow: 'inset 0 0 0 transparent' }],
      420,
    )
  }
  save() {
    if (!this.code && this.session && this.me) {
      try {
        localStorage.setItem(
          saveKey(this.mode),
          JSON.stringify({ ...this.session.save(), player: this.me }),
        )
      } catch {
        notify('Cihazda kayıt için yeterli alan yok.')
      }
    }
  }
  send(a) {
    if (this.closed || this.lost) return
    if (this.ws) {
      if (this.ws.readyState === 1) this.ws.send(JSON.stringify(a))
    } else this.session.act(this.me.id, a)
  }
  select(i) {
    this.pick = (i + 6) % 6
    this.hotKey = ''
    const b = this.slots[this.pick]
    notify(names[b] + (this.creative ? '' : '  × ' + (this.me.inv[b] || 0)))
  }
  assign(b) {
    let i = this.slots.indexOf(b)
    if (i >= 0) this.pick = i
    else this.slots[this.pick] = b
    this.hotKey = ''
    localStorage.setItem('dbw.bar.' + this.mode, JSON.stringify(this.slots))
  }
  hud() {
    const p = this.me,
      view = this.view,
      t = this.time,
      r = region(this.pos.x, this.pos.z),
      q = quests[p.q],
      f = this.frame
    $('level').textContent = this.creative ? 'Yaratıcı' : 'Sv. ' + p.lvl
    $('health').textContent = this.creative ? '∞' : p.hp + ' / ' + p.max
    $('hp').style.width = (p.hp / p.max) * 100 + '%'
    $('hunger').style.width = p.hunger + '%'
    $('xp').style.width = (this.creative ? 100 : (p.xp / xpFor(p.lvl)) * 100) + '%'
    const direction = ['K', 'KB', 'B', 'GB', 'G', 'GD', 'D', 'KD'][
      ((Math.round((this.pos.yaw * 4) / Math.PI) % 8) + 8) % 8
    ]
    const minutes = Math.floor((phase(t) * 3 + 300) % 1440)
    const stamp = [Math.floor(minutes / 60), minutes % 60].map((n) => ('0' + n).slice(-2)).join('.')
    const compass =
      direction +
      ' • ' +
      regions[r] +
      '<small>' +
      stamp +
      ' &nbsp; ' +
      weather(t, r) +
      ' &nbsp; ' +
      Math.floor(this.pos.x) +
      ', ' +
      Math.floor(this.pos.z) +
      '</small>'
    if (this.oldCompass !== compass) {
      $('compass').innerHTML = compass
      this.oldCompass = compass
    }
    if (this.code && this.count !== f.players.length) {
      this.count = f.players.length
      $('peers').innerHTML = svg('group') + this.count + '/5'
    }
    const task = this.creative
      ? 'Harita'
      : !q
        ? 'Vadi kahramanı'
        : !p.active
          ? npcs[q.n].name + ' ile konuş'
          : progress(p) === q.count
            ? npcs[q.n].name + ' • Ödülü al'
            : q.tip + '  ' + progress(p) + '/' + q.count
    if (task !== this.oldTask) {
      $('objective').innerHTML = svg('map') + task
      this.oldTask = task
    }
    const u = view.boss?.u
    $('boss').hidden = !u
    if (u)
      $('boss').innerHTML =
        mobNames[u.k] + '<div class="bar"><i style="width:' + (100 * u.hp) / u.max + '%"></i></div>'
    const e = view.enemy
    $('aim').style.color = e ? '#ff846b' : 'white'
    $('target').textContent = e ? mobNames[e.k] + ' • ' + e.hp : view.hit ? names[view.hit.id] : ''
    $('talk').hidden = !view.near
    if (view.near)
      $('talk').textContent = npcs[view.near.i].name + ' ile konuş' + (settings.touch ? '' : '  [E]')
    const key = this.pick + ':' + this.slots.map((i) => i + 'x' + (p.inv[i] || 0)).join(',')
    if (this.hotKey !== key) {
      this.hotKey = key
      $('hot').innerHTML =
        this.slots
          .map(
            (id, i) =>
              '<button data-slot="' +
              i +
              '" class="' +
              (i === this.pick ? 'on' : '') +
              '" aria-label="' +
              names[id] +
              '"><img alt="" src="' +
              icon(id) +
              '" style="opacity:' +
              (p.inv[id] || this.creative ? 1 : 0.36) +
              '"><b>' +
              (this.creative ? '∞' : p.inv[id] || 0) +
              '</b></button>',
          )
          .join('') +
        '<button data-action="bag" aria-label="Çanta">' +
        svg('bag') +
        '</button>'
    }
    if (p.down && this.routeName !== 'death') this.route('death')
  }
  release() {
    this.keys = {}
    this.joy = [0, 0]
    this.look = null
    this.stick = null
    this.hold = null
    $('move').firstElementChild.style.transform = ''
  }
  listen() {
    const on = (el, type, fn, opts = {}) =>
      el.addEventListener(type, fn, { ...opts, signal: this.abort.signal })
    const look = (x, y, mouse = false) => {
      const s = ((mouse ? 0.0022 : 2.14 / Math.min(innerWidth, innerHeight)) * settings.sense) / 100
      const p = this.pos
      p.yaw = (p.yaw - x * s) % (Math.PI * 2)
      p.pitch = clamp(p.pitch - y * s, -1.55, 1.55)
    }
    on(window, 'resize', () => this.view.resize())
    on(window, 'blur', () => {
      this.release()
      this.save()
    })
    on(window, 'pagehide', () => this.save())
    on(document, 'visibilitychange', () => {
      if (document.hidden) {
        this.save()
        this.release()
        if (!this.code && !this.paused) this.route('pause')
      }
    })
    on(window, 'keydown', (e) => {
      if (this.paused || e.repeat) return
      this.keys[e.code] = true
      if (e.code === 'Space') e.preventDefault()
      if (/^Digit[1-6]$/.test(e.code)) this.select(+e.key - 1)
      const route = {
        KeyE: this.view.near ? 'talk' : 'bag',
        KeyB: 'bag',
        KeyM: 'quest',
        KeyP: 'pause',
        KeyT: this.code ? 'chat' : null,
      }
      if (route[e.code]) {
        e.preventDefault()
        this.route(route[e.code])
      }
      if (e.code === 'KeyF') this.send({ op: 'eat' })
    })
    on(window, 'keyup', (e) => (this.keys[e.code] = false))
    const canvas = $('world')
    on(canvas, 'wheel', (e) => {
      if (!this.paused) this.select(this.pick + Math.sign(e.deltaY))
    })
    on(canvas, 'contextmenu', (e) => e.preventDefault())
    on(canvas, 'pointerdown', (e) => {
      if (this.paused) return
      if (e.pointerType !== 'mouse' && !settings.touch) {
        settings.touch = true
        saveSettings()
        this.options()
      }
      if (e.pointerType === 'mouse' && !settings.touch) {
        if (document.pointerLockElement !== canvas) {
          canvas.requestPointerLock?.()?.catch?.(() => {})
          return
        }
        this.begin(e.button === 2 ? 'put' : 'dig')
      } else {
        canvas.setPointerCapture(e.pointerId)
        this.look = { id: e.pointerId, x: e.clientX, y: e.clientY, dist: 0, start: Date.now() }
      }
    })
    on(window, 'mousemove', (e) => {
      if (!this.paused && document.pointerLockElement === canvas) look(e.movementX, e.movementY, true)
    })
    const stick = $('move')
    const move = (e) => {
      let box = stick.getBoundingClientRect(),
        dx = e.clientX - box.x - box.width / 2,
        dz = e.clientY - box.y - box.height / 2
      let r = box.width * 0.36,
        k = 1 / Math.max(Math.hypot(dx, dz), r)
      this.joy = [dx * k, dz * k]
      stick.firstElementChild.style.transform = 'translate(' + dx * k * r + 'px,' + dz * k * r + 'px)'
    }
    on(stick, 'pointerdown', (e) => {
      stick.setPointerCapture(e.pointerId)
      this.stick = e.pointerId
      move(e)
    })
    on(window, 'pointermove', (e) => {
      if (this.paused) return
      let a = this.look
      if (a && a.id === e.pointerId) {
        let x = e.clientX - a.x,
          y = e.clientY - a.y
        a.x = e.clientX
        a.y = e.clientY
        a.dist += Math.abs(x) + Math.abs(y)
        look(x, y)
      }
      if (e.pointerId === this.stick) move(e)
    })
    for (let el of buttons())
      on(el, 'pointerdown', (e) => {
        el.setPointerCapture(e.pointerId)
        const a = el.dataset.hold
        if (a === 'jump' || a === 'down') this.keys[a] = e.pointerId
        else {
          this.holdId = e.pointerId
          this.begin(a)
        }
      })
    const end = (e) => {
      if (e.pointerId === this.look?.id) {
        if (
          this.look.dist < 10 &&
          Date.now() - this.look.start < 260 &&
          e.type === 'pointerup' &&
          !this.paused
        )
          this.action('dig')
        this.look = null
      }
      if (e.pointerId === this.stick) {
        this.stick = null
        this.joy = [0, 0]
        stick.firstElementChild.style.transform = ''
      }
      for (const k of ['jump', 'down']) if (e.pointerId === this.keys[k]) delete this.keys[k]
      if (e.pointerId === this.holdId || e.pointerType === 'mouse') this.hold = null
    }
    on(window, 'pointerup', end)
    on(window, 'pointercancel', end)
  }
  begin(op) {
    this.hold = op
    if (this.wait <= 0 && !this.paused && !this.me.down) {
      this.action(op)
      this.wait = this.creative ? 0.165 : this.view.enemy ? 0.39 : 0.27
    }
  }
  action(op) {
    const { hit, enemy } = this.view
    this.view.swing = 1
    if (op === 'dig' && enemy) this.send({ op: 'hit', i: +enemy.id.slice(1) })
    else if (hit && op === 'dig') this.send({ op, x: hit.x, y: hit.y, z: hit.z })
    else if (hit?.prev && op === 'put') {
      const [x, y, z] = hit.prev,
        b = this.slots[this.pick]
      if (!this.creative && !this.me.inv[b]) return notify(names[b] + ' yok. Çantadan blok seç.')
      if (
        Math.abs(x + 0.5 - this.pos.x) < 0.8 &&
        Math.abs(z + 0.5 - this.pos.z) < 0.8 &&
        this.pos.y < y + 1 &&
        this.pos.y + 1.76 > y
      )
        return
      this.send({ op, x, y, z, b })
    }
  }
  motion(dt) {
    const p = this.pos,
      k = this.keys
    let x = this.joy[0] + (k.KeyD ? 1 : 0) - (k.KeyA ? 1 : 0),
      z = this.joy[1] + (k.KeyS ? 1 : 0) - (k.KeyW ? 1 : 0)
    const moving = Math.min(1, Math.hypot(x, z)),
      scale = 1 / Math.max(1, Math.hypot(x, z)),
      yaw = p.yaw
    let jump = k.Space || k.jump,
      down = k.ShiftLeft || k.down
    const water = this.w.get(Math.floor(p.x), Math.floor(p.y + 0.45), Math.floor(p.z)) === 9
    let speed = dt * scale * (this.creative ? 7.8 : water ? 3.1 : 4.85)
    let dx = (Math.cos(yaw) * x + Math.sin(yaw) * z) * speed,
      dz = (Math.cos(yaw) * z - Math.sin(yaw) * x) * speed
    const free = (a, b, c) =>
      a >= -R + 0.31 &&
      a <= R - 0.31 &&
      c >= -R + 0.31 &&
      c <= R - 0.31 &&
      b >= 1 &&
      b <= H + 3.99 &&
      this.w.free(a, b, c)
    if (free(p.x + dx, p.y, p.z)) p.x += dx
    else if (!this.creative && this.grounded && free(p.x + dx, p.y + 1, p.z)) jump = true
    if (free(p.x, p.y, p.z + dz)) p.z += dz
    else if (!this.creative && this.grounded && free(p.x, p.y + 1, p.z + dz)) jump = true
    if (this.creative) this.vy = (jump ? 6 : 0) - (down ? 6 : 0)
    else if (water) this.vy = jump ? 4.3 : Math.max(-1.6, this.vy - 9 * dt)
    else if (jump && this.grounded) {
      this.vy = 8.5
      sound(197, 0.083)
    } else this.vy = Math.max(-11, this.vy - 23 * dt)
    const dy = this.vy * dt
    if (free(p.x, p.y + dy, p.z)) {
      p.y += dy
      this.grounded = false
    } else {
      this.grounded = dy < 0
      if (this.grounded) p.y = Math.max(1, Math.floor(p.y + 0.002))
      this.vy = 0
    }
    return moving
  }
  loop = (now) => {
    if (this.closed) return
    this.raf = requestAnimationFrame(this.loop)
    const dt = clamp((now - this.last) / 1000, 0.001, 0.1)
    this.last = now
    if (this.lost || (this.paused && !this.code)) return
    let run = !this.paused && !this.me.down,
      moving = 0
    if (run) {
      const steps = Math.ceil(dt / 0.018)
      for (let i = 0; i < steps; i++) moving = this.motion(dt / steps)
    }
    this.pos.sword = this.me.sword
    this.pos.tile = this.slots[this.pick]
    if (this.session) {
      this.simTime += dt
      if (this.simTime >= 0.062) {
        const hp = this.me.hp
        this.session.step(this.simTime)
        this.simTime = 0
        if (this.me.hp < hp) this.hurt()
        this.event(this.session.frame())
      }
      this.saveClock += dt
      if (this.saveClock > 5) {
        this.save()
        this.saveClock = 0
      }
    }
    const { x, y, z, yaw } = this.pos
    if (now - this.sendTime > (this.code ? 168 : 46)) {
      const msg = { op: 'move', x, y, z, yaw },
        key = [x, y, z, yaw].map((v) => v.toFixed(3)).join()
      if (key !== this.lastMove || now - this.sendTime > 6500) {
        this.send(msg)
        this.lastMove = key
        this.sendTime = now
      }
    }
    if (!this.paused) this.view.draw(this.pos, this.time, dt, moving)
    this.wait -= dt
    if (this.hold && this.wait <= 0 && run) {
      this.action(this.hold)
      this.wait = this.creative ? 0.165 : this.view.enemy ? 0.39 : 0.27
    }
    if (now - this.lastUi > 95 || this.me.down) {
      this.hud()
      this.lastUi = now
    }
  }
  close() {
    this.closed = true
    cancelAnimationFrame(this.raf)
    this.abort.abort()
    this.save()
    this.ws?.close(1000, 'exit')
    this.view?.destroy()
    this.release()
    $('world').hidden = true
    $('hud').hidden = true
    $('home').hidden = false
  }
}
