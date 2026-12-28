import { DurableObject } from 'cloudflare:workers'
const origins = [
  'https://www.draborneagle.com',
  'https://draborneagle.com',
  'https://appassets.androidplatform.net',
  'https://draborneagle.github.io',
]
const valid = (n) => typeof n === 'string' && /^[a-z0-9_]{3,20}$/.test(n)
const secret = () => crypto.randomUUID().replaceAll('-', '')
async function digest(text) {
  return Array.from(
    new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))),
    (v) => v.toString(16).padStart(2, '0'),
  ).join('')
}
const fail = (error) => ({ error })
export class Identity extends DurableObject {
  get db() {
    return this.ctx.storage.kv
  }
  enroll(hash) {
    if (this.db.get('hash')) return false
    this.db.put('hash', hash)
    return true
  }
  verify(hash) {
    return this.db.get('hash') === hash
  }
  profile() {
    return this.db.get('contacts') || {}
  }
  contact(user, state) {
    if (!this.db.get('hash')) return false
    const list = this.profile()
    if (!Object.hasOwn(list, user) && Object.keys(list).length >= 20) return false
    if (!state) delete list[user]
    else if (list[user] !== 'friend') list[user] = state
    this.db.put('contacts', list)
    return true
  }
  locate() {
    return this.db.get('room')
  }
  enter(id, ticket) {
    this.db.put('room', id)
    this.db.put('ticket', { id, ticket, end: Date.now() + 30000 })
  }
  redeem(ticket) {
    const t = this.db.get('ticket')
    if (t && t.ticket === ticket && t.end > Date.now()) {
      this.db.delete('ticket')
      return t.id
    }
  }
  read(mode) {
    return this.db.get('save:' + mode)
  }
  write(mode, data) {
    this.db.put('save:' + mode, data)
  }
}
const online = async (env, name) => {
  const id = await env.PEOPLE.getByName(name).locate()
  if (id && (await env.WORLDS.getByName(id).present(name))) return id
}
async function handle(env, path, b) {
  const { name, key, target } = b
  if (!valid(name) || name === 'constructor' || name.startsWith('__'))
    return fail('İsim için 3–20 harf (a-z), sayı veya alt çizgi kullan.')
  const user = env.PEOPLE.getByName(name)
  if (path === '/register') {
    const password = secret()
    return (await user.enroll(await digest(password))) ? { name, key: password } : fail('Bu isim kullanımda.')
  }
  if (!/^[a-f0-9]{32}$/.test(key) || !(await user.verify(await digest(key))))
    return fail('İsim veya giriş anahtarı hatalı.')
  const mode = b.fun ? 'fun' : 'wild'
  if (path === '/save') {
    if (!b.data || JSON.stringify(b.data).length > 4000) return fail('Kayıt çok büyük.')
    await user.write(mode, b.data)
    return { ok: true }
  }
  const list = await user.profile()
  if (path === '/friends' || path === '/login') {
    const people = await Promise.all(
      Object.entries(list).map(async ([name, state]) => ({
        name,
        state,
        online: state === 'friend' && !!(await online(env, name)),
      })),
    )
    return { people }
  }
  if (target && (!valid(target) || target === name || target === 'constructor' || target.startsWith('__')))
    return fail('Geçerli bir arkadaş adı gir.')
  if (path === '/play') {
    let id = name + '.' + mode
    if (target) {
      if (list[target] !== 'friend') return fail('Önce arkadaş olmalısınız.')
      id = await online(env, target)
      if (!id) return fail('Arkadaşın şu an oyunda değil.')
    }
    const ticket = secret()
    await user.enter(id, ticket)
    return { id, ticket, data: await user.read(id.split('.')[1]) }
  }
  if (path !== '/friend' || !target) return fail('İsim gerekli.')
  const other = env.PEOPLE.getByName(target)
  if (b.remove) {
    await user.contact(target, null)
    await other.contact(name, null)
  } else {
    if (!list[target] && Object.keys(list).length >= 20) return fail('Liste dolu.')
    const accept = list[target] === 'in'
    if (!(await other.contact(name, accept ? 'friend' : 'in')))
      return fail('Oyuncu bulunamadı veya liste dolu.')
    await user.contact(target, accept ? 'friend' : 'out')
  }
  return { ok: true }
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url),
      origin = req.headers.get('Origin')
    if (origin && !origins.includes(origin) && !/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))
      return new Response('Origin', { status: 403 })
    const headers = {
      'Access-Control-Allow-Origin': origin || '*',
      Vary: 'Origin',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type',
    }
    if (req.method === 'OPTIONS') return new Response(null, { headers })
    if (url.pathname === '/health')
      return Response.json({ game: 'DraBornVerse', version: 1, capacity: 5 }, { headers })
    if (url.pathname === '/live' && req.headers.get('Upgrade')?.toLowerCase() === 'websocket') {
      const name = url.searchParams.get('name'),
        ticket = url.searchParams.get('ticket')
      const id = valid(name) && (await env.PEOPLE.getByName(name).redeem(ticket))
      if (!id) return new Response('Yetkisiz', { status: 403 })
      return env.WORLDS.getByName(id).fetch('https://room/' + name, { headers: { Upgrade: 'websocket' } })
    }
    if (req.method !== 'POST' || Number(req.headers.get('Content-Length') || 0) > 6000)
      return new Response(null, { headers, status: 400 })
    try {
      const body = await req.text()
      if (body.length > 6000) throw Error()
      const result = await handle(env, url.pathname, JSON.parse(body))
      return Response.json(result, { headers, status: result.error ? 400 : 200 })
    } catch {
      return Response.json(fail('İstek tamamlanamadı.'), { headers, status: 400 })
    }
  },
}

