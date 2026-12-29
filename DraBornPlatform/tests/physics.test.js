import test from 'node:test'
import assert from 'node:assert/strict'
import { levels, offset } from '../src/levels.js'
import { simulation } from '../src/physics.js'

// Only steer, run and jump. Vary start time to find a clear phase for sweepers.
for (const [level, theme] of levels.entries()) {
  test(theme.name + ' is traversable from spawn through the gate', () => {
    const events = new Set()
    for (let phase = 0; phase < 12; phase++) {
      const game = simulation(level, (event) => events.add(event))
      const { p, path } = game
      let idx = 0
      for (let frame = 0; frame < 120 * 60 && !game.won && !game.deaths; frame++) {
        const t = frame / 120 + phase * 0.37
        if (p.ground) idx = p.ground.i
        const target = path[idx + 1] || path.at(-1)
        if (!p.ground && ['b', 'j'].includes(target.type) && p.s >= target.s - 2.08 && p.vy > 11) idx++
        const x = Math.max(-0.6, Math.min(0.6, (target.x + offset(target, t + 0.18) - p.x) * 0.47))
        const jump = p.ground && p.s > p.ground.s - 0.66 && p.ground !== path.at(-1)
        const s = p.ground ? 1 : Math.min(1, (target.s - p.s - (target.type === 'h' ? 1.48 : 0)) * 0.47)
        game.tick(1 / 120, { x, s, jump }, t)
      }
      if (game.won) {
        assert.ok(events.has('win') && events.has('flag') && events.has('gem'))
        assert.equal(events.has('boss'), !!theme.boss)
        return
      }
    }
    assert.fail('No traversal found')
  })
}
test('A fall returns to the last checkpoint and resets traps', () => {
  const g = simulation(0)
  g.checkpoint = g.path[5]
  g.path[8].fallen = 1
  g.p.y = -20
  g.tick(0.008, { x: 0, s: 0 }, 1)
  assert.equal(g.p.s, g.path[5].s)
  assert.equal(g.path[8].fallen, 0)
  assert.equal(g.deaths, 1)
})
test('A pursuer catches an idle player and restarts the chase', () => {
  const g = simulation(2)
  g.checkpoint = g.path[levels[2].chase]
  g.respawn()
  for (let i = 0; i < 550; i++) g.tick(1 / 120, { x: 0, s: 0 }, i / 120)
  assert.equal(g.deaths, 2)
  assert.ok(g.chase)
})

// Reproduce the two-thumb control scheme with no per-jump timing assistance from the test.
test('all courses can be finished by steering with forward and jump continuously held', () => {
  for (const [level, theme] of levels.entries()) {
    let passed = false
    for (let phase = 0; phase < 10 && !passed; phase++) {
      const game = simulation(level)
      const { p, path } = game
      let idx = 0
      for (let frame = 0; frame < 7200 && !game.deaths && !game.won; frame++) {
        const t = frame / 120 + phase * 0.33
        if (p.ground) idx = p.ground.i
        const target = path[idx + 1] || path.at(-1)
        if (!p.ground && ['b', 'j'].includes(target.type) && p.vy > 11 && p.s >= target.s - 2.08) idx++
        const dx = target.x + offset(target, t + 0.11) - p.x
        game.tick(
          1 / 120,
          { x: Math.max(-0.55, Math.min(0.55, dx * 0.4)), s: 1, held: true, jump: frame === 0 },
          t
        )
      }
      passed = game.won
    }
    assert.ok(passed, theme.name)
  }
})
