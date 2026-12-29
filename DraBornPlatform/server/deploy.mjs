// For subsequent updates. Initial creation also needs the migration from metadata.json.
import { readFileSync } from 'node:fs'
const { CF_ACCOUNT_ID, CF_WORKERS_TOKEN } = process.env
if (!CF_ACCOUNT_ID || !CF_WORKERS_TOKEN) throw Error('Set CF_ACCOUNT_ID and CF_WORKERS_TOKEN')
const metadata = JSON.parse(readFileSync('server/metadata.json', 'utf8'))
if (!process.argv.includes('--initial')) delete metadata.migrations
const form = new FormData()
form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }))
form.append(
  'worker.js',
  new Blob([readFileSync('server/worker.js')], { type: 'application/javascript+module' }),
  'worker.js'
)
const path =
  'https://api.cloudflare.com/client/v4/accounts/' + CF_ACCOUNT_ID + '/workers/scripts/draborn-platform'
const headers = { Authorization: 'Bearer ' + CF_WORKERS_TOKEN }
async function send(url, options) {
  const res = await fetch(url, { headers, ...options })
  const data = await res.json()
  if (!data.success) throw Error(JSON.stringify(data.errors))
}
await send(path, { method: 'PUT', body: form })
if (process.argv.includes('--initial'))
  await send(path + '/subdomain', {
    method: 'POST',
    body: JSON.stringify({ enabled: true, previews_enabled: false }),
    headers: { ...headers, 'Content-Type': 'application/json' }
  })
console.log('Published draborn-platform')
