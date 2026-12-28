import { load, save, toast } from './ui.js'
const apiURL = import.meta.env?.VITE_REALM || 'https://drabornverse.draborneagle.workers.dev'
export let auth = load('account', null)
export function account(v) {
  auth = v
  save('account', v)
}
export async function api(path, data = {}) {
  const controller = new AbortController(),
    timer = setTimeout(() => controller.abort(), 9500)
  try {
    let r = await fetch(apiURL + '/' + path, {
      method: 'POST',
      body: JSON.stringify({ ...auth, ...data }),
      signal: controller.signal,
    })
    const b = await r.json()
    if (b.error) throw Error(b.error)
    return b
  } catch (e) {
    if (e.name === 'AbortError' || e instanceof TypeError || e instanceof SyntaxError)
      throw Error('Sunucuya ulaşılamadı. Bağlantını kontrol et.')
    throw e
  } finally {
    clearTimeout(timer)
  }
}
export async function healthy() {
  try {
    return (
      (
        await (
          await fetch(apiURL + '/health', { cache: 'no-store', signal: AbortSignal.timeout(6500) })
        ).json()
      ).capacity === 5
    )
  } catch {
    return false
  }
}
export async function join(fun, target) {
  const { id, ticket, data } = await api('play', { fun, target })
  const ws = new WebSocket(apiURL.replace(/^http/, 'ws') + '/live?name=' + auth.name + '&ticket=' + ticket)
  const peer = {
    ws,
    id,
    data,
    name: auth.name,
    users: [],
    queue: [],
    send(m) {
      if (ws.readyState === 1 && ws.bufferedAmount < 65536) ws.send(JSON.stringify(m))
    },
    quit() {
      ws.onclose = null
      ws.close()
    },
  }
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      peer.quit()
      reject(Error('Dünya yanıt vermedi.'))
    }, 14000)
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data)
      if (m.t === 'init') {
        clearTimeout(timer)
        peer.init = m
        resolve(peer)
      } else if (m.t === 'roster') peer.users = m.users
      else if (peer.ondata) peer.ondata(m)
      else peer.queue.push(m)
    }
    ws.onclose = () => {
      clearTimeout(timer)
      if (peer.init) {
        peer.lost = true
        peer.onlost?.()
      } else reject(Error('Dünya dolu veya hesap bu dünyaya zaten bağlı.'))
    }
  })
}
