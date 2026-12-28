// Cache a complete, hash-checked release before switching any player over.
const root = self.registration.scope
const source = 'https://raw.githubusercontent.com/DrabornEagle/DraBornVerse/client/'
const prefix = 'drabornverse-'
const meta = () => caches.open(prefix + 'meta')
const localVersion = async () => (await (await meta()).match(root + 'active'))?.text()
const check = async () => {
  const response = await fetch(source + 'client.json?m=' + Math.floor(Date.now() / 60000), {
    cache: 'no-store',
  })
  if (!response.ok) return
  const release = await response.json(),
    active = await localVersion()
  const rev = release.build
  if (!/^[a-f0-9]{40}$/.test(rev) || !release.files?.['index.html']) return
  if (active === rev) return true
  const local = await caches.open(prefix + rev)
  const old = active ? await caches.open(prefix + active) : null
  const types = {
    html: 'text/html; charset=UTF-8',
    webmanifest: 'application/manifest+json',
    js: 'text/javascript; charset=UTF-8',
    css: 'text/css',
    mp3: 'audio/mpeg',
    woff2: 'font/woff2',
    webp: 'image/webp',
    png: 'image/png',
    svg: 'image/svg+xml',
    json: 'application/json',
  }
  for (let [path, hash] of Object.entries(release.files)) {
    if (!/^[a-z0-9_.\/-]+$/i.test(path) || path.includes('..') || path.startsWith('/')) return
    const prev = await old?.match(root + path)
    if (prev?.headers.get('X-DV-Hash') === hash) {
      await local.put(root + path, prev)
      continue
    }
    const r = await fetch(source + path + '?v=' + rev, { cache: 'no-store' })
    if (!r.ok) return
    const bytes = await r.arrayBuffer()
    const sum = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), (v) =>
      v.toString(16).padStart(2, '0'),
    ).join('')
    if (sum !== hash) return
    await local.put(
      root + path,
      new Response(bytes, {
        headers: {
          'Content-Type': types[path.split('.').pop()] || 'application/octet-stream',
          'X-DV-Hash': sum,
        },
      }),
    )
  }
  await (await meta()).put(root + 'active', new Response(rev))
  for (const k of await caches.keys())
    if (k.startsWith(prefix) && ![prefix + rev, prefix + active, prefix + 'meta'].includes(k))
      await caches.delete(k)
  for (let c of await self.clients.matchAll()) c.postMessage({ ready: rev })
  return true
}
let checking
self.onmessage = (event) => {
  if (!['manual', 'update'].includes(event.data)) return
  checking ??= check()
    .catch(() => {})
    .finally(() => (checking = null))
  event.waitUntil(checking.then((ok) => event.ports[0]?.postMessage(ok ? 'ready' : 'failed')))
}
self.oninstall = () => self.skipWaiting()
self.onactivate = (event) => event.waitUntil(self.clients.claim())
self.onfetch = (e) => {
  const req = e.request
  if (!req.url.startsWith(root) || req.method !== 'GET') return
  e.respondWith(
    (async () => {
      const current = await localVersion()
      if (current) {
        const url = req.url.split('?')[0]
        const key = url === root ? root + 'index.html' : url
        const r = await (await caches.open(prefix + current)).match(key)
        if (r) return r
        if (url.startsWith(root + 'assets/')) {
          const prev = await caches.match(key)
          if (prev) return prev
        }
      }
      return fetch(req)
    })(),
  )
}
