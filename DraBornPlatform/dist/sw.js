// Atomic content updates. The only publisher is the game repository's main branch.
const HERE = self.registration.scope
const REMOTE = 'https://raw.githubusercontent.com/DrabornEagle/DraBornPlatform/main/dist/'
const PREFIX = 'dbp-v1-'
const TYPES = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript',
  css: 'text/css',
  png: 'image/png',
  webp: 'image/webp',
  mp3: 'audio/mpeg',
  woff2: 'font/woff2',
  webmanifest: 'application/manifest+json',
  txt: 'text/plain',
  json: 'application/json'
}
const pointer = HERE + '__dbp_current'
const key = async () => (await (await caches.open('dbp-index')).match(pointer))?.text()
async function get(url) {
  const ctl = new AbortController(),
    timer = setTimeout(() => ctl.abort(), 15000)
  try {
    const res = await fetch(url, { cache: 'no-store', signal: ctl.signal, credentials: 'omit' })
    if (!res.ok) throw new Error('Download failed')
    return await res.arrayBuffer()
  } finally {
    clearTimeout(timer)
  }
}
async function install(from) {
  const bytes = await get(from + 'version.json?ts=' + Math.floor(Date.now() / 60000))
  const manifest = JSON.parse(new TextDecoder().decode(bytes))
  if (
    !/^[a-f0-9]{16}$/.test(manifest.build) ||
    !manifest.files?.['index.html'] ||
    Object.keys(manifest.files).length > 100
  )
    throw Error('Invalid release')
  const name = PREFIX + manifest.build
  const old = await key()
  if (old === name) return false
  const next = await caches.open(name)
  for (const [file, expected] of Object.entries(manifest.files)) {
    const type = TYPES[file.split('.').pop()]
    if (!type || !/^[\w./-]+$/.test(file) || file.includes('..') || file.startsWith('/') || file === 'sw.js')
      continue
    const uri = HERE + file
    const cached = (await next.match(uri)) || (old && (await (await caches.open(old)).match(uri)))
    if (cached?.headers.get('X-Game-Hash') === expected) {
      await next.put(uri, cached)
      continue
    }
    const content = await get(from + file + '?v=' + manifest.build)
    const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', content)), (v) =>
      v.toString(16).padStart(2, '0')
    ).join('')
    if (hash !== expected) throw Error('Incomplete update')
    await next.put(uri, new Response(content, { headers: { 'Content-Type': type, 'X-Game-Hash': hash } }))
  }
  await next.put(HERE + 'version.json', new Response(bytes, { headers: { 'Content-Type': TYPES.json } }))
  await (await caches.open('dbp-index')).put(pointer, new Response(name))
  for (const c of await caches.keys())
    if (c.startsWith(PREFIX) && c !== name && c !== old) await caches.delete(c)
  return true
}
self.addEventListener('install', (event) =>
  event.waitUntil(
    (async () => {
      if (!(await key())) await install(HERE)
      await self.skipWaiting()
    })()
  )
)
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))
let updating
self.addEventListener('message', (event) => {
  if (!event.data?.check) return
  const manual = event.data.manual
  updating ??= install(REMOTE).finally(() => (updating = null))
  event.waitUntil(
    updating
      .then((updated) => event.source?.postMessage({ updated, manual }))
      .catch(() => event.source?.postMessage({ manual, error: true }))
  )
})
self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET' || !request.url.startsWith(HERE)) return
  event.respondWith(
    (async () => {
      const path = request.url.split('?')[0]
      const url = path === HERE ? HERE + 'index.html' : path
      const current = await key()
      const hit = current && (await (await caches.open(current)).match(url))
      if (hit) return hit
      return (await caches.match(url)) || fetch(request)
    })()
  )
})
