// esbuild tabanlı tek dosya paketleyici (Termux'ta da çalışır)
import * as esbuild from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url)), root = path.join(dir, '..'), dist = process.env.OUT || path.join(dir, 'dist'); const serve = process.argv.includes('--serve'), dev = serve || process.argv.includes('--dev');
const font = (p, w, sub) => { const f = path.join(root, `node_modules/@fontsource/${p}/files/${p}-${sub}-${w}-normal.woff2`); return `url(data:font/woff2;base64,${fs.readFileSync(f).toString('base64')}) format('woff2')`; };
const LE = 'U+0100-02BA,U+1E00-1E9F,U+20A0-20C0', fonts = () => [['grenze-gotisch', 'Baslik', 700], ['barlow-semi-condensed', 'Metin', 500], ['barlow-semi-condensed', 'Metin', 700]].map(([p, n, w]) => `@font-face{font-family:'${n}';font-weight:${w};font-display:block;src:${font(p, w, 'latin')}}@font-face{font-family:'${n}';font-weight:${w};font-display:block;src:${font(p, w, 'latin-ext')};unicode-range:${LE}}`).join('');
export async function build() {
  const ver = JSON.parse(fs.readFileSync(path.join(root, 'version.json'), 'utf8')), o = { bundle: true, minify: !dev, format: 'iife', target: 'es2021', write: false, legalComments: 'none', charset: 'utf8', loader: { '.txt': 'text' } };
  const w = await esbuild.build({ ...o, entryPoints: [path.join(dir, 'src/worker.js')] });
  const m = await esbuild.build({ ...o, entryPoints: [path.join(dir, process.env.ENTRY || 'src/main.js')], define: { __VER__: JSON.stringify(ver), __API__: JSON.stringify(process.env.API || ver.api) }, plugins: [{ name: 'worker', setup(b) { b.onResolve({ filter: /^worker:code$/ }, () => ({ path: 'code', namespace: 'wk' })); b.onLoad({ filter: /.*/, namespace: 'wk' }, () => ({ contents: 'export default ' + JSON.stringify(w.outputFiles[0].text), loader: 'js' })); } }] });
  const css = (await esbuild.transform(fonts() + fs.readFileSync(path.join(dir, 'src/style.css'), 'utf8'), { loader: 'css', minify: !dev })).code;
  const js = m.outputFiles[0].text.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--'); const html = fs.readFileSync(path.join(dir, 'src/index.html'), 'utf8').replace('/*CSS*/', () => css).replace('/*JS*/', () => js).replaceAll('%VER%', ver.version);
  fs.mkdirSync(dist, { recursive: true }); fs.writeFileSync(path.join(dist, 'index.html'), html); return html.length;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const n = await build(); console.log('game/dist/index.html', (n / 1024).toFixed(0) + ' KB');
  if (serve) { const port = +(process.env.PORT || 8080); http.createServer(async (q, r) => { const u = q.url.split('?')[0]; try { if (u === '/' || u.endsWith('.html')) { await build(); r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(fs.readFileSync(path.join(dist, 'index.html'))); } else { const f = path.join(dir, 'public', path.normalize(u)); r.end(fs.readFileSync(f)); } } catch (e) { r.statusCode = u === '/' ? 500 : 404; r.end(String(e.message)); } }).listen(port, () => console.log('http://localhost:' + port)); }
}
