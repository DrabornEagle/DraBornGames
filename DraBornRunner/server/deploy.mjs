import { readFile } from 'node:fs/promises'
const { CF_ACCOUNT_ID, CF_API_TOKEN } = process.env
if (!CF_ACCOUNT_ID || !CF_API_TOKEN) throw Error('CF_ACCOUNT_ID ve CF_API_TOKEN gerekli')
const url =
  'https://api.cloudflare.com/client/v4/accounts/' + CF_ACCOUNT_ID + '/workers/scripts/drabornrunner'
const metadata = JSON.parse(await readFile('server/config.json', 'utf8'))
if (process.argv.includes('--init'))
  metadata.migrations = { new_tag: 'v1', steps: [{ new_sqlite_classes: ['RunnerHall'] }] }
const data = new FormData()
data.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }))
data.append(
  'worker.js',
  new Blob([await readFile('server/worker.js')], { type: 'application/javascript+module' }),
  'worker.js',
)
const headers = { Authorization: 'Bearer ' + CF_API_TOKEN }
const result = await fetch(url, { method: 'PUT', headers, body: data })
if (!result.ok) throw Error(await result.text())
if (metadata.migrations) {
  const sub = await fetch(url + '/subdomain', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ enabled: true }),
  })
  if (!sub.ok) throw Error(await sub.text())
}
console.log('Worker yayımlandı.')
