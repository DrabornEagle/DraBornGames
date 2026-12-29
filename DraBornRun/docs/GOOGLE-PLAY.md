# Google Play yükleme rehberi

DraBornRun 0.2, `com.draborneagle.run`, sürüm kodu 1. Sıra önemlidir, adımları yukarıdan aşağı izle. Play Console menüleri zaman zaman yer değiştirir; bir sayfayı bulamazsan üstteki arama kutusuna İngilizce adını yaz.

## 0. Yüklemeden önce

1. Politika sayfaları yayında. Başvurudan önce açıldıklarını gözünle kontrol et:
   - https://www.draborneagle.com/DraBornGames/DraBornRun/privacy/
   - https://www.draborneagle.com/DraBornGames/DraBornRun/terms/
   - https://www.draborneagle.com/DraBornGames/DraBornRun/account-deletion/
   - https://www.draborneagle.com/DraBornGames/DraBornRun/support/
2. Oyunun 0.2 yapısı varsayılan dalda yayında. Oyun içi yamalar bu daldan iner.
3. Sunucu güncel, oyuncu bildirimleri kaydediliyor. Oyunda bir kez bildirim gönderip denemen iyi olur.
4. AAB dosyasını, yükleme anahtarını ve şifresini iki ayrı güvenli yere kopyala. Anahtarı kimseyle paylaşma, depoya ekleme.
5. support@draborneagle.com adresine gelen postayı okuyabildiğini dene.

## 1. Geliştirici hesabı

1. https://play.google.com/console adresinde Google hesabınla kaydol. En az 18 yaşında olman gerekir.
2. Tek seferlik kayıt ücretini öde (bilinen tutar 25 ABD doları, ödeme ekranındaki tutar geçerlidir).
3. Hesap türünü seç: **Personal** (kişisel) ya da **Organization** (kuruluş).
4. Kimlik doğrulamasını tamamla. Kişisel hesapta gerçek bir Android telefonla cihaz doğrulaması da istenir.

> 13 Kasım 2023'ten sonra açılan kişisel hesaplar, oyunu herkese açmadan önce en az 12 kişiyle 14 gün kesintisiz kapalı test yapmak zorundadır (6. adım).

## 2. Uygulamayı oluştur

**Home > Create app**

| Alan | Değer |
|---|---|
| App name | DraBornRun |
| Default language | Turkish (tr-TR) |
| App or game | Game |
| Free or paid | Free |

Bildirimleri onayla ve **Create app** düğmesine bas. Ücretsiz yayınlanan bir oyun sonradan ücretli yapılamaz.

## 3. İç test: AAB'yi ilk kez yükle

Bu adım ayarların bitmesini beklemez, oyunu kendi telefonunda hemen denersin.

1. **Test and release > Testing > Internal testing > Create new release**
2. **Play App Signing** için Google'ın oluşturduğu anahtarı kabul et. Google uygulamayı kendi anahtarıyla imzalar. Senin dosyan yalnız yükleme anahtarıdır; kaybolursa Play Console'dan sıfırlanabilir.
3. `DraBornRun-0.2-kod1.aab` dosyasını yükle. Listede sürüm **1 (0.2)** görünmeli.
4. Sürüm notunu `docs/magaza/metinler.md` dosyasından yapıştır, **Next**, sonra **Save and publish**.
5. **Testers** sekmesinde bir e-posta listesi aç, kendi Gmail adresini ekle, katılım bağlantısını telefonda aç.

Telefonda siteden kurulmuş DraBornRun varsa önce kaldır: imzalar farklı olduğu için üstüne kurulmaz. Hesapla oynuyorsan ilerlemen sunucudadır; misafir ilerlemesi silinir.

**Telefonda dene:** açılış, dokunmatik tuşlar, dikey ve yatay görünüm, ses, bir bölümü bitirme, kayıt, çıkış ve giriş, hesap silme, gizlilik bağlantısı, oda açma, oyuncu bildirme, geri tuşu.

### Uygulama bağlantısını tamamla

Davet bağlantılarının doğrudan oyunda açılması için Google'ın imzasını siteye ekle:

