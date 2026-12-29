import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
const browser = await chromium.launch({
  executablePath: process.env.BROWSER || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
const url = process.env.GAME || 'http://localhost:4190/'
const local = JSON.parse(await readFile('dist/manifest.json', 'utf8'))
try {
  const page = await browser.newPage({ viewport: { width: 1000, height: 560 } })
  page.on('pageerror', (e) => console.log('Hata', e.message))
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 40000 })
  const result = await page.evaluate(async () => {
    const n = await caches.keys(),
      name = n.find((n) => n.startsWith('drabornrunner') && n.endsWith('meta'))
    const k = await caches.open(name),
      r = await (await k.match(new URL('./__current__', location.href))).json()
    const active = await caches.open('drabornrunner-v1-' + r.build)
    const range = await fetch('./dawn.mp3', { headers: { Range: 'bytes=4-31' } })
    return [r.build, (await active.keys()).length, range.status, (await range.arrayBuffer()).byteLength]
  })
  console.log('Browser cache and audio range', result)
  assert.deepEqual(result, [local.build, Object.keys(local.files).length, 206, 28])
  await page.waitForTimeout(1000)
  await page.context().setOffline(true)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForSelector('#play')
  await page.click('#play')
  await page.waitForSelector('#scene canvas')
  await page.waitForTimeout(500)
  console.log('Offline scene loaded', await page.textContent('#stageName'))
} finally {
  await browser.close()
}
