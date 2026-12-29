import { levels } from './levels.js'
const host = 'https://draborn-platform.draborneagle.workers.dev'
let account = JSON.parse(localStorage.dbpSession || 'null')
export function session() {
  return account
}
export function setSession(data) {
  account = data ? { token: data.token, name: data.name } : null
  localStorage.dbpSession = JSON.stringify(account)
}
export async function health() {
  const res = await fetch(host + '/health', { cache: 'no-store' })
  if (!res.ok || (await res.json()).protocol !== 1) throw Error('Sunucuya ulaşılamıyor.')
}
export async function api(action, fields = {}) {
  const ctl = new AbortController(),
    timer = setTimeout(() => ctl.abort(), 9500)
  try {
    const res = await fetch(host + '/api', {
      method: 'POST',
      signal: ctl.signal,
      headers: { 'Content-Type': 'application/json', Authorization: account?.token || '' },
      body: JSON.stringify({ action, stages: levels.length, ...fields })
    })
    const result = await res.json()
    if (!res.ok) throw Object.assign(Error(result.error || 'Sunucu hatası'), { status: res.status })
    return result
  } catch (e) {
    if (e.status) throw e
    throw Error('Sunucuya bağlanılamadı. İnterneti kontrol et.')
  } finally {
    clearTimeout(timer)
  }
}
export async function auth(action, name, password) {
  if (!/^[A-Za-z0-9_]{3,16}$/.test(name))
    throw Error('Ad 3–16 karakter olmalı. İngilizce harf, sayı ve _ kullan.')
  if (password.length < 8 || password.length > 128) throw Error('Parola 8–128 karakter olmalı.')
  if (!crypto.subtle) throw Error('Giriş için güvenli HTTPS bağlantısı gerekli.')
  const bytes = new TextEncoder()
  const base = await crypto.subtle.importKey('raw', bytes.encode(password), 'PBKDF2', false, ['deriveBits'])
  const key = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: bytes.encode('DraBornPlatform/v1/' + name.toLowerCase()),
      iterations: 600000,
      hash: 'SHA-256'
    },
    base,
    256
  )
  return api(action, {
    name,
    password: Array.from(new Uint8Array(key), (n) => n.toString(16).padStart(2, '0')).join('')
  })
}
export async function connect(level, skin, room = '') {
  const protocol = ['sky1']
  if (session()) protocol.push('t-' + (await api('pass')).ticket)
  const ws = new WebSocket(
    host.replace('https:', 'wss:') +
      '/play?' +
      new URLSearchParams({ level, skin, room, stages: levels.length }),
    protocol
  )
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      ws.close()
      reject(Error('Bağlantı zaman aşımına uğradı.'))
    }, 6500)
    const peers = new Map()
    const state = {
      peers,
      ws,
      close: () => ws.close(),
      send: (arr) => {
        if (ws.readyState === 1 && ws.bufferedAmount < 8000) ws.send(JSON.stringify(arr))
      }
    }
    const ping = setInterval(() => {
      if (ws.readyState === 1) ws.send('ping')
    }, 24000)
    ws.onmessage = (e) => {
      if (e.data === 'pong') return
      const msg = JSON.parse(e.data)
      if (msg.error) {
        clearTimeout(timer)
        reject(Error(msg.error))
        return
      }
      if (msg.type === 'welcome') {
        clearTimeout(timer)
        for (const p of msg.roster) peers.set(p.id, p)
        Object.assign(state, msg, { online: true, delta: msg.now - Date.now() })
        resolve(state)
      }
      if (msg.type === 'join') peers.set(msg.id, msg)
      if (msg.type === 'leave') peers.delete(msg.id)
      if (msg.pos && peers.has(msg.id)) peers.get(msg.id).pos = msg.pos
    }
    ws.onclose = () => {
      clearInterval(ping)
      clearTimeout(timer)
      state.online = false
      peers.clear()
      reject(Error('Odaya bağlanılamadı.'))
    }
  })
}
