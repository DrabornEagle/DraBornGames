import test from 'node:test'
import assert from 'node:assert/strict'
import { Miniflare } from 'miniflare'
import { WebSocket } from 'ws'
import { HttpsProxyAgent } from 'https-proxy-agent'
import { randomBytes } from 'node:crypto'
const live = process.env.LIVE
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy
test(
  'Two accounts, join friend, movement relay, capacity, removal and account cleanup',
  { timeout: 45000 },
  async (t) => {
    const mf = live
      ? null
      : new Miniflare({
          modules: true,
          scriptPath: 'server/worker.js',
          compatibilityDate: '2026-06-01',
          durableObjects: { REALM: { className: 'SkyRealm', useSQLite: true } }
        })
    const url = live ? 'https://draborn-platform.draborneagle.workers.dev' : (await mf.ready).origin
    const clients = [],
      users = []
    const api = async (action, user, extra = {}) => {
      const res = await fetch(url + '/api', {
        method: 'POST',
        headers: {
          origin: 'https://www.draborneagle.com',
          'content-type': 'application/json',
          authorization: user?.token || ''
        },
        body: JSON.stringify({ action, stages: 12, ...extra })
      })
      const data = await res.json()
      if (data.error) throw Error(data.error)
      return data
    }
    t.after(async () => {
      clients.forEach((p) => p.close())
      try {
        for (const u of users) await api('delete', u, { password: u.password })
      } finally {
        await mf?.dispose()
      }
    })
    const make = async () => {
      const name = 'test' + randomBytes(5).toString('hex')
      const password = randomBytes(32).toString('hex')
      const user = { ...(await api('register', null, { name, password })), password }
      users.push(user)
      return user
    }
    const a = await make(),
      b = await make()
    await api('save', a, { save: { level: 2 } })
    assert.equal((await api('login', null, { name: a.name, password: a.password })).save.level, 2)
    await assert.rejects(api('login', null, { name: b.name, password: a.password }))
    assert.equal((await api('add', a, { name: b.name })).friends[0].status, 'sent')
    assert.equal((await api('list', b)).friends[0].status, 'request')
    assert.equal((await api('accept', b, { name: a.name })).friends[0].status, 'friend')
    function next(ws) {
      return new Promise((ok, no) => {
        const timer = setTimeout(() => {
          no(Error('socket timeout'))
        }, 5000)
        ws.once('message', (s) => {
          clearTimeout(timer)
          ok(JSON.parse(s))
        })
        ws.once('error', (e) => {
          clearTimeout(timer)
          no(e)
        })
      })
    }
    async function join(user, room = '', level = 0, stages = 12) {
      const protocols = ['sky1']
      if (user) protocols.push('t-' + (await api('pass', user)).ticket)
      const ws = new WebSocket(
        url.replace('http', 'ws') + '/play?level=' + level + '&stages=' + stages + '&skin=2&room=' + room,
        protocols,
        {
          origin: 'https://www.draborneagle.com',
          agent: live && proxy ? new HttpsProxyAgent(proxy) : undefined
        }
      )
      clients.push(ws)
      return next(ws)
    }
    const first = await join(a, '', 10)
    assert.equal(first.name, a.name)
    assert.equal((await api('list', b, { stages: 6 })).friends[0].room, null)
    const friend = (await api('list', b)).friends[0]
    assert.equal(friend.room, first.room)
    const second = await join(b, friend.room)
    assert.equal(second.level, 10)
    assert.equal(second.roster[0].name, a.name)
    const wait = next(clients[0])
    clients[1].send('[1,2,3,0,1,0]')
    assert.deepEqual((await wait).pos, [1, 2, 3, 0, 1, 0])
    for (let i = 2; i < 5; i++) assert.equal((await join(null, first.room)).roster.length, i)
    assert.match((await join(null, first.room)).error, /dolu/)
    assert.notEqual((await join(null, '', 10)).room, first.room)
    const advanced = await join(null, '', 11)
    assert.equal(advanced.level, 11)
    assert.equal((await join(null, advanced.room)).level, 11)
    assert.match((await join(null, advanced.room, 0, 6)).error, /güncelle/)
    assert.match((await join(null, '', 12)).error, /Sürüm/)
    assert.deepEqual((await api('remove', a, { name: b.name })).friends, [])
  }
)
