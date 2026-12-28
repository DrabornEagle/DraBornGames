import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Miniflare } from 'miniflare'
import WebSocket from 'ws'
import { randomBytes } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { key } from '../web/world.js'
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const connect = async (url, token = randomBytes(24).toString('hex')) => {
  const ws = new WebSocket(url),
    list = []
  ws.on('message', (buf) => list.push(JSON.parse(buf)))
  await new Promise((res, rej) => {
    ws.on('open', res)
    ws.on('error', rej)
  })
  const send = (a) => ws.readyState === 1 && ws.send(JSON.stringify(a))
  const get = async (fn) => {
    for (let i = 0; i < 120; i++) {
      const m = list.find(fn)
      if (m) return m
      await wait(50)
    }
    throw Error('No event: ' + fn + ' / ' + JSON.stringify(list.at(-1)))
  }
  send({ op: 'join', name: 'Gezgin', token })
  const result = await get((m) => ['welcome', 'reject'].includes(m.type))
  return { ws, send, get, result, token }
}
test('5 seats, shared edits, player pose, chat, private profile, rejoin and full room', async (t) => {
  let server = process.env.DBW_ENDPOINT
  if (!server) {
    const mf = new Miniflare({
      modules: true,
      scriptPath: fileURLToPath(new URL('../dist/worker.mjs', import.meta.url)),
      compatibilityDate: '2025-10-01',
      durableObjects: { ROOMS: { className: 'WorldRoom', useSQLite: true } },
    })
    t.after(() => mf.dispose())
    server = (await mf.ready).origin
  }
  const clients = []
  t.after(() => clients.forEach((c) => c.ws.terminate()))
  const { id } = await (await fetch(server + '/rooms?mode=survival', { method: 'POST' })).json()
  const url = server.replace(/^http/, 'ws') + '/play/' + id
  for (let i = 0; i < 5; i++) {
    const c = await connect(url)
    clients.push(c)
    assert.equal(c.result.type, 'welcome')
  }
  assert.equal(new Set(clients.map((c) => c.result.p.x)).size, 5)
  const [a, b] = clients
  assert.equal((await connect(url)).result.why, 'full')
  assert.equal((await connect(url, a.token)).result.why, 'duplicate')
  await a.get((m) => m.players?.length === 5)
  a.send({ op: 'move', x: 1.4, y: 13, z: 9.1, yaw: 2 })
  await b.get((m) => m.players?.some((p) => p[0] === a.result.p.id && p[2] === 1.4))
  a.send({ op: 'chat', text: 'Selam!' })
  await b.get((m) => m.type === 'chat' && m.text === 'Selam!')
  a.send({ op: 'put', x: 2, y: 13, z: 8, b: 11 })
  for (let c of clients) await c.get((m) => m.type === 'block' && m.b === 11)
  await a.get((m) => m.type === 'state' && m.p.inv[11] === 7)
  for (let c of clients) c.ws.close()
  await wait(750)
  const re = await connect(url, a.token)
  clients.push(re)
  assert.equal(re.result.p.inv[11], 7)
  assert.equal(re.result.edits[key(2, 13, 8)], 11)
  assert.equal(re.result.p.id, a.result.p.id)
  re.ws.close()
})
