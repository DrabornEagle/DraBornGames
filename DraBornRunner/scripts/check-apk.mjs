import { execFileSync } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
const apk = 'out/DraBornRunner.apk'
const entries = execFileSync('unzip', ['-Z1', apk], { encoding: 'utf8' }).trim().split('\n')
assert.ok(entries.includes('classes.dex'))
assert.ok(!entries.some((f) => /\.(jks|pem|dat|keystore|java|env)$/.test(f)))
const file = (path) => execFileSync('unzip', ['-p', apk, 'assets/' + path], { maxBuffer: 16000000 })
const manifest = JSON.parse(file('manifest.json'))
assert.deepEqual(manifest, JSON.parse(await readFile('dist/manifest.json')))
for (const [f, info] of Object.entries(manifest.files)) {
  const b = file(f)
  assert.equal(b.length, info.size)
  assert.equal(createHash('sha256').update(b).digest('hex'), info.sha256)
}
console.log('Verified all bundled assets', manifest.build, Object.keys(manifest.files).length)
