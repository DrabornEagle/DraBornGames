<div align="center">

<img alt="DraBornWorld" src="web/icon.png" width="88">

# DraBornWorld

**AY KIRIĞI &nbsp; · &nbsp; v0.1 &nbsp; · &nbsp; Android ve Web**

[**Tarayıcıda oyna**](https://www.draborneagle.com/DraBornGames/DraBornWorld/) &nbsp; • &nbsp; [**İmzalı APK indir**](https://github.com/DrabornEagle/DraBornGames/raw/refs/heads/main/DraBornWorld/release/DraBornWorld-v0.1.apk) &nbsp; • &nbsp; [**Kaynak ZIP**](https://github.com/DrabornEagle/DraBornGames/archive/refs/heads/main.zip)

![Ay Kırığı kapak çizimi](web/valley.webp)

</div>

Köprünün ötesinde karla kaplı bir dağ sırası, doğuda kumlara gömülmüş bir dev var. Güneş batmadan kulübeni kur, kristal kılıcını üret ve gece ortaya çıkan Ay Canavarı için ekibini topla.

## İlk maceran

1. **Çevrimiçi oyna** menüsünde adını gir. Hayatta kalma veya Yaratıcı modunu seçip **Oda oluştur** düğmesine dokun.
2. Sağ üstteki oyuncu sayısından sekiz karakterli kodu veya davet bağlantısını kopyala. Arkadaşların webden veya Android uygulamasından aynı odaya katılabilir.
3. **Mira ile konuş** düğmesiyle ilk görevi al. Üç çam kütüğü kır ve ödül için Mira’ya dön.
4. Çantadaki **Üretim** sekmesinde kütükleri tahtaya çevir. Bir gök kristali, iki kütük ve iki kaya ile kristal kılıç üretebilirsin. Çiçekli çalılar erzak verir.
5. Geceleri kırmızı halkalardan uzak dur. Yenilsen bile seviyeni, çantanı ve görevlerini koruyarak kampta uyanırsın.

![İki oyuncuyla mobil tarayıcı testi](release/oyun.jpg)

## Vadi rehberi

| Bölge | Keşif |
| --- | --- |
| Yaz Vadisi | Mira, Boran ve Luna'nın altı görevden oluşan hikâyesi |
| Kırağı Dağları | Kuzeyde kar ve buz, kuzeybatıda Kırağı Hükümdarı (−35, −31) |
| Kehribar Çölü | Doğuda kum rüzgârları ve Girdap Devi (36, 8) |
| Yağmur Ormanı | Batıda sağanak, sık ağaçlar ve gölet |
| Kızıl Koruluk | Güneyde kızıl yapraklar ve örümcekler |

**Hayatta kalma** modunda can, tokluk, ganimet, XP, seviyeler, dokuz üretim tarifi ve ekip savaşları bulunur. **Yaratıcı** modunda 30 yerleştirilebilir blok, sınırsız kaynak ve uçuş açık. Saldırı ve açlık kapalı. Temel tabakası, başlangıç karesi ve köylülerin durduğu noktalar korunur.

## Kontroller

| Eylem | Android ve dokunmatik | Klavye ve fare |
| --- | --- | --- |
| Hareket ve bakış | Soldaki kol, sağda kaydırma | WASD, oyun alanına tıklayıp fareyi hareket ettir |
| Kır veya saldır | Kazma tuşu veya kısa dokunma | Sol tık |
| Blok koy | Küp düğmesi | Sağ tık |
| Zıpla, yüz, uç | Oklar | Boşluk, yaratıcı modda Shift ile alçal |
| Envanter ve üretim | Çanta, ardından malzeme seç | B, 1–6 veya tekerlek |
| Görev ve harita | Konuşma düğmesi veya görev satırı | E ve M |
| Sohbet, erzak, menü | Sağ üst, çanta ve duraklat | T, F ve P |

## Kurulum ve kayıt

- Android paketi `com.draborneagle.drabornworld` · `versionName 0.1` · `versionCode 1` · Android 8+ · hedef API 36. Güncel Android System WebView ve WebGL 2 gerekir. APK tüm oyun dosyalarını içerir. İmza anahtarı depoda tutulmaz. [SHA-256 özeti](release/SHA256SUMS)
- Tek oyunculu oyunda iki modun kayıtları cihazda ayrıdır. Web sürümü ilk başarılı yüklemeden sonra çevrimdışı dosya önbelleği kullanır.
- Çevrimiçi dünyalar davet koduyla açılır ve en fazla beş eşzamanlı oyuncu alır. Her odanın haritası 128 × 128 × 52 hücredir. En çok 32.000 farklı hücre değiştirilebilir.
- Oda kodu erişim sağlar. Güvendiğin kişilerle paylaş. Karakter kaydı sunucuda, ona erişen rastgele anahtar cihazda saklanır. Aynı odaya farklı tarayıcıdan veya APK’dan girersen ayrı bir karakter oluşur. Cihaz verilerini temizlemek anahtarı siler. Bu sürümde e-posta hesabı ve cihazlar arası karakter aktarımı yoktur.
- Çevrimiçi menü oyunu durdurmaz. Oda boşken oyun saati durur. Geri dönmek için aynı kodu kullan. Arkadaş grupları için tasarlanan bu ilk sürümde genel eşleştirme, oyuncular arası savaş ve rekabetçi hile koruması bulunmaz.

## Telefonda geliştirme

Termux'ta temiz bir klasöre kaynak ZIP'i aç. Aşağıdaki komutlar mevcut bir projeyi silmez. Oyunun kendi dosyaları ve Three.js arşivde bulunur.

```sh
pkg install -y nodejs-lts curl unzip
mkdir -p "$HOME/DraBornWorld"
cd "$HOME/DraBornWorld"
curl -fL https://github.com/DrabornEagle/DraBornGames/archive/refs/heads/main.zip -o DraBornGames-main.zip
unzip -n DraBornGames-main.zip
cd DraBornGames-main/DraBornWorld
node server/dev.js
```

Chrome'da [127.0.0.1:8080](http://127.0.0.1:8080/) adresini aç. `web/` altında düzenleme yapıp tarayıcıyı yenile. Tekrar başlatmak için `cd "$HOME/DraBornWorld/DraBornGames-main/DraBornWorld" && node server/dev.js` yeterli. Geliştirme sunucusu yalnızca telefondan erişime açıktır. Çevrimiçi mod gerçek oda sunucusuna bağlanır.

## Proje yapısı

| Dizin | İşlev |
| --- | --- |
| [web](web/) | Three.js r180, blok atlası, bölüm bölüm çizim, mobil arayüz, dokunmatik kontroller ve PWA |
| [web/world.js](web/world.js) | Ortak arazi, bloklar, çarpışmalar ve hedef seçimi |
| [web/rules.js](web/rules.js) | Üretim, XP, görev, envanter, canavar ve savaş kuralları |
| [server](server/) | Termux için yerel dosya sunucusu ve çevrimiçi oda Worker’ı |
| [android](android/) | Yerel dosyaları açan Android WebView ve imzalı APK derleme betiği |
| [test](test/) | Kurallar, kayıt, beş bağlantı, yeniden giriş, kapasite ve sohbet |
| [release](release/) | APK, doğrulama özeti ve oyun görüntüsü |

### Sunucu ve yayın

Her oda ayrı bir Cloudflare Durable Object kullanır. SQLite üzerinde blok değişiklikleri, dünya saati, yaratıklar ve karakterler saklanır. WebSocket ile konum, savaş ve sohbet paylaşılır. Oda kodu karakter anahtarından ayrıdır. Supabase bağlantısı gerekmez. [Ücretsiz kullanım kotaları](https://developers.cloudflare.com/durable-objects/platform/pricing/) hesap genelinde geçerlidir.

Sunucu testleri için desteklenen Linux ortamında Node.js 22 veya 24 ile `npm ci && npm test` çalıştır. Miniflare testleri geçici bir sunucu açar. `npm run build:server` komutu `dist/worker.mjs` üretir. İlk dağıtımda SQLite sınıfı `WorldRoom`, bağlama adı `ROOMS`, geçiş etiketi `dbw-v1` ve uyumluluk tarihi `2025-10-01` kullanılır. Sonraki sürümlerde aynı bağlamayı koru. Sunucu adresi değişirse web istemcisi ve Android izin listesini beraber güncelle.

Web yayını için `web/` içeriğini [DrabornEagle_Web/DraBornGames/DraBornWorld](https://github.com/DrabornEagle/DrabornEagle_Web/tree/main/DraBornGames/DraBornWorld) altında tut. Yeni sürümde `sw.js` içindeki önbellek adını değiştir. Android derlemesi için SDK 36 ve Build Tools 36.0.0 bulunan bir derleme ortamında `ANDROID_HOME`, `DBW_STORE` ve `DBW_STORE_PASS` ortam değişkenlerini tanımlayıp `bash android/build.sh` çalıştır. Depoya imza anahtarı veya parolası ekleme. Anahtar takma adı `drabornworld`.

[Three.js, Bungee ve Nunito Sans lisansları](web/licenses.txt) · DraBornEagle
