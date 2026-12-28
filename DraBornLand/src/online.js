const endpoint = import.meta.env?.VITE_LAND_API || 'https://drabornland.draborneagle.workers.dev'
const storageKey = 'DraBornLand.session.v1'
const encoder = new TextEncoder()

async function credentials(name, password) {
  name = name.trim().normalize('NFC')
  if (!/^[a-zA-Z0-9_ÇĞİÖŞÜçğıöşü]{3,20}$/.test(name)) {
    throw Error('Adın 3–20 karakter olmalı. Harf, rakam ve alt çizgi kullanabilirsin.')
  }
  if (password.length < 8 || password.length > 128) throw Error('Parolan 8–128 karakter olmalı.')
  if (!globalThis.crypto?.subtle) throw Error('Güvenli giriş için oyunu HTTPS üzerinden aç.')
  const key = await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits'])
  const uid = name.toLowerCase().replaceAll('i\u0307','i')
  const bits = await crypto.subtle.deriveBits({
    name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:encoder.encode('DraBornLand:v1:'+uid)
  }, key, 256)
  const proof = Array.from(new Uint8Array(bits),b=>b.toString(16).padStart(2,'0')).join('')
  return {name, proof}
}

// Each WebView or tab owns one connection. The factory is also used in protocol tests.
export function makeClient(base = endpoint, storage) {
  let token, socket, roomCode, serial = 0
  try {
    if (storage === undefined) storage = globalThis.localStorage
    token = storage?.getItem(storageKey)
  } catch {}
  const pending = new Map()

  function remember(value) {
    token = value
    try {
      if (value) storage?.setItem(storageKey,value)
      else storage?.removeItem(storageKey)
    } catch {} // Private browsing can restrict storage. Keep the session in memory.
  }

  async function request(action,body = {}) {
    const headers = {'Content-Type':'application/json'}
    if (token) headers.Authorization = 'Bearer '+token
    const controller = new AbortController()
    const timer = setTimeout(()=>controller.abort(),15000)
    let res, payload
    try {
      res = await fetch(base+'/v1/'+action, {
        method:'POST', headers, signal:controller.signal, body:JSON.stringify(body), redirect:'error'
      })
      payload = await res.json()
    } catch {
      throw Error('Sunucuya ulaşılamıyor. İnternet bağlantını kontrol et.')
    } finally { clearTimeout(timer) }
    if (!res.ok) {
      const error = Error(payload.error || 'İstek tamamlanamadı.')
      error.status = res.status
      throw error
    }
    return payload
  }

  async function auth(action,name,password) {
    const result = await request(action,await credentials(name,password))
    leave()
    remember(result.token)
    return {name:result.name}
  }

  function leave() {
    serial++
    pending.clear()
    const old = socket
    socket = null
    roomCode = null
    if (old) old.close()
  }

  async function join(code,onMessage) {
    leave()
    const id = serial
    const {ticket} = await request('join',{code:code.trim().toUpperCase()})
    if (serial !== id) throw Error('Giriş iptal edildi.')
    return new Promise((resolve,reject) => {
      const ws = new WebSocket(base.replace(/^http/,'ws')+'/ws',['land',ticket])
      socket = ws
      let ready = false
      const timer = setTimeout(()=>{
        ws.close()
        reject(Error('Dünyaya bağlanma zaman aşımına uğradı.'))
      },20000)
      ws.onclose = event => {
        clearTimeout(timer)
        if (!ready) reject(Error('Dünyaya bağlanılamadı. Lütfen tekrar dene.'))
        if (socket !== ws) return
        socket = null
        roomCode = null
        pending.clear()
        if (ready) onMessage('disconnect',event.reason || 'Sunucu bağlantısı kesildi.')
      }
      ws.onmessage = event => {
        if (socket !== ws || event.data === 'pong') return
        const [type,data,from] = JSON.parse(event.data)
        if (type === 'ready') {
          ready = true
          roomCode = data.code
          clearTimeout(timer)
          resolve(data)
          return
        }
        // Local edits are optimistic. Ignore older writes to the same voxel until ours is committed.
        if (type === 'ack') {
          const key = data.join(',')
          const left = pending.get(key)-1
          if (left > 0) pending.set(key,left)
          else pending.delete(key)
          return
        }
        if (type === 'block' && pending.has(data.slice(0,3).join(','))) return
        if (ready) onMessage(type,data,from)
      }
    })
  }

  function send(type,data) {
    if (socket?.readyState !== 1) return false
    if (socket.bufferedAmount > 131072 && (type === 'state' || type === 'snapshot')) return false
    if (type === 'block') {
      const key = data.slice(0,3).join(',')
      pending.set(key,(pending.get(key) || 0)+1)
    }
    socket.send(JSON.stringify([type,data]))
    return true
  }

  return {
    register:(name,password)=>auth('register',name,password),
    login:(name,password)=>auth('login',name,password),
    async restore() {
      if (!token) return null
      try { return await request('restore') } catch (error) {
        if (error.status !== 401) throw error
        remember(null)
        return null
      }
    },
    async logout() {
      leave()
      const done = token && request('logout')
      remember(null)
      await done
    },
    async closeAccount(name,password) {
      await request('close-account',await credentials(name,password))
      remember(null)
    },
    friends:()=>request('friends'),
    add:name=>request('add',{name}),
    accept:name=>request('accept',{name}),
    remove:name=>request('remove',{name}),
    rooms:()=>request('rooms'),
    create:async mode=>(await request('create',{mode})).code,
    saveProgress:(code,{p,position})=>!!roomCode && roomCode===code && send('progress',{p,position}),
    join,leave,send
  }
}

export const online = makeClient()
