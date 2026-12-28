import { DurableObject } from 'cloudflare:workers'

const origins = new Set(['https://www.draborneagle.com', 'https://draborneagle.com', 'https://appassets.androidplatform.net'])
const apiError = (error, status = 400) => Response.json({error}, {status})
const enc = new TextEncoder()
const hex = bytes => Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2,'0')).join('')
const secret = () => hex(crypto.getRandomValues(new Uint8Array(32)))
const digest = async value => hex(await crypto.subtle.digest('SHA-256', enc.encode(value)))
const canonical = value => typeof value === 'string' ? value.trim().normalize('NFC').toLowerCase().replaceAll('i\u0307','i') : ''
const validName = s => typeof s === 'string' && /^[a-zA-Z0-9_ÇĞİÖŞÜçğıöşü]{3,20}$/.test(s)
const badSession = () => apiError('Oturumun sona erdi. Tekrar giriş yap.', 401)

async function verifier(proof, salt) {
  const key = await crypto.subtle.importKey('raw', enc.encode(proof), 'PBKDF2', false, ['deriveBits'])
  return crypto.subtle.deriveBits({name:'PBKDF2', hash:'SHA-256', iterations:100000, salt:enc.encode(salt)}, key, 256)
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin')
    if (origin && !origins.has(origin) && !/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
      return apiError('Bu oyun adresi desteklenmiyor.', 403)
    }
    const path = new URL(req.url).pathname
    const headers = {
      'Access-Control-Allow-Origin': origin || origins.values().next().value,
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Max-Age': '86400',
      'Cache-Control':'no-store', Vary:'Origin'
    }
    if (req.method === 'OPTIONS') return new Response(null, {status:204,headers})
    if (path === '/health') return Response.json({game:'DraBornLand',protocol:1},{headers})
    const socket = req.method === 'GET' && path === '/ws' && req.headers.get('Upgrade')?.toLowerCase() === 'websocket'
    if (!socket && (req.method !== 'POST' || !path.startsWith('/v1/') ||
        !req.headers.get('Content-Type')?.startsWith('application/json') ||
        !(Number(req.headers.get('Content-Length') || Infinity) <= 1024))) {
      return Response.json({error:'Geçersiz istek.'}, {status:400,headers})
    }
    // One coordinator keeps friend presence and the five-player rooms consistent.
    const coordinator = env.LAND.getByName('drabornland-v1')
    try {
      const res = await coordinator.fetch(req)
      if (socket) return res
      return new Response(res.body, {status:res.status,headers:{...headers,'Content-Type':'application/json'}})
    } catch {
      return Response.json({error:'Sunucuya şu anda ulaşılamıyor.'}, {status:503,headers})
    }
  }
}

