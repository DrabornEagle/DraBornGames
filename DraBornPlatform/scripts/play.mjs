import { chromium } from 'playwright'
const browser = await chromium.launch({
  executablePath: process.env.CHROME || '/usr/bin/chromium',
  args: [
    '--no-sandbox',
    '--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist',
    '--use-gl=angle',
    '--use-angle=swiftshader'
  ]
})
const page = await browser.newPage({ viewport: { width: 960, height: 540 } })
page.on('pageerror', console.error)
page.on('console', (m) => {
  if (m.type() !== 'debug') console.log(m.type(), m.text().slice(0, 180))
})
page.on('websocket', (s) => s.on('socketerror', (e) => console.log('ws', e)))
await page.goto(process.env.URL || 'http://localhost:5173/')
await page.addStyleTag({
  content: '*{animation:none!important;backdrop-filter:none!important;filter:none!important}'
})
const click = async (a) =>
  page
    .locator('[data-act="' + a + '"]')
    .first()
    .click({ timeout: 6000 })
const shot = async (n, ms = 800) => {
  await page.waitForTimeout(ms)
  console.log(n, await page.title())
  await page.screenshot({ path: 'build/captures/' + n + '.png' })
}
await click('heroes')
await shot('fox', 1500)
await click('hero:1')
await shot('luna', 500)
await click('close')
await click('levels')
await shot('levels', 300)
await click('close')
await click('play')
await page.waitForSelector('#game', { state: 'visible', timeout: 15000 })
await page.waitForTimeout(1650)
await shot('game')
await page.keyboard.down('w')
await page.waitForTimeout(350)
await page.keyboard.press('Space')
await page.waitForTimeout(520)
await page.keyboard.up('w')
await shot('move')
await click('pause')
await click('home')
await page.setViewportSize({ width: 844, height: 390 })
await page.evaluate(() => {
  localStorage.dbpTouch = '1'
})
await click('play')
await page.waitForSelector('#game', { state: 'visible', timeout: 15000 })
await shot('touch', 1800)
await browser.close()
