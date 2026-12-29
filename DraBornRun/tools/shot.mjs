// Geliştirme: sayfayı ekran görüntüsüne al.  node tools/shot.mjs <url> <out> [w] [h] [waitMs]
import { createRequire } from 'node:module'; const require = createRequire('/opt/node-tools/'); let pw; try { pw = require('playwright'); } catch { pw = createRequire(import.meta.url)('playwright'); }
const [, , url, out, w = 1280, h = 720, wait = 500, js = ''] = process.argv;
const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage({ viewport: { width: +w, height: +h } });
p.on('console', m => { const t = m.text(); if (!/DevTools|GPU stall|vite\]/.test(t)) console.log('[' + m.type() + ']', t.slice(0, 1800)); }); p.on('pageerror', e => console.log('ERR', e.message, (e.stack || '').split('\n').slice(0, 4).join(' ')));
await p.goto(url, { timeout: 60000 }); await p.waitForFunction(() => window.READY, null, { timeout: 120000 }).catch(() => console.log('READY yok')); if (js) await p.evaluate(js); await p.waitForTimeout(+wait); await p.screenshot({ path: out }); await b.close();
