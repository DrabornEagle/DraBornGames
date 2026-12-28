// Launcher'ın güncelleme sistemi
//  • Oyun içeriği (game.html) arka planda iner, yeniden başlatınca açılır.
//  • Uygulama kabuğu (APK) değiştiyse yeni APK iner ve Android kurulum ekranı açılır.
import { Asset } from 'expo-asset';
import { Directory, File, Paths } from 'expo-file-system';
import * as IntentLauncher from 'expo-intent-launcher';

import EMBEDDED from './assets/version.json';

const SOURCES = [
  'https://github.com/DrabornEagle/DraBornGames/raw/main/DraBornCraft/yayin/manifest.json',
  'https://www.draborneagle.com/DraBornGames/DraBornCraft/manifest.json',
];

const dir = new Directory(Paths.document, 'oyun');
const live = () => new File(dir, 'game.html');
const next = () => new File(dir, 'yeni.html');
const metaFile = () => new File(dir, 'meta.json');

const readMeta = () => {
  try {
    const f = metaFile();
    return f.exists ? JSON.parse(f.textSync()) : null;
  } catch {
    return null;
  }
};
const writeMeta = async m => {
  if (!dir.exists) dir.create({ intermediates: true });
  await metaFile().write(JSON.stringify(m));
};
const drop = () => {
  for (const f of [live(), next(), metaFile()]) {
    try {
      if (f.exists) f.delete();
    } catch {
      /* dosya kilitliyse sonraki açılışta silinir */
    }
  }
};

export let build = EMBEDDED.build;

// Açılışta hangi oyun paketi yüklenecek: indirilen daha yeniyse o, değilse gömülü olan
export async function loadGame() {
  const m = readMeta();
  if (m && m.build > EMBEDDED.build && m.shell <= EMBEDDED.androidCode && live().exists && (m.tries || 0) < 2) {
    try {
      const html = await live().text();
      if (html.length > 200000 && html.trimEnd().endsWith('</html>')) {
        await writeMeta({ ...m, tries: (m.tries || 0) + 1 }); // oyun açılınca sıfırlanır
        build = m.build;
        return html;
      }
    } catch {
      /* bozuk dosya: gömülü sürüme dön */
    }
  }
  if (m) drop();
  build = EMBEDDED.build;
  const a = Asset.fromModule(require('./assets/game.html'));
  await a.downloadAsync();
  return new File(a.localUri).text();
}

export async function gameStarted() {
  const m = readMeta();
  if (m?.tries) await writeMeta({ ...m, tries: 0 });
}

let found = null;

export async function check(send) {
  send({ s: 'check' });
  let man = null;
  for (const u of SOURCES) {
    try {
      const c = new AbortController();
      const t = setTimeout(() => c.abort(), 9000);
      const r = await fetch(`${u}?t=${Date.now()}`, { signal: c.signal, headers: { 'cache-control': 'no-cache' } });
      clearTimeout(t);
      if (r.ok) {
        man = await r.json();
        break;
      }
    } catch {
      /* sıradaki kaynağı dene */
    }
  }
  found = null;
  if (!man) return send({ s: 'none' });
  if (man.androidCode > EMBEDDED.androidCode && man.apk) found = { kind: 'apk', ver: man.version, ...man.apk };
  else if (man.build > build && man.shell <= EMBEDDED.androidCode && man.game) found = { kind: 'content', ver: man.version, build: man.build, shell: man.shell, ...man.game };
  if (!found) return send({ s: 'none' });
  send({ s: 'avail', ver: found.ver, size: found.size, kind: found.kind });
}

let busy = false;

export async function start(send) {
  if (busy) return;
  if (!found) return check(send);
  busy = true;
  const u = found;
  try {
    if (!dir.exists) dir.create({ intermediates: true });
    const out = u.kind === 'apk' ? new File(Paths.cache, `DraBornCraft-${u.ver}.apk`) : next();
    const ready = () => out.exists && out.size === u.size && (!u.md5 || out.md5 === u.md5);
    if (!ready()) {
      if (out.exists) out.delete();
      let last = 0;
      send({ s: 'progress', p: 0, kind: u.kind });
      await File.createDownloadTask(u.url, out, {
        onProgress: ({ bytesWritten }) => {
          const p = Math.min(1, bytesWritten / u.size);
          if (p - last > 0.01 || p === 1) {
            last = p;
            send({ s: 'progress', p, kind: u.kind });
          }
        },
      }).downloadAsync();
      if (!ready()) throw new Error('Dosya eksik indi');
    }
    if (u.kind === 'apk') {
      send({ s: 'install' });
      await IntentLauncher.startActivityAsync('android.intent.action.VIEW', {
        data: out.contentUri,
        type: 'application/vnd.android.package-archive',
        flags: 1, // dosyayı okuma izni
      });
    } else {
      if (live().exists) live().delete();
      await out.move(live());
      await writeMeta({ build: u.build, version: u.ver, shell: u.shell, tries: 0 });
      found = null;
      send({ s: 'done', ver: u.ver });
    }
  } catch (e) {
    console.warn('güncelleme', e);
    send({ s: 'err', msg: 'İndirme tamamlanamadı' });
  } finally {
    busy = false;
  }
}
