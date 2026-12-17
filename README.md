# CAPTCHA Ödevi

Kullanıcı adı, şifre ve doğrulama kodu (CAPTCHA) ile giriş yapılan bir web sitesi. Konusu web güvenliği.

## Sayfalar
- `index.html`: Giriş sayfası (kullanıcı adı, şifre, doğrulama kodu)
- `kayit.html`: Kayıt sayfası
- `panel.html`: Yalnız giriş yapanların görebildiği sayfa

## Deneme hesabı
- Kullanıcı adı: `demo`
- Şifre: `Demo1234`

## Güvenlik önlemleri
- **CAPTCHA:** Kod, eğik, renkli ve çizgili bir resim olarak çizilir. Her denemeden sonra değişir.
- **Şifre hash + tuz:** Şifreler SHA-256 ile özetlenip rastgele tuzla saklanır. Açık hâlde tutulmaz.
- **Hatalı deneme kilidi:** 3 yanlış denemeden sonra hesap 30 saniye kilitlenir.
- **Belirsiz hata mesajı:** Kullanıcı adının mı şifrenin mi yanlış olduğu söylenmez.
- **Güçlü şifre kuralı:** En az 8 karakter; büyük harf, küçük harf ve rakam zorunlu.
- **Oturum zaman aşımı:** 5 dakika işlem yapılmazsa oturum kapanır.
- **Korumalı sayfa:** Giriş yapmadan panel sayfası açılamaz.

## Çalıştırma
`index.html` dosyasına çift tıklamak yeterli, kurulum gerekmez.

Not: Bu bir ödev projesidir. Kullanıcı bilgileri tarayıcıda (localStorage) saklanır. Gerçek bir sitede bu kontroller sunucuda yapılmalıdır.
