import { Miniflare } from 'miniflare'
export function local() {
  return new Miniflare({
    modules: true,
    scriptPath: 'server/worker.js',
    compatibilityDate: '2026-01-15',
    durableObjects: {
      PEOPLE: { className: 'Identity', useSQLite: true },
      WORLDS: { className: 'Realm', useSQLite: true },
    },
  })
}
if (process.argv[1].endsWith('local.mjs')) console.log(String(await local().ready))
