// A shared friends directory for this small realm. Hibernatable room sockets
// double as live presence, so a disconnected player never owns a durable slot.
import { DurableObject } from 'cloudflare:workers'

const enc = new TextEncoder()
const uid = () => crypto.randomUUID().replaceAll('-', '')
const digest = async (value) => hex(await crypto.subtle.digest('SHA-256', enc.encode(value)))
const hex = (a) => Array.from(new Uint8Array(a), (n) => n.toString(16).padStart(2, '0')).join('')
const reply = (data, status = 200) =>
  Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } })
const fail = (error, status = 400) => reply({ error }, status)
const stages = 12
const day = 86400000
async function derive(password, salt) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits'])
  return hex(
    await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt: enc.encode(salt), hash: 'SHA-256', iterations: 100000 },
      key,
      256
    )
  )
}
function equal(a, b) {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}
const known = (origin) =>
  [
    'https://www.draborneagle.com',
    'https://draborneagle.com',
    'https://platform.draborneagle.com',
    'https://appassets.androidplatform.net'
  ].includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || ''
    if (origin && !known(origin)) return fail('Kaynak izni yok.', 403)
    const path = new URL(req.url).pathname
    const cors = {
      'Access-Control-Allow-Origin': origin || '*',
      'Access-Control-Allow-Headers': 'content-type, authorization',
      'Access-Control-Allow-Methods': 'POST,GET,OPTIONS',
      'Access-Control-Max-Age': '7200',
      Vary: 'Origin'
    }
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors })
    if (path === '/health')
      return Response.json({ game: 'DraBornPlatform', protocol: 1, capacity: 5, stages }, { headers: cors })
    if (path != '/play' && path != '/api') return fail('Bulunamadı.', 404)
    const socket = path === '/play' && req.headers.get('Upgrade')?.toLowerCase() === 'websocket'
    if (!socket && (path != '/api' || req.method !== 'POST')) return fail('Geçersiz istek.', 405)
    if (!socket && (!req.headers.get('content-length') || Number(req.headers.get('content-length')) > 8192))
      return fail('Boyut sınırı.', 413)
    const realm = env.REALM.getByName('sky-01')
    const res = await realm.fetch(req)
    if (socket) return res
    return new Response(res.body, {
      status: res.status,
      headers: { ...cors, ...Object.fromEntries(res.headers) }
    })
  }
}

