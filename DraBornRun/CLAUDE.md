# DraBornRun

Boyut ve çizim stili değiştiren çevrimiçi platform oyunu. Web ve Android. TypeScript, three.js, Vite.

## Oturum kuralı

Oturum başında DEVAM.md dosyasını oku. Her iş bitince DEVAM.md'yi güncelle ve commit et.

## Yapı

- `src/game/`: fizik (`sim.ts`), görünüm, test botu; bölümler `levels/`
- `src/render/`: stiller, bölgeler, gökyüzü, post-process
- `src/forge/`: kahraman, boss ve dekor modellerini üreten motor
- `src/ui/`, `src/net/`, `src/audio/`: Launcher, menü ve HUD; çevrimiçi; müzik
- `server/`: Cloudflare Worker ve Durable Objects
- `android/`: WebView uygulaması ve yama güncelleyici (Java)
- `dist/`, `apk/`: yayınlanan çıktılar; Launcher ve web buradan çeker
- `tools/`: sürüm, görsel ve klip araçları; `docs/GELISTIRME.md`: ayrıntılı kılavuz

## Komutlar

```bash
npm ci
npm run dev
npm run typecheck
npm test
npm run build                       # dist/ ve version.json
node tools/version.mjs --check      # dist/ güncel mi
gradle -p android testSiteDebugUnitTest testPlayDebugUnitTest
gradle -p android assembleSiteRelease   # siteden kurulan APK
gradle -p android bundlePlayRelease     # Google Play AAB (docs/GOOGLE-PLAY.md)
node tools/release.mjs              # apk/ klasörü ve README bağlantısı
```

## Kurallar

- `dist/` ve `apk/` içini elle düzenleme, komutlarla üret.
- Varsayılan dala giden her yapı oyunculara ulaşır. Önce testleri geçir; test atlama ya da kapatma.
- Test botunun bitiremediği bölüm yayınlanmaz.
- `android/` değişirse `versionCode` artır. Yama notunu `yama-notlari.json` dosyasının başına yaz.
- Oyun metinleri Türkçe. Yeni dekor bütün stil ve kalitelerde kurulabilmeli.
- `*.jks`, `keystore.properties` ve sırları commit etme.
