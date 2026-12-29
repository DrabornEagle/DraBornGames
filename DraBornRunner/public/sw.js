// Scope is restricted to the game. Commit a pointer only after the whole
// content-addressed bundle verifies, even when an earlier download failed.
const origin = new URL('./', self.location.href).href
const channel = 'https://raw.githubusercontent.com/DrabornEagle/DraBornRunner/client/'
const prefix = 'drabornrunner-v1-',
  activeKey = origin + '__current__'
const meta = () => caches.open(prefix + 'meta')
const types = {
  js: 'text/javascript',
  html: 'text/html; charset=utf-8',
  css: 'text/css',
  svg: 'image/svg+xml',
  png: 'image/png',
  webmanifest: 'application/manifest+json',
  mp3: 'audio/mpeg',
  woff2: 'font/woff2',
  json: 'application/json',
}
async function current() {
  const res = await (await meta()).match(activeKey)
  return res ? await res.json() : null
}
const digest = async (b) =>
  Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', b)), (n) =>
    n.toString(16).padStart(2, '0'),
  ).join('')
async function install(base) {
  const r = await fetch(base + 'manifest.json', { cache: 'no-store' })
  if (!r.ok) throw Error('manifest')
  const manifest = await r.json(),
    { build, files } = manifest,
    old = await current()
  if (!/^[a-f0-9]{20}$/.test(build) || !files['index.html'] || Object.keys(files).length > 180)
    throw Error('format')
  if (old?.build === build) return 'ok'
  const next = await caches.open(prefix + build)
  const previous = old && (await caches.open(prefix + old.build))
  const names = Object.keys(files)
  const save = async () => {
    while (names.length) {
      const file = names.shift()
      const mime = types[file.split('.').pop()]
      if (!mime || !/^([a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+$/.test(file) || file.includes('..'))
        throw Error('invalid')
      let asset
      if (old?.files[file]?.sha256 === files[file].sha256) asset = await previous.match(origin + file)
      if (!asset) asset = await fetch(base + file, { cache: 'no-store' })
      if (!asset.ok) throw Error('missing')
      const b = await asset.arrayBuffer()
      if (b.byteLength !== files[file].size || (await digest(b)) !== files[file].sha256)
        throw Error('integrity')
      await next.put(
        origin + file,
        new Response(b, {
          headers: {
            'Content-Type': mime,
            'Content-Length': b.byteLength,
            'X-Content-Type-Options': 'nosniff',
          },
        }),
      )
    }
  }
  await Promise.all(Array.from({ length: 4 }, save))
  await (await meta()).put(activeKey, new Response(JSON.stringify(manifest)))
  for (const k of await caches.keys())
    if (k.startsWith(prefix) && k !== prefix + 'meta' && k !== prefix + build && k !== prefix + old?.build)
      await caches.delete(k)
  return 'ready'
}
self.addEventListener('install', (e) =>
  e.waitUntil(
    (async () => {
      if (!(await current())) await install(origin)
      await self.skipWaiting()
    })(),
  ),
)
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
let updating
self.addEventListener('message', (e) => {
  if (e.data?.action !== 'check') return
  updating ??= install(channel)
    .catch(() => 'error')
    .finally(() => (updating = null))
  e.waitUntil(updating.then((msg) => e.ports[0]?.postMessage(msg)))
})
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || !url.href.startsWith(origin)) return
  const name = url.pathname.slice(new URL(origin).pathname.length) || 'index.html'
  e.respondWith(
    (async () => {
      const info = await current()
      if (!info || !Object.hasOwn(info.files, name)) return fetch(e.request)
      const asset = await (await caches.open(prefix + info.build)).match(origin + name)
      if (!asset) return fetch(e.request)
      const range = e.request.headers.get('Range')?.match(/^bytes=(\d+)-(\d*)$/)
      if (!range) return asset
      const b = await asset.arrayBuffer(),
        start = Number(range[1]),
        end = Math.min(Number(range[2] || b.byteLength - 1), b.byteLength - 1)
      if (start > end) return new Response(null, { status: 416 })
      return new Response(b.slice(start, end + 1), {
        status: 206,
        headers: {
          'Content-Range': 'bytes ' + start + '-' + end + '/' + b.byteLength,
          'Content-Length': end - start + 1,
          'Content-Type': asset.headers.get('Content-Type'),
          'Accept-Ranges': 'bytes',
        },
      })
    })(),
  )
})