// One durable, ordered edit stream per world. The oldest peer simulates creatures.
export class Realm extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env)
    this.db = ctx.storage.kv
    this.sql = ctx.storage.sql
    this.sql.exec('CREATE TABLE IF NOT EXISTS tiles (id INTEGER PRIMARY KEY, b INTEGER NOT NULL)')
    this.rates = new Map()
    this.frame = this.db.get('frame')
    this.nextSave = 0
  }
  sockets() {
    return this.ctx
      .getWebSockets()
      .filter((ws) => ws.readyState === 1)
      .sort((a, b) => a.deserializeAttachment().order - b.deserializeAttachment().order)
  }
  present(name) {
    return this.sockets().some((ws) => ws.deserializeAttachment().name === name)
  }
  relay(msg, except) {
    const text = JSON.stringify(msg)
    for (const ws of this.sockets())
      if (ws !== except)
        try {
          ws.send(text)
        } catch {}
  }
  roster(skip) {
    const users = this.sockets()
      .filter((ws) => ws !== skip)
      .map((ws) => ws.deserializeAttachment().name)
    this.relay({ t: 'roster', users }, skip)
  }
  async fetch(request) {
    const name = new URL(request.url).pathname.slice(1)
    if (this.present(name)) return new Response('Zaten bağlı', { status: 409 })
    if (this.sockets().length >= 5) return new Response('Dolu', { status: 409 })
    const pair = new WebSocketPair(),
      s = pair[1]
    const order = (this.db.get('order') || 0) + 1
    this.db.put('order', order)
    this.ctx.acceptWebSocket(s, [name])
    s.serializeAttachment({ name, order })
    s.send(
      JSON.stringify({
        t: 'init',
        tiles: [...this.sql.exec('SELECT id,b FROM tiles').raw()],
        frame: this.frame,
      }),
    )
    this.roster()
    return new Response(null, { status: 101, webSocket: pair[0] })
  }
  async webSocketMessage(ws, text) {
    if (typeof text !== 'string' || text.length > 5000) return ws.close(1009, 'size')
    const now = Date.now(),
      { name } = ws.deserializeAttachment()
    let rate = this.rates.get(name) || { start: now, n: 0 }
    if (now - rate.start > 1000) rate = { start: now, n: 0 }
    this.rates.set(name, rate)
    if (++rate.n > 32) return ws.close(1008, 'rate')
    let m
    try {
      m = JSON.parse(text)
    } catch {
      return
    }
    if (!m || typeof m !== 'object') return
    if (m.t === 'p' && Array.isArray(m.v) && m.v.length === 8 && m.v.every(Number.isFinite)) {
      this.relay({ t: 'p', v: m.v, name }, ws)
      if (
        m.frame &&
        ws === this.sockets()[0] &&
        Number.isFinite(m.frame.time) &&
        Array.isArray(m.frame.mobs) &&
        m.frame.mobs.length <= 32 &&
        m.frame.mobs.every((row) => Array.isArray(row) && row.length === 7 && row.every(Number.isFinite))
      ) {
        this.frame = { time: m.frame.time, mobs: m.frame.mobs, night: !!m.frame.night }
        if (now > this.nextSave) {
          this.db.put('frame', this.frame)
          this.nextSave = now + 8000
        }
        this.relay({ t: 'frame', frame: this.frame }, ws)
      }
    } else if (
      m.t === 'edit' &&
      Number.isInteger(m.id) &&
      m.id >= 0 &&
      m.id < 160 * 160 * 64 &&
      Number.isInteger(m.b) &&
      m.b >= 0 &&
      m.b <= 24
    ) {
      this.sql.exec('INSERT OR REPLACE INTO tiles VALUES(?,?)', m.id, m.b)
      this.relay({ t: 'edit', id: m.id, b: m.b, name })
    } else if (
      ['hit', 'kill', 'summon', 'hurt', 'recall'].includes(m.t) &&
      Array.isArray(m.v) &&
      m.v.length <= 6 &&
      m.v.every(Number.isFinite)
    ) {
      if (['kill', 'hurt'].includes(m.t) && ws !== this.sockets()[0]) return
      this.relay({ t: m.t, v: m.v, name }, ws)
    }
  }
  async webSocketClose(ws, code, reason) {
    this.rates.delete(ws.deserializeAttachment().name)
    if (this.frame) this.db.put('frame', this.frame)
    this.roster(ws)
    try {
      ws.close(code, reason)
    } catch {}
  }
  async webSocketError(ws) {
    await this.webSocketClose(ws, 1011, 'error')
  }
}
