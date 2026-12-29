import { levels, route, offset, heightAt } from './levels.js'
export const GRAVITY = 26,
  SPEED = 7.55,
  JUMP = 10.65
const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

// Predict touchdown on the next island. Cap forward velocity only when a
// running start at the far edge would overshoot. Steering stays with the player.
function forwardLimit(p, target, t, gravity) {
  const disc = p.vy * p.vy + 2 * gravity * (p.y - heightAt(target, t))
  if (disc < 0) return Infinity
  const flight = (p.vy + Math.sqrt(disc)) / gravity
  if (flight < 0.035) return Infinity
  return Math.max(2.7, (target.s + (target.type === 'h' ? -1.46 : 0.22) - p.s) / flight)
}
export function simulation(level, event = () => {}) {
  const path = route(level),
    theme = levels[level],
    end = path.at(-1),
    spawn = path[0]
  const gravity = theme.gravity || GRAVITY
  const p = { x: 0, y: 0, s: 0, vy: 0, vx: 0, vs: 0, angle: Math.PI, ground: spawn, air: 0, move: 0 }
  const state = {
    path,
    p,
    time: 0,
    level,
    deaths: 0,
    gems: 0,
    checkpoint: spawn,
    won: false,
    chase: false,
    bossS: 0,
    cinema: 0,
    night: 0,
    shield: false,
    slow: 0,
    rush: false
  }
  let grace = 0.155,
    buffer = 0,
    seen = false,
    lastTime = null,
    started = false,
    lastGround = spawn,
    groundTime = 0,
    boost = 1,
    chaseTime = 0
  function activate(b) {
    state.chase = true
    state.bossS = b.s - 13
    state.cinema = seen ? 0 : 1.48
    seen = true
    chaseTime = 0
    event('boss')
  }
  function respawn() {
    const c = state.checkpoint
    state.deaths++
    Object.assign(p, {
      x: c.x,
      y: c.y,
      s: c.s,
      vy: 0,
      vx: 0,
      vs: 0,
      angle: Math.PI,
      ground: c,
      air: 0,
      move: 0
    })
    for (const b of path) {
      b.crack = 0
      b.fallen = 0
      b.sink = 0
      b.spent = false
    }
    buffer = 0
    grace = 0.155
    lastGround = c
    groundTime = 0
    boost = 1
    Object.assign(state, { cinema: 0, chase: false, shield: false, slow: 0, rush: false })
    event('fall')
    if (c.i === theme.chase) activate(c)
  }
  function pursue(dt) {
    chaseTime += dt
    // Each creature has its own pursuit rhythm.
    const enemy = theme.enemy
    state.slow = Math.max(0, state.slow - dt)
    state.rush =
      (enemy === 'dragon' && chaseTime % 4.5 > 3.7) ||
      (enemy === 'scorpion' && chaseTime % 3.6 > 3.05) ||
      (enemy === 'queen' && chaseTime % 4 > 3)
    const bounce = enemy === 'jelly' ? 1 + Math.sin(chaseTime * 4.1) * 0.69 : 1
    const engine = enemy === 'train' ? Math.min(1.4, 0.67 + chaseTime * 0.083) : 1
    if (engine > 1.2) state.rush = true
    const speed =
      (theme.speed || 3.95) *
      bounce *
      engine *
      (state.rush && enemy !== 'train' ? 2.12 : state.slow ? 0.34 : 1)
    state.bossS = Math.max(state.bossS + dt * speed, p.s - 18)
    if (state.bossS + 3.95 <= p.s) return false
    if (state.shield) {
      state.shield = false
      state.bossS = p.s - 13
      event('guard')
      return false
    }
    respawn()
    return true
  }
  function tick(dt, input, t) {
    if (state.won) return
    const prev = lastTime ?? t
    lastTime = t
    if (state.cinema > 0) {
      state.cinema = Math.max(0, state.cinema - dt)
      return
    }
    if (input.jump) buffer = 0.205
    if (input.jump || input.x || input.s) started = true
    if (started) state.time += dt
    if (theme.boss) {
      const dusk = clamp((p.s - path[theme.chase - 3].s) / 15, 0, 1)
      state.night += (dusk - state.night) * Math.min(1, dt * 2)
    }
    if (state.chase && pursue(dt)) return
    for (const block of path) {
      if (block.fallen) block.fallen += dt
      else if (block.sink > 0) {
        block.sink += dt * (0.51 + block.sink * 0.92)
        if (block.sink > 1.9) block.fallen = 0.01
      }
      if (block.crack > 0) {
        block.crack += dt
        if (block.crack > 0.78) {
          block.fallen = 0.01
          block.crack = 0
        }
      }
    }
    if (p.ground) {
      p.x += offset(p.ground, t) - offset(p.ground, prev)
      if ('vq'.includes(p.ground.type)) p.y = heightAt(p.ground, t)
      if (p.ground.fallen) p.ground = null
    }
    const length = Math.max(1, Math.hypot(input.x, input.s)),
      x = input.x / length,
      s = input.s / length
    if (p.ground) {
      grace = 0.155
      groundTime += dt
      if (
        input.held &&
        s > 0.42 &&
        groundTime > 0.075 &&
        p.s >= p.ground.s - (p.ground.type === 'h' ? 1.3 : 0.6) &&
        p.ground !== end
      )
        buffer = 0.1
    }
    if (buffer > 0 && grace > 0) {
      boost = lastGround.type === 'z' ? 1.53 : 1
      p.vy = JUMP
      p.ground = null
      grace = 0
      buffer = 0
      event(boost > 1 ? 'spring' : 'jump')
    }
    buffer -= dt
    grace -= dt
    const k = p.ground?.type === 'i' ? 6.5 : p.ground ? 30 : 16
    const step = 1 - Math.exp(-k * dt)
    const target = path[lastGround.i + 1]
    let speed = s * SPEED * boost
    if (!p.ground && target && s > 0.5 && (target.type !== 'h' || input.held))
      speed = Math.min(speed, forwardLimit(p, target, t, gravity))
    p.vx += (x * SPEED - p.vx) * step
    p.vs += (speed - p.vs) * step
    if (Math.abs(p.vx) < 0.002) p.vx = 0
    if (Math.abs(p.vs) < 0.002) p.vs = 0
    p.move = Math.min(1, Math.hypot(p.vx, p.vs) / SPEED)
    if (p.move > 0.12) {
      const angle = Math.atan2(p.vx, -p.vs) - p.angle
      p.angle += Math.atan2(Math.sin(angle), Math.cos(angle)) * Math.min(1, dt * 18)
    }
    const oldY = p.y,
      standing = p.ground
    p.x += p.vx * dt
    p.s += p.vs * dt
    p.y += p.vy * dt - (gravity * dt * dt) / 2
    p.vy -= gravity * dt
    p.ground = null
    for (const b of path) {
      if (b.fallen || Math.abs(p.s - b.s) > b.d * 0.5 + 0.23) continue
      const dx = p.x - b.x - offset(b, t),
        ds = p.s - b.s
      if (Math.abs(dx) > b.w * 0.5 + 0.23) continue
      const y = heightAt(b, t)
      if (p.vy <= 0 && oldY >= (standing === b ? y : heightAt(b, prev)) - 0.001 && p.y <= y) {
        p.y = y
        p.vy = 0
        p.ground = b
        lastGround = b
        boost = 1
        if (b.type === 'b' || b.type === 'j') {
          p.vy = b.type === 'j' ? 16 : 14.05
          boost = b.type === 'j' ? 1.13 : 1.06
          p.ground = null
          buffer = 0
          grace = 0
          event('spring')
        }
        if (b.type === 'r' && !b.crack) b.crack = 0.01
        if (b.type === 'q' && !b.sink) b.sink = 0.001
        if (b.type === 'k' && !b.spent) {
          state.shield = true
          b.spent = true
          event('shield')
        }
        if (b.type === 'c' && b.i > state.checkpoint.i) {
          state.checkpoint = b
          event('flag')
          if (b.i === theme.chase) activate(b)
        }
        if (b === end && Math.abs(dx) < 1.94 && ds > -0.77) {
          state.won = true
          event('win')
          return
        }
      }
      if (
        b.type === 'h' &&
        p.y >= y - 0.1 &&
        p.y < y + 0.44 &&
        Math.abs(dx * Math.sin(t * 2.4) - ds * Math.cos(t * 2.4)) < 0.27 &&
        Math.hypot(dx, ds) < b.w / 2 + 0.11
      )
        return respawn()
      if (b.gem && !b.picked && Math.hypot(dx, ds) < 1.15 && p.y >= y - 0.22 && p.y < y + 1.97) {
        state.gems++
        b.picked = true
        if (theme.enemy === 'kraken' && state.chase) state.slow = 1.65
        event('gem')
      }
    }
    if (!p.ground) groundTime = 0
    // This is a pose weight, not a boolean. Snap both ends to exact values.
    p.air = clamp(p.air + (p.ground ? -10 : 9) * dt, 0, 1)
    if (p.y < state.checkpoint.y - 7) return respawn()
  }
  return Object.assign(state, { tick, respawn })
}
