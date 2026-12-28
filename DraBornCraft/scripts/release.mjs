// Yayın paketi hazırlar. yayin/ = Launcher'ın güncelleme kaynağı (repoya yüklenir), release/web = site klasörü
//   node scripts/release.mjs            oyun + web klasörü + manifest (APK'yı app/scripts/apk.sh üretir)
import crypto from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { build } from '../game/build.mjs';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), out = path.join(root, 'yayin'), web = path.join(root, 'release/web'), ver = JSON.parse(fs.readFileSync(path.join(root, 'version.json'), 'utf8'));
await build(); fs.mkdirSync(web, { recursive: true }); fs.mkdirSync(out, { recursive: true }); fs.copyFileSync(path.join(root, 'game/dist/index.html'), path.join(out, 'game.html')); fs.copyFileSync(path.join(root, 'game/dist/index.html'), path.join(web, 'index.html'));
const base = 'https://github.com/DrabornEagle/DraBornGames/raw/main/DraBornCraft/yayin/', info = f => { const p = path.join(out, f); if (!fs.existsSync(p)) return undefined; const b = fs.readFileSync(p); return { url: base + f, size: b.length, md5: crypto.createHash('md5').update(b).digest('hex') }; };
// shell: bu oyun paketinin çalışması için gereken en düşük Android sürüm kodu
const man = { version: ver.version, build: ver.build, androidCode: ver.androidCode, shell: ver.shell || 1, game: info('game.html'), apk: info('DraBornCraft.apk') };
// Kabuk sürümü artıp APK yenilenmediyse telefonlar eski APK'yı tekrar tekrar indirirdi
const old = fs.existsSync(path.join(out, 'manifest.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'manifest.json'), 'utf8')) : null;
if (old?.apk && man.androidCode > old.androidCode && man.apk?.md5 === old.apk.md5) { console.error('HATA: androidCode arttı ama APK aynı. Önce app/scripts/apk.sh çalıştır.'); process.exit(1); }
for (const p of [path.join(out, 'manifest.json'), path.join(web, 'manifest.json')]) fs.writeFileSync(p, JSON.stringify(man, null, 2) + '\n');
fs.writeFileSync(path.join(web, 'version.json'), JSON.stringify({ version: ver.version, build: ver.build }) + '\n');
fs.writeFileSync(path.join(web, 'app.webmanifest'), JSON.stringify({ name: 'DraBornCraft', short_name: 'DraBornCraft', lang: 'tr', start_url: './', scope: './', display: 'fullscreen', orientation: 'landscape', background_color: '#07090f', theme_color: '#0a0d16', icons: [192, 512].map(s => ({ src: `icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })) }, null, 2) + '\n');
for (const f of fs.readdirSync(path.join(root, 'game/art'))) fs.copyFileSync(path.join(root, 'game/art', f), path.join(web, f));
console.log(JSON.stringify(man, null, 1));
