// Coordinates are CSS pixels. A short thumb stroke reaches running speed.
export function stickVector(dx, dy, radius) {
  const distance = Math.hypot(dx, dy)
  const dead = Math.min(5, radius * 0.13)
  if (distance <= dead) return { x: 0, s: 0 }
  const strength = Math.min(1, (distance - dead) / (radius * 0.66 - dead))
  // A little drift in the thumb shouldn't spoil a straight jump.
  if (Math.abs(dx) < Math.abs(dy) * 0.21) dx = 0
  if (Math.abs(dy) < Math.abs(dx) * 0.16) dy = 0
  const scale = strength / Math.hypot(dx, dy)
  return { x: dx * scale, s: dy * scale }
}

export function controls(signal, getPaused, respawn) {
  const world = document.querySelector('#world')
  const stick = world.querySelector('#stick'),
    knob = stick.firstElementChild
  const jump = world.querySelector('#jump')
  const keys = new Set(),
    fingers = new Set()
  let drag = null,
    pending = false,
    x = 0,
    s = 0
  function releaseStick() {
    drag = null
    x = s = 0
    stick.style.removeProperty('left')
    stick.style.removeProperty('top')
    stick.classList.remove('dragging')
    knob.style.transform = ''
  }
  function reset() {
    releaseStick()
    keys.clear()
    fingers.clear()
    jump.classList.remove('pressed')
    pending = false
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return
    const { cx, cy, r } = drag
    const v = stickVector(e.clientX - cx, cy - e.clientY, r)
    x = v.x
    s = v.s
    knob.style.transform = 'translate(' + x * r + 'px,' + -s * r + 'px)'
  }
  function start(e) {
    if (getPaused() || e.button !== 0 || !world.classList.contains('touch')) return
    if (e.target.closest('[data-act]')) return
    if (e.clientX >= innerWidth / 2 || jump.contains(e.target)) {
      fingers.add(e.pointerId)
      jump.classList.add('pressed')
      pending = true
    } else {
      if (drag) return
      const width = stick.offsetWidth
      drag = { id: e.pointerId, cx: e.clientX, cy: e.clientY, r: width * 0.36 }
      stick.classList.add('dragging')
      stick.style.left = e.clientX - width / 2 + 'px'
      stick.style.top = e.clientY - width / 2 + 'px'
    }
    e.preventDefault()
    world.setPointerCapture(e.pointerId)
  }
  function end(e) {
    if (e.pointerId === drag?.id) releaseStick()
    if (fingers.delete(e.pointerId) && !fingers.size) jump.classList.remove('pressed')
  }
  world.addEventListener('pointerdown', start, { signal })
  world.addEventListener('pointermove', move, { signal })
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'])
    world.addEventListener(name, end, { signal })
  window.addEventListener(
    'keydown',
    (e) => {
      if (getPaused()) return
      if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault()
      if (!e.repeat) {
        if (e.code === 'Space') pending = true
        if (e.code === 'KeyR') respawn()
      }
      keys.add(e.code)
    },
    { signal }
  )
  window.addEventListener('keyup', (e) => keys.delete(e.code), { signal })
  window.addEventListener('blur', reset, { signal })
  window.addEventListener('orientationchange', reset, { signal })
  const key = (a, b) => Number(keys.has(a) || keys.has(b))
  return {
    reset,
    read() {
      const press = pending
      pending = false
      return {
        x: x + key('KeyD', 'ArrowRight') - key('KeyA', 'ArrowLeft'),
        s: s + key('KeyW', 'ArrowUp') - key('KeyS', 'ArrowDown'),
        jump: press,
        held: fingers.size > 0 || keys.has('Space')
      }
    }
  }
}