export class SkyRealm extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env)
    this.sql = ctx.storage.sql
    this.sql.exec(`
    CREATE TABLE IF NOT EXISTS players(name TEXT PRIMARY KEY COLLATE NOCASE,salt TEXT,hash TEXT,save TEXT);
    CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,owner TEXT,expires INTEGER);
    CREATE TABLE IF NOT EXISTS friends(a TEXT COLLATE NOCASE,b TEXT COLLATE NOCASE,ok INTEGER DEFAULT 0,PRIMARY KEY(a,b));
    CREATE TABLE IF NOT EXISTS limits(id TEXT PRIMARY KEY, n INTEGER, until INTEGER);
    CREATE TABLE IF NOT EXISTS passes(id TEXT PRIMARY KEY,owner TEXT,expires INTEGER);
    `)
    this.frames = new WeakMap()
    this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'))
  }
  q(sql, ...args) {
    return this.sql.exec(sql, ...args).toArray()
  }
  budget(id, max) {
    const now = Date.now()
    this.q('DELETE FROM limits WHERE until < ?', now)
    const [r] = this.q(
      'INSERT INTO limits VALUES(?,1,?) ON CONFLICT(id) DO UPDATE SET n=n+1 RETURNING n',
      id,
      now + 60000
    )
    return r.n <= max
  }
  peers() {
    return this.ctx
      .getWebSockets()
      .filter((ws) => ws.readyState === 1)
      .map((ws) => ({ ws, ...ws.deserializeAttachment() }))
  }
  async fetch(req) {
    const ip = await digest(req.headers.get('CF-Connecting-IP') || 'local')
    if (new URL(req.url).pathname === '/play') return this.enter(req, ip)
    const data = await req.json().catch(() => null)
    if (!data || !this.budget('api' + ip, 240)) return fail('Biraz bekleyip tekrar dene.', 429)
    const { action, password } = data
    const name = String(data.name || '').trim()
    const now = Date.now()
    if (action === 'register' || action === 'login') {
      if (!/^[a-z0-9_]{3,16}$/i.test(name) || !/^([0-9a-f]{64})$/.test(password))
        return fail('Kullanıcı adı veya parola geçersiz.')
      if (!this.budget(ip, 24) || !this.budget('login:' + name.toLowerCase(), 10))
        return fail('Bir dakika sonra tekrar dene.', 429)
      const [user] = this.q('SELECT * FROM players WHERE name=?', name)
      const salt = user?.salt || uid()
      const hash = await derive(password, salt)
      const token = uid() + uid(),
        id = await digest(token)
      if (action === 'register') {
        if (
          user ||
          !this.q("INSERT OR IGNORE INTO players VALUES(?,?,?,'{}') RETURNING name", name, salt, hash).length
        )
          return fail('Bu oyuncu adı alınmış.')
      } else if (!user || !equal(hash, user.hash)) return fail('Oyuncu adı veya parola yanlış.', 401)
      this.q('DELETE FROM sessions WHERE expires < ?', now)
      this.q('INSERT INTO sessions VALUES(?,?,?)', id, user?.name || name, now + 30 * day)
      return reply({ name: user?.name || name, token, save: JSON.parse(user?.save || '{}') })
    }
    const id = await digest(req.headers.get('Authorization') || '')
    const me = this.q('SELECT owner FROM sessions WHERE id=? AND expires>?', id, now)[0]?.owner
    if (!me) return fail('Oturum süresi doldu. Tekrar giriş yap.', 401)
    if (action === 'logout') {
      this.q('DELETE FROM sessions WHERE id=?', id)
      return reply({ ok: true })
    }
    if (action === 'save') {
      const s = data.save
      if (!s || typeof s !== 'object' || Array.isArray(s) || JSON.stringify(s).length > 4096)
        return fail('Kayıt geçersiz.')
      this.q('UPDATE players SET save=? WHERE name=?', JSON.stringify(s), me)
      return reply({ ok: true })
    }
    if (action === 'pass') {
      const ticket = uid()
      this.q('DELETE FROM passes WHERE expires<?', now)
      this.q('INSERT INTO passes VALUES(?,?,?)', ticket, me, now + 30000)
      return reply({ ticket })
    }
    if (action === 'delete') {
      const [user] = this.q('SELECT * FROM players WHERE name=?', me)
      if (
        !this.budget(ip, 24) ||
        typeof password !== 'string' ||
        !equal(await derive(password, user.salt), user.hash)
      )
        return fail('Parola yanlış.')
      this.q('DELETE FROM friends WHERE a=? OR b=?', me, me)
      this.q('DELETE FROM sessions WHERE owner=?', me)
      this.q('DELETE FROM passes WHERE owner=?', me)
      this.q('DELETE FROM players WHERE name=?', me)
      this.peers()
        .filter((p) => p.owner === me)
        .forEach((p) => p.ws.close(1000))
      return reply({ ok: true })
    }
    if (['add', 'accept', 'remove'].includes(action)) {
      const other = this.q('SELECT name FROM players WHERE name=?', name)[0]?.name
      if (!other || other === me) return fail('Bu isimde başka bir oyuncu bulunamadı.')
      if (action === 'remove')
        this.q('DELETE FROM friends WHERE (a=? AND b=?) OR (a=? AND b=?)', me, other, other, me)
      else if (action === 'accept') this.q('UPDATE friends SET ok=1 WHERE a=? AND b=?', other, me)
      else {
        if (!this.budget('invite' + me, 15)) return fail('Daha sonra tekrar dene.')
        if (this.q('SELECT 1 FROM friends WHERE a=? AND b=?', other, me).length)
          return fail('Arkadaş listeni yenile.')
        this.q('INSERT OR IGNORE INTO friends(a,b) VALUES(?,?)', me, other)
      }
    }
    const peers = this.peers()
    const friends = this.q('SELECT * FROM friends WHERE a=? OR b=? ORDER BY ok DESC LIMIT 150', me, me).map(
      (f) => {
        const other = f.a === me ? f.b : f.a
        const peer = f.ok && peers.find((p) => p.owner === other && p.level < (data.stages ?? 6))
        return {
          name: other,
          status: f.ok ? 'friend' : f.a === me ? 'sent' : 'request',
          room: peer?.room || null,
          level: peer?.level
        }
      }
    )
    return reply({ name: me, friends })
  }
  enter(req, ip) {
    if (!this.budget('room' + ip, 90)) return fail('Bekle.', 429)
    const url = new URL(req.url)
    // Only a one-use 30 second ticket travels in Sec-WebSocket-Protocol.
    const ticket = (req.headers.get('Sec-WebSocket-Protocol') || '')
      .split(',')
      .map((x) => x.trim())
      .find((x) => x.startsWith('t-'))
      ?.slice(2)
    const owner = ticket
      ? this.q('DELETE FROM passes WHERE id=? AND expires>? RETURNING owner', ticket, Date.now())[0]?.owner
      : null
    const [client, ws] = Object.values(new WebSocketPair())
    const out = () =>
      new Response(null, { status: 101, webSocket: client, headers: { 'Sec-WebSocket-Protocol': 'sky1' } })
    const reject = (msg) => {
      ws.accept()
      ws.send(JSON.stringify({ error: msg }))
      ws.close(4001, msg)
      return out()
    }
    if (ticket && !owner) return reject('Oturum doğrulanamadı.')
    const peers = this.peers()
    const roomWanted = (url.searchParams.get('room') || '').toUpperCase()
    let level = Number(url.searchParams.get('level'))
    const skin = Number(url.searchParams.get('skin'))
    if (!Number.isInteger(level) || level < 0 || level >= stages || ![0, 1, 2, 3].includes(skin))
      return reject('Sürüm uyuşmuyor.')
    const other = peers.filter((p) => !owner || p.owner !== owner)
    const count = (r) => other.filter((p) => p.room === r).length
    let room = roomWanted
    if (room) {
      const host = other.find((p) => p.room === room)
      if (!host) return reject('Dünya artık açık değil.')
      if (host.level >= Number(url.searchParams.get('stages') ?? 6))
        return reject('Yeni parkurlar için oyunu güncelle.')
      if (count(room) >= 5) return reject('Dünya dolu. En fazla 5 kişi.')
      level = host.level
    } else {
      room = other.find((p) => p.level === level && count(p.room) < 5)?.room
      if (!room)
        do {
          room = uid().slice(0, 6).toUpperCase()
        } while (count(room))
    }
    if (owner) peers.filter((p) => p.owner === owner).forEach((p) => p.ws.close(4002, 'Yeni bağlantı'))
    const id = uid().slice(0, 10)
    const desc = { id, name: owner || 'Gezgin' + id.slice(0, 4), skin, level, room, owner }
    this.ctx.acceptWebSocket(ws, [room])
    ws.serializeAttachment(desc)
    const roster = other.filter((p) => p.room === room).map(({ id, name, skin }) => ({ id, name, skin }))
    ws.send(JSON.stringify({ type: 'welcome', id, name: desc.name, room, level, roster, now: Date.now() }))
    this.broadcast(ws, { type: 'join', id, name: desc.name, skin })
    return out()
  }
  broadcast(ws, data) {
    const encoded = JSON.stringify(data)
    for (const peer of this.ctx.getWebSockets(ws.deserializeAttachment().room)) {
      if (peer !== ws && peer.readyState === 1) peer.send(encoded)
    }
  }
  webSocketMessage(ws, raw) {
    if (typeof raw !== 'string' || raw.length > 180) return ws.close(1008, 'Boyut')
    const now = Date.now()
    if (now - (this.frames.get(ws) || 0) < 46) return
    this.frames.set(ws, now)
    let pos
    try {
      pos = JSON.parse(raw)
    } catch {
      return
    }
    if (!Array.isArray(pos) || pos.length !== 6 || !pos.every((v) => Number.isFinite(v) && Math.abs(v) < 512))
      return
    this.broadcast(ws, { id: ws.deserializeAttachment().id, pos })
  }
  webSocketClose(ws, code) {
    this.broadcast(ws, { type: 'leave', id: ws.deserializeAttachment().id })
    ws.close(1000)
  }
  webSocketError(ws) {
    this.webSocketClose(ws)
  }
}
