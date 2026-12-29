import { chromium } from 'playwright-core'
import { Miniflare } from 'miniflare'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { mkdir } from 'node:fs/promises'
await mkdir('out', { recursive: true })
const sim = new Miniflare({
  modules: true,
  scriptPath: 'server/worker.js',
  durableObjects: { HALL: { className: 'RunnerHall', useSQLite: true } },
  compatibilityDate: '2026-06-01',
})
const api = (await sim.ready).origin
const vite = await createServer({
  server: { port: 5306, strictPort: true, host: '127.0.0.1' },
  define: { 'import.meta.env.VITE_API': JSON.stringify(api) },
  cacheDir: 'out/vite',
})
await vite.listen()
const browser = await chromium.launch({
  executablePath: process.env.BROWSER || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'],
})
const errors = []
async function player(name) {
  const p = await browser.newPage({ viewport: { width: 832, height: 410 }, hasTouch: true, isMobile: true })
  p.on('pageerror', (e) => errors.push(e.message))
  p.setDefaultTimeout(45000)
  await p.goto('http://127.0.0.1:5306/')
  await p.click('#account')
  await p.click('[data-action=register]')
  await p.fill('input[name=player]', name)
  await p.fill('input[name=password]', 'Runner-123456')
  await p.click('form button')
  await p.waitForFunction((n) => document.querySelector('#user').textContent === n, name)
  return p
}
try {
  const first = await player('Ada')
  const second = await player('Deniz')
  await first.click('[data-action=friends]')
  await first.fill('input[name=player]', 'Deniz')
  await first.click('[data-form=add] button')
  await first.waitForSelector('text=İstek gönderildi')
  await second.click('[data-action=friends]')
  await second.click('[data-action=accept]')
  await second.waitForSelector('text=Çevrimdışı')
  await first.click('[data-action=close]')
  await first.click('#play')
  await first.waitForSelector('#scene canvas')
  await second.click('#list [data-action=friends]')
  await second.click('[data-action=join]')
  await second.waitForFunction(() => document.querySelector('#count').textContent === '2')
  await first.waitForFunction(() => document.querySelector('#count').textContent === '2')
  await first.waitForSelector('#labels span:not([hidden])')
  await second.waitForSelector('#labels span:not([hidden])')
  await first.locator('#jump').tap()
  await first.locator('#dash').tap()
  await first.screenshot({ path: 'out/duo.jpg', quality: 88 })
  await second.click('#party')
  assert.match(await second.innerText('#panel'), /Ada/)
  assert.match(await second.innerText('#panel'), /Deniz/)
  await second.click('#panel [data-action=close]')
  await first.close()
  await second.waitForFunction(() => document.querySelector('#count').textContent === '1')
  await second.click('[data-action=pause]')
  await second.click('button[data-action=home]')
  await second.click('#account')
  await second.click('[data-action=logout]')
  await second.waitForSelector('text=Misafir')
  await second.click('#account')
  await second.fill('input[name=player]', 'Deniz')
  await second.fill('input[name=password]', 'Runner-123456')
  await second.click('form button')
  await second.waitForFunction(() => document.querySelector('#user').textContent === 'Deniz')
  assert.deepEqual(errors, [])
  console.log('İki dokunmatik tarayıcı, kayıt, arkadaş, katıl, takım ve oturum testi geçti.')
} finally {
  console.log(errors)
  await browser.close()
  await vite.close()
  await sim.dispose()
}
