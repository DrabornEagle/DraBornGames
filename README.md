# DraBornGames

[Oyunları tarayıcıda aç](https://www.draborneagle.com/DraBornGames/) · [DraBornPS](https://www.draborneagle.com/)

| Oyun | Geliştirme klasörü | Web |
| --- | --- | --- |
| DraBornRun | [DraBornRun](./DraBornRun/) | [Oyna](https://www.draborneagle.com/DraBornGames/DraBornRun/) |
| DraBornRunner | [DraBornRunner](./DraBornRunner/) | [Oyna](https://www.draborneagle.com/DraBornGames/DraBornRunner/) |
| DraBornPlatform | [DraBornPlatform](./DraBornPlatform/) | [Oyna](https://www.draborneagle.com/DraBornGames/DraBornPlatform/) |
| DraBornWorld · Ay Kırığı | [DraBornWorld](./DraBornWorld/) | [Oyna](https://www.draborneagle.com/DraBornGames/DraBornWorld/) |
| DraBornVerse · Şafak Çağı | [DraBornVerse](./DraBornVerse/) | [Oyna](https://www.draborneagle.com/DraBornGames/DraBornVerse/) |
| DraBornLand · Ay Kırığı | [DraBornLand](./DraBornLand/) | [Oyna](https://www.draborneagle.com/DraBornGames/DraBornLand/) |
| DraBornLands · Kartalların Doğuşu | [Kurtarılan web dağıtımı](./DraBornLands/) | [Oyna](https://www.draborneagle.com/DraBornGames/DraBornLands/) |
| DraBornCraft · Kartalkale | [DraBornCraft](./DraBornCraft/) | [Oyna](https://www.draborneagle.com/DraBornGames/DraBornCraft/) |
| Last Mile | [LastMile](./LastMile/) | [Oyna](https://www.draborneagle.com/DraBornGames/LastMile/) |
| Survival · Godot prototipi | [Survival](./Survival/) | Android |

Her oyunun kurulum ve test komutlarını kendi klasöründe çalıştır. Land ve Lands iki ayrı oyundur. Office, web deposunda Land altında ayrı bir uygulamadır.

## Android

[Ortak derleme](https://github.com/DrabornEagle/DraBornGames/actions/workflows/games.yml) oyunları test eder. Web deposu güncel paketleri saatlik alır. Lands için yalnızca kurtarılan web paketi mevcut.

| Oyun | Android | DraBornGames Actions için özgün anahtar ve parola |
| --- | --- | --- |
| [DraBornCraft](./DraBornCraft/) | [APK indir](https://github.com/DrabornEagle/DraBornGames/raw/main/downloads/DraBornCraft.apk) | `DRABORNCRAFT_KEYSTORE_BASE64` · `DRABORNCRAFT_KEYSTORE_PASSWORD` |
| [DraBornLand](./DraBornLand/) | [APK indir](https://github.com/DrabornEagle/DraBornGames/raw/main/downloads/DraBornLand.apk) | `DRABORNLAND_KEYSTORE_BASE64` · `DRABORNLAND_KEYSTORE_PASSWORD` |
| [DraBornPlatform](./DraBornPlatform/) | [APK indir](https://github.com/DrabornEagle/DraBornGames/raw/main/downloads/DraBornPlatform.apk) | `DRABORNPLATFORM_KEYSTORE_BASE64` · `DRABORNPLATFORM_KEYSTORE_PASSWORD` |
| [DraBornRun](./DraBornRun/) | [APK indir](https://github.com/DrabornEagle/DraBornGames/raw/main/downloads/DraBornRun.apk) | `DRABORNRUN_KEYSTORE_BASE64` · `DRABORNRUN_KEYSTORE_PASSWORD` |
| [DraBornRunner](./DraBornRunner/) | [APK indir](https://github.com/DrabornEagle/DraBornGames/raw/main/downloads/DraBornRunner.apk) | `DRABORNRUNNER_KEYSTORE_BASE64` · `DRABORNRUNNER_KEYSTORE_PASSWORD` |
| [DraBornVerse](./DraBornVerse/) | [APK indir](https://github.com/DrabornEagle/DraBornGames/raw/main/downloads/DraBornVerse.apk) | `DRABORNVERSE_KEYSTORE_BASE64` · `DRABORNVERSE_KEYSTORE_PASSWORD` |
| [DraBornWorld](./DraBornWorld/) | [APK indir](https://github.com/DrabornEagle/DraBornGames/raw/main/downloads/DraBornWorld.apk) | `DRABORNWORLD_KEYSTORE_BASE64` · `DRABORNWORLD_KEYSTORE_PASSWORD` |

[Android iş akışında](https://github.com/DrabornEagle/DraBornGames/actions/workflows/games-android.yml) ana dalı ve oyunu seç. Önce yayın kapalıyken test et. Yayın için versionCode değerini artır ve publish seçeneğini aç. Akış eski APK ile sertifikayı ve uygulama kimliğini karşılaştırır. [SHA-256 listesi](./downloads/SHA256SUMS) paketlerle birlikte güncellenir.

Her oyun için özgün anahtarı Base64 olarak ve parolayı ayrı ayrı [Actions secrets](https://github.com/DrabornEagle/DraBornGames/settings/secrets/actions) bölümüne ekle. Anahtarları ve parolaları repoya veya sohbete yükleme. Eski adreslere bağlı APK’lar otomatik güncelleme alamayabilir. Yeni güncelleme kanalına geçiş için aynı anahtarla imzalanmış yeni bir sürüm gerekir.

## Aktarım kaydı

[Özgün sürüm notları ve 14 dosyanın SHA-256 kayıtları](./docs/original-game-releases.json)

[İlk aktarım](https://github.com/DrabornEagle/DraBornGames/commit/a6ee8195647f8d2d2f714ca83e596661e0e72c13) dört geliştirme deposunun varsayılan dalındaki tüm dosyaları ve Lands web paketini içerir. Güncel web adresleri ve güncelleme yolları sonraki değişiklikte uyarlandı.

- [World · c8cadf9](https://github.com/DrabornEagle/DraBornGames/tree/a6ee8195647f8d2d2f714ca83e596661e0e72c13/DraBornWorld)
- [Verse · 7b8e8d9](https://github.com/DrabornEagle/DraBornGames/tree/a6ee8195647f8d2d2f714ca83e596661e0e72c13/DraBornVerse)
- [Land · 76f2093](https://github.com/DrabornEagle/DraBornGames/tree/a6ee8195647f8d2d2f714ca83e596661e0e72c13/DraBornLand)
- [Lands · web arşivi](https://github.com/DrabornEagle/DrabornEagle_Web/tree/d73f2dc0f678c650d3c37c2332d446e6ff569230/DraBornLands)
- [Craft · b5b7a9e](https://github.com/DrabornEagle/DraBornGames/tree/a6ee8195647f8d2d2f714ca83e596661e0e72c13/DraBornCraft)

Alt klasörlerdeki eski bağımsız GitHub Actions tanımları arşivdir. Etkin iş akışları deponun kökündeki `.github/workflows` klasöründedir.

[Run, Runner ve Platform aktarımı](https://github.com/DrabornEagle/DraBornGames/commit/a318bd61a80b2eca3330800df05ddae800b709af) üç kaynak ağacındaki 468 dosyayı içerir.

29 Aralık 2026’da DraBornWorld, DraBornVerse, DraBornLand, DraBornCraft, DraBornRun, DraBornRunner ve DraBornPlatform bağımsız depoları silindi. Geliştirme bu depodaki oyun klasörlerinde sürüyor. [APK arşivi](./downloads/) · [Web klasörleri](https://github.com/DrabornEagle/DrabornEagle_Web/tree/main/DraBornGames)
