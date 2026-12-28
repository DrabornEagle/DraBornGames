# DraBorn Land çevrimiçi sunucusu

Oyun, Cloudflare Workers üzerinde ayrı bir `drabornland` uygulaması kullanır. [Canlı durum](https://drabornland.draborneagle.workers.dev/health) adresi HTTP hizmetini ve protokol sürümünü gösterir. Hesaplar, arkadaşlıklar, dünyalar ve bloklar, `Land` adlı SQLite tabanlı Durable Object içinde saklanır. Supabase bağlantısı yoktur.

## Arkadaşa katılma

1. Her oyuncu ayrı bir kullanıcı adı ve yalnızca bu oyun için seçtiği bir parola ile kaydolur. Aynı hesapla başka bir cihazdan giriş yapmak önceki oturumu sonlandırır.
2. Arkadaşlar sekmesinde kullanıcı adı ile istek gönderilir. Alıcı isteği kabul eder.
3. Bir oyuncu dünya oluşturur. Diğer oyuncu Arkadaşlar sekmesini yenileyip **Katıl** düğmesine dokunur. Sekiz karakterli dünya kodu da giriş sağlar. Kodu yalnızca güvendiğin kişilerle paylaş. Kodu bilen her kayıtlı oyuncu dünyaya katılıp blokları değiştirebilir.
4. Dünya başına aynı anda beş oyuncu bağlanabilir. Giren ilk istemci yaratıkların davranışlarını yönetir. Ayrıldığında sıradaki oyuncu görevi alır. Dünya sahibinin sürekli çevrimiçi olması gerekmez.

## Kayıt ve güvenlik

- İstemci parolayı Web Crypto PBKDF2-SHA256 ile 600.000 tur işler. HTTPS üzerinden iletilen bu türetilmiş değeri de parola gibi koru. Sunucu her hesap için rastgele tuzla ayrıca 100.000 tur PBKDF2 uygular. Düz metin parola saklanmaz. v0.1'de parola sıfırlama desteği yoktur.
- Yedi günlük oturum anahtarı istemcide yerel olarak tutulur. Sunucuda yalnızca özeti saklanır. WebSocket bağlantısı tek kullanımlık ve 30 saniye geçerli ayrı bir bilet ile açılır. Tarayıcı erişimi oyun sitesi, Android uygulaması ve localhost ile sınırlıdır. Giriş ve ileti hızları sınırlandırılır.
- Oyuncu adı, arkadaşlık ve dünya durumu sunucuda kalır. Çevrimiçi karakterin seviyesi, canı, tokluğu, üssü, konumu, hedefi, çantası ve görevleri hesap ve dünya başına ayrı saklanır. Tek oyunculu kayıt cihazda kalır. Sohbet kalıcı olarak kaydedilmez. Blok değişiklikleri anında, yaratıklar ve saat yaklaşık 30 saniyede bir ve yönetici oyuncu ayrılırken kaydedilir. Boş dünyada zaman ilerlemez.
- Oturum açmış istemcide `online.closeAccount(tamAd, parola)` hesabı, arkadaşlıkları ve hesaba ait dünyaları kalıcı olarak siler. İşlem tüm ilgili dünyaların boş olmasını ve parolanın doğrulanmasını gerektirir. Cihaz kaydı ayrıca temizlenmelidir.
- Bu sürüm küçük ve güvenilir gruplar içindir. Sunucu kimliği, oda üyeliğini, ileti biçimlerini ve yönetici yetkisini doğrular. Hareketler, envanter, hasar ve yaratıklar kısmen istemcide hesaplanır. Rekabetçi oyun için hile koruması sağlamaz.

### Karakter kaydını eşitleme

`online.saveProgress(code,{p,position})` aktif WebSocket üzerinden kayıt isteği yollar. Dönüş değeri `true` ise istek sıraya alınmıştır. Sunucu yalnızca gönderen istemciye `progressSaved` veya `progressFailed` yanıtı verir. `online.join` ile dönen `room.progress` son başarılı kayıttır. İlk girişte veya eski dünyada henüz kişisel kayıt yoksa `null` döner. Bu durumda cihaz yedeği kullanılabilir. Ayrılmadan önce son kaydı gönder. Ani ağ kesintilerinde son değişiklikler sunucuya ulaşmayabilir.

Her bağlantının hesap ve dünya kimliği tek kullanımlık giriş biletiyle belirlenir. Sunucu başka hesap veya dünya belirten paketleri kabul etmez. Her kayıt en fazla 4096 karakterdir. Sunucu eşya adlarını, görevleri, harita işaretlerini ve sayı sınırlarını doğrular. Aynı kayıt tekrar geldiğinde gereksiz yazma yapılmaz. `progression` tablosu ilk istekte mevcut verilere dokunmadan oluşturulur. Bu ekleme Durable Object sınıf etiketini değiştirmez.

## Yerel test

Masaüstünde Node.js 22.19+ ve Miniflare ile izole, geçici bir SQLite örneği çalışır. Test, kayıt, giriş, yetkisiz işlem engeli, arkadaş isteği, beş kişilik oyun, altıncı oyuncu sınırı, sohbet, ortak bloklar, yaratıklar, yönetici devri ve silme akışlarını sınar.

```sh
cd server
npm ci
npm test
npm run dev
```

İkinci terminalde oyun deposunun kökünden çalıştır.

```sh
VITE_LAND_API=http://127.0.0.1:8787 npm run dev
```

`VITE_LAND_API` belirtilmezse istemci canlı sunucuya bağlanır. Web Crypto için localhost veya HTTPS kullan. Android'de Miniflare'ın yerel ikilisini kurmak gerekmez. Telefonla arayüz geliştirmek için projeyi Termux ile çalıştırıp canlı sunucuya bağlanabilirsin.

## Termux üzerinden sunucuyu güncelleme

Worker kodunun harici çalışma zamanı bağımlılığı yoktur. Node.js 22+ yeterlidir. Bu klasördeki dağıtım betiği Cloudflare REST API kullanır. İlgili hesapla sınırlı, Workers Scripts düzenleme yetkili API anahtarı kullan. Kimlikleri kaynak koduna, Git geçmişine veya istemci ortam değişkenlerine ekleme.

```bash
cd server
read -r -p 'Cloudflare hesap kimliği ' CLOUDFLARE_ACCOUNT_ID
read -rs -p 'Cloudflare API anahtarı ' CLOUDFLARE_API_TOKEN
export CLOUDFLARE_ACCOUNT_ID CLOUDFLARE_API_TOKEN
node deploy.js
unset CLOUDFLARE_API_TOKEN CLOUDFLARE_ACCOUNT_ID
```

Canlı kurulumda `v1` şeması zaten vardır. Betik sonraki dağıtımlarda ilk şema adımını göndermez. Sadece boş bir hesapta ve workers.dev alt alanı hazırsa `node deploy.js --first` kullan. Başka hesapta istemcinin `VITE_LAND_API` değerini yeni adrese ayarla. Dağıtım sırasında oyuncuların yeniden bağlanması gerekebilir.

## Ücretsiz kullanım

Workers Free ile uyumlu SQLite depolama ve WebSocket hibernation kullanılır. Cloudflare'ın [Durable Objects fiyatlandırmasına](https://developers.cloudflare.com/durable-objects/platform/pricing/) göre ücretsiz kotalar hesap genelinde paylaşılır. Gelen 20 WebSocket iletisi yaklaşık bir istek sayılır. Beş oyuncu saniyede onar konum, yönetici de saniyede beş dünya özeti gönderirse saatte yaklaşık 9.900 istek oluşur. HTTP istekleri, sohbet ve bloklar ayrıca sayılır. Günlük 100.000 istek sınırı ve SQL kotaları aşılırsa ücretsiz planda bağlantılar sıfırlanma saatine kadar kesilebilir.
