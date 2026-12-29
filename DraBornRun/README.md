<div align="center">

<a href="https://www.draborneagle.com/DraBornGames/DraBornRun/"><img src="docs/film/banner.webp" width="100%" alt="DraBornRun: kahraman kapıdan geçtikçe dünya ve logo voksele, 8 bite, kile, neona ve tuğlaya dönüşüyor"></a>

### Her kapıda dünya boyut ve çizim değiştirir. Sen koşmaya devam et.

<a href="https://www.draborneagle.com/DraBornGames/DraBornRun/"><img src="docs/img/oyna.svg" width="300" alt="Tarayıcıda oyna"></a>
<a href="https://github.com/DrabornEagle/DraBornGames/raw/main/downloads/DraBornRun.apk"><img src="docs/img/indir.svg" width="300" alt="Android için indir"></a>

<img src="docs/img/yol.svg" width="100%" alt="">

</div>

## Kapıdan geç, başka bir oyuna çık

Aynı koşunun ortasında kamera 3D'den 2D'ye, izometriğe ya da tepeden bakışa geçer. Yalnız kamera değil, dünyanın çizimi, müziği ve göstergeler de değişir. Aşağıdaki her klip oyunun kendisinden kaydedildi.

<table>
<tr>
<td width="50%"><img src="docs/film/kapi-blok.webp" width="100%" alt="Küp dünyadan 8 bit dünyaya geçiş"><br><b>Blok Vadisi</b>: 3D küplerden yandan görünen 8 bite</td>
<td width="50%"><img src="docs/film/kapi-neon.webp" width="100%" alt="Neon dünyada yandan görünüşten arkadan görünüşe geçiş"><br><b>Neon Frekans</b>: çizgiden çizgiye, ray üstünde 3D</td>
</tr>
<tr>
<td><img src="docs/film/kapi-kil.webp" width="100%" alt="Low poly yoldan tepeden görünen 16 bit bahçeye geçiş"><br><b>Kil Bahçesi</b>: low poly yoldan tepeden 16 bite</td>
<td><img src="docs/film/kapi-kale.webp" width="100%" alt="Retro 3D köprüden dönen kuleye geçiş"><br><b>Retro Kale</b>: köprüden, etrafında dönülen kuleye</td>
</tr>
</table>

<div align="center">
<img src="docs/film/ada.webp" width="70%" alt="Prizma Adası aynı anda premium voksel, neon, el çizimi, 8 bit, kil, tuğla ve low poly olarak çiziliyor">

**Prizma Adası.** Açık dünya. Tek tuşla bütün ada başka bir stilde yeniden çizilir.
</div>

Blocky Voxel, Micro Voxel, Low Poly, High Poly, Brick Style, Retro 3D, Clay Style, 8 Bit, 16 Bit, HD Pixel Art, Isometric, Hand Drawn, Cinematic 2.5D, Neon Vector ve Premium Voxel. İki de sürpriz var: Origami ve Mürekkep.

## Arkana bakma

Bazı bölümlerin sonu kaçıştır. Boss dünyayı yutarak gelir, müzik savaş düzenine geçer, sen koşarsın.

<table>
<tr>
<td width="50%"><img src="docs/film/boss-ay.webp" width="100%" alt="Kırmızı gözlü, sivri dişli Ay Canavarı kovalıyor"><br><b>Ay Canavarı</b><br>Kırmızı gözlü, sivri dişli. Akşamları açık dünyada da ava çıkar.</td>
<td width="50%"><img src="docs/film/boss-firtina.webp" width="100%" alt="Kaos Fırtınası blokları yutarak kovalıyor"><br><b>Kaos Fırtınası</b><br>Yolu blok blok söküp kendine katar.</td>
</tr>
<tr>
<td><img src="docs/film/boss-karalama.webp" width="100%" alt="Mürekkepten yapılmış Karalama kovalıyor"><br><b>Karalama</b><br>Defterden taşmış öfkeli mürekkep.</td>
<td><img src="docs/film/boss-prizma.webp" width="100%" alt="Prizma Yutan final kovalaması"><br><b>Prizma Yutan</b><br>Final. Karnı dolu ama gözü aç, kaçarken dünya beş kez değişir.</td>
</tr>
</table>

Beşinci boss Çelik Çene, Tuğla Fabrikası'nın dibinde bekliyor.

## Altı kahraman, altı hareket

<img src="docs/img/kahramanlar.svg" width="100%" alt="Alaz süzülür, Lumi çift zıplar, Granit yere çakılır, Volt atılır, Nyx ışınlanır, Pofu bulut koyar">

## Arkadaşınla aynı dünyada

- Takma adla kayıt ol. E-posta istenmez, hesabını kurtarma kodu korur.
- Arkadaşını ekle. Çevrimiçiyse adının yanında **Katıl** çıkar, basınca yanına inersin.
- Beş harfli oda koduyla ya da bağlantıyla da çağırabilirsin. Oda 3-5 kişilik koşular için kuruldu, en çok 8 kişi alır.
- Boss, tuzaklar ve süre herkeste aynı anda işler.
- Günlük Karma: her gün herkese aynı, o güne özel bir yol ve sıralama.

## Launcher

Oyun bir MMORPG istemcisi gibi açılır. Bu depoya yeni yapı gelince Launcher yalnız değişen dosyaları indirir, her birinin özetini doğrular ve oyunu yeni sürümle açar. Yama açılmazsa kendiliğinden eskiye döner. Yeni APK çıktığında onu da indirip kurulum ekranını getirir.

## Kontroller

| | Klavye | Gamepad | Dokunmatik |
|---|---|---|---|
| Koş | WASD ya da ok tuşları | Sol çubuk | Sol yarıda sürükle |
| Zıpla | Boşluk | A | Büyük tuş |
| Yetenek | Shift ya da J | X | Küçük tuş |
| Adada stil değiştir | E | Y | Prizma tuşu |
| Duraklat | Esc | Start | Sağ üst |

<details>
<summary><b>Geliştirme</b></summary>

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # bölümleri bitiren bot, fizik ve içerik testleri
npm run build      # dist/ ve version.json
```

Her bölüm kodla tarif edilir, her model tek bir SDF tarifinden 17 stilde örülür. Test botu on bölümün ve günlük yolların hasar almadan bitirilebildiğini her gönderimde kanıtlar. Sürüm çıkarma, Android derlemesi, imza ve sunucu için [docs/GELISTIRME.md](docs/GELISTIRME.md) dosyasına bak.

| Klasör | İçinde ne var |
|---|---|
| `src/forge` | SDF modeller ve stil başına örgü üreticileri |
| `src/render` | three.js motoru, gölgelendiriciler, gökyüzü, stiller |
| `src/game` | fizik, bölümler, bosslar, test botu |
| `src/ui`, `src/net` | launcher, menü, göstergeler, çevrimiçi istemci |
| `server` | Cloudflare Worker ve Durable Objects |
| `android` | uygulama kabuğu ve GitHub güncelleyici |
| `tools/music` | müziği üreten besteci |

</details>

<div align="center">
<img src="docs/img/yol.svg" width="100%" alt="">

Kod, modeller, bölümler ve müzik bu oyun için sıfırdan üretildi. Yazı tipleri SIL OFL lisanslıdır.<br>
<a href="https://www.draborneagle.com">draborneagle.com</a>
</div>
