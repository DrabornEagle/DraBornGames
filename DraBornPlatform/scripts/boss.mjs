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
await page.route('**/src/game.js*', async (route) => {
  const res = await route.fetch()
  await route.fulfill({
    response: res,
    body: (await res.text()).replace(
      'const { path, p } = state',
      'window.sim=state;const { path, p } = state'
    )
  })
})
await page.evaluate(() => {
  localStorage.dbpQuality = 'high'
})
await click('play')
await page.waitForSelector('#game', { state: 'visible', timeout: 15000 })
await shot('vista', 1700)
await click('pause')
await click('home')
for (const [level, chase] of [
  [2, 7],
  [4, 9],
  [1, 0],
  [3, 0],
  [5, 0]
]) {
  await page.evaluate(async (level) => {
    localStorage.setItem('dbp.v1.!guest', JSON.stringify({ level }))
  }, level)
  await page.reload()
  await page.addStyleTag({
    content: '*{animation:none!important;backdrop-filter:none!important;filter:none!important}'
  })
  await click('play')
  await page.waitForSelector('#game', { state: 'visible', timeout: 15000 })
  if (!chase) {
    await shot('world' + level, 1050)
    await click('pause')
    await click('home')
    continue
  }
  await page.evaluate((i) => {
    const g = window.sim
    g.checkpoint = g.path[i]
    g.respawn()
    g.cinema = 20
    g.night = 1
  }, chase)
  await shot('boss' + level, 1200)
  await page.evaluate(() => {
    window.sim.cinema = 0
    document.querySelector('#hint').style.opacity = '0'
  })
  await shot('run' + level, 1100)
  await click('pause')
  await click('home')
}
await browser.close()
