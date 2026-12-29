# Devam

Son güncelleme: 2026-12-29

## Durum

- v0.2 (Android kod 1), yapı 261229.1119, 2026-12-29'da varsayılan dalda ve www.draborneagle.com/DraBornRun adresinde yayınlandı.
- 10 bölüm, açık dünya, Günlük Karma, 5 boss, 6 kahraman, 17 stil. Yerdeki diken tuzakları kaldırıldı; test botu bütün bölümleri bitiriyor.
- Arayüz koyu lacivert kart ve canlı renk şeritleri kullanır. Mor ve beyaz zemin yok; kullanıcı beyazı göz yorucu buldu. Sayfa renkleri `src/ui/style.css`, bölüm renkleri `src/ui/data.ts`, gökyüzü renkleri `src/render/biomes.ts`.
- Google Play paketi hazır: `play` kanalı, AAB, politikalar, bildirme ve engelleme. Adımlar: docs/GOOGLE-PLAY.md. Görseller ve metinler: docs/magaza/.
- Politika sayfaları DrabornEagle_Web deposunda, `DraBornGames/DraBornRun/`; yayında.
- Sunucu (`draborn-run`) 2026-12-29'da güncellendi: `/api/report` canlıda yanıt veriyor. Yerelde 44 kontrol geçti; canlıda yalnız veri yazmayan kontroller yapıldı. Geri dönüş sürümü: `8a315ba4-3969-4100-a53d-afb23b1f213c`.
- Launcher yamaları `dist/`, yeni APK'yı `apk/` klasöründen alır. `apk/` v0.1'de duruyor.
- Web sitesi `dist/` klasörünü DrabornEagle_Web deposundaki "DraBornRun web sync" akışıyla alır. Zamanlama gecikebilir; hemen yayın için akışı elle başlat.

## Yayın için kalanlar

1. AAB'yi iç teste yükle, Play imzasının SHA-256 değerini `assetlinks.json` dosyasına ekle.

## Denenmedi

- Gerçek telefonda görüntü, akıcılık ve dokunmatik. Öykünücünün WebView'i boş sayfada da çöktüğü için orada görülemedi.
- Müzik kulakla dinlenmedi.

## Sırada

- Telefon denemesinden gelen sorunları düzelt.
- Sonraki Play yüklemesinde `versionCode` 2 olmalı.
- İsteğe bağlı: `KEYSTORE_BASE64` ve `KEYSTORE_PASSWORD` sırlarını ekle (docs/GELISTIRME.md).
