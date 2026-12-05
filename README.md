# Gastrova — Modern QR Menü & Restoran CMS

Türkçe | [English](#english)

Gastrova; GitHub Pages üzerinde statik olarak çalışan, çevrimdışı menü sunan ve tarayıcı içi düzenleme araçları sağlayan bir restoran vitrini örneğidir. Harici veritabanı, derleme adımı veya JavaScript paketi gerektirmez.

## Özellikler

- Ana sayfa, menü, hakkımızda, iletişim ve `/admin` rotaları
- Service Worker önbelleği, web uygulaması manifesti ve çevrimdışı menü
- TR, EN, AR, DE ve RU ürün/site metinleri; tarayıcı diline göre ilk seçim
- Ürün varyantları, gramaj, fiyat, enerji, içerik, et türü, alkol/domuz uyarıları, 14 alerjen ve diyet filtreleri
- JSON tabanlı `.syl` ve `.bezeme` dosyaları; tarayıcıda sıkıştırılmış `.sylambar` yerel yedeği
- Tarayıcıda AES-GCM/PBKDF2 ile şifreli yerel parola doğrulaması ve isteğe bağlı PAT kasası
- Canvas QR damga üretimi ve fotoğraflar için dHash benzerlik kontrolü
- JSON verisi düzenleme, yerel kaydetme ve dosya olarak dışa aktarma

## Kurulum ve GitHub Pages'te yayınlama

1. Depoyu kendi GitHub hesabınıza fork edin veya klonlayın.
2. **Settings → Pages** bölümünde `Deploy from a branch`, `main` ve `/ (root)` seçin.
3. Kaydedin; GitHub Pages URL'si `https://<hesap>.github.io/<depo>/` biçiminde olur.
4. Proje köküne özel alan adı bağlarsanız `CNAME` dosyanızı Pages ayarlarından oluşturun.

Tüm rotalar tek `index.html` uygulamasına gider. `404.html`, GitHub Pages'in SPA rotalarını geri yükler. Site dosyaları aynı origin üzerinden sunulmalıdır; Service Worker yalnızca HTTPS veya localhost üzerinde çalışır.

## `/admin` kullanımı

`/admin` paneli başlangıçta demo oturum bilgileri gösterir. Demo verisi yalnızca tarayıcıda saklanır ve kullanıcı oturumu sunucu tarafında doğrulanmaz. Gerçek işletme kullanımında ilk açılışta kendi ana parolanızı oluşturun; menü JSON'unu panelden düzenleyip **Yerel kaydet** ile tarayıcıya kaydedin. **Dosyaları indir** seçeneği güncel menü verisini ve sıkıştırılmış yedeği dışa aktarır.

GitHub Pages statik bir barındırma ortamıdır: istemci tarafındaki parola uygulama kodunu veya yayımlanmış içeriği gizlemez, gerçek erişim kontrolü oluşturmaz. Gizli yönetim verisi için özel depo/harici kimlik doğrulamalı servis kullanın. Web Crypto ile şifreleme, yalnızca desteklenen tarayıcılarda ve yerel kasada bekleyen veriler için koruma sağlar.

### GitHub API ile yayınlama (isteğe bağlı)

Panelde GitHub sahibi/depo adını girin ve yalnızca gerekli `Contents: Read and write` iznine sahip ince kapsamlı bir token sağlayın. Token, parola ile türetilen anahtarla tarayıcı depolamasında şifrelenir; yayın sırasında bellekte çözülür. **Kaydet ve yayınla**, `data/menu.syl` dosyasını GitHub Contents API ile günceller. Token'ı URL'ye, kaynak koduna, issue'lara veya ortak bilgisayara koymayın; işiniz bitince iptal edin. Paylaşılmış/yanlışlıkla yayımlanmış token'ları derhal iptal edin.

## QR Damga üretimi ve doğrulama

Yönetim panelindeki **QR Damga** sekmesinde masa numarası ile çerçeve seçip PNG indirin. QR hedefi mevcut sitenin `/menu?masa=N` adresidir. **Damga doğrula** bölümüne masadaki etiketin fotoğrafını yükleyin; 64-bit dHash farkı, özgün damga görseliyle karşılaştırılır. Bu görsel benzerlik kontrolü sahteciliğe karşı kriptografik kanıt değildir; açı, ışık ve kırpma sonucu etkileyebilir.

## Veri biçimleri ve mevzuat notu

`data/menu.syl` ve `data/site.syl` JSON sözdizimli `.syl` kaynaklarıdır; `data/tema.bezeme` renk/tasarım belirteçlerini içerir. `data/veritabani.sylambar`, başlangıçta sıkıştırılmış JSON taşıyan bir metin kapsayıcısıdır; tarayıcıda güncel yedeği üretilebilir. Menüde 14 temel alerjen, içerik ve beslenme uyarısı alanları örnek veri olarak yer alır.

Bu örnek uygulama mevzuat danışmanlığı veya uygunluk sertifikası değildir. Ürün bileşenleri, çapraz bulaşma, alerjen beyanı, porsiyon enerjisi, et/alkol bildirimleri ve fiyat bilgilerini işletme doğrulamalı; yürürlükteki Türkiye ve AB mevzuatını yetkin danışmanla teyit etmelidir. Bilgilerin eksik veya güncel olmamasından uygulama sorumlu tutulamaz.

## English

Gastrova is a dependency-free static restaurant CMS demo for GitHub Pages, with an offline-first menu and browser-based editing tools.

### Setup and publishing

Fork or clone the repository. In **Settings → Pages**, choose **Deploy from a branch**, `main`, and `/ (root)`. The site URL is `https://<account>.github.io/<repository>/`. Routes are handled by the single-page app; `404.html` restores deep links on GitHub Pages. Service workers require HTTPS or localhost.

### Admin and local data

Open `/admin` to edit the menu JSON, save it in this browser, or download a menu and compressed backup. The demo credentials shown by the page are for demonstration only. Static client-side password checks cannot protect source code or provide server-side authorization. Use a private repository or an authenticated backend for confidential administration.

An optional fine-grained GitHub token with only **Contents: Read and write** permission can publish `data/menu.syl` through the GitHub Contents API. The token is encrypted in browser storage using a key derived from the admin password and is decrypted in memory only when publishing. Never put tokens in source, URLs, or public repositories; revoke any exposed token.

### QR, dHash and compliance

The **QR Stamp** tab produces table-specific PNG codes for `/menu?masa=N`. The **Verify stamp** tab compares a photo with the original using 64-bit dHash. This is a visual similarity aid, not cryptographic anti-counterfeiting proof.

Allergen, ingredient, dietary, energy and warning fields are sample data. This project is not legal advice or a compliance certificate. The restaurant must verify all product declarations and current Turkish/EU requirements.

## Teşekkür / Acknowledgements

Bu proje, 'syl' ekosisteminin fikir babası ve geliştiricisi Mustafa SOYLU'nun açık kaynak mimarisi temel alınarak geliştirilmiştir. Kendisine açık kaynak dünyasına katkıları için teşekkür ederiz.

- [syl (Dil ve Tema Motoru)](https://github.com/mustafa-soylu-full-stack-developer/syl)
- [sylambar (Sıkıştırılmış Yerel Veri Deposu)](https://github.com/mustafa-soylu-full-stack-developer/sylambar)
- [sylsir (Şifreleme ve Güvenlik Katmanı)](https://github.com/mustafa-soylu-full-stack-developer/sylsir)
- [syldamga (Görsel Kimlik ve QR Damga Motoru)](https://github.com/mustafa-soylu-full-stack-developer/syldamga)
