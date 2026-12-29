import test from 'node:test'
import assert from 'node:assert/strict'
import { Run } from '../src/physics.js'
import { worlds } from '../src/worlds.js'

test('Çift sıçrama, bekleme süresi ve yeniden doğma', () => {
  const p = new Run(0, 0)
  p.jump()
  p.step(0.01, 1, 0)
  assert.equal(p.jumps, 1)
  p.jump()
  p.step(0.01, 1, 0)
  assert.equal(p.jumps, 2)
  p.jump()
  p.step(0.01, 1, 0)
  assert.equal(p.jumps, 2)
  p.burst()
  p.step(0.02, 1, 0)
  p.burst()
  assert.ok(p.cooldown < 1.2)
  p.y = -7
  p.step(0.01, 0, 0)
  assert.equal(p.deaths, 1)
  assert.equal(p.x, 0)
})

// Traverse each course using the same fixed-step movement as a real client.
// Steer toward each landing from the start, without teleporting between tiles.
function travel(p, route) {
  const dt = 1 / 120
  for (const i of route) {
    const to = p.w.tiles[i]
    let steps = 0,
      jumped = false,
      air = 0
    while (!p.done && steps++ < 450) {
      const dx = to.x + (to.kind === 'spike' || to.kind === 'saw' ? 1.27 : 0) - p.x,
        dz = to.z - p.z,
        dist = Math.hypot(dx, dz)
      if (p.ground === to && dist < 0.53) break
      if (!jumped && dist < 8.02) {
        p.jump()
        jumped = true
      }
      if (jumped) {
        air += dt
        if (air > 0.465 && air < 0.475 && p.jumps === 1) p.jump()
      }
      const len = Math.max(dist, 0.4)
      p.step(dt, dx / len, dz / len)
      if (p.deaths) throw Error('death at tile ' + i + ' ' + to.kind)
    }
    if (steps >= 450) throw Error('stuck at tile ' + i + ' ' + to.kind + ' ' + p.x + ' ' + p.z)
  }
}
for (const char of [0, 1, 2])
  for (let index = 0; index < worlds.length; index++) {
    test('Rota ' + char + ' · ' + worlds[index].name, () => {
      const p = new Run(index, char)
      const route = p.w.open
        ? [
            1,
            2,
            8,
            9,
            10,
            11,
            4,
            18,
            17,
            16,
            17,
            18,
            4,
            ...(index === 6 ? [19, 20, 19] : []),
            p.w.tiles.length - 2,
            p.w.tiles.length - 1,
          ]
        : p.w.tiles.slice(1).map((_, i) => i + 1)
      travel(p, route)
      assert.ok(p.done)
      assert.equal(p.keys, p.w.keys)
    })
  }
