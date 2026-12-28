import test from 'node:test'
import assert from 'node:assert/strict'
import { World, region, cast, blocks } from '../web/world.js'
import { Session, quests, progress, weather, dark } from '../web/rules.js'
test('terrain, weather, spawn and collision', () => {
  const a = new World(),
    b = new World()
  assert.deepEqual(a.a, b.a)
  assert.ok(a.free(0.5, 13, 10.5))
  assert.equal(a.free(0.5, 12.8, 10.5), false)
  assert.equal(cast(a, 0, 14.56, 10, 0, -1, 0).y, 12)
  assert.equal(region(0, 0), 0)
  assert.equal(weather(15, region(0, -35)), 'Kar')
  assert.equal(weather(15, region(30, 10)), 'Kum rüzgârı')
  assert.equal(weather(15, region(-35, 10)), 'Yağmur')
  assert.equal(region(0, 44), 4)
})
test('creative unlimited inventory, water and persistence', () => {
  const a = new Session('creative'),
    p = a.join('x', 'Test')
  assert.equal(a.mobs.length, 0)
  for (let id of blocks) assert.equal(p.inv[id], 999)
  a.act('x', { op: 'put', x: 2, y: 13, z: 8, b: 9 })
  assert.equal(p.inv[9], 999)
  assert.equal(cast(a.w, 2.5, 15, 8.5, 0, -1, 0, 6, true).id, 9)
  let b = new Session('creative', JSON.parse(JSON.stringify(a.save())))
  assert.equal(b.w.get(2, 13, 8), 9)
  a.step(0.32)
  a.act('x', { op: 'dig', x: 2, y: 13, z: 8 })
  assert.equal(a.w.get(2, 13, 8), 0)
  a.injury(p, 500)
  assert.equal(p.hp, 100)
})
test('Mira, XP, crafting, invalid requests and protected area', () => {
  const a = new Session(),
    p = a.join('x', 'Test')
  p.z = 11.5
  a.act('x', { op: 'quest', i: 0 })
  assert.ok(!p.active)
  p.x = -2.5
  p.z = 7.5
  a.act('x', { op: 'quest', i: 0 })
  assert.ok(p.active)
  for (let j = 0; j < 3; j++) {
    a.act('x', { op: 'dig', x: -5, y: 13 + j, z: 10 })
    a.step(0.3)
  }
  assert.equal(p.inv[4], 3)
  assert.equal(progress(p), quests[0].count)
  a.act('x', { op: 'quest', i: 0 })
  assert.equal(p.lvl, 2)
  assert.equal(p.q, 1)
  a.act('x', { op: 'craft', i: 0 })
  assert.equal(p.inv[11], 12)
  a.act('x', { op: 'craft', i: 4 })
  assert.equal(p.sword, 1)
  a.act('x', { op: 'dig', x: 0, y: 12, z: 10 })
  assert.ok(a.w.get(0, 12, 10))
  a.act('x', { op: 'put', x: 3, y: 13, z: 7, b: 99 })
  assert.equal(a.w.get(3, 13, 7), 0)
  a.act('x', { op: 'move', x: 50, z: 60, y: 42, yaw: 0 })
  assert.equal(p.x, -2.5)
  a.step(0.2)
  a.act('x', { op: 'dig', x: 60, y: 12, z: 61 })
  assert.equal(a.w.count, 3)
})
test('night spawn, moon attack, defeat, hunger, death and revive', () => {
  const a = new Session(),
    p = a.join('x', 'T')
  a.t = 319.9
  a.step(0.2)
  assert.ok(dark(a.t))
  let moon = a.mobs.find((m) => m.k === 'moon')
  assert.ok(moon)
  a.mobs = [moon]
  p.shield = 0
  moon.x = 0.5
  moon.z = 8.5
  moon.y = 13
  for (let i = 0; i < 21; i++) a.step(0.2)
  assert.ok(p.hp < 100)
  p.sword = 1
  for (let i = 0; i < 9; i++) {
    a.act('x', { op: 'hit', i: 99 })
    a.step(0.4)
  }
  assert.equal(p.stats.moon, 1)
  assert.ok(p.hunger < 100)
  a.injury(p, 500)
  assert.ok(p.down)
  a.act('x', { op: 'revive' })
  assert.ok(!p.down)
  assert.equal(p.hp, p.max)
  a.t = 479.95
  a.step(0.2)
  assert.ok(!a.mobs.some((m) => m.k === 'moon'))
})
test('two bosses, shared damage and reward', () => {
  const a = new Session(),
    p = a.join('p', 'P'),
    q = a.join('q', 'Q')
  const m = a.mobs.find((m) => m.k === 'storm')
  assert.ok(a.mobs.some((m) => m.k === 'frost'))
  p.sword = q.sword = 1
  for (const u of [p, q]) Object.assign(u, { x: m.x, y: m.y, z: m.z + 2 })
  for (let i = 0; i < 10; i++) {
    a.act('p', { op: 'hit', i: m.i })
    a.act('q', { op: 'hit', i: m.i })
    a.step(0.4)
  }
  assert.equal(m.hp, 0)
  assert.equal(p.stats.boss, 1)
  assert.equal(q.stats.boss, 1)
})
