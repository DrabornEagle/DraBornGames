import fs from 'node:fs'
fs.mkdirSync('out', { recursive: true })
import { chromium } from '@playwright/test'
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
const p = await b.newPage({ viewport: { width: 1400, height: 820 } })
p.on('pageerror', (e) => console.error('PAGE', e))
p.on('console', (msg) => {
  if (msg.type() !== 'debug') console.log(msg.type(), msg.text().slice(0, 900))
})
await p.goto('http://localhost:5173/DraBornVerse/')
const snap = async (n) => {
  await p.waitForTimeout(500)
  await p.screenshot({ path: './out/' + n + '.jpg', quality: 91 })
}
const click = async (a) =>
  p
    .locator('[data-act="' + a + '"]:visible')
    .first()
    .click({ timeout: 6000 })
if (!process.argv[2]) {
  await p.waitForTimeout(1000)
  await snap('home')
  await click('character')
  await p.waitForTimeout(1500)
  await snap('character')
  await click('close')
  await p.setViewportSize({ width: 393, height: 846 })
  await snap('phone')
  await p.setViewportSize({ width: 842, height: 390 })
  await snap('landscape')
} else {
  await click('start')
  await click('fun')
  await click('solo')
  await p.waitForTimeout(3800)
  await snap('game')
  await p.keyboard.press('m')
  await snap('map')
  await p.keyboard.press('Escape')
  await p.keyboard.press('c')
  await snap('craft')
  await p.keyboard.press('Escape')
  await p.keyboard.press('Escape')
  await snap('pause')
}
await b.close()
