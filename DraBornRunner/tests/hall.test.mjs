import test from 'node:test'
import assert from 'node:assert/strict'
import { Miniflare } from 'miniflare'
import WebSocket from 'ws'
import { randomBytes } from 'node:crypto'
import { once } from 'node:events'
test(
  'Kayıt, karşılıklı arkadaşlık, beş kişilik oda, davet, eşzamanlama ve devir',
  { timeout: 20000 },
  async (t) => {
    const sim = new Miniflare({
      modules: true,
      scriptPath: 'server/worker.js',
      durableObjects: { HALL: { className: 'RunnerHall', useSQLite: true } },
      compatibilityDate: '2026-06-01',
    })
    const url = (await sim.ready).origin
    const clients = []
    t.after(async () => {
      clients.forEach((w) => w.terminate())
      await sim.dispose()
    })
    async function api(path, data = {}, token) {
      const res = await fetch(url + '/' + path, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          ...(token ? { authorization: 'Bearer ' + token } : {}),
        },
        body: JSON.stringify(data),
      })
      const v = await res.json()
      return { ...v, status: res.status }
    }
    async function connect(ticket) {
      const ws = new WebSocket(url.replace('http', 'ws') + '/play', ['dbr1', ticket])
      clients.push(ws)
      ws.inbox = []
      ws.on('message', (s) => ws.inbox.push(JSON.parse(s)))
      await once(ws, 'open')
      return ws
    }
    async function read(ws, p) {
      for (let i = 0; i < 200; i++) {
        const ix = ws.inbox.findIndex(p)
        if (ix >= 0) return ws.inbox.splice(ix, 1)[0]
        await new Promise((ok) => setTimeout(ok, 10))
      }
      throw Error('Mesaj gelmedi ' + p)
    }
    const info = { name: 'Alev', proof: randomBytes(32).toString('hex') }
    const a = await api('register', info),
      b = await api('register', { name: 'Buz', proof: randomBytes(32).toString('hex') })
    assert.equal(a.status, 200)
    assert.equal((await api('register', info)).status, 409)
    assert.equal((await api('login', { ...info, proof: '0'.repeat(64) })).status, 401)
    assert.ok((await api('login', info)).token)
    const another = await api('login', info)
    await api('progress', { best: { 0: 7, 1: 9 } }, a.token)
    assert.deepEqual((await api('progress', { best: { 0: 6, 2: 4 } }, another.token)).best, {
      0: 7,
      1: 9,
      2: 4,
    })
    assert.deepEqual((await api('progress', {}, b.token)).best, {})
    const ws = await connect((await api('ticket', { stage: 1 }, a.token)).ticket)
    const { room } = await read(ws, (x) => x.t === 'hello')
    assert.equal((await api('ticket', { friend: 'Alev' }, b.token)).status, 403)
    await api('friend', { name: 'Buz', action: 'add' }, a.token)
    assert.equal((await api('friends', {}, b.token)).friends[0].state, 'request')
    assert.equal(
      (await api('friend', { name: 'Alev', action: 'accept' }, b.token)).friends[0].playing,
      true,
    )
    const second = await connect((await api('ticket', { friend: 'Alev' }, b.token)).ticket)
    assert.equal((await read(second, (x) => x.t === 'hello')).room, room)
    second.send(JSON.stringify({ t: 'seal', stage: 1, index: 2 }))
    assert.equal((await read(ws, (x) => x.t === 'seal')).index, 2)
    for (let i = 0; i < 3; i++) await connect((await api('ticket', { code: room })).ticket)
    assert.deepEqual((await read(clients[4], (x) => x.t === 'hello')).seals, [2])
    assert.match((await api('ticket', { code: room })).error, /dolu/)
    await read(ws, (x) => x.t === 'team' && x.players.length === 5)
    const pos = [1, 2, 3, 4, 0, 1]
    ws.send(JSON.stringify({ t: 'p', p: pos }))
    assert.deepEqual((await read(second, (x) => x.t === 'p')).p, pos)
    await new Promise((ok) => setTimeout(ok, 360))
    ws.send(JSON.stringify({ t: 'stage', stage: 4 }))
    assert.equal((await read(clients[4], (x) => x.t === 'stage')).stage, 4)
    ws.close()
    const team = await read(
      second,
      (x) => x.t === 'team' && x.players.length === 4 && x.players.every((p) => p.id !== 'alev'),
    )
    assert.equal(team.players.filter((p) => p.host).length, 1)
    await api('logout', {}, b.token)
    assert.equal((await api('friends', {}, b.token)).status, 401)
  },
)
