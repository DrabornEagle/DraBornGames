// Termux • no install step, no desktop toolchain.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain',
}
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost'),
      file = url.pathname.replace(/^\/(DraBornWorld\/?)?/, '') || 'index.html'
    if (!/^[a-zA-Z0-9._-]+$/.test(file) || !types[extname(file)]) throw Error()
    const buf = await readFile(new URL('../web/' + file, import.meta.url))
    res.writeHead(200, { 'Content-Type': types[extname(file)], 'Cache-Control': 'no-cache' })
    res.end(buf)
  } catch {
    res.writeHead(404)
    res.end('404')
  }
}).listen(8080, '127.0.0.1', () => console.log('DraBornWorld  •  http://127.0.0.1:8080/'))
