// Run against "npm run dev". Exercise actual browser pointer capture with CDP touch events.
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
mkdirSync('build/captures', { recursive: true })
const browser = await chromium.launch({
  executablePath: process.env.CHROME || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader']
})
const errors = []
try {
  for (const [width, height] of [
    [844, 390],
    [390, 844],
    [640, 320]
  ]) {
    const page = await browser.newPage({ isMobile: true, hasTouch: true, viewport: { width, height } })
    page.on('pageerror', (e) => errors.push(e))
    await page.addInitScript(() =>
      localStorage.setItem('dbp.v1.!guest', JSON.stringify({ level: 4, best: { 0: 18.01 } }))
    )
    await page.goto('http://localhost:5173/')
    await page.addStyleTag({
      content: '*{animation:none!important;backdrop-filter:none!important;transition:none!important}'
    })
    await page.tap('#destination')
    assert.equal(await page.locator('.level.chosen').getAttribute('data-act'), 'level:4')
    await page.tap('[data-act="chapter:1"]')
    assert.equal(await page.locator('.level.chosen').getAttribute('data-act'), 'level:6')
    assert.equal(await page.locator('.level:disabled').count(), 5)
    await page.waitForTimeout(240)
    await page.screenshot({ path: 'build/captures/expedition-' + width + '.png' })
    await page.tap('[data-act="level:6"]')
    assert.match(await page.locator('#level-label').textContent(), /Fener Limanı/)
    await page.evaluate(async () => {
      document.querySelector('#world').hidden = false
      document.querySelector('#world').classList.add('touch')
      document.querySelector('#launcher').hidden = true
      window.control = (await import('/src/controls.js')).controls(
        new AbortController().signal,
        () => false,
        () => {}
      )
    })
    const cdp = await page.context().newCDPSession(page)
    const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints })
    const read = () => page.evaluate(() => window.control.read())
    const idle = { x: 0, s: 0, jump: false, held: false }
    for (const [x, y] of [
      [width - 5, 5],
      [width * 0.55, height * 0.18],
      [width * 0.51, height - 15],
      [width * 0.96, height * 0.53],
      [width * 0.9, height * 0.79]
    ]) {
      await page.touchscreen.tap(x, y)
      assert.deepEqual(await read(), { ...idle, jump: true }, 'tap ' + x + ',' + y)
      assert.deepEqual(await read(), idle)
    }
    for (const [x, y] of [
      [10, height * 0.52],
      [width * 0.44, height * 0.37],
      [width * 0.21, height - 14]
    ]) {
      const left = { x, y, id: 1 },
        right = { x: width * 0.67, y: height * 0.37, id: 2 }
      await touch('touchStart', [left])
      const rect = await page.locator('#stick').boundingBox()
      assert.ok(
        Math.abs(rect.x + rect.width / 2 - left.x) < 1 && Math.abs(rect.y + rect.height / 2 - left.y) < 1
      )
      left.y -= 36
      await touch('touchMove', [left])
      await page.waitForFunction(() => document.querySelector('#stick div').style.transform.includes('-'))
      await touch('touchStart', [left, right])
      assert.deepEqual(await read(), { x: 0, s: 1, jump: true, held: true })
      right.x = width * 0.24
      await touch('touchMove', [left, right])
      assert.deepEqual(await read(), { x: 0, s: 1, jump: false, held: true })
      await touch('touchEnd', [right])
      assert.deepEqual(await read(), { ...idle, s: 1 })
      left.x = width * 0.66
      await touch('touchMove', [left])
      await page.waitForTimeout(65)
      const v = await read()
      assert.ok(v.x > 0.7 && !v.jump && !v.held, JSON.stringify(v))
      await touch('touchEnd', [])
      assert.deepEqual(await read(), idle)
    }
    const pt = { x: width * 0.32, y: height * 0.6, id: 1 }
    await touch('touchStart', [pt])
    await touch('touchStart', [pt, { x: width * 0.68, y: height * 0.6, id: 2 }])
    await touch('touchEnd', [pt])
    assert.deepEqual(await read(), { ...idle, held: true, jump: true })
    await touch('touchCancel', [])
    assert.deepEqual(await read(), idle)
    await page.evaluate(() =>
      document.querySelector('[data-act="pause"]').addEventListener('click', () => (window.paused = true))
    )
    await page.tap('[data-act="pause"]')
    assert.deepEqual(await read(), idle)
    assert.equal(await page.evaluate(() => window.paused), true)
    console.log(
      width +
        '×' +
        height +
        ' passed: old save, chapters, left/right zones, crossing, multi-touch, cancel, pause'
    )
    await page.close()
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
