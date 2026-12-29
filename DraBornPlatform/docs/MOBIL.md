# DraBorn Platform geliştirme rehberi

[Oyunu aç](https://www.draborneagle.com/DraBornGames/DraBornPlatform/) · [Derlemeleri izle](https://github.com/DrabornEagle/DraBornGames/actions/workflows/games.yml) · [Web klasörü](https://github.com/DrabornEagle/DrabornEagle_Web/tree/main/DraBornGames/DraBornPlatform)

## Telefondan bir parkur düzenle

1. GitHub’ın mobil tarayıcı görünümünde [src/levels.js](../src/levels.js) dosyasını aç. Kalem simgesinden düzenlemeye başla. Karmaşık değişiklikler için tarayıcıda [github.dev](https://github.dev/DrabornEagle/DraBornGames/tree/main/DraBornPlatform) kullanabilirsin.
2. İlgili bölümün `route` satırını düzenle. Her boşluk bir adayı ayırır. Sayı adanın yatay konumunu metre cinsinden gösterir. Eksi değerler soldadır. Dikey farkı, aralığı ve genişliği `route()` hesaplar.
3. Değişikliği önce kendi dalında deneyebilir, hazır olduğunda `main` dalına alabilirsin. `main` üzerindeki oyun kaynağı güncellendiğinde **Actions → DraBorn Platform** otomatik çalışır. Otomatik testler ve üretim derlemesi başarılıysa değişen `dist/` dosyaları aynı dala kaydedilir.
4. Yeni paketin kısa kimliğini [dist/version.json](../dist/version.json) içindeki `build` alanından doğrula. GitHub’ın dağıtım ağı yeni dosyaları birkaç dakika gecikmeyle sunabilir. Oyundaki **v0.2 → Güncellemeleri denetle** komutunu kullanabilirsin.

| İşaret | Davranış |
|---|---|
| `0`, `-2`, `3` | Normal çim veya taş blok |
| `-3m` | Yatay hareket |
| `1b` | Yaylı fırlatma |
| `0i` | Kaygan buz |
| `0v` | Yükselen ve alçalan platform |
| `0j` | Uzun sıçrayış sağlayan jöle |
| `1q` | Basınca batan kum |
| `-1z` | İleri atlayışa hız veren ray |
| `0k` | Tek seferlik savunma kalkanı |
| `2r` | Üzerinde kalınca çöker |
| `0h` | Dönen alev çubuğu |
| `1c` | Kontrol bayrağı |
| `0f` | Bitiş kapısı |

`boss` bulunan bölümde `chase` değeri takip başlangıcı olan bayrağın **sıfırdan sayılan** sırasıdır. Rota uzadığında bu değeri de düzenle. Yeni bölüm eklersen sunucudaki seviye doğrulamasını ve geçiş testlerini de genişlet. İstemci, desteklediği parkur sayısını sunucuya iletir. Eski istemciler yeni parkurlardaki arkadaşlarının odalarını görmez. Yeni paketi aldıktan sonra birlikte katılabilirler.

İlk altı parkur `level` alanını, Yeni Dünyalar `expedition` alanını kullanır. `chapter` ana menüde hangi seriden devam edileceğini belirler. Yedinci parkur, ilk serideki ilerlemeden bağımsız olarak açıktır. Yeni bir seri eklerken [bölüm seçimi ve kayıt mantığını](../src/main.js) ve [sunucudaki](../server/worker.js) `stages` değerini güncelle. Kart görselleri `public/worlds/` altında, sıfırdan başlayan bölüm numaralarıyla saklanır.

## Hangi dosyayı değiştirmeli?

| Amaç | Dosya |
|---|---|
| Menü ve giriş akışı | [src/main.js](../src/main.js), [src/style.css](../src/style.css), [index.html](../index.html) |
| Karakterin geometrisi ve koşu animasyonu | [src/models.js](../src/models.js) |
| Ada dokuları, bitkiler, ışık ve dekor | [src/scenery.js](../src/scenery.js), [src/landmarks.js](../src/landmarks.js) |
| Ay Canavarı ve Kor Girdabı | [src/monster.js](../src/monster.js) |
| Altı yeni takipçinin modeli ve animasyonu | [src/pursuers.js](../src/pursuers.js) |
| Dokunmatik bölgeler ve klavye | [src/controls.js](../src/controls.js) |
| Zıplama, süre, takip ve bayraklar | [src/physics.js](../src/physics.js) |
| Kamera ve diğer oyuncular | [src/game.js](../src/game.js) |
| Müzik ve efektler | [src/audio.js](../src/audio.js), [public/sound](../public/sound) |
| Hesaplar, odalar, WebSocket | [src/net.js](../src/net.js), [server/worker.js](../server/worker.js) |
| Tarayıcı ve Android güncelleyicileri | [public/sw.js](../public/sw.js), [android/GameActivity.java](../android/GameActivity.java) |

## Yerel deneme

Node.js 24 kullan. Vite, adresi başlangıçta gösterir. Çevrimiçi deneme için `localhost` kullan. Telefonun başka bir bilgisayardaki sunucuya düz HTTP ile bağlanması oturum ve tarayıcı önbelleği özelliklerini kısıtlayabilir.

```sh
npm ci
npm test
npm run build
npm run dev
```

Sunucu testleri varsayılan olarak Miniflare içindeki geçici SQLite alanını kullanır. `LIVE=1 node --test tests/server.test.js` gerçek hizmette iki geçici hesapla arkadaşlık, kapasite ve mesaj iletimini sınar, ardından bu hesapları siler. Vite açıkken ve Chromium kurulu olduğunda `node scripts/play.mjs` ve `node scripts/boss.mjs` tarayıcı görüntülerini `build/captures/` klasörüne yazar. `node scripts/touch.mjs` üç telefon boyutunda eşzamanlı dokunuşları, parmakların ekranın diğer yarısına geçmesini ve sürüm yükseltmesinden sonra eski kaydın korunmasını sınar. `node scripts/gallery.mjs` parkur ve boss görüntülerini `build/gallery/` altına kaydeder. Farklı bir Chromium yolu için `CHROME` değişkenini kullan.

## Güncelleme kanalları

**Oyun içeriği** · Web ve Android, `main/dist/version.json` kaydını GitHub’dan alır. Her dosya SHA-256 ile kontrol edilir. Yeni paket hazır olmadan aktif paket değişmez. Tarayıcıda güncelleme ilk kurulumdan sonra arka planda çalışır. Oyun sırasında gelirse bir sonraki açılışta kullanılır. Android açılış denetimi internet kesildiğinde kurulu içerikle devam eder.

**Web başlangıç kopyası** · İlk kurulumun ve Service Worker desteği olmayan tarayıcıların güncel kalması için sürüm yayımlarken [DrabornEagle_Web](https://github.com/DrabornEagle/DrabornEagle_Web) deposunun yalnızca `DraBornPlatform/` klasörüne `dist/` içeriğini aktar. Eski derlemeden kalan dosyaları kontrol et. Mevcut GitHub Pages iş akışı yayını yapar. Service Worker kodunun kendisinin değişmesi de bu kopyayı gerektirir.

**Sunucu** · Oyun ayrı bir Cloudflare Worker ve SQLite tabanlı Durable Object kullanır. Sağlık denetimi [burada](https://draborn-platform.draborneagle.workers.dev/health). Başka bir oyunun Supabase veritabanı kullanılmaz. Ücretsiz kullanım Cloudflare kotalarına bağlıdır. İstemci kodu değişince sunucu otomatik değişmez. Sunucu güncellemesi için yetkili ve güvenli bir ortamda `CF_ACCOUNT_ID` ve `CF_WORKERS_TOKEN` tanımlayıp `node server/deploy.mjs` çalıştır. Mevcut alan için `--initial` kullanma. Veri şeması değişikliklerini ayrıca planla.

## İmzalı Android paketi

v0.2, `com.draborneagle.platform` kimliği, sürüm kodu `2`, hedef API 35 ve en düşük API 26 ile gelir. Android’in kurulu oyunu güncellemesi için her yeni APK aynı özel imza ile üretilmelidir. Özel anahtarı ve parolasını Git’e, sorun kayıtlarına veya iş akışı günlüklerine yükleme. Kaybolan bir anahtarın yerine rastgele yeni bir anahtar üretmek eski APK’yı güncelleyemez.

**GitHub Actions** üzerinden isteğe bağlı APK derlemesi için yönetici tarafından iki Actions secret tanımlanmalıdır. `DRABORNPLATFORM_KEYSTORE_BASE64` PKCS#12 dosyasının tek satırlık Base64 karşılığını, `DRABORNPLATFORM_KEYSTORE_PASSWORD` ise parolasını içerir. Base64 gizlilik sağlamaz. Yalnızca güvendiğin yerel araçlarla dönüştür. İçerik güncellemeleri bu iki değere ihtiyaç duymaz.

- **Actions → DraBornGames Android → Run workflow** bölümünde `main` dalını ve Android APK seçeneğini seç. İmzalı çıktı çalışmanın **Artifacts** kısmına gelir.
- Yerel Linux derlemesi için JDK 17+, Android SDK 35 ve Build Tools 35.0.0 kullan. `ANDROID_HOME`, `KEYSTORE` ve `PASS_FILE` değişkenlerine yerel yollarını ver. `npm run build` ve `npm run apk` çalıştır. Sonuç `build/android/DraBornPlatform.apk` dosyasıdır.
- Yeni APK için [AndroidManifest.xml](../android/AndroidManifest.xml) içindeki sürüm kodunu artır. Sürüm adını ve kodunu [scripts/manifest.mjs](../scripts/manifest.mjs), sürüm ekranı ve menü etiketi ile eşleştir. `package.json` ve kilit dosyasını da güncelle.
- `releases/vX.Y/` altında `DraBornPlatform.apk`, `SHA256SUMS.txt` ve sürüm notu `README.md` dosyalarını aynı commit ile ekle. Klasörün içinde `sha256sum DraBornPlatform.apk > SHA256SUMS.txt` çalıştırabilirsin. [Yayın işi](../.github/workflows/release.yml) paket adını, sertifikayı, sürüm bilgisini, dosya özetini ve gömülü oyun sürümünü doğrular. Mevcut bir etiketi değiştirmez.

## v0.2 sınırları

Parola sıfırlama ve rekabetçi hile denetimi yoktur. Süre ve puan hesabı oyuncunun cihazındadır. Bağlantı koparsa koşu yerel olarak sürer. Aynı dünyaya dönmek için menüden yeniden katıl. Günlük sandık UTC gününe göre yenilenir. Kayıtlı oyuncunun ilerlemesi girişte indirilir ve ödül, bitiş veya karakter seçimi sonrasında kaydedilir.
