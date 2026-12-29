import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { hero, release } from '../src/models.js'
import { simulation } from '../src/physics.js'
import { stickVector } from '../src/controls.js'
import { levels, heightAt } from '../src/levels.js'
const dt = 1 / 120
test('landing blends from a jump back into walking and then to idle for every hero', () => {
  for (let i = 0; i < 4; i++) {
    const scene = new T.Scene(),
      model = hero(scene, i)
    const g = simulation(0)
    for (let n = 0; n < 220; n++) {
      g.tick(dt, { x: 0, s: n < 112 ? 1 : 0, jump: n === 0 }, n * dt)
      model.pose(n * dt, g.p.move, g.p.air)
      if (n === 48) assert.ok(Math.abs(model.legs[0].rotation.x) > 0.8)
      if (n === 109) {
        assert.equal(g.p.ground.i, 1)
        assert.equal(g.p.air, 0)
        assert.ok(Math.abs(model.legs[0].rotation.x - Math.sin(n * dt * 13) * g.p.move * 0.81) < 0.0001)
      }
    }
    assert.equal(g.p.ground.i, 1)
    assert.equal(g.p.move, 0)
    assert.equal(Math.abs(model.legs[0].rotation.x), 0)
    model.pose(0, 0, 1e-13)
    assert.ok(Math.abs(model.legs[0].rotation.x) < 0.001)
    release(scene)
  }
})
test('small dead zone, near-straight travel, full-speed short strokes and diagonal limit', () => {
  assert.deepEqual(stickVector(1, 1, 36), { x: 0, s: 0 })
  const v = stickVector(4, 24, 36)
  assert.equal(v.x, 0)
  assert.ok(v.s > 0.99)
  assert.ok(Math.abs(Math.hypot(...Object.values(stickVector(152, 152, 36))) - 1) < 0.00001)
})
test('early jump taps are remembered, and holding forward+jump keeps moving after landing', () => {
  for (const held of [true, false]) {
    let jumps = 0
    const g = simulation(0, (e) => {
      if (e === 'jump') jumps++
    })
    for (let i = 0; i < 210; i++)
      g.tick(dt, { x: 0, s: 1, held, jump: i === 0 || (!held && i === 79) }, i * dt)
    assert.ok(jumps >= 2)
    assert.ok(g.p.s > 10)
    assert.equal(g.deaths, 0)
  }
})
test('short late jump still works and cannot trigger a mid-air jump', () => {
  let jumps = 0
  const g = simulation(0, (e) => {
    if (e === 'jump') jumps++
  })
  while (g.p.ground) g.tick(dt, { x: 0, s: 1 }, g.time)
  for (let i = 0; i < 40; i++) g.tick(dt, { x: 0, s: 1, jump: i === 11 || i === 24 }, g.time)
  assert.equal(jumps, 1)
  assert.ok(g.p.y > 0)
})
test('an elevator supports a stationary player for the full cycle', () => {
  const g = simulation(6),
    b = g.path[1]
  Object.assign(g.p, { s: b.s, x: b.x, ground: b })
  for (let n = 0; n < 625; n++) {
    g.tick(dt, { s: 0, x: 0 }, n * dt)
    assert.equal(g.p.ground, b)
    assert.equal(g.p.y, heightAt(b, n * dt))
  }
})
for (const [i, l] of levels.entries())
  if (l.enemy && i >= 6) {
    test(l.boss + ' catches the player, then restarts at its flag', () => {
      const g = simulation(i)
      g.checkpoint = g.path[l.chase]
      assert.equal(g.checkpoint.type, 'c')
      g.respawn()
      for (let j = 0; j < 800 && g.deaths === 1; j++) g.tick(dt, { x: 0, s: 0 }, dt * j)
      assert.equal(g.deaths, 2)
      assert.equal(g.p.s, g.checkpoint.s)
      assert(g.chase)
    })
  }
test('a honey shield absorbs exactly one collision', () => {
  const g = simulation(11)
  g.checkpoint = g.path[levels[11].chase]
  g.respawn()
  g.cinema = 0
  const b = g.path.find((x) => x.type === 'k')
  Object.assign(g.p, { s: b.s, y: b.y, x: b.x, ground: b })
  g.tick(dt, { x: 0, s: 0 }, 1)
  assert(g.shield)
  for (let n = 0; n < 2; n++) {
    g.bossS = g.p.s - 3
    g.tick(dt, { x: 0, s: 0 }, 2 + n)
    assert(!g.shield)
    assert.equal(g.deaths, n + 1)
  }
})