1. Play Console'da **App signing** sayfasını aç, **App signing key certificate** altındaki **SHA-256** değerini kopyala. Yükleme anahtarınınkini değil.
2. DrabornEagle_Web deposunda `.well-known/assetlinks.json` içindeki `com.draborneagle.run` kaydına bu değeri **ekle**. Var olan değeri silme, siteden kurulan APK onu kullanır.

## 4. App content (uygulama içeriği)

**Monitor and improve > Policy and programs > App content**. Hepsini doldur.

| Bölüm | Yanıt |
|---|---|
| Privacy policy | `https://www.draborneagle.com/DraBornGames/DraBornRun/privacy/` |
| Ads | No, my app does not contain ads |
| App access | All functionality is available without special access. Açıklama istenirse: "Kayıtsız oyna" ile giriş gerekmez; hesap yalnız arkadaş ve sıralama içindir |
| Target audience | 13–15, 16–17, 18 and over |
| News app | No |
| Health, Financial features | Yok (none) |
| Government app | No |
| Advertising ID | No |

Google hesap bölümlerini de görmek isterse App access altında bir **deneme hesabı** ver: oyunda yeni bir takma ad aç, adını ve şifresini buraya yaz. Kendi hesabını verme.

### Hedef yaş için dikkat

13 yaşından küçük bir grubu seçme. Seçersen Google'ın Aile politikası geçerli olur ve çevrimiçi özelliklerin yeniden düzenlenmesi gerekir.

Oyunun renkli ve sevimli kahramanları Google'a çocuklara yönelik görünebilir. O zaman inceleme "Target audience" nedeniyle geri dönebilir. Bu durumda:

- Simge ve ekran görüntülerinde boss ve zorlu bölümleri öne çıkar.
- Metinlere "çocuk", "minikler" gibi sözler ekleme.
- Google yine çocuklara yönelik derse Aile politikasına uymak gerekir; tekrar göndermeden önce oyunda değişiklik ister.

### İçerik derecelendirmesi (Content rating)

E-posta olarak destek adresini, kategori olarak **Game** seç. Sorular değişebilir, yanıtların özü:

| Konu | Yanıt |
|---|---|
| Şiddet | Var, yalnız çizgi film tarzı. Kan ya da gerçekçi zarar yok |
| Korku | Hafif: kovalayan canavarlar |
| Cinsellik, küfür, uyuşturucu, alkol, kumar | Yok |
| Oyuncular birbiriyle etkileşir ya da içerik paylaşır mı | Evet: takma ad, oda, hazır sözler. Serbest sohbet yok |
| Bildirme ve engelleme var mı | Evet, ikisi de |
| Konum paylaşımı | Yok |
| Dijital satın alma | Yok |

### Data safety (veri güvenliği)

Genel sorular:

| Soru | Yanıt |
|---|---|
| Does your app collect or share user data? | Yes |
| Is all data encrypted in transit? | Yes |
| Account creation | Username and password |
| Delete account URL | `https://www.draborneagle.com/DraBornGames/DraBornRun/account-deletion/` |
| Can users request that some data be deleted without deleting the account? | Yes, e-postayla (politikanın 8. bölümü) |

Toplanan veri türleri:

| Tür | Ne | Amaç |
|---|---|---|
| Personal info > **Name** | Takma ad. Google takma adı da "Name" sayar | App functionality, Account management |
| Personal info > **User IDs** | Hesap kimliği | App functionality, Account management |
| App activity > **App interactions** | İlerleme, süre, skor | App functionality |
| App activity > **Other user-generated content** | Oyuncu bildirimi | App functionality, Fraud prevention, security, and compliance |

Her tür için: **Collected** evet, **Shared** hayır, geçici işleme (ephemeral) hayır, **Users can choose** (isteğe bağlı) çünkü oyun misafir olarak da oynanır. IP adresinden konum çıkarılmadığı için konum seçme. Diğer türleri boş bırak.

Bu yanıtlar gizlilik politikasıyla aynıdır. Oyuna reklam, analiz ya da satın alma eklersen önce politikayı ve bu formu güncelle.

## 5. Mağaza sayfası

**Grow users > Store presence > Main store listing**. Metinler `docs/magaza/metinler.md`, görseller `docs/magaza/` içinde.

