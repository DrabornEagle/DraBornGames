import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
fs.mkdirSync('out', { recursive: true })
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
const p = await b.newPage({ viewport: { width: 890, height: 415 }, isMobile: true, hasTouch: true })
const errors = []
p.on('pageerror', (e) => {
  errors.push(e.message)
  console.error('page', e)
})
p.on('console', (m) => {
  if (m.type() === 'error') console.log(m.text().slice(0, 180))
})
const click = async (act) => {
  await p
    .locator('[data-act="' + act + '"]:visible')
    .first()
    .tap({ timeout: 15000 })
}
const shot = async (n) => {
  await p.waitForTimeout(850)
  await p.screenshot({ path: 'out/' + n + '.jpg', quality: 90 })
}
try {
  await p.goto(process.env.GAME_URL || 'http://localhost:5173/DraBornVerse/', {
    waitUntil: 'domcontentloaded',
  })
  await click('settings')
  await p.locator('#fov').fill('88')
  assert.equal(await p.locator('#angle').textContent(), '88°')
  await p.reload({ waitUntil: 'domcontentloaded' })
  await click('settings')
  assert.equal(await p.locator('#fov').inputValue(), '88')
  await p.locator('#fov').fill('69')
  await click('close')
  await click('start')
  await click('fun')
  await click('solo')
  await p.waitForSelector('#stage canvas', { timeout: 20000 })
  await p.waitForTimeout(4500)
  assert.equal(await p.locator('.actions button svg').count(), 4)
  await shot('touch')
  await click('flight')
  await p.locator('.descend').waitFor({ state: 'visible' })
  await p.keyboard.down('Space')
  await p.waitForFunction(() => parseInt(document.querySelector('#info').textContent.split('•')[1]) >= 38)
  await p.keyboard.up('Space')
  await shot('flight')
  await p.keyboard.down('Shift')
  await p.waitForFunction(() => parseInt(document.querySelector('#info').textContent.split('•')[1]) < 30)
  await p.keyboard.up('Shift')
  await p.keyboard.press('g')
  await p.locator('.descend').waitFor({ state: 'hidden' })
  await click('craft')
  await click('recipe:11')
  await p.locator('[data-act="make:11"]').waitFor({ state: 'visible' })
  await click('make:11')
  await click('inventory')
  await p.locator('[data-act="block:11"].sel').waitFor({ state: 'visible' })
  await click('block:11')
  await click('menu')
  await click('summons')
  await click('call:3')
  await p.waitForFunction(() => document.querySelector('#boss').textContent.includes('Dişay'))
  await shot('night')
  await click('menu')
  await click('summons')
  await click('call:2')
  await shot('void')
  await click('menu')
  await click('exit')
  await click('start')
  await click('wild')
  await click('solo')
  await p.waitForSelector('#stage canvas', { timeout: 20000 })
  assert.equal(await p.locator('#flight').isVisible(), false)
  await p.waitForFunction(() => document.querySelector('#info').textContent.includes('Güvenli'))
  await p.keyboard.down('w')
  await p.waitForSelector('#talk:visible', { timeout: 18000 })
  await p.keyboard.up('w')
  await click('interact')
  await shot('task')
  await click('quest:0')
  await click('menu')
  await click('exit')
  const file = JSON.parse(await p.evaluate(() => localStorage.getItem('dv:world:localfalse')))
  assert.equal(file.d.quest[0], 1)
  console.log(
    'FOV, flight, base, two bosses, touch controls, movement, NPC, quest and saving passed.',
    errors,
  )
  assert.deepEqual(errors, [])
} finally {
  await b.close()
}
