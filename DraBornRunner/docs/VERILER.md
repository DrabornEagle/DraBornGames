# Hesap ve oyun verileri

- **Misafir** olarak oynamak için e-posta veya parola gerekmez. Açılan bölümler, skorlar ve tercihler cihazın yerel depolamasında kalır.
- **Kayıtlı oyuncular** için kullanıcı adı ve tuzlanmış parola doğrulayıcısı Cloudflare üzerinde saklanır. Parola, cihazda PBKDF2 ile işlenir. Kimlik doğrulama verilerini veya oturum bilgilerini başkalarıyla paylaşma. Bu sürümde e-posta ile parola sıfırlama yoktur.
- **Oturum** en fazla 30 gün geçerlidir. Hesaptan çıkış ilgili sunucu oturumunu sonlandırır. Açılan bölümler ve en iyi kristal skorları cihazlar arasında eşitlenir. Önceki skor daha yüksekse korunur.
- **Birlikte oyun** için oda üyeleri oyuncu adını, karakterini ve hareketlerini görür. Kabul edilen arkadaşların bir dünyada oynadığını görüp katılabilir. Dünya kodunu bilen oyuncular da katılabilir. Kod son oyuncu ayrılınca geçersiz olur. Arkadaşlıklara listedeki çarpıdan son verebilirsin.
- **Bağlantılar** Cloudflare ve GitHub altyapısını kullanır. Sunucu kötüye kullanım sınırları için IP adresiyle kısa süreli bir sayaç tutar. Güncelleme ve APK istekleri GitHub’a gider. Oyun ilerlemesi, oturum bilgisi ve özel anahtarlar güncelleme deposuna gönderilmez.
- **İlk sürüm sınırları** arasında hareket ve skorların istemci bildirimine dayanması bulunur. Çevrimiçi bağlantı kesilirse parkura tek oyunculu devam edebilirsin. Çok oyunculu odaya dönmek için yeniden katıl.
