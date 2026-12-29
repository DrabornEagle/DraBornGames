# DraBorn Runner geliştirme rehberi

## Telefondan bir bölüm değiştir

1. GitHub’da [src/worlds.js](../src/worlds.js) dosyasını aç. Tarayıcıdaki kalem simgesiyle düzenleyebilirsin. `worlds` kamera ve görünüm sınırlarını, `makeWorld` platformları tanımlar.
2. Bir parkur sırasındaki değerler **x, yükseklik, derinlik, genişlik, zemin derinliği, tür** sırasındadır. `save` bayrak, `spike` diken, `saw` testere, `lift` asansör, `drift` kayan zemin, `break` kırılan zemin ve `exit` geçittir.
3. `main` dalına kaydet. [Oyun güncellemesi](https://github.com/DrabornEagle/DraBornRunner/actions/workflows/client.yml) testleri çalıştırır. Başarılı bir derleme, oyun paketini `client` dalına ekler. Bir parkurun mesafesini değiştirdiğinde [rota testindeki](../tests/physics.test.mjs) hareketleri de gözden geçir.
4. İnternet bağlantısıyla başlatıcıyı aç. Web tarafında **Ayarlar → Güncellemeleri denetle** ile kontrolü tekrarlayabilirsin. GitHub önbelleği birkaç dakika sürebilir.

Web sitesi ilk açılış dosyalarını [DrabornEagle_Web/DraBornRunner](https://github.com/DrabornEagle/DrabornEagle_Web/tree/main/DraBornGames/DraBornRunner) klasöründen sunar. Service Worker yalnızca oyun yolunu yönetir. İstemci GitHub'dan manifesti alır, değişen dosyaları indirir, boyut ve SHA-256 doğrulamasından sonra yeni paketi seçer. Yarım indirmelerde önceki paket korunur. Android içeriği sonraki açılışta uygular.

Başlatıcının kendisi veya `public/sw.js` değişirse, `dist/` içeriğini web deposunun yalnızca `DraBornRunner/` yolunda yeniden yayımla. Android Java kodu değiştiğinde sürüm kodunu yükselt, aynı anahtarla yeniden imzala ve GitHub Releases üzerinden `DraBornRunner.apk` adıyla paylaş. Kurulumu kullanıcı onaylar. Sunucu değişiklikleri ayrı dağıtılır.

## Yerel kurulum

Node.js 24 ile proje kökünde çalıştır.

```sh
npm ci
npm test
npm run dev
```

Geliştirme sunucusunda istemci varsayılan olarak canlı Worker’a bağlanır. Yalıtılmış iki tarayıcı ve geçici yerel veritabanıyla test etmek için Chromium yüklü bir bilgisayarda `node scripts/check-browser.mjs` çalıştır. Gerekirse `BROWSER` değişkeniyle Chromium yolunu ver. Üretim paketini test etmek için `npm run build`, ardından `npm run serve -- --port 4190` çalıştır. Başka bir terminalde `node scripts/check-cache.mjs` çevrimdışı modu denetler. `node scripts/live.mjs` beş geçici misafirle canlı odayı doğrular.

## Android paketi

JDK 21, Android SDK Platform 35 ve Build Tools 35.0.0 kullan. SDK yolunu `ANDROID_HOME` değişkeninde belirt. İmzalama anahtarını ve parolasını proje dizininin dışında tut. Parola dosyası tek satırdır. Anahtar takma adı `drabornrunner`.

```sh
export DBR_KEYSTORE="$HOME/secure/DraBornRunner-v01.jks"
export DBR_PASSWORD_FILE="$HOME/secure/DraBornRunner-parola.txt"
npm run build
npm run android
node scripts/check-apk.mjs
```

Çıktı `out/DraBornRunner.apk`. Sertifika SHA-256 parmak izi `a08cb3c4e618e1aab8488d8ca3829798a635a04164f0440d5b3c2e10f4f76f5c`. Başka anahtarla imzalanan paket kurulu uygulamanın üzerine güncelleme olarak yüklenemez. İlk sürümün [yayın iş akışı](../.github/workflows/release.yml) önceden imzalanmış APK’yı ve web arşivini sabit bir revizyondan alır. GitHub’da özel anahtar bulunmaz.

## Çevrimiçi hizmet

Hizmet adresi `https://drabornrunner.draborneagle.workers.dev`. Sağlık uç noktası `/health`. Sunucu [server/worker.js](../server/worker.js) içinde. Küçük oyuncu grupları için tek SQLite Durable Object kullanır. Oda sınırı beş oyuncudur. Bağlantılar tek kullanımlık biletle açılır. Ev sahibi bölüm değiştirir. Oyuncular hareketleri ve altın mühürleri paylaşır. Kontrol noktaları, kovalamacanın mesafesi, normal kristaller ve kırılan platformlar oyuncuya özeldir.

Sunucu kodu değiştiğinde yetkili ortamda `CF_ACCOUNT_ID` ve Worker dağıtma yetkisine sahip `CF_API_TOKEN` ile `node server/deploy.mjs` çalıştır. `--init` yalnızca boş hesaptaki ilk SQLite sınıfı kurulumu içindir. Hesaplar arası taşıma yapılırsa sunucu adresini `VITE_API` ile ayarla. Bölüm veya mühür sayısı değişirse Worker’daki doğrulama sınırlarını da güncelle. Free plan kullanım sınırları için [Cloudflare](https://developers.cloudflare.com/durable-objects/platform/pricing/) sayfasını incele.
