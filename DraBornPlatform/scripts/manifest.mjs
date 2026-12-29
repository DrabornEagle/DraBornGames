import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
const hash = (s) => createHash('sha256').update(s).digest('hex')
const files = {}
for (const name of readdirSync('dist', { recursive: true, withFileTypes: true })) {
  if (name.isFile() && name.name !== 'version.json') {
    const file = (name.parentPath + '/' + name.name).replace(/^dist\//, '')
    files[file] = hash(readFileSync('dist/' + file))
  }
}
const build = hash(JSON.stringify(files)).slice(0, 16)
writeFileSync('dist/version.json', JSON.stringify({ version: '0.2', code: 2, build, files }, null, 2) + '\n')
console.log('DraBorn Platform', build)
