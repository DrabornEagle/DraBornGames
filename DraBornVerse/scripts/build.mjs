import { build } from 'vite'
import { writeFileSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { execSync } from 'node:child_process'
const rev = process.env.GITHUB_SHA || execSync('git rev-parse HEAD').toString().trim()
await build({ define: { __BUILD_ID__: JSON.stringify(rev) } })
const version = { version: '0.1.1', code: 1, androidCode: 2, build: rev }
writeFileSync('dist/version.json', JSON.stringify(version))
const files = {}
for (const name of readdirSync('dist', { recursive: true }).sort()) {
  const path = 'dist/' + name
  if (!statSync(path).isFile() || name === 'sw.js') continue
  files[name] = createHash('sha256').update(readFileSync(path)).digest('hex')
}
writeFileSync('dist/client.json', JSON.stringify({ ...version, files }, null, 2))
