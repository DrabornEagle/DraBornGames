import { readFile, writeFile, readdir } from 'node:fs/promises'
import { createHash } from 'node:crypto'
const hash = (b) => createHash('sha256').update(b).digest('hex')
const all = await readdir('dist', { recursive: true, withFileTypes: true })
const files = {}
for (const f of all.filter((v) => v.isFile())) {
  const name = (f.parentPath + '/' + f.name).replace(/^dist\//, '')
  if (name === 'sw.js' || name === 'manifest.json') continue
  const b = await readFile('dist/' + name)
  files[name] = { sha256: hash(b), size: b.length }
}
const version = JSON.parse(await readFile('package.json')).version.replace(/\.0$/, '')
const nativeCode = Number(
  (await readFile('android/AndroidManifest.xml', 'utf8')).match(/versionCode="(\d+)"/)[1],
)
const build = hash(JSON.stringify(files)).slice(0, 20)
const manifest = { build, version, nativeCode, files }
await writeFile('dist/manifest.json', JSON.stringify(manifest, null, 2))
console.log('Oyun paketi', build, Object.keys(files).length, 'dosya')
