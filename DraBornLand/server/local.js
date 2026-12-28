import { Miniflare, convertV4MiniflareOptions } from 'miniflare'
import metadata from './metadata.json' with {type: 'json'}

export function runtime(port = 0) {
  return new Miniflare(convertV4MiniflareOptions({
    workers:[{name:'drabornland',
    scriptPath: new URL('worker.js',import.meta.url).pathname,
    modules: true,
    compatibilityDate: metadata.compatibility_date,
    durableObjects:{LAND:{className:'Land',useSQLite:true}}}],
    host:'127.0.0.1',
    port
  }))
}

if (import.meta.main) {
  const mf = runtime(Number(process.env.PORT || 8787))
  console.log('DraBornLand v0.1',String(await mf.ready))
  process.on('SIGINT',async () => { await mf.dispose(); process.exit() })
}
