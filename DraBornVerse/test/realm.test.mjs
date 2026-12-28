import test from 'node:test'
import assert from 'node:assert/strict'
import { local } from '../server/local.mjs'
import { once } from 'node:events'
import WebSocket from 'ws'
test('Accounts, consent, five seats, world persistence and host migration', { timeout: 30000 }, async (t) => {
  const mf = local(),
    url = String(await mf.ready)
  const sockets = []
  t.after(async () => {
    sockets.forEach((ws) => ws.terminate())
    await mf.dispose()
  })
  const api = async (path, v) => {
    let r = await fetch(url + path, { method: 'POST', body: JSON.stringify(v) })
    return r.json()
  }
  const people = []
  for (let n = 0; n < 6; n++) people.push(await api('register', { name: 'guest' + n }))
  const a = people[0]
  assert.ok(a.key, JSON.stringify(a))
  assert.ok((await api('register', { name: a.name })).error)
  assert.ok((await api('login', { ...a, key: 'a'.repeat(32) })).error)
  assert.ok((await api('play', { ...people[1], target: a.name })).error)
  assert.equal((await api('save', { ...a, data: { level: 6 } })).ok, true)
  async function join(p, full = false) {
    const ticket = await api('play', { ...p, target: p === a ? undefined : a.name })
    assert.equal(ticket.id, 'guest0.wild', JSON.stringify(ticket))
    if (p === a) assert.equal(ticket.data.level, 6)
    const ws = new WebSocket(url.replace('http', 'ws') + 'live?name=' + p.name + '&ticket=' + ticket.ticket)
    if (full) {
      ws.on('error', () => {})
      const [, res] = await once(ws, 'unexpected-response')
      assert.equal(res.statusCode, 409)
      ws.terminate()
      return
    }
    sockets.push(ws)
    const [data] = await once(ws, 'message')
    return JSON.parse(data)
  }
  await join(a)
  for (const p of people.slice(1)) {
    await api('friend', { ...p, target: a.name })
    assert.ok((await api('play', { ...p, target: a.name })).error)
    await api('friend', { ...a, target: p.name })
    await join(p, p === people[5])
  }
  const waitMsg = (s, t) =>
    new Promise((resolve) => {
      s.on('message', (v) => {
        const m = JSON.parse(v)
        if (m.t === t) resolve(m)
      })
    })
  const edit = waitMsg(sockets[4], 'edit')
  sockets[2].send(JSON.stringify({ t: 'edit', id: 1234, b: 3 }))
  assert.equal((await edit).b, 3)
  const roster = waitMsg(sockets[1], 'roster')
  sockets[0].close()
  assert.equal((await roster).users[0], people[1].name)
  assert.deepEqual((await join(a)).tiles, [[1234, 3]])
})
