# DraBornCraft

Ay dişlerini gösterdiğinde, yalnız olma.

Tarayıcıda ve Android'de çalışan, çevrimiçi voksel hayatta kalma + MMORPG oyunu. Three.js ile sıfırdan yazıldı; bloklar, yaratıklar, müzikler ve efektlerin tamamı kodla üretilir, dışarıdan görsel ya da ses dosyası yoktur.

![Launcher](docs/launcher.jpg)

| | |
|---|---|
| ![Kartalkale](docs/kale.jpg) | ![Ay Canavarı](docs/ay.jpg) |
| ![Boss](docs/boss.jpg) | ![Harita](docs/harita.jpg) |

- **Web:** https://www.draborneagle.com/DraBornGames/DraBornCraft
- **Android:** [DraBornCraft.apk](https://github.com/DrabornEagle/DraBornGames/raw/main/DraBornCraft/yayin/DraBornCraft.apk)

## Oyunda neler var

- **Dünya:** 12 biyom (yaz ovası, tundra, çöl, yağmur ormanı, kül diyarı…), mağaralar, nehirler, yağmur, kar ve kum fırtınası.
- **Ay Canavarı:** Akşam olunca ayın dişleri çıkar, gece boyunca yaklaşır, sabah çekilir. Ay Topu ile püskürtülebilir, Ay Kalkanı ile korunulur.
- **5 dev boss:** Arakhna, Çölyutan, Kışkanat, Magmadon ve Vorthrax. Her birinin kendi saldırıları vardır, dövüşte müzik değişir.
- **MMORPG:** 50 seviye, yetenek puanları, 6 kahraman, 40 görev, görev veren karakterler, artı basma ve rünler.
- **Üretim:** Çalışma masası, fırın, kamp ateşi, örs ve rün masası tarifleri.
- **Çevrimiçi:** Hesap, arkadaş listesi, davet ve tek dokunuşla arkadaşının dünyasına katılma. Bir dünyada en fazla 8 kişi.
- **Harita:** Biyomlar, bosslar, köyler, ana üs, arkadaşlar, görev hedefi ve işaretler.
- **Yaratıcı mod:** Bütün eşyalar açık, uçma ve istediğin bossu çağırma.

## Klasörler

| Klasör | İçerik |
|---|---|
| `game/` | Oyun. Tek bir HTML dosyasına paketlenir. |
| `shared/` | Dünya kuralları. Hem sunucu hem çevrimdışı mod kullanır. |
| `server/` | Cloudflare Workers + Durable Objects sunucusu |
| `app/` | Expo SDK 59 Android uygulaması ve güncelleme sistemi |
| `scripts/` | Yayın paketi hazırlama |
| `yayin/` | Launcher'ın güncelleme kaynağı: APK, oyun paketi, sürüm bilgisi |
| `tests/` | Otomatik testler |

## Telefondan geliştirme (Termux)

```bash
pkg install nodejs git
git clone --filter=blob:none --sparse https://github.com/DrabornEagle/DraBornGames.git
cd DraBornGames
git sparse-checkout set DraBornCraft
cd DraBornCraft
npm install
npm run dev          # telefonda http://localhost:8080 adresini aç
```

Kod değişince sayfayı yenilemek yeterlidir. Expo Go ile denemek için:

```bash
cd app && npm install
npm start            # çıkan bağlantıyı Expo Go (SDK 59) ile aç
```

## Yeni sürüm çıkarma

1. `version.json` içinde `build` sayısını bir artır, istersen `version` değerini de değiştir.
2. Uygulama kabuğu (`app/`) değiştiyse `androidCode` değerini de bir artır.
3. `DraBornGames/DraBornCraft` içinde `npm test` ve `node scripts/release.mjs` çalıştır. `yayin/` altındaki dosyalar güncelleme paketidir. Sürümü ve dosya özetlerini kontrol et.
4. `release/web/` içeriğini DrabornEagle_Web deposundaki `DraBornGames/DraBornCraft/` klasörüne kopyala.

Önceden kurulu Android sürümleri için bağımsız DraBornCraft deposundaki yayın kanalı korunur. Eski APK iş akışı yalnızca bu depoda etkin. Yeni bir kabuk gerektiğinde oradaki **Sürüm yayınla** iş akışında APK seçeneğini kullan.

Android uygulaması açılışta yeni sürümü kendisi görür: yalnızca oyun değiştiyse yaklaşık 1 MB'lık paketi indirir, kabuk değiştiyse yeni APK'yı indirip kurulum ekranını açar.

APK derlemesi için depo ayarlarında iki sır tanımlanmalıdır (**Settings → Secrets and variables → Actions**):

| Sır | Değer |
|---|---|
| `DBC_KEYSTORE_B64` | İmza dosyasının base64 hali |
| `DBC_KEYSTORE_PASS` | İmza dosyasının şifresi |

İmza dosyası depoya konmaz. Kaybolursa yeni APK eskisinin üstüne kurulamaz, güvenli bir yerde sakla.

## Sunucu

`server/` klasörü Cloudflare'de `draborncraft` adıyla çalışır ve ücretsiz plana sığar. Güncellemek için:

```bash
npx wrangler login
npm run server:deploy
```

Termux'ta wrangler çalışmazsa aynı komut GitHub Codespaces ya da bilgisayardan verilebilir.

## Testler

```bash
npm test
```

## Üçüncü taraf lisansları

three.js (MIT) ile Grenze Gotisch ve Barlow Semi Condensed yazı tipleri (SIL OFL 1.1) kullanılır. Metinler: [`game/art/lisanslar.txt`](game/art/lisanslar.txt)
