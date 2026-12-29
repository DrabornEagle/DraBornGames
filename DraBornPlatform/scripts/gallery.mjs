import { chromium } from 'playwright'
import { levels } from '../src/levels.js'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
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
const page = await browser.newPage({ viewport: { width: 840, height: 480 } })
const errors = []
page.on('pageerror', (e) => {
  errors.push(e)
  console.error(e)
})
mkdirSync('build/gallery', { recursive: true })
try {
  await page.route('**/src/game.js*', async (r) => {
    const res = await r.fetch()
    const source = (await res.text()).replace(
      'const { path, p } = state',
      'window.sim=state;const { path, p } = state'
    )
    await r.fulfill({ response: res, body: source })
  })
  await page.route('**/@vite/client', (r) => r.continue())
  await page.goto('http://localhost:5173/')
  await page.addStyleTag({
    content:
      '*{animation:none!important;backdrop-filter:none!important}#hud{display:none}#toast{display:none}'
  })
  await page.evaluate(() => {
    localStorage.dbpQuality = 'high'
  })
  for (let level = Number(process.env.START || 0); level < levels.length; level++) {
    await page.evaluate(async (level) => {
      window.playing?.dispose()
      const { createGame } = await import('/src/game.js')
      document.querySelector('#world').hidden = false
      document.querySelector('#launcher').hidden = true
      window.playing = createGame({ level, skin: level % 4, trail: 0, finish() {}, toast() {} })
      if (!window.sim) throw Error('Missing simulation')
    }, level)
    await page.waitForTimeout(480)
    await page.screenshot({ path: 'build/gallery/level-' + level + '.png' })
    if (levels[level].boss) {
      await page.evaluate((i) => {
        const g = window.sim
        g.checkpoint = g.path[i]
        g.respawn()
        g.cinema = 120
        g.night = 1
      }, levels[level].chase)
      await page.waitForTimeout(500)
      await page.screenshot({ path: 'build/gallery/boss-' + level + '.png' })
    }
    console.log('Captured', levels[level].name)
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
