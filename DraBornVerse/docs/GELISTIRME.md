# DraBornVerse geliştirici rehberi

## Telefondan çalışma

1. GitHub mobil tarayıcısında [kaynak depoyu](https://github.com/DrabornEagle/DraBornVerse) aç. Küçük düzenlemeler için GitHub dosya düzenleyicisini kullan. Birden çok dosyayı düzenlemek için [github.dev](https://github.dev/DrabornEagle/DraBornVerse) kullanılabilir.
2. `src/content.js` içinden sınıfları, silahları ve tarifleri düzenle. `src/world.js` araziyi, mağaraları ve görevleri üretir. Görsel parçalar `src/models.js` ve `src/terrain.js` içindedir.
3. Değişikliği ayrı dalda dene. Hazır olduğunda `main` dalına birleştir. İstemci kaynakları değişince [DraBornVerse client](https://github.com/DrabornEagle/DraBornVerse/actions/workflows/client.yml) otomatik test ve derleme yapar. Elle çalıştırmak için aynı sayfada **Run workflow** seçeneği bulunur.
4. Başarılı çalıştırma, paket dosyalarını `client` dalına gönderir. Başlatıcıların tanıdığı yayın bu daldır. Yeni bir APK gerekmiyorsa yeniden imzalama gerekmez.

## Güncellemeler

| Konum | Rolü |
| --- | --- |
| [main](https://github.com/DrabornEagle/DraBornVerse/tree/main) | Kaynak kodu, Android kabuğu ve otomatik testler |
| [client](https://github.com/DrabornEagle/DraBornVerse/tree/client) | İstemci, sürüm bilgisi ve her dosyanın SHA-256 özeti |
| [packages](https://github.com/DrabornEagle/DraBornVerse/tree/packages) | İmzalı APK, özet ve sertifika doğrulamalı yayın işi |
| [DrabornEagle_Web/DraBornVerse](https://github.com/DrabornEagle/DrabornEagle_Web/tree/main/DraBornVerse) | Yeni ziyaretçinin aldığı ilk sürüm ve Service Worker |
| [GitHub Releases](https://github.com/DrabornEagle/DraBornVerse/releases) | Oyuncuların indireceği sürümler |

Web, açılışta ve launcher açıkken on dakikada bir kontrol eder. Android açılışta kontrol eder ve indirdiği sürümü sonraki açılışta kullanır. GitHub önbellekleri farklı zamanlarda yenilenebilir. Bir dosya sürüm listesiyle uyuşmuyorsa o paket etkinleştirilmez. Bir sonraki denetimde tekrar denenir. Sağlama özeti, indirilen dosyaların GitHub’daki listeyle tutarlılığını denetler. Depoya yazma yetkisini ve iş akışlarını korumak gerekir.

Elle denetim için launcher’daki **Güncellemeleri denetle** düğmesini kullan. Web’de `public/sw.js` doğrulama bittiğinde yanıt verir. Android v0.1.1 sürümünde aynı işlemi `ClientStore.update()` yapar. Eski Android v0.1 kabuğu oyun dosyalarını açılışta alabilir. Elle indirme desteği için yeni APK’yı kur. `client.json` içindeki `code` alanı gereken en düşük Android kabuk sürümüdür. `androidCode` dağıtılan APK’nın sürüm kodudur.

Web sitesinin ilk yükleme dosyalarını yenilemek için son `dist/` içeriğini web deposunda yalnızca `DraBornVerse/` içine aktar. Özellikle `sw.js` değiştiğinde bunu yap. Web deposunun kendi Pages iş akışı yayını üstlenir. Cloudflare sunucu değişiklikleri ayrı dağıtılır.

## Yerel geliştirme

Node.js 24 ve npm ile depo kökünde çalış.

```sh
npm ci
npm test
npm run dev
```

Tarayıcıda <http://localhost:5173/DraBornVerse/> açılır. Varsayılan çevrim içi hedef canlı sunucudur. İzole bir oyun sunucusu için ilk terminalde `npm run local` çalıştır. İkinci terminalde çıktıda yazan adresi sonundaki eğik çizgi olmadan `VITE_REALM` değişkenine ver.

```sh
VITE_REALM=http://127.0.0.1:8787 npm run dev
```

Port örnektir. Miniflare her çalıştırmada boş bir port seçer. Yerel test verileri oturum sonrasında silinir.

| Komut | Kontrol |
| --- | --- |
| `npm test` | Beş yuva, arkadaşlık onayı, oda sahibi değişimi, bloklar, tokluk ve ilerleme altyapısı, gece ve yerçekimi |
| `npm run test:play` | Çalışan geliştirme sunucusunda dokunmatik üretim, boss çağırma, NPC ve kayıt |
| `npm run test:update` | Çalışan üretim sitesinde güncelleme önbelleği ve bağlantısız açılış |
| `npm run build` | Web ve Android için ortak `dist/` dizini |
| `npm run icon` | SVG armadan web ve Android simgelerini üretir |

Tarayıcı kontrolleri Chromium kullanır. Konumu `CHROMIUM`, test adresini `GAME_URL` ile değiştirebilirsin. Bir kaynak arşivinden derlerken Git geçmişi yoksa `GITHUB_SHA` değişkenine ilgili 40 haneli kaynak commit kimliğini ver.

## Android paketi

**v0.1.1 (2)** · `com.draborneagle.verse` · min SDK 26 · hedef SDK 35. JDK 21, Android Platform 35, Build Tools 35.0.0 ve zip kullanılır. Derlenmiş web uygulaması APK içinde de bulunduğu için ilk açılışta çevrim dışı oynanabilir.

```sh
export JAVA_HOME=/path/to/jdk-21
export ANDROID_HOME=/path/to/android-sdk
export VERSE_KEYSTORE=/private/DraBornVerse-v01.p12
export VERSE_PASSWORD_FILE=/private/keystore-password.txt
npm run build
npm run apk
```

Özel anahtar **PKCS12** biçiminde, takma adı `drabornverse`. Anahtarı ve parolayı depodan ayrı tut. Yedeklerini şifreli olarak koru. Uygulamayı güncellemek için aynı imza anahtarını kullan. Anahtar belirtilmezse çıktı `out/android/unsigned.apk` olur. Bu dosya doğrudan kurulamaz.

Mobil tarayıcıdan [Android APK](https://github.com/DrabornEagle/DraBornVerse/actions/workflows/android.yml) iş akışı elle başlatılabilir. Varsayılan çıktı imzasızdır. Yalnızca sahibi GitHub Actions sırlarını yapılandırdığında `VERSE_KEYSTORE_BASE64` ve `VERSE_KEYSTORE_PASSWORD` kullanılarak imzalı çıktı üretilir. Sırlar bu depoya dahil edilmedi.

Yeni Android yayınında `android/AndroidManifest.xml` içindeki `versionCode` değerini artır. Sürüm ve dosya adlarını `scripts/build.mjs`, `android/build.sh`, Android güncelleyicisi ve yayın işlerinde eşleştir. Android paket kurulumu kullanıcının onayına tabidir.

## Çevrim içi mimari

- Sunucu adresi <https://drabornverse.draborneagle.workers.dev/health>. Cloudflare Worker ile SQLite destekli Durable Objects kullanılır. Supabase bağlantısı yoktur.
- `Identity` oyuncu adını, rastgele giriş anahtarının özetini, arkadaş onaylarını, son odayı ve iki modun ayrı karakter kayıtlarını yönetir. Asıl anahtar cihazda saklanır. Ortak bir cihazı bırakmadan önce çıkış yap.
- `Realm` her dünya için beş WebSocket bağlantısı kabul eder. Odaya giriş tek kullanımlık, 30 saniyelik biletle yapılır. Blok değişiklikleri kalıcıdır. İlk bağlı oyuncu yaratıkları simüle eder. Ayrıldığında sıradaki oyuncu görevi devralır.
- `src/sim.js` içindeki `encounters` her oyuncuya en fazla bir düşman atar. Yaratığın yedinci sayısal alanı `targetSeat`, hedefin oda listesindeki birden başlayan sırasıdır. Sıfır, hedef olmadığını gösterir. Tüm oyuncuların v0.1.1 veya daha yeni sürüm kullanması önerilir. `src/world.js` içindeki `baseRadius` değeri hem haritayı hem simülasyonu yönetir.
- `server/metadata.json` ilk kurulumun bağlamalarını ve `v1` geçişini gösterir. Mevcut Worker’a kod yüklerken kurulmuş sınıfları koru ve ilk geçişi yeniden uygulama. Veri modelini değiştirirken yeni bir geçiş sürümü kullan.
- Ücretsiz hizmet kotaları kullanım süresi ve trafiğe bağlıdır. [Cloudflare fiyatlandırmasını](https://developers.cloudflare.com/durable-objects/platform/pricing/) ve kullanım panelini izle. Büyük, herkese açık bir sunucu için ekonomi ve savaş doğrulamasının sunucuya taşınması gerekir.

## Varlıklar

Karakterler, silahlar, bosslar ve blok dokuları çalışma sırasında üretilir. Menü görseli bu proje için oluşturuldu. Üç enstrümantal oyun döngüsü Sound ile üretildi. Kullanılan açık kaynak bileşenlerin lisansları [public/licenses](../public/licenses) klasöründedir.
