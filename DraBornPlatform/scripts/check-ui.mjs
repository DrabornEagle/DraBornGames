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
const page = await browser.newPage()
page.on('pageerror', console.error)
page.on('console', (m) => {
  if (m.type() === 'error') console.log(m.text())
})
await page.goto(process.env.URL || 'http://localhost:5173/')
await page.waitForTimeout(1600)
for (const [w, h] of [
  [1440, 900],
  [390, 844],
  [844, 390]
]) {
  await page.setViewportSize({ width: w, height: h })
  await page.waitForTimeout(220)
  await page.screenshot({ path: 'build/captures/m' + w + '.png' })
}
await browser.close()
