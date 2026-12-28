import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
try {
  const p = await b.newPage({ viewport: { width: 1432, height: 805 } })
  p.on('pageerror', (e) => console.log(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') console.log(m.text().slice(0, 185))
  })
  const root = process.env.GAME_URL || 'https://www.draborneagle.com/DraBornVerse/'
  await p.goto(root)
  const rev = await p.evaluate(async () => {
    let r = await fetch(
      'https://raw.githubusercontent.com/DrabornEagle/DraBornVerse/client/client.json?m=' +
        Math.floor(Date.now() / 60000),
    )
    return (await r.json()).build
  })
  console.log('Released build', rev)
  await p.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready
    reg.active.postMessage('update')
  })
  for (let i = 0; i < 80; i++) {
    await p.waitForTimeout(1000)
    const current = await p
      .evaluate(async () => (await caches.match(new URL('active', location.href)))?.text())
      .catch(() => null)
    if (current === rev) break
    if (i === 79) throw new Error('No completed release')
  }
  await p.waitForTimeout(1500)
  console.log('Service Worker cached the verified client')
  await p.context().setOffline(true)
  await p.reload({ waitUntil: 'domcontentloaded' })
  await p.waitForSelector('#home .lucide-swords', { timeout: 5000 })
  assert.equal(await p.evaluate(async () => (await (await fetch('./version.json')).json()).build), rev)
  console.log('Offline launch verified')
  await p.locator('[data-act="update"]').click()
  const retry = p.getByRole('button', { name: 'Yeniden dene' })
  await retry.waitFor({ state: 'visible' })
  await p.context().setOffline(false)
  await retry.click()
  await p.getByText('Oyun güncel', { exact: true }).waitFor({ timeout: 10000 })
  console.log('Manual update check and recovery verified')
} finally {
  await b.close()
}
