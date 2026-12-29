// One SQLite-backed hall deliberately keeps invites, presence and room limits atomic
// for this small launch. Movement lives only on hibernating WebSockets.
import { DurableObject } from 'cloudflare:workers'
const origins = [
  'https://www.draborneagle.com',
  'https://draborneagle.com',
  'https://appassets.androidplatform.net',
]
const allowed = (s) => !s || origins.includes(s) || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(s)
const json = (v, status = 200) => Response.json(v, { status, headers: { 'cache-control': 'no-store' } })
const fail = (error, status = 400) => json({ error }, status)
const bytes = (s) => new TextEncoder().encode(s)
const hex = (b) => [...new Uint8Array(b)].map((n) => n.toString(16).padStart(2, '0')).join('')
const random = (size = 24) => hex(crypto.getRandomValues(new Uint8Array(size)))
const hash = async (s) => hex(await crypto.subtle.digest('SHA-256', bytes(s)))
async function derive(password, salt) {
  const key = await crypto.subtle.importKey('raw', bytes(password), 'PBKDF2', false, ['deriveBits'])
  return hex(
    await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt: bytes(salt), iterations: 100000, hash: 'SHA-256' },
      key,
      256,
    ),
  )
}
export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin'),
      url = new URL(req.url)
    if (!allowed(origin)) return fail('Erişim reddedildi.', 403)
    const cors = {
      'Access-Control-Allow-Origin': origin || origins[0],
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Authorization,Content-Type',
      'Access-Control-Max-Age': '86400',
      Vary: 'Origin',
    }
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors })
    const hub = env.HALL.getByName('runner-v1')
    if (req.headers.get('Upgrade')?.toLowerCase() === 'websocket' && url.pathname === '/play')
      return hub.fetch(req)
    let res
    if (req.method === 'GET' && url.pathname === '/health')
      res = json({ ok: true, version: 1, capacity: 5 })
    else if (req.method !== 'POST' || !req.headers.get('content-type')?.startsWith('application/json'))
      res = fail('Geçersiz istek.')
    else res = await hub.fetch(req)
    return new Response(res.body, {
      status: res.status,
      headers: { ...Object.fromEntries(res.headers), ...cors },
    })
  },
}
const validName = (s) => typeof s === 'string' && /^[a-zA-Z0-9_]{3,18}$/.test(s) && !/^guest_/i.test(s)
const stageOf = (n) => (Number.isInteger(n) && n >= 0 && n < 9 ? n : 0)
const sockets = (ws) => ws.deserializeAttachment()
const tell = (ws, m) => {
  try {
    ws.send(JSON.stringify(m))
  } catch {}
}
export class RunnerHall extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env)
    this.sql = ctx.storage.sql
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS scores(id TEXT, level INTEGER, gems INTEGER, PRIMARY KEY(id,level));
      CREATE TABLE IF NOT EXISTS accounts(id TEXT PRIMARY KEY, label TEXT, salt TEXT, digest TEXT);
      CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, id TEXT, expires INTEGER);
      CREATE INDEX IF NOT EXISTS owners ON sessions(id);
      CREATE TABLE IF NOT EXISTS friends(sender TEXT, recipient TEXT, accepted INTEGER, PRIMARY KEY(sender,recipient));
      CREATE TABLE IF NOT EXISTS passes(ticket TEXT PRIMARY KEY, data TEXT, expires INTEGER);
      CREATE TABLE IF NOT EXISTS limits(ip TEXT PRIMARY KEY, n INTEGER, until INTEGER);
    `)
  }
  one(q, ...args) {
    return this.sql.exec(q, ...args).toArray()[0]
  }
  live() {
    return this.ctx.getWebSockets().filter((w) => w.readyState === 1)
  }
  members(room) {
    return this.live().filter((w) => sockets(w).room === room)
  }
  relation(a, b) {
    return this.one(
      'SELECT * FROM friends WHERE (sender=? AND recipient=?) OR (sender=? AND recipient=?)',
      a,
      b,
      b,
      a,
    )
  }
  async fetch(req) {
    const path = new URL(req.url).pathname,
      now = Date.now()
    if (path === '/play' && req.headers.get('Upgrade')) return this.open(req)
    if (Number(req.headers.get('content-length') || Infinity) > 2048) return fail('İstek çok uzun.', 413)
    const body = await req.json().catch(() => null)
    if (!body || typeof body !== 'object') return fail('Veri okunamadı.')
    if (path !== '/friends') {
      const ip = req.headers.get('cf-connecting-ip') || 'localhost'
      this.sql.exec('DELETE FROM limits WHERE until<?', now)
      this.sql.exec('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(ip) DO UPDATE SET n=n+1', ip, now + 60000)
      if (this.one('SELECT n FROM limits WHERE ip=?', ip).n > 50)
        return fail('Bir dakika sonra tekrar dene.', 429)
      this.sql.exec('DELETE FROM passes WHERE expires<?', now)
      this.sql.exec('DELETE FROM sessions WHERE expires<?', now)
    }
    if (path === '/register' || path === '/login') {
      if (!validName(body.name) || typeof body.proof !== 'string' || !/^[a-f0-9]{64}$/.test(body.proof))
        return fail('Ad için 3–18 Latin harfi, rakam veya _ kullan.')
      const id = body.name.toLowerCase()
      const row = this.one('SELECT * FROM accounts WHERE id=?', id)
      const salt = row?.salt || random(16),
        digest = await derive(body.proof, salt)
      if (path === '/register') {
        if (this.one('SELECT 1 FROM accounts WHERE id=?', id)) return fail('Bu isim alınmış.', 409)
        this.sql.exec('INSERT INTO accounts VALUES(?,?,?,?)', id, body.name, salt, digest)
      } else if (!row || !crypto.subtle.timingSafeEqual(bytes(row.digest), bytes(digest)))
        return fail('Oyuncu adı veya parola hatalı.', 401)
      const token = random(32)
      this.sql.exec('INSERT INTO sessions VALUES(?,?,?)', await hash(token), id, now + 30 * 86400000)
      return json({ token, name: row?.label || body.name })
    }
    const auth = req.headers.get('Authorization') || ''
    const key = await hash(auth.slice(7))
    const user = this.one(
      'SELECT id,label FROM accounts JOIN sessions USING(id) WHERE token=? AND expires>?',
      key,
      now,
    )
    if (auth && !user) return fail('Oturum süresi doldu. Tekrar giriş yap.', 401)
    if (path === '/ticket') {
      const id = user?.id || 'guest_' + random(5)
      const character = [0, 1, 2].includes(body.character) ? body.character : 0
      const ticket = random(),
        name = user?.label || 'Gezgin ' + id.slice(-4).toUpperCase()
      let room = random(5).toUpperCase(),
        join = false
      if (body.friend) {
        if (!user || !validName(body.friend) || !this.relation(id, body.friend.toLowerCase())?.accepted)
          return fail('Önce arkadaş olmalısınız.', 403)
        const target = this.live().find((w) => sockets(w).id === body.friend.toLowerCase())
        if (!target) return fail('Arkadaşın şu anda oyunda değil.')
        room = sockets(target).room
        join = true
      } else if (body.code) {
        if (typeof body.code !== 'string' || !/^[\dA-F]{10}$/.test(body.code))
          return fail('Dünya kodunu kontrol et.')
        room = body.code
        join = true
      }
      if (join) {
        const members = this.members(room)
        if (!members.length) return fail('Bu dünya kapalı.')
        if (members.length >= 5) return fail('Dünya dolu. En fazla 5 oyuncu katılabilir.')
      }
      this.sql.exec(
        'INSERT INTO passes VALUES(?,?,?)',
        ticket,
        JSON.stringify({ id, name, room, join, character, stage: stageOf(body.stage) }),
        now + 20000,
      )
      return json({ ticket })
    }
    if (!user) return fail('Giriş yapmalısın.', 401)
    const id = user.id
    if (path === '/progress') {
      // Per-level maxima merge offline completions across devices without overwriting a better run.
      const best = Object.fromEntries(
        this.sql
          .exec('SELECT level,gems FROM scores WHERE id=?', id)
          .toArray()
          .map((r) => [r.level, r.gems]),
      )
      for (let i = 0; i < 9; i++) {
        const n = body.best?.[i]
        if (Number.isInteger(n) && n >= 0 && n <= 32 && (best[i] ?? -1) < n) {
          this.sql.exec(
            'INSERT INTO scores VALUES(?,?,?) ON CONFLICT(id,level) DO UPDATE SET gems=excluded.gems',
            id,
            i,
            n,
          )
          best[i] = n
        }
      }
      return json({ best })
    }
    if (path === '/logout') {
      this.sql.exec('DELETE FROM sessions WHERE token=?', key)
      return json({ ok: true })
    }
    if (path === '/friend') {
      if (!validName(body.name)) return fail('Oyuncu adı geçersiz.')
      const other = body.name.toLowerCase()
      if (id === other || !this.one('SELECT 1 FROM accounts WHERE id=?', other))
        return fail('Geçerli başka bir oyuncu adı gir.')
      const link = this.relation(id, other)
      if (body.action === 'remove')
        this.sql.exec(
          'DELETE FROM friends WHERE (sender=? AND recipient=?) OR (sender=? AND recipient=?)',
          id,
          other,
          other,
          id,
        )
      else if (link?.recipient === id)
        this.sql.exec('UPDATE friends SET accepted=1 WHERE sender=? AND recipient=?', other, id)
      else if (!link && body.action === 'add') {
        if (this.one('SELECT count(*) n FROM friends WHERE sender=? OR recipient=?', id, id).n >= 100)
          return fail('Arkadaş listesi dolu.')
        this.sql.exec('INSERT INTO friends VALUES(?,?,0)', id, other)
      }
    }
    if (path === '/friends' || path === '/friend') {
      const rows = this.sql.exec(
        'SELECT a.label,a.id,f.* FROM friends f JOIN accounts a ON a.id=CASE WHEN sender=? THEN recipient ELSE sender END WHERE sender=? OR recipient=? LIMIT 150',
        id,
        id,
        id,
      )
      const active = this.live().map(sockets)
      return json({
        friends: rows.toArray().map((x) => ({
          name: x.label,
          state: x.accepted ? 'friend' : x.sender === id ? 'sent' : 'request',
          playing: !!x.accepted && active.some((s) => s.id === x.id),
        })),
      })
    }
    return fail('Bulunamadı.', 404)
  }
  open(req) {
    const [proto, pass] = req.headers.get('Sec-WebSocket-Protocol')?.split(/,\s*/) || []
    if (proto !== 'dbr1' || !pass) return fail('Bilet eksik.', 401)
    const row = this.one('SELECT data FROM passes WHERE ticket=? AND expires>?', pass, Date.now())
    if (!row) return fail('Bilet geçersiz.', 401)
    this.sql.exec('DELETE FROM passes WHERE ticket=?', pass)
    const me = JSON.parse(row.data),
      others = this.members(me.room)
    if (others.length >= 5 || (me.join && !others.length)) return fail('Dünya dolu veya kapalı.', 409)
    if (this.live().some((w) => sockets(w).id === me.id)) return fail('Hesap zaten oyunda.', 409)
    const host = others.map(sockets).find((m) => m.host)
    const now = Date.now()
    Object.assign(me, {
      stage: host?.stage ?? me.stage,
      epoch: host?.epoch ?? now,
      host: !host,
      last: 0,
      pos: host?.pos || null,
      seals: host?.seals || [],
    })
    const pair = new WebSocketPair(),
      ws = pair[1]
    this.ctx.acceptWebSocket(ws)
    ws.serializeAttachment(me)
    tell(ws, {
      t: 'hello',
      id: me.id,
      room: me.room,
      stage: me.stage,
      age: now - me.epoch,
      pos: me.pos,
      seals: me.seals,
    })
    this.roster(me.room)
    return new Response(null, {
      status: 101,
      webSocket: pair[0],
      headers: { 'Sec-WebSocket-Protocol': 'dbr1' },
    })
  }
  roster(room) {
    const team = this.members(room)
    const players = team
      .map(sockets)
      .map(({ id, name, character, host, pos }) => ({ id, name, character, host, pos }))
    for (const ws of team) tell(ws, { t: 'team', players })
  }
  webSocketMessage(ws, data) {
    if (typeof data !== 'string' || data.length > 256) return ws.close(1009, 'size')
    let m
    try {
      m = JSON.parse(data)
    } catch {
      return
    }
    const me = sockets(ws),
      now = Date.now()
    if (!m || (now - me.last < 45 && m.t === 'p')) return
    const team = this.members(me.room)
    if (
      m.t === 'p' &&
      Array.isArray(m.p) &&
      m.p.length === 6 &&
      m.p.every((n) => Number.isFinite(n) && Math.abs(n) < 500)
    ) {
      me.last = now
      me.pos = m.p
      ws.serializeAttachment(me)
      for (const w of team) if (w !== ws) tell(w, { t: 'p', id: me.id, p: m.p })
    } else if (m.t === 'seal' && m.stage === me.stage) {
      const count = me.stage === 1 ? 3 : me.stage === 6 ? 4 : 0
      if (!Number.isInteger(m.index) || m.index < 0 || m.index >= count || me.seals?.includes(m.index))
        return
      const seals = [...(me.seals || []), m.index]
      for (const w of team) {
        w.serializeAttachment({ ...sockets(w), seals })
        tell(w, { t: 'seal', stage: me.stage, index: m.index })
      }
    } else if (m.t === 'stage' && me.host && now - me.epoch > 300 && stageOf(m.stage) === m.stage) {
      for (const w of team) {
        w.serializeAttachment({ ...sockets(w), stage: m.stage, epoch: now, pos: null, seals: [] })
        tell(w, { t: 'stage', stage: m.stage })
      }
    }
  }
  webSocketClose(ws) {
    const me = sockets(ws)
    if (!me) return
    const rest = this.members(me.room).filter((w) => w !== ws)
    if (me.host && rest.length) rest[0].serializeAttachment({ ...sockets(rest[0]), host: true })
    this.roster(me.room)
  }
  webSocketError(ws) {
    ws.close(1011, 'network')
  }
}
