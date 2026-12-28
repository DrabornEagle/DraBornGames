// One SQLite-backed Durable Object per invite. No client-supplied room creation IDs.
import { Session } from '../web/rules.js'
const cors = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' }
const reply = (obj, status = 200) => Response.json(obj, { status, headers: cors })
const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'
const code = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (v) => alphabet[v % 32]).join('')
export default {
  async fetch(req, env) {
    const url = new URL(req.url)
    if (url.pathname === '/health') return reply({ game: 'DraBornWorld', version: '0.1', players: 5 })
    if (req.method === 'OPTIONS')
      return new Response(null, {
        headers: { ...cors, 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' },
      })
    if (url.pathname === '/rooms' && req.method === 'POST') {
      let id = code(),
        mode = url.searchParams.get('mode') === 'creative' ? 'creative' : 'survival'
      let stub = env.ROOMS.get(env.ROOMS.idFromName(id))
      let res = await stub.fetch('https://world.local/create?mode=' + mode, { method: 'POST' })
      return res.ok ? reply({ id, mode }) : reply({ error: 'retry' }, 409)
    }
    const m = url.pathname.match(/^\/play\/([2-9A-HJ-NP-Z]{8})$/)
    if (!m) return reply({ error: 'missing' }, 404)
    return env.ROOMS.get(env.ROOMS.idFromName(m[1])).fetch(req)
  },
}
export class WorldRoom {
  constructor(ctx) {
    this.ctx = ctx
    this.sql = ctx.storage.sql
    this.clients = new Map()
    this.pending = new Map()
    this.sql.exec('CREATE TABLE IF NOT EXISTS world (id INTEGER PRIMARY KEY, data TEXT NOT NULL)')
    this.sql.exec('CREATE TABLE IF NOT EXISTS profiles (token TEXT PRIMARY KEY, data TEXT NOT NULL)')
    this.sql.exec('CREATE TABLE IF NOT EXISTS tiles (k INTEGER PRIMARY KEY,b INTEGER NOT NULL)')
    const saved = this.sql.exec('SELECT data FROM world WHERE id=1').toArray()[0]
    if (saved) {
      const state = JSON.parse(saved.data)
      state.edits = {}
      for (const row of this.sql.exec('SELECT k,b FROM tiles')) state.edits[row.k] = row.b
      this.init(state)
      for (const ws of ctx.getWebSockets()) {
        const a = ws.deserializeAttachment()
        if (a?.token) this.add(ws, a.token, a.name)
        else ws.close(1000, 'retry')
      }
    }
  }
  init(data) {
    this.session = new Session(data.mode, data, (e, to) => {
      if (e.type === 'block')
        this.sql.exec(
          'INSERT OR REPLACE INTO tiles VALUES (?,?)',
          (e.y * 128 + e.z + 64) * 128 + e.x + 64,
          e.b,
        )
      const s = JSON.stringify(e)
      for (const [ws, c] of this.clients) if (!to || to === c.p.id) this.send(ws, s)
    })
  }
  saveWorld() {
    const { edits, ...state } = this.session.save()
    this.sql.exec('INSERT OR REPLACE INTO world VALUES (1,?)', JSON.stringify(state))
  }
  savePlayer(c) {
    this.sql.exec('INSERT OR REPLACE INTO profiles VALUES (?,?)', c.token, JSON.stringify(c.p))
  }
  send(ws, data) {
    try {
      ws.send(typeof data === 'string' ? data : JSON.stringify(data))
    } catch {}
  }
  reject(ws, why) {
    this.send(ws, { type: 'reject', why })
    try {
      ws.close(1000, why)
    } catch {}
  }
  async fetch(req) {
    const url = new URL(req.url)
    if (req.method === 'POST' && url.pathname === '/create') {
      if (this.session) return reply({}, 409)
      this.init({ mode: url.searchParams.get('mode') })
      this.saveWorld()
      return reply({ created: true })
    }
    if (req.headers.get('Upgrade')?.toLowerCase() !== 'websocket')
      return this.session
        ? reply({ mode: this.session.mode, online: this.clients.size })
        : reply({ error: 'missing' }, 404)
    const [client, ws] = Object.values(new WebSocketPair())
    this.ctx.acceptWebSocket(ws)
    if (!this.session) this.reject(ws, 'missing')
    else if (this.pending.size >= 10) this.reject(ws, 'full')
    else
      this.pending.set(
        ws,
        setTimeout(() => {
          this.pending.delete(ws)
          this.reject(ws, 'timeout')
        }, 7000),
      )
    return new Response(null, { status: 101, webSocket: client })
  }
  add(ws, token, name) {
    if ([...this.clients.values()].some((c) => c.token === token)) return this.reject(ws, 'duplicate')
    if (this.clients.size >= 5) return this.reject(ws, 'full')
    const row = this.sql.exec('SELECT data FROM profiles WHERE token=?', token).toArray()[0]
    const data = row ? JSON.parse(row.data) : null
    const p = this.session.join(data?.id || crypto.randomUUID().slice(0, 12), name, data)
    const c = { p, token, credits: 30, last: Date.now(), lastState: '' }
    this.clients.set(ws, c)
    ws.serializeAttachment({ token, name: p.name })
    this.send(ws, {
      type: 'welcome',
      mode: this.session.mode,
      edits: this.session.w.edits,
      p,
      frame: this.session.frame(),
    })
    this.savePlayer(c)
    if (!this.loop) {
      this.prev = this.saved = Date.now()
      this.loop = setInterval(() => this.tick(), 160)
    }
  }
  tick() {
    const now = Date.now()
    this.session.step(Math.max(0, Math.min((now - this.prev) / 1000, 0.45)))
    this.prev = now
    const frame = JSON.stringify(this.session.frame()),
      save = now - this.saved >= 15000
    for (const [ws, c] of this.clients) {
      if (now - c.last > 45000) {
        this.drop(ws)
        this.reject(ws, 'timeout')
        continue
      }
      this.send(ws, frame)
      const { x, y, z, yaw, shield, ...state } = c.p
      const str = JSON.stringify(state)
      if (c.lastState !== str) {
        this.send(ws, { type: 'state', p: state })
        c.lastState = str
      }
      if (save) this.savePlayer(c)
    }
    if (save) {
      this.saved = now
      this.saveWorld()
    }
  }
  webSocketMessage(ws, msg) {
    if (typeof msg !== 'string' || msg.length > 720) return this.reject(ws, 'invalid')
    let a
    try {
      a = JSON.parse(msg)
    } catch {
      return this.reject(ws, 'invalid')
    }
    if (!a || typeof a !== 'object') return
    const c = this.clients.get(ws)
    if (!c) {
      if (
        !this.pending.has(ws) ||
        !this.session ||
        a.op !== 'join' ||
        typeof a.token !== 'string' ||
        !/^[a-f0-9]{48}$/.test(a.token)
      )
        return this.reject(ws, 'invalid')
      clearTimeout(this.pending.get(ws))
      this.pending.delete(ws)
      this.add(ws, a.token, a.name)
      return
    }
    const now = Date.now()
    c.credits = Math.min(30, c.credits + (now - c.last) * 0.019)
    c.last = now
    if (--c.credits < 0) {
      this.drop(ws)
      return this.reject(ws, 'rate')
    }
    if (a.op === 'ping') return
    this.session.act(c.p.id, a)
    if (['put', 'dig', 'craft', 'quest', 'revive', 'eat'].includes(a.op)) this.savePlayer(c)
  }
  drop(ws) {
    if (this.pending.has(ws)) {
      clearTimeout(this.pending.get(ws))
      this.pending.delete(ws)
    }
    const c = this.clients.get(ws)
    if (!c) return
    this.savePlayer(c)
    this.session.leave(c.p.id)
    this.clients.delete(ws)
    if (!this.clients.size) {
      clearInterval(this.loop)
      this.loop = null
      this.saveWorld()
    }
  }
  webSocketClose(ws, code) {
    this.drop(ws)
    try {
      ws.close(code === 1000 ? 1000 : 1001)
    } catch {}
  }
  webSocketError(ws) {
    this.drop(ws)
    try {
      ws.close(1011)
    } catch {}
  }
}
