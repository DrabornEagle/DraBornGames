import { chromium } from 'playwright-core'
import { mkdir } from 'node:fs/promises'
await mkdir('out', { recursive: true })
const browser = await chromium.launch({
  executablePath: process.env.BROWSER || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
page.on('pageerror', (e) => console.log('ERROR', e))
page.on('console', (msg) => {
  if (msg.type() === 'error') console.log(msg.text().slice(0, 900))
})
const target = process.env.GAME || 'http://localhost:5173/'
const shot = async (name) => page.screenshot({ path: 'out/' + name + '.jpg', quality: 90 })
if (!process.env.LIVE) {
  await page.route('**.workers.dev/**', (route) =>
    route.fulfill({ status: 200, json: { ok: false }, headers: { 'access-control-allow-origin': '*' } }),
  )
}
await page.goto(target)
await page.waitForTimeout(900)
console.log(await page.title(), await page.locator('body').innerText())
await shot('menu')
await page.setViewportSize({ width: 390, height: 844 })
await shot('phone')
await page.setViewportSize({ width: 844, height: 390 })
await shot('land')
await page.setViewportSize({ width: 1200, height: 675 })
if (!process.env.SKIP) {
  await page.click('[data-action=characters]')
  await page.waitForTimeout(1000)
  await shot('hero')
  await page.click('[data-action=choose]')
  await page.click('#play')
  await page.waitForSelector('#scene canvas', { timeout: 12000 })
  await page.waitForTimeout(1100)
  await shot('game0')
  await page.keyboard.down('d')
  await page.waitForTimeout(510)
  await page.keyboard.press('Space')
  await page.waitForTimeout(440)
  await shot('running')
  await page.keyboard.up('d')
  await page.keyboard.press('Escape')
  await page.click('[data-action=home]')
  for (const n of (process.env.STAGES || '1,2,3,4,5,6,7,8').split(',')) {
    await page.evaluate(
      (n) =>
        localStorage.setItem(
          'dbr.progress.guest',
          JSON.stringify({ stage: Number(n), unlocked: 8, best: {} }),
        ),
      n,
    )
    await page.reload()
    await page.waitForTimeout(230)
    await page.click('#play')
    await page.waitForSelector('#scene canvas')
    await page.waitForTimeout(900)
    await shot('game' + n)
  }
}
await browser.close()
