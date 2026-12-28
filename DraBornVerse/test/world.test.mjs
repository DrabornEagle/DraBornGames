import test from 'node:test'
import assert from 'node:assert/strict'
import { World, N, people, climate, id, xyz, caves } from '../src/world.js'
test('fixed seed, reachable guild and persistent block edits', () => {
  const w = new World()
  for (const [, x, z] of people) assert.ok(w.floor(x, z) < 35)
  assert.equal(w.floor(80, 90), 23)
  assert.equal(w.get(74, 18, 58), 4)
  const index = id(79, 24, 81)
  assert.deepEqual(xyz(index), [79, 24, 81])
  w.change(index, 11)
  assert.ok(w.dirty.size >= 2)
  assert.deepEqual(new World([...w.edits]).data, w.data)
  assert.equal(new Set([0, N - 1, 80].flatMap((x) => [0, N - 1, 80].map((z) => climate(x, z)))).size, 4)
  for (const [x, z] of caves) assert.equal(w.get(x, 10, z), 0)
})
