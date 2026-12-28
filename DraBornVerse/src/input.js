import { $, mobile, settings } from './ui.js'
import { clamp } from './world.js'
export function controls(g) {
  const area = $('#stage'),
    events = new AbortController(),
    o = { signal: events.signal }
  const on = (node, event, f) => node.addEventListener(event, f, o)
  const blocked = () => !$('#overlay').hidden
  const input = {
    keys: {},
    x: 0,
    y: 0,
    attack: false,
    place: false,
    jump: false,
    stop() {
      events.abort()
      if (document.pointerLockElement) document.exitPointerLock()
    },
  }
  const stick = $('#stick'),
    touches = new Map()
  $('#mobile').hidden = !mobile
  area.classList.toggle('touch', mobile)
  const look = (x, y) => {
    const s = settings.look * (mobile ? 0.0054 : 0.00255)
    g.p.yaw -= x * s
    g.p.pitch = clamp(g.p.pitch - y * s, -1.49, 1.49)
  }
  on(document, 'keydown', (e) => {
    if (blocked()) return
    if (e.code === 'Space') e.preventDefault()
    input.keys[e.code] = true
    if (e.repeat) return
    const v = {
      KeyP: 'menu',
      KeyG: 'flight',
      KeyM: 'map',
      KeyE: 'inventory',
      KeyC: 'craft',
      KeyF: 'interact',
      KeyV: 'camera',
      KeyR: 'eat',
    }[e.code]
    if (v) g.action(v)
    if (e.code.startsWith('Digit')) g.select(+e.key - 1)
  })
  on(document, 'keyup', (e) => {
    delete input.keys[e.code]
  })
  on(area, 'contextmenu', (e) => e.preventDefault())
  on(area, 'wheel', (e) => {
    if (!blocked()) g.select((g.slot + Math.sign(e.deltaY) + 5) % 5, true)
  })
  function pad(e) {
    const b = stick.getBoundingClientRect(),
      x = e.clientX - b.x - b.width / 2,
      y = e.clientY - b.y - b.height / 2
    const m = Math.max(b.width * 0.35, Math.hypot(x, y))
    input.x = x / m
    input.y = y / m
    stick.firstChild.style.transform =
      'translate(' + input.x * b.width * 0.3 + 'px,' + input.y * b.width * 0.3 + 'px)'
  }
  on(area, 'pointerdown', (e) => {
    if (blocked() || e.target.closest('[data-act]')) return
    if (e.pointerType !== 'mouse') {
      area.setPointerCapture(e.pointerId)
      const role =
        e.target.closest('[data-hold]')?.dataset.hold || (e.target.closest('#stick') ? 'stick' : 'look')
      touches.set(e.pointerId, { role, x: e.clientX, y: e.clientY })
      if (role === 'stick') pad(e)
      else if (role !== 'look') {
        input[role] = true
        if (role === 'attack' || role === 'place') g.attack(role === 'place')
      }
    } else {
      if (!document.pointerLockElement) {
        area.requestPointerLock?.()?.catch(() => {})
        return
      }
      input[e.button === 2 ? 'place' : 'attack'] = true
      g.attack(e.button === 2)
    }
  })
  on(document, 'pointermove', (e) => {
    if (blocked()) return
    const t = touches.get(e.pointerId)
    if (t) {
      if (t.role === 'stick') pad(e)
      if (t.role === 'look') look(e.clientX - t.x, e.clientY - t.y)
      t.x = e.clientX
      t.y = e.clientY
    } else if (document.pointerLockElement === area && e.pointerType === 'mouse')
      look(e.movementX, e.movementY)
  })
  function end(e) {
    const t = touches.get(e.pointerId)
    if (t?.role === 'stick') {
      input.x = input.y = 0
      stick.firstChild.style.transform = ''
    } else if (t) input[t.role] = false
    else {
      input.attack = input.place = input.descend = false
    }
    touches.delete(e.pointerId)
  }
  for (let event of ['pointerup', 'pointercancel']) on(document, event, end)
  input.reset = () => {
    input.keys = {}
    input.attack = input.jump = input.place = input.descend = false
    input.x = input.y = 0
    touches.clear()
    stick.firstChild.style.transform = ''
  }
  on(window, 'blur', input.reset)
  on(window, 'resize', () => g.resize())
  on(document, 'visibilitychange', () => {
    if (document.hidden) {
      g.persist()
      input.reset()
    }
  })
  return input
}