const blocks = new Set('grass dirt stone wood leaves sand snow ice plank brick glass crystal coal iron gold torch obsidian marble water moss roof cactus air'.split(' '))
const bosses = new Set(['rift','frost','dune','moon'])
const kinds = new Set([...bosses,'zombie','spider'])
const within = (v,a,b) => Number.isFinite(v) && v >= a && v <= b
const coord = v => within(v,-81,81)
const hitId = v => typeof v === 'string' && /^\d{1,16}$/.test(v)
const clean = s => typeof s === 'string' ? s.replace(/[<>\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,'').trim() : ''

function validSnapshot(d) {
  return within(d?.t,0,1) && Array.isArray(d.m) && d.m.length <= 100 && d.m.every(row => {
    if (!Array.isArray(row) || row.length !== 8) return false
    const [id,kind,x,y,z,yaw,hp,flash] = row
    return hitId(id) && kinds.has(kind) && coord(x) && within(y,-20,150) && coord(z)
      && within(yaw,-1e6,1e6) && within(hp,-1e5,1e6) && within(flash,-1000,1000)
  })
}

// Only the data fields read by the v0.1 RPG and map are allowed in a cloud save.
const items = new Set([...blocks, ...'sword axe pick bow ironSword ironPick ironAxe staff moonSword starBow armor crest apple stew potion fiber bar'.split(' ')])
items.delete('air')
const record = v => v !== null && typeof v === 'object' && !Array.isArray(v)
const only = (v,keys) => record(v) && Object.keys(v).every(key => keys.includes(key))
const point = v => only(v,['x','z']) && within(v.x,-80,80) && within(v.z,-80,80)
const count = n => Number.isInteger(n) && within(n,0,100000000)
const entries = (obj,check) => record(obj) && Object.entries(obj).every(([k,v])=>check(k,v))

function validProgress(data) {
  if (!only(data,['p','position']) || !point(data.position)) return false
  const {p} = data
  if (!only(p,['level','xp','hp','hunger','base','waypoint','inv','belt','kills','quests','slot'])) return false
  if (!Number.isInteger(p.level) || !within(p.level,1,99999) || !count(p.xp) || p.xp>=p.level*90 ||
      !within(p.hp,0,100) || !within(p.hunger,0,100) || !point(p.base)) return false
  const w=p.waypoint
  if (w !== null && (
    !only(w,['x','z','name','ref','track']) || !coord(w.x) || !coord(w.z) ||
    typeof w.name!=='string' || !/^[\p{L}\p{N} _-]{1,64}$/u.test(w.name) ||
    (w.ref!==undefined && (typeof w.ref!=='string' || !/^[a-z]{1,12}:[\p{L}\p{N}_-]{1,64}$/u.test(w.ref))) ||
    (w.track!==undefined && !validName(w.track))
  )) return false
  return entries(p.inv,(k,v)=>items.has(k) && count(v) && v>0)
    && entries(p.kills,(k,v)=>kinds.has(k) && count(v))
    && entries(p.quests,(k,v)=>/^[0-5]$/.test(k) && (v==='done' || count(v)))
    && Number.isInteger(p.slot) && within(p.slot,0,5)
    && Array.isArray(p.belt) && p.belt.length===6
    && p.belt.every(id=>id===null || (items.has(id) && Object.hasOwn(p.inv,id)))
}

export class Land extends DurableObject {
  constructor(ctx,env) {
    super(ctx,env)
    this.sql = ctx.storage.sql
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS users (
        uid TEXT PRIMARY KEY, name TEXT NOT NULL, salt TEXT NOT NULL, verifier BLOB NOT NULL,
        token TEXT UNIQUE, expiry INTEGER
      );
      CREATE TABLE IF NOT EXISTS friends (
        a TEXT, b TEXT, sender TEXT NOT NULL, accepted INTEGER DEFAULT 0, PRIMARY KEY(a,b)
      );
      CREATE INDEX IF NOT EXISTS friend_b ON friends(b);
      CREATE TABLE IF NOT EXISTS worlds (
        code TEXT PRIMARY KEY, owner TEXT NOT NULL, mode TEXT NOT NULL, snapshot TEXT
      );
      CREATE INDEX IF NOT EXISTS world_owner ON worlds(owner);
      CREATE TABLE IF NOT EXISTS edits (
        code TEXT,x INTEGER,y INTEGER,z INTEGER,id TEXT NOT NULL, PRIMARY KEY(code,x,y,z)
      );
      CREATE TABLE IF NOT EXISTS tickets (
        ticket TEXT PRIMARY KEY, uid TEXT UNIQUE, code TEXT, expiry INTEGER
      );
      CREATE TABLE IF NOT EXISTS progression (
        uid TEXT NOT NULL, code TEXT NOT NULL, data TEXT NOT NULL, PRIMARY KEY(uid,code)
      );
      CREATE INDEX IF NOT EXISTS progression_code ON progression(code)
    `)
    this.limits = new Map()
    this.players = new Map()
    this.snapshots = new Map()
    for (const ws of ctx.getWebSockets()) this.players.set(ws, ws.deserializeAttachment())
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping','pong'))
  }

  one(q,...args) { return this.sql.exec(q,...args).toArray()[0] }
  party(code) {
    return [...this.players].filter(([,p]) => p.code === code).sort(([,a],[,b]) => a.order - b.order)
  }
  allow(key,n,ms) {
    const now = Date.now()
    if (this.limits.size > 1000) {
      for (const [k,v] of this.limits) if (v.until <= now) this.limits.delete(k)
    }
    let bucket = this.limits.get(key)
    if (!bucket || bucket.until <= now) {
      bucket = {until:now+ms, count:0}
      this.limits.set(key,bucket)
    }
    return ++bucket.count <= n
  }

  async fetch(req) {
    const path = new URL(req.url).pathname
    const ip = req.headers.get('CF-Connecting-IP') || 'local'
    const throttled = () => apiError('Çok fazla deneme. Bir dakika sonra tekrar dene.',429)
    if (!this.allow(ip,200,60000)) return throttled()
    if (path === '/ws') return this.connect(req)
    const action = path.slice(4)
    const body = await req.json().catch(() => null)
    if (!body || typeof body !== 'object') return apiError('Geçersiz istek.')
    if (action === 'login' || action === 'register') {
      if (!this.allow('auth:'+ip,20,60000)) return throttled()
      return this.auth(action,body)
    }
    const token = req.headers.get('Authorization')?.match(/^Bearer ([0-9a-f]{64})$/)?.[1]
    if (!token) return badSession()
    const key = await digest(token)
    const me = this.one('SELECT uid,name FROM users WHERE token=? AND expiry>?',key,Date.now())
    if (!me) return badSession()
    const uid = me.uid
    switch (action) {
      case 'restore': return Response.json({name:me.name})
      case 'logout':
        this.sql.exec('UPDATE users SET token=NULL,expiry=NULL WHERE uid=?',uid)
        this.revoke(uid)
        return Response.json({})
      case 'close-account': {
        if (!this.allow('auth:'+ip,20,60000)) return throttled()
        if (body.name !== me.name || typeof body.proof !== 'string' || !/^[0-9a-f]{64}$/.test(body.proof)) {
          return apiError('Hesap adını tam olarak gir.')
        }
        const row = this.one('SELECT salt,verifier FROM users WHERE uid=?',uid)
        const check = await verifier(body.proof,row.salt)
        if (!crypto.subtle.timingSafeEqual(row.verifier,check)) return apiError('Parola hatalı.',401)
        if (!this.one('SELECT 1 FROM users WHERE uid=? AND token=?',uid,key)) return badSession()
        const worlds = this.sql.exec('SELECT code FROM worlds WHERE owner=?',uid).toArray()
        if (worlds.some(({code})=>this.party(code).length) || [...this.players.values()].some(p=>p.uid===uid)) {
          return apiError('Önce oyun oturumlarını ve açık dünyalarını kapat.',409)
        }
        this.ctx.storage.transactionSync(()=>{
          for (const {code} of worlds) {
            this.sql.exec('DELETE FROM edits WHERE code=?',code)
            this.sql.exec('DELETE FROM tickets WHERE code=?',code)
            this.sql.exec('DELETE FROM progression WHERE code=?',code)
          }
          this.sql.exec('DELETE FROM progression WHERE uid=?',uid)
          this.sql.exec('DELETE FROM worlds WHERE owner=?',uid)
          this.sql.exec('DELETE FROM friends WHERE a=? OR b=?',uid,uid)
          this.sql.exec('DELETE FROM tickets WHERE uid=?',uid)
          this.sql.exec('DELETE FROM users WHERE uid=?',uid)
        })
        return Response.json({})
      }
      case 'friends': {
        const rows = this.sql.exec(`SELECT u.uid,u.name,f.accepted,f.sender FROM friends f
          JOIN users u ON u.uid=CASE WHEN f.a=? THEN f.b ELSE f.a END
          WHERE f.a=? OR f.b=? ORDER BY u.uid`,uid,uid,uid)
        return Response.json(rows.toArray().map(p => ({
          name:p.name, status:p.accepted ? 'accepted' : p.sender === uid ? 'sent' : 'received',
          room:p.accepted ? [...this.players.values()].find(x => x.uid === p.uid)?.code || null : null
        })))
      }
      case 'add': case 'accept': case 'remove': return this.friend(action,uid,canonical(body.name))
      case 'rooms': {
        const own = this.sql.exec('SELECT code,mode FROM worlds WHERE owner=? ORDER BY rowid DESC',uid)
        return Response.json(own.toArray().map(row => ({...row,count:this.party(row.code).length})))
      }
      case 'create': {
        if (!['creative','survival'].includes(body.mode)) return apiError('Geçersiz oyun modu.')
        if (this.one('SELECT count(*) AS n FROM worlds WHERE owner=?',uid).n >= 32) {
          return apiError('32 dünya sınırına ulaştın. Kayıtlı dünyalarından birini aç.')
        }
        const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
        const code = Array.from(crypto.getRandomValues(new Uint8Array(8)), b=>alphabet[b%32]).join('')
        this.sql.exec('INSERT INTO worlds(code,owner,mode) VALUES (?,?,?)',code,uid,body.mode)
        return Response.json({code})
      }
      case 'join': {
        const code = body.code
        if (!this.allow('join:'+uid,20,60000)) return throttled()
        if (typeof code !== 'string' || !this.one('SELECT 1 FROM worlds WHERE code=?',code)) {
          return apiError('Dünya bulunamadı. Kodu kontrol et.',404)
        }
        if (this.party(code).filter(([,p])=>p.uid!==uid).length >= 5) return apiError('Dünya dolu. En fazla 5 oyuncu katılabilir.',409)
        const ticket = secret()
        this.sql.exec('INSERT OR REPLACE INTO tickets VALUES(?,?,?,?)',ticket,uid,code,Date.now()+30000)
        return Response.json({ticket})
      }
      default: return apiError('Bilinmeyen işlem.',404)
    }
  }

  async auth(action,{name,proof}) {
    if (!validName(name) || typeof proof !== 'string' || !/^[0-9a-f]{64}$/.test(proof)) {
      return apiError('Adın 3–20 karakter olmalı. Harf, rakam ve alt çizgi kullanabilirsin.')
    }
    const uid = canonical(name)
    if (!this.allow('user:'+uid,10,60000)) return apiError('Giriş sınırına ulaşıldı. Bir dakika bekle.',429)
    const row = this.one('SELECT name,salt,verifier FROM users WHERE uid=?',uid)
    const salt = row?.salt || secret()
    const check = await verifier(proof,salt)
    const token = secret()
    const key = await digest(token)
    const expiry = Date.now()+7*86400000
    if (action === 'register') {
      // INSERT OR IGNORE handles simultaneous registrations across await boundaries.
      const result = this.sql.exec('INSERT OR IGNORE INTO users VALUES(?,?,?,?,?,?)',uid,name,salt,check,key,expiry)
      if (!result.rowsWritten) return apiError('Bu kullanıcı adı alınmış.',409)
    } else {
      if (!row || !crypto.subtle.timingSafeEqual(row.verifier,check)) return apiError('Kullanıcı adı veya parola hatalı.',401)
      // The original account may have been closed while deriving the verifier.
      const updated = this.sql.exec('UPDATE users SET token=?,expiry=? WHERE uid=? AND salt=?',key,expiry,uid,salt)
      if (!updated.rowsWritten) return badSession()
      this.revoke(uid)
    }
    return Response.json({name:row?.name || name,token})
  }

  revoke(uid) {
    this.sql.exec('DELETE FROM tickets WHERE uid=?',uid)
    for (const [ws,p] of this.players) if (p.uid === uid) {
      this.depart(ws)
      ws.close(4001,'Oturum sonlandı.')
    }
  }

  friend(action,uid,target) {
    if (!validName(target) || !this.one('SELECT 1 FROM users WHERE uid=?',target)) return apiError('Oyuncu bulunamadı.',404)
    if (uid === target) return apiError('Kendini ekleyemezsin.')
    const [a,b] = [uid,target].sort()
    const pair = this.one('SELECT sender,accepted FROM friends WHERE a=? AND b=?',a,b)
    if (action === 'add') {
      if (pair) return apiError(pair.accepted ? 'Zaten arkadaşsınız.' : 'Bekleyen bir istek var.')
      if ([a,b].some(id=>this.one('SELECT COUNT(*) AS n FROM friends WHERE a=? OR b=?',id,id).n >= 100)) {
        return apiError('Arkadaş listesi dolu.')
      }
      this.sql.exec('INSERT INTO friends(a,b,sender) VALUES(?,?,?)',a,b,uid)
    } else if (action === 'accept') {
      if (pair?.sender !== target) return apiError('Gelen istek bulunamadı.')
      this.sql.exec('UPDATE friends SET accepted=1 WHERE a=? AND b=?',a,b)
    } else this.sql.exec('DELETE FROM friends WHERE a=? AND b=?',a,b)
    return Response.json({})
  }

  connect(req) {
    // Use an expiring single-use subprotocol ticket so the session never enters URLs.
    const ticket = req.headers.get('Sec-WebSocket-Protocol')?.match(/^land,\s*([0-9a-f]{64})$/)?.[1]
    if (!ticket) return badSession()
    const permit = this.one(`SELECT t.uid,t.code,u.name,u.expiry,w.mode,w.snapshot FROM tickets t
      JOIN users u ON u.uid=t.uid JOIN worlds w ON w.code=t.code
      WHERE t.ticket=? AND t.expiry>? AND u.expiry>?`,ticket,Date.now(),Date.now())
    if (!permit) return badSession()
    const {uid,name,code,mode,expiry} = permit
    this.revoke(uid)
    const party = this.party(code)
    if (party.length >= 5) return apiError('Dünya dolu.',409)
    const [client,ws] = Object.values(new WebSocketPair())
    this.ctx.acceptWebSocket(ws)
    const player = {uid,name,code,mode,expiry,order:(party.at(-1)?.[1].order || 0)+1}
    ws.serializeAttachment(player)
    this.players.set(ws,player)
    const edits = this.sql.exec('SELECT x,y,z,id FROM edits WHERE code=?',code)
    const snapshot = this.snapshots.get(code)?.data || JSON.parse(permit.snapshot || 'null')
    const blocks = [...edits.raw()]
    const progress = JSON.parse(this.one('SELECT data FROM progression WHERE uid=? AND code=?',uid,code)?.data || 'null')
    ws.send(JSON.stringify(['ready',{code,mode,host:party.length===0,blocks,snapshot,progress}]))
    return new Response(null,{status:101,webSocket:client,headers:{'Sec-WebSocket-Protocol':'land'}})
  }

  send(ws,type,data,from) {
    try { ws.send(JSON.stringify([type,data,from])) } catch { /* close event will release the slot */ }
  }

  webSocketMessage(ws,raw) {
    const p = this.players.get(ws)
    if (!p) return
    const {uid,name,code} = p
    if (Date.now() >= p.expiry || typeof raw !== 'string' || raw.length > 20000 || !this.allow('ws:'+uid,80,1000)) {
      this.depart(ws)
      ws.close(4002,'Oturum süresi veya ileti sınırı aşıldı.')
      return
    }
    let msg
    try { msg = JSON.parse(raw) } catch { return }
    if (!Array.isArray(msg)) return
    const [type,d] = msg
    const party = this.party(code)
    const host = party[0][0]
    let out
    switch (type) {
      case 'progress': {
        // Both identifiers come from this authenticated socket, never the payload.
        // A new login or room connection revokes the previous socket and its tickets.
        if (raw.length>4096 || !validProgress(d) || !this.allow('save:'+uid,6,12000)) {
          this.send(ws,'progressFailed','Bulut kaydı tamamlanamadı.')
          return
        }
        this.sql.exec(`INSERT INTO progression(uid,code,data) VALUES (?,?,?)
          ON CONFLICT(uid,code) DO UPDATE SET data=excluded.data
          WHERE progression.data<>excluded.data`,uid,code,JSON.stringify(d))
        this.send(ws,'progressSaved',true)
        return
      }
      case 'state': {
        if (!d || !Number.isInteger(d.avatar) || !within(d.avatar,0,3) || !coord(d.x) ||
            !coord(d.z) || !within(d.y,-20,150) || !within(d.yaw,-1e6,1e6) ||
            !within(d.pitch,-10,10) || !within(d.level,1,99999)) return
        const {x,y,z,yaw,pitch,level,avatar} = d
        out = {x,y,z,yaw,pitch,level,avatar}
        break
      }
      case 'chat':
        if (!this.allow('chat:'+uid,5,3000)) return
        out = clean(d).slice(0,180)
        if (!out) return
        break
      case 'block': {
        if (!Array.isArray(d) || d.length !== 4 || !d.slice(0,3).every(Number.isInteger)) return
        const [x,y,z,id] = d
        if (!within(x,-80,79) || !within(z,-80,79) || !within(y,1,56) || !blocks.has(id) ||
            !this.allow('edit:'+uid,24,1000)) {
          this.depart(ws)
          ws.close(4003,'Blok değişikliği kaydedilemedi.')
          return
        }
        this.sql.exec(`INSERT INTO edits(code,x,y,z,id) VALUES (?,?,?,?,?)
          ON CONFLICT(code,x,y,z) DO UPDATE SET id=excluded.id`,code,x,y,z,id)
        this.send(ws,'ack',[x,y,z])
        out = d
        break
      }
      case 'snapshot': {
        if (ws !== host || !validSnapshot(d)) return
        out = {t:d.t,m:d.m}
        const saved = this.snapshots.get(code)?.saved || 0
        const due = Date.now() - saved >= 30000
        if (due) this.save(code,out)
        this.snapshots.set(code,{data:out,saved:due ? Date.now() : saved})
        break
      }
      case 'kill':
        if (ws !== host || !kinds.has(d?.kind) || !party.some(([,actor])=>actor.name===d.killer)) return
        out = {kind:d.kind,name:clean(d.name).slice(0,50),boss:bosses.has(d.kind),killer:d.killer}
        break
      case 'strike':
        if (ws !== host && hitId(d?.id) && within(d.damage,0,200) && this.allow('hit:'+uid,10,1000)) {
          this.send(host,type,{id:d.id,damage:d.damage},name)
        }
        return
      case 'summon':
        if (ws !== host && p.mode === 'creative' && bosses.has(d) && this.allow('summon:'+uid,3,3000)) this.send(host,type,d,name)
        return
      case 'time':
        if (ws !== host && p.mode === 'creative' && within(d,0,1)) this.send(host,type,d,name)
        return
      default: return
    }
    const packet = JSON.stringify([type,out,name])
    for (const [other] of party) {
      if (ws !== other && other.readyState === 1) other.send(packet)
    }
  }

  save(code,data) {
    this.sql.exec('UPDATE worlds SET snapshot=? WHERE code=?',JSON.stringify(data),code)
  }

  depart(ws) {
    const p = this.players.get(ws)
    if (!p) return
    const {code,name} = p
    const leader = this.party(code)[0][0] === ws
    this.players.delete(ws)
    const rest = this.party(code)
    for (const [other] of rest) this.send(other,'leave',name,name)
    if (!leader) return
    const snapshot = this.snapshots.get(code)
    if (snapshot) this.save(code,snapshot.data)
    if (rest.length) this.send(rest[0][0],'host',true)
    else this.snapshots.delete(code)
  }
  webSocketClose(ws) { this.depart(ws) }
  webSocketError(ws) { this.depart(ws) }
}
