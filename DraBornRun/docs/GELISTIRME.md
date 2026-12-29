# Geliştirme ve sürüm çıkarma

## Oyunu değiştirince ne olur

1. Değişikliği varsayılan dala gönder.
2. `Yapı ve test` akışı tipleri ve testleri koşar. `dist/` eskiyse oyunu kurup geri yazar.
3. Telefondaki Launcher bir sonraki açılışta `dist/version.json` dosyasındaki yapı numarasını görür, yalnız değişen dosyaları indirir, özetlerini doğrular ve oyunu yeniler. APK değişmez.
4. Web sitesi (`www.draborneagle.com/DraBornGames/DraBornRun`) saatte bir aynı `dist/` klasörünü kopyalar.

Yama notları `yama-notlari.json` dosyasının ilk kaydından okunur ve Launcher'da görünür.

## Yeni APK ne zaman gerekir

Yalnız `android/` klasörü değişince. O zaman:

1. `android/app/build.gradle` içinde `versionCode` değerini bir artır, `versionName` değerini güncelle.
2. `package.json` sürümünü ve `yama-notlari.json` dosyasını güncelle.
3. `v0.2` gibi bir etiket gönder. `Android sürümü` akışı imzalı APK'yı üretir, `apk/` klasörüne yazar ve bir Release açar.

Akışın imza atabilmesi için depo ayarlarında iki sır gerekir (Settings, Secrets and variables, Actions):

| Ad | Değer |
|---|---|
| `KEYSTORE_BASE64` | `base64 -w0 drabornrun.jks` çıktısı |
| `KEYSTORE_PASSWORD` | `keystore.properties` içindeki şifre |

Anahtar dosyası (`drabornrun.jks`) depoya konmaz. Kaybolursa mevcut kurulumların üstüne güncelleme kurulamaz, güvenli bir yerde sakla.

### Elle derlemek

```bash
npm ci && npm run build
# android/keystore.properties: storeFile, storePassword, keyAlias=drabornrun, keyPassword
gradle -p android testSiteDebugUnitTest testPlayDebugUnitTest assembleSiteRelease
node tools/release.mjs     # apk/ altına APK ve apk.json, README'ye yeni bağlantı
```

Sonra `apk/` klasörünü ve README'yi gönder. Launcher yeni APK'yı `apk/apk.json` dosyasından öğrenir; `versionCode` telefondakinden büyükse indirip kurmayı önerir.

### İki Android kanalı

| Kanal | Çıktı | Kendini günceller mi | İmza ayarı |
|---|---|---|---|
| `site` | APK, `assembleSiteRelease` | Evet, yeni APK'yı `apk/` klasöründen kurar | `android/keystore.properties` |
| `play` | AAB, `bundlePlayRelease` | Hayır, uygulamayı yalnız Google Play günceller | `android/play-keystore.properties` |

İki kanal da oyun dosyası yamalarını (JavaScript, görsel, ses) `dist/` klasöründen alır. `play` paketinde APK kurma izni ve kodu yoktur; `PlayKuralTest` bunu denetler. Mağaza adımları: [GOOGLE-PLAY.md](GOOGLE-PLAY.md).

## Sunucu

`server/worker.js` tek bir Cloudflare Worker'dır: hesaplar, arkadaşlar, sıralama (`Hub`) ve odalar (`Room`) SQLite Durable Object içinde durur. Ücretsiz plana sığar.

```bash
npx wrangler dev -c server/wrangler.jsonc
node tests/server.e2e.mjs http://127.0.0.1:8787    # 44 kontrol
npx wrangler deploy -c server/wrangler.jsonc
```

Şifreler PBKDF2 ile özetlenir. E-posta tutulmaz, sohbet yerine hazır sözler vardır.

### Bildirimler

Oyuncu bildirimleri `Hub` içindeki `rep` tablosuna yazılır, 180 gün sonra silinir. Sunucuya ulaşılamazsa oyun bildirimi e-postayla göndermeyi önerir.

Okumak için Cloudflare panelinde Durable Objects altındaki Data Studio'yu aç, `Hub` nesnesini seç:

```sql
SELECT * FROM rep ORDER BY at DESC LIMIT 50;
```

Google Play bildirimlere makul sürede bakılmasını ister; haftada bir kontrol et. Uygunsuz bir takma ad ya da davranış görürsen hesabı aynı ekrandan kapat, önce tablonun yapısına `server/worker.js` içinden bak.

## Bölüm yazmak

Bölümler `src/game/levels/index.ts` içinde kısa bir dille tarif edilir. `npm test` test botunu her bölümde koşturur; bot bitiremiyorsa bölüm yayına çıkmaz.

```ts
const b = new LB(); b.seg('Küplerin Sabahı', 'blocky', 'meadow', 'back', { frame: 12 });
```

İkinci, üçüncü ve dördüncü değerler:

- `dim`: `back`, `front`, `side`, `cine`, `iso`, `top`, `tower`
- `style`: `src/render/styles.ts` içindeki 17 stilden biri
- `biome`: `src/render/biomes.ts` içindeki bölgeler

## Araçlar

| Komut | İş |
|---|---|
| `node tools/ui.mjs çıktı.png 844x390@t ...` | arayüz ekran görüntüleri |
| `node tools/film.mjs ad bolum <id> <x> <sn>` | README klipleri; oyunu bot oynar |
| `node tools/bake.mjs && python3 tools/bake.py` | logo, kahraman ve boss görselleri |
| `python3 tools/icons.py` | uygulama simgeleri ve kapak |
| `python3 tools/readme.py` | README'deki hareketli SVG'ler |
