# DraBorn Land · Ay Kırığı

**v0.1 · Android sürüm kodu 1** — Bir dünyada en fazla beş kişinin oynayabildiği Türkçe voxel hayatta kalma ve rol yapma oyunu. Web istemcisi Three.js kullanır. Android paketi aynı içeriği çevrimdışı da çalıştırır.

[Tarayıcıda oyna](https://www.draborneagle.com/DraBornGames/DraBornLand/) · [Android APK](https://github.com/DrabornEagle/DraBornGames/raw/main/downloads/DraBornLand.apk) · [Sunucu durumu](https://drabornland.draborneagle.workers.dev/health)

![Ay Kırığı vadisi](public/valley.webp)

## İlk yolculuk

**Çevrimiçi oyna** ile hesabını aç. **Yeni dünya oluştur** ile modunu seç. Arkadaşın sekiz karakterli dünya koduyla katılabilir. Birbirinizi oyuncu adıyla eklerseniz **Arkadaşlar** ekranını yenileyip **Katıl** düğmesini de kullanabilirsiniz. Kodu bilen her kayıtlı oyuncu dünyadaki blokları değiştirebilir.

**Tek oyunculu** için hesap gerekmez. Hayatta kalma ve yaratıcı modun kayıtları ayrıdır. Çevrimiçi dünyalarda arkadaşlar, bloklar ve kişisel ilerleme oyunun Cloudflare sunucusunda saklanır. Tek oyunculu kayıtlar yalnızca cihazda tutulur. Tarayıcı verilerini temizlemek veya APK’yı kaldırmak yerel kayıtları siler.

Lina’ya yaklaş ve el simgesine dokun. İlk görevin üç kütük toplamak. Çantadaki **Üret** ekranından malzeme gereksinimlerini incele. Demir bulmak için doğudaki mağaranın basamaklarını izle. Gece Ay Canavarı yaklaşır. Uzaktan saldırmak için yay veya kristal asa kullan. Şafakta ay çekilir.

- Savaşçı kılıçta, izci yayda ve büyücü asada ek hasar kazanır. Muhafız daha az hasar alır.
- 160 × 160 blokluk dünyada Güneş Ovası, Kırağı Dağları, Yağmur Ormanı ve Kızıl Kumlar bulunur. Beş mağara girişi, üç görev veren ve altı görev var.
- Çantada 23 üretim tarifi bulunur. Tokluk düştüğünde yemek ye. Canın biterse üssünde yeniden doğarsın.
- Harita araziyi ve inşa ettiğin yapıları gösterir. Bir arkadaşını, mağarayı veya bossu seçerek yönünü ve uzaklığını takip edebilirsin. Ev simgesiyle bulunduğun yeri yeni üssün yapabilirsin.
- Yaratıcı modda tüm malzemeler sınırsızdır. Haritadan ışınlanabilir, uçabilir, zamanı değiştirebilir ve Yarık Devi, Buz Ejderi, Kum Hükümdarı veya Ay Canavarı’nı çağırabilirsin.
- Başlatıcı, keşif ve boss savaşı için üç özgün parça vardır. Ses tarayıcıda ilk dokunuşla başlar. Ayarlar menüsünden müzik, vuruş sesi, hassasiyet ve görüntü kalitesini değiştir.

## Kontroller

| Eylem | Bilgisayar | Telefon |
| --- | --- | --- |
| Hareket ve bakış | WASD, Shift, fare veya oklar | Sol çubuk ve ekranda sürükleme |
| Zıpla | Boşluk | Yukarı ok |
| Vur, kaz | Sol tık | Kılıç |
| Blok koy | Sağ tık | Küp |
| Konuş | E | El |
| Eşya seç, tüket | 1–6, tekerlek, R | Alt yuvalar ve Kullan |
| Çanta, harita, görev | B, M, J | Çanta, mini harita, parşömen |
| Sohbet, menü | T, Esc veya P | Konuşma balonu, duraklat |
| Uç, yüksel, alçal | F, boşluk, C | Tüy ve oklar |
| Boss ve zaman | G | Kafatası |

## Termux ile geliştir

Güncel Termux, Node.js 22.12+ ve WebGL 2 destekleyen bir tarayıcı kullan. Projeyi telefonun ortak depolaması yerine Termux ana klasörüne kur.

```bash
pkg update
pkg install git nodejs-lts
cd "$HOME"
git clone --filter=blob:none --sparse https://github.com/DrabornEagle/DraBornGames.git
cd DraBornGames
git sparse-checkout set DraBornLand
cd DraBornGames/DraBornLand
npm ci
npm test
npm run dev
```

Telefonda http://localhost:5173 adresini aç. Düzenlediğin dosyalar otomatik yenilenir. Geliştirme istemcisi varsayılan olarak canlı oyun sunucusuna bağlanır. Sunucuyu izole test etmek için [sunucu rehberine](server/README.md) bak.

## Yayınlama

[Android imzalama, GitHub Actions ve APK yayınlama](android/README.md) kılavuzu ilk kurulum ve sürüm artırma adımlarını içerir. Başlatıcı GitHub Releases üzerindeki en yeni kararlı etiketi denetler. Android kurulum onayı ister. Mevcut uygulamayı kaldırmadan güncelle.

Web sürümünü GitHub’da güncellemek için DrabornEagle_Web deposundaki **DraBornLand web sync** iş akışını başlatabilirsin. Elle aktarım için DraBornGames ve DrabornEagle_Web depolarını yan yana tut. Oyunun test edilen değişikliklerini kaydedip gönderdikten sonra oyun dizininden çalıştır.

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/DrabornEagle/DrabornEagle_Web.git ../../DrabornEagle_Web
git -C ../../DrabornEagle_Web sparse-checkout set DraBornGames/DraBornLand
```

Sonraki yayınlarda yalnızca şu adımlar gerekir.

```bash
git -C ../../DrabornEagle_Web pull --ff-only
npm ci && npm test && npm run build
node scripts/web.mjs
cd ../../DrabornEagle_Web
git add DraBornGames/DraBornLand
git diff --cached --stat
git commit -m "DraBorn Land web sürümünü güncelle"
git push origin main
```

Betik yalnızca derlenmiş oyun dosyalarını ve kaynak sürüm bilgisini kopyalar. Mevcut Office uygulamasını ve başka projeleri korur. Sitenin Pages iş akışı yayını tamamlar. Çalışma zamanı kütüphaneleri ve yazı tipi lisansları [THIRD-PARTY.txt](public/THIRD-PARTY.txt) içindedir.

## v0.1 kapsamı

Küçük arkadaş grupları için tasarlanan bu sürümde ilk bağlı istemci yaratıkları yönetir. Ayrıldığında bu görevi bir sonraki oyuncu devralır. Sunucuda oturum, mesaj doğrulama ve hız sınırları bulunur. Hareket, savaş ve çanta kısmen istemcide hesaplanır. Büyük ölçekli kalıcı MMO sunucusu, rekabetçi hile koruması ve parola sıfırlama bu sürümde yoktur. Cloudflare ücretsiz kotaları hesap genelinde paylaşılır.
