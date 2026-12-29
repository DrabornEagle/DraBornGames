import { chromium } from 'playwright-core'
const browser = await chromium.launch({
  executablePath: process.env.BROWSER || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage()
  page.on('console', (msg) => {
    if (msg.type() === 'error') console.log(msg.text().slice(0, 250))
  })
  await page.goto(process.env.GAME || 'http://localhost:4190/', { waitUntil: 'domcontentloaded' })
  const result = await page.evaluate(async () => {
    const base = 'https://drabornrunner.draborneagle.workers.dev'
    const connect = async (code) => {
      const res = await fetch(base + '/ticket', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, character: 1 }),
      })
      const val = await res.json()
      if (!res.ok) return val.error
      const ws = new WebSocket(base.replace('https', 'wss') + '/play', ['dbr1', val.ticket])
      return new Promise((ok, bad) => {
        const timer = setTimeout(() => bad(Error('timeout')), 12000)
        ws.onmessage = (e) => {
          const msg = JSON.parse(e.data)
          if (msg.t === 'hello') {
            clearTimeout(timer)
            ok({ ws, ...msg })
          }
        }
        ws.onerror = () => bad(Error('socket'))
      })
    }
    const results = [await connect()]
    try {
      const room = results[0].room
      if (!room) throw Error('No room')
      for (let i = 1; i < 5; i++) results.push(await connect(room))
      const denied = await connect(room)
      const delivery = new Promise((ok, bad) => {
        setTimeout(() => bad(Error('no relay')), 3500)
        results[4].ws.onmessage = (e) => {
          const m = JSON.parse(e.data)
          if (m.t === 'p') ok(m.p)
        }
      })
      results[0].ws.send(JSON.stringify({ t: 'p', p: [1, 0, 2, 0, 1, 0] }))
      return { players: results.filter((m) => m.room === room).length, denied, relayed: await delivery }
    } finally {
      for (const r of results) r.ws?.close()
    }
  })
  console.log(result)
  if (result.players !== 5 || !result.denied.includes('dolu') || result.relayed[2] !== 2)
    throw Error('room check')
} finally {
  await browser.close()
}