| Alan | Dosya |
|---|---|
| App icon | `simge-512.png` (512×512) |
| Feature graphic | `ozellik-1024x500.png` |
| Phone screenshots | `ekran-1-…` ile `ekran-8-…` (1920×1080) |
| 7 ve 10 inç tablet, Chromebook | Aynı ekran görüntülerinden en az dördü |

**Store settings**: kategori **Game > Adventure** (ya da Arcade), e-posta `support@draborneagle.com`, web `https://www.draborneagle.com/DraBornGames/DraBornRun/`.

**Countries / regions**: kapalı test ve üretim için ayrı ayrı seçilir. Türkiye ile başlayabilirsin.

## 6. Kapalı test: 12 kişi, 14 gün

Yalnız yeni kişisel hesaplar için zorunlu.

1. **Testing > Closed testing** altında bir kanal aç, aynı AAB'yi **Add from library** ile ekle.
2. En az 12 kişinin Gmail adresini listeye ekle. Ayrılan olursa sayaç bozulabileceği için 15-20 kişi çağır.
3. Herkes katılım bağlantısını açıp **Become a tester** demeli ve oyunu Play'den kurmalı.
4. En az 12 kişi 14 gün boyunca **kesintisiz** testte kalmalı. Oynamalarını ve düşüncelerini yazmalarını iste, bunları not al.
5. Süre dolunca **Dashboard > Apply for production**. Formda testi nasıl yaptığını, ne öğrendiğini ve neyi değiştirdiğini anlat. Yanıt çoğunlukla 7 gün içinde gelir.

## 7. Yayın

1. **Production > Create new release**, AAB'yi kitaplıktan ekle, notu yapıştır.
2. Ülkeleri seç, uyarıları oku. **Error** varsa düzelt; "deobfuscation file" uyarısı yayını engellemez.
3. **Send for review**. İnceleme 7 gün, bazen daha uzun sürebilir.
4. **Managed publishing** açarsan onaydan sonra yayın anını sen seçersin.

## 8. Sonraki güncellemeler

- **Oyun dosyaları** (bölüm, görsel, ses, arayüz): varsayılan dala gönder. Launcher yamayı kendisi alır, Play'e yeni AAB gerekmez. Yamalarla oyunun amacını ya da topladığı veriyi mağazadan habersiz değiştirme; Play politikası yamalar için de geçerlidir.
- **`android/` klasörü ya da izinler:** yeni AAB gerekir. `versionCode` her yüklemede artmalı, sıradaki **2**. Aynı kodla ikinci yükleme reddedilir.

```bash
npm ci && npm run build && npm test
# android/play-keystore.properties: storeFile, storePassword, keyAlias=drabornrun-play, keyPassword
gradle -p android testPlayDebugUnitTest bundlePlayRelease
# android/app/build/outputs/bundle/playRelease/app-play-release.aab
```

Google her yıl hedef Android sürümünü yükseltir. Oyun şu an API 36 hedefler ve bugünkü şartı karşılar.

## 9. Ret gelirse

| İleti | Yapılacak |
|---|---|
| Privacy policy açılmıyor | 0. adımdaki adresleri gizli sekmede dene, Pages akışının başarılı bittiğine bak |
| Data safety uyuşmuyor | Yanıtları 4. adımdaki tabloyla karşılaştır |
| Account deletion | Silme adresini ve oyundaki **Hesabı sil** yolunu ekran görüntüsüyle göster |
| User generated content | Sıralamadaki bayrak düğmesini, Ayarlar'daki engel listesini ve koşulları göster |
| Target audience | "Hedef yaş için dikkat" bölümü |
| Version code already used | `versionCode` artır, yeniden derle |
| Wrong signing key | AAB yükleme anahtarıyla imzalanmalı, siteden kurulan APK'nın anahtarıyla değil |

Yükleme anahtarının parmak izi (gizli değildir):

`SHA-256 E0:2B:89:3C:2D:B0:69:D1:07:00:4B:55:F5:E4:DA:6A:36:2A:F7:AD:C1:47:8C:E4:4F:42:C0:D1:C7:13:50:67`
