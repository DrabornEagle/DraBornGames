import test from 'node:test'
import assert from 'node:assert/strict'
globalThis.matchMedia = () => ({ matches: true })
globalThis.document = {
  addEventListener() {},
  querySelector: () => ({ classList: { add() {}, remove() {} } }),
}
const { Simulation } = await import('../src/sim.js')
const { settings } = await import('../src/ui.js')
settings.sound = false
const game = (fun) => {
  const s = new Simulation({ fun })
  s.input = { keys: {}, x: 0, y: 0 }
  s.view = { particlesAt() {} }
  return s
}
test('Survival progression, gravity, crafting ingredients and separation of modes', () => {
  const s = game(false)
  assert.equal(s.count('w3'), 0)
  s.gain(5, 3)
  s.gain(5, -1)
  assert.equal(s.count(5), 2)
  s.xp(65)
  assert.equal(s.d.lv, 2)
  assert.equal(s.d.xp, 5)
  s.input.jump = true
  s.move(1 / 60)
  s.input.jump = false
  assert.ok(s.p.y > 23)
  for (let n = 0; n < 100; n++) s.move(1 / 60)
  assert.ok(Math.abs(s.p.y - 23) < 0.02)
  const fun = game(true)
  assert.ok(fun.count('w3') > 100)
  assert.equal(fun.d.lv, 1)
})
test('Nightfall, sunrise and the world-eater force', () => {
  const s = game(false)
  Object.assign(s.p, { x: 50, z: 80, y: s.w.floor(50, 80) })
  s.time = 299.995
  s.mobs(0.016)
  assert.ok(s.enemies.some((m) => m.kind === 3))
  const moon = s.enemies.find((m) => m.kind === 3)
  const z = moon.z
  s.mobs(0.2)
  assert.ok(moon.z > z)
  s.time = 479.995
  s.mobs(0.016)
  assert.ok(!s.enemies.some((m) => m.kind === 3))
  s.summon(2)
  s.mobs(0.02)
  assert.ok(s.pull.z < 0)
  s.move(0.016)
  assert.ok(s.p.z < 80)
})

test('Flight, hover, descent, landing and survival lockout', () => {
  const s = game(true)
  s.toggleFlight()
  s.input.jump = true
  for (let i = 0; i < 60; i++) s.move(1 / 60)
  const high = s.p.y
  assert.ok(high > 30)
  s.input.jump = false
  s.move(1 / 60)
  assert.equal(s.p.y, high)
  s.input.descend = true
  s.move(1 / 60)
  assert.ok(s.p.y < high)
  for (let i = 0; i < 120; i++) s.move(1 / 60)
  assert.ok(s.p.y >= 23 && s.p.y < 23.15)
  s.toggleFlight()
  assert.equal(s.flying, false)
  s.toggleFlight()
  s.home()
  assert.equal(s.flying, false)
  const wild = game(false)
  wild.toggleFlight()
  assert.equal(wild.flying, false)
})

test('Fun leaves all foes and summoned bosses idle even outside the sanctuary', () => {
  const s = game(true)
  Object.assign(s.p, { x: 50, z: 80, y: s.w.floor(50, 80) })
  s.enemies = []
  for (let k = 0; k <= 4; k++) s.spawn(k, 51, 80)
  s.hurt = () => assert.fail('unexpected attack')
  const before = s.pack().mobs
  s.t = 20
  s.mobs(0.1)
  assert.deepEqual(s.pack().mobs, before)
  assert.equal(s.pull, null)
  assert.equal(s.w.edits.size, 0)
})

test('Sanctuary includes the boundary. Encounters stay in one biome and respect recovery time', () => {
  const s = game(false)
  s.enemies = []
  Object.assign(s.p, { x: 61, z: 84, y: 23 })
  s.spawn(0, 60, 84)
  s.spawn(2, 59, 84)
  s.hurt = () => assert.fail('unexpected attack')
  s.mobs(0.05)
  assert.equal(s.engaged.size, 0)
  assert.equal(s.pull, null)
  s.enemies = []
  Object.assign(s.p, { x: 36, z: 80, y: s.w.floor(36, 80) })
  s.spawn(1, 35, 80)
  s.enemies[0].y = s.p.y
  const targets = new Map([[s.user, s.p]])
  assert.equal(s.encounters(targets).size, 0)
  s.spawn(0, 37, 80)
  s.spawn(1, 38, 80)
  for (const e of s.enemies) e.y = s.p.y
  const first = s.encounters(targets)
  assert.equal(first.size, 1)
  assert.equal(first.get(s.enemies[1]), s.p)
  s.strike(s.enemies[1], 1000, 0, 0)
  assert.equal(s.encounters(targets).size, 0)
  s.t = 3.1
  assert.equal(s.encounters(targets).size, 1)
  s.home()
  assert.equal(s.encounters(targets).size, 0)
})

test('Room snapshots assign one enemy per player, without bystander damage', () => {
  const s = game(false)
  s.peer = { users: [s.user, 'Arda'] }
  s.enemies = []
  Object.assign(s.p, { x: 50, z: 80, y: s.w.floor(50, 80) })
  s.others.set('Arda', { ...s.p, x: 51 })
  for (let x of [50, 51, 52]) {
    s.spawn(0, x, 80)
    s.enemies.at(-1).y = s.p.y
  }
  let hits = 0
  s.hurt = () => hits++
  s.mobs(0.01)
  assert.deepEqual(
    s.pack().mobs.map((m) => m[6]),
    [1, 2, 0],
  )
  assert.equal(hits, 1)
  const guest = game(false)
  guest.peer = s.peer
  guest.user = 'Arda'
  guest.p = s.others.get('Arda')
  guest.frame(s.pack())
  guest.hurt = () => hits++
  guest.mobs(0.01)
  assert.equal(hits, 2)
  guest.home()
  guest.mobs(0.01)
  assert.equal(hits, 2)
})
