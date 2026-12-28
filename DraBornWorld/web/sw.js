const cacheName = 'dbw-games-0.1-2'
const files = [
  './',
  'index.html',
  'main.js',
  'style.css',
  'view.js',
  'play.js',
  'actors.js',
  'icons.js',
  'tiles.js',
  'world.js',
  'rules.js',
  'three.core.min.js',
  'three.module.min.js',
  'mark.svg',
  'icon.png',
  'ext.woff2',
  'logo.woff2',
  'text.woff2',
  'valley.webp',
  'app.webmanifest',
]
self.addEventListener('install', (e) =>
  e.waitUntil(
    caches
      .open(cacheName)
      .then((c) => c.addAll(files))
      .then(() => self.skipWaiting()),
  ),
)
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith('dbw-') && k !== cacheName).map((k) => caches.delete(k)),
        ),
      )
      .then(() => clients.claim()),
  ),
)
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (
    e.request.method !== 'GET' ||
    url.origin !== location.origin ||
    !url.pathname.startsWith(new URL(self.registration.scope).pathname)
  )
    return
  e.respondWith(
    caches.open(cacheName).then(async (cache) => {
      const saved = await cache.match(e.request, { ignoreSearch: true })
      if (saved) return saved
      return fetch(e.request)
    }),
  )
})
