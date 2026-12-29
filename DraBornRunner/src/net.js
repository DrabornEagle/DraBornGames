const base = import.meta.env.VITE_API || 'https://drabornrunner.draborneagle.workers.dev'
export const auth = JSON.parse(localStorage.getItem('dbr.session') || '{}')
export async function api(path, data = {}) {
  const abort = new AbortController(),
    id = setTimeout(() => abort.abort(), 7500)
  try {
    const res = await fetch(base + '/' + path, {
      method: 'POST',
      body: JSON.stringify(data),
      signal: abort.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(auth.token ? { Authorization: 'Bearer ' + auth.token } : {}),
      },
    })
    const v = await res.json()
    if (res.status === 401 && auth.token) setAuth({})
    if (!res.ok) throw Error(v.error || 'Sunucu yanıt vermiyor.')
    return v
  } catch (e) {
    if (e instanceof TypeError || e.name === 'AbortError' || e instanceof SyntaxError)
      throw Error('Sunucuya ulaşılamadı.')
    throw e
  } finally {
    clearTimeout(id)
  }
}
export async function health() {
  try {
    return (await (await fetch(base + '/health', { cache: 'no-store' })).json()).ok
  } catch {
    return false
  }
}
export function setAuth(value) {
  delete auth.token
  delete auth.name
  Object.assign(auth, value)
  localStorage.setItem('dbr.session', JSON.stringify(auth))
}
export async function sign(path, name, password) {
  if (!/^[a-zA-Z0-9_]{3,18}$/.test(name)) throw Error('Ad için 3–18 Latin harfi, rakam veya _ kullan.')
  if (password.length < 8) throw Error('Parolan en az 8 karakter olmalı.')
  const enc = new TextEncoder()
  const material = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, [
    'deriveBits',
  ])
  const derived = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: enc.encode('DBR:v1:' + name.toLowerCase()),
      iterations: 600000,
      hash: 'SHA-256',
    },
    material,
    256,
  )
  const proof = [...new Uint8Array(derived)].map((n) => n.toString(16).padStart(2, '0')).join('')
  setAuth(await api(path, { name, proof }))
}
export async function connect(args, message, closed) {
  const { ticket } = await api('ticket', args)
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(base.replace(/^http/, 'ws') + '/play', ['dbr1', ticket])
    let ready = false
    const timer = setTimeout(() => ws.close(), 8000)
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data)
      if (m.t === 'hello') {
        ready = true
        clearTimeout(timer)
        resolve({ ws, ...m })
      } else message(m)
    }
    ws.onclose = () => {
      clearTimeout(timer)
      if (!ready) reject(Error('Bağlantı kurulamadı. Açık başka bir oyun varsa kapat.'))
      else closed(ws)
    }
  })
}
