# DraBorn Land Android

Android 8.0 veya daha yeni bir sürüm, güncel Android System WebView ve WebGL 2 destekli bir cihaz gerekir. APK oyunu yatay, tam ekran açar. Tek oyunculu mod ilk açılışta bile çevrimdışı çalışır. Çevrimiçi dünya ve güncelleme denetimi internet kullanır.

[GitHub Releases](https://github.com/DrabornEagle/DraBornGames/raw/main/downloads/DraBornLand.apk) sayfasından imzalı APK dosyasını indirin. Android kurulum ekranında gerekirse indirmeyi yapan tarayıcıya uygulama yükleme izni verin. Güncellerken eski sürümü kaldırmayın. Aynı uygulama kimliği ve aynı imzayla kurulan güncelleme cihazdaki kayıtları korur. Uygulamayı kaldırmak veya verilerini temizlemek yerel dünyaları siler.

## Telefondan sürüm çıkarma

Bu bölüm, mevcut Android kullanıcılarına hizmet veren bağımsız DraBornLand deposunun yayın sürecini anlatır. DraBornGames içindeki test iş akışı APK yayımlamaz. Yerel derleme için aşağıdaki komutları `DraBornGames/DraBornLand` klasöründe çalıştırabilirsin.

Derleme GitHub'ın Linux makinesinde yapılır. Telefonda Android SDK gerekmez. Depo yöneticisi ilk kurulumda özel yedeği güvenli bir yerde saklamalıdır. Yedek ZIP hem imza anahtarını hem parolasını içerir. Dosyayı koda, yayınlara veya sohbet eklerine koymayın.

Termux'ta yöneticinin kendi GitHub oturumuyla aşağıdaki adımları bir kez uygulayın. Örnek, yedeğin telefonun İndirilenler klasöründe olduğunu varsayar.

```bash
pkg install gh git openssl-tool unzip
termux-setup-storage
gh auth login
git clone https://github.com/DrabornEagle/DraBornGames.git
cd DraBornGames/DraBornLand
bash android/import-signing.sh "$HOME/storage/downloads/DraBornLand-PRIVATE.zip"
```

Betik yedekteki sertifikayı doğrular ve yalnızca bu deponun GitHub Actions gizli değişkenlerine `DRABORNLAND_KEYSTORE_BASE64` ile `DRABORNLAND_KEYSTORE_PASSWORD` değerlerini yazar. Bu işlem için depo sırlarını yönetme yetkisi gerekir. Şifreli bir kasadaki yedeği kontrol ettikten sonra telefondaki açık kopyayı kaldırın.

GitHub'da **Actions → Android APK → Run workflow** ile `main` dalında paket üretebilirsiniz. Elle başlatılan derleme yayın oluşturmaz. İmza ayarları eksikse yalnızca kurulamayan `unsigned` ara çıktısı oluşur. GitHub Actions imzalı APK'yı ancak özgün sertifikayla doğruladıktan sonra `DraBornLand-Android` çıktısına koyar.

Yeni sürüm için `android/AndroidManifest.xml` dosyasında `versionCode` sayısını artırın. `versionName` ve başlatıcıdaki sürüm numarasını güncelleyin. Test edilen değişiklikleri `main` dalına gönderdikten sonra yeni etiketi gönderin. Örneğin `versionName="0.2"` ve `versionCode="2"` kullanıyorsanız aşağıdaki komutları çalıştırın.

```bash
git tag v0.2
git push origin v0.2
```

Etiket adı `v` ile başlayıp `versionName` ile birebir eşleşmelidir. Akış yeni bir GitHub sürümü oluşturur ve imzalı APK ile SHA-256 dosyasını ekler. Mevcut bir sürümü değiştirmez. Başlatıcı indirmeyi tarayıcıya yönlendirir. Android kurulum için oyuncunun onayını ister.

## Yerel derleme

Linux, Bash, Node.js 22.12+, JDK 21, zip, unzip ve Android SDK Platform 35 ile Build Tools 35.0.0 kullanın. `ANDROID_HOME` SDK dizinine işaret etmelidir. Derleme için Gradle gerekmez.

```bash
npm ci
npm run build
bash android/build.sh --unsigned
```

İmzalamak için özel yedekteki `drabornland.p12` ve `password.txt` dosyalarını deponun dışında, yalnızca size açık bir dizine çıkarın.

```bash
DRA_SIGN_DIR="$HOME/.private/drabornland" bash android/build.sh
"$ANDROID_HOME/build-tools/35.0.0/apksigner" verify --print-certs android/build/DraBornLand-v0.1.apk
```

Sertifika SHA-256 parmak izi `ec0cbf3c0a8e0f99ff9500d434bb20d56d633afd168e95612c529f4542686ce3` olmalıdır. Bu değer her sürümde sabittir. Her APK'nın dosya özeti ayrıca `.apk.sha256` uzantısıyla üretilir.

## Cihazda doğrulama

USB hata ayıklaması için yetkilendirdiğiniz bir test cihazında veya çalışan bir Android emülatöründe SDK Platform Tools kullanabilirsiniz. Tek cihazın bağlı olduğunu `adb devices` ile kontrol edin.

```bash
adb install -r android/build/DraBornLand-v0.1.apk
adb shell am start -W -n com.draborneagle.drabornland/.GameActivity
```

İnterneti kapatıp tek oyunculu bir dünya açın. Bir blok yerleştirin, menüden çıkın ve tekrar girerek kaydı kontrol edin. İnterneti geri açınca çevrimiçi lobiye giriş yapın. İkinci cihazla aynı dünyaya katılın ve ilk cihazın koyduğu bloğun iki ekranda göründüğünü kontrol edin.

Android görüntüleyiciyi bellek yetersizliği nedeniyle durdurursa veya WebView çökerse **Oyun görüntüsü durdu** penceresi açılır. **Yeniden aç** ile başlatıcıya dönebilirsiniz. Son kayıttan sonraki yerel değişiklikler kaybolabilir. Android System WebView ve Chrome güncellemelerini kontrol edin. Bellek uyarısı aldıysanız arka plandaki uygulamaları kapatın. Özel ROM veya emülatörde sorun sürerse aynı sürümü WebGL 2 destekli fiziksel bir cihazda deneyin.

## Uygulama sınırları

- Paket kimliği `com.draborneagle.drabornland`, ilk sürüm `0.1`, kod `1`.
- `dist/` içeriği APK içine girer. WebView kaynakları `https://appassets.androidplatform.net` altında yerel olarak sunar. Sunucu bu kaynağı CORS listesinde tutmalıdır.
- Uygulama yalnızca internet ve titreşim izinlerini ister. Dosya erişimi, açık metinli HTTP, haricî sayfaların uygulama içinde açılması ve Android yedeklemesi kapalıdır.
- Android geri hareketi açık menüyü kapatmak için `window` üzerinde `draborn-back` olayı üretir. Başlatıcı ana ekranındayken uygulamayı arka plana alır. WebView kimliğinde `DraBornLand/0.1` bulunur.
- `icon.svg` özgün simgenin kaynağıdır. Android uyarlanabilir simgesinde kristal ön planı ayrı çizilir.
