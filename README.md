# Gastrova — Modern QR Menü & Restoran CMS

Türkçe | [English](#english)

Gastrova; GitHub Pages üzerinde statik olarak çalışan, çevrimdışı menü sunan ve tarayıcı içi düzenleme araçları sağlayan bir restoran vitrini örneğidir. Harici veritabanı, derleme adımı veya JavaScript paketi gerektirmez.

## Özellikler

- Ana sayfa, menü, hakkımızda, iletişim ve `/admin` rotaları
- Service Worker önbelleği, web uygulaması manifesti ve çevrimdışı menü
- TR, EN, AR, DE ve RU ürün/site metinleri; tarayıcı diline göre ilk seçim
- Ürün varyantları, gramaj, fiyat, enerji, içerik, et türü, alkol/domuz uyarıları, 14 alerjen ve diyet filtreleri
- Yerel Syl ayrıştırıcısıyla okunan `.syl` ve `.bezeme` kaynakları; tarayıcıda sıkıştırılmış `.sylambar` yedeği
- Tarayıcıda AES-GCM/PBKDF2 ile şifreli yerel parola doğrulaması ve isteğe bağlı PAT kasası
- Canvas QR damga üretimi ve fotoğraflar için dHash benzerlik kontrolü
- Kod göstermeyen form tabanlı CMS: kategori, ürün, alerjen, site sayfaları ve özel sayfa CRUD işlemleri
- Özel dil kodu ekleme ve çeviri alanları; varyant seçimine göre kartta fiyat/gramaj/enerji güncelleme
- Yerel sıkıştırılmış kayıt, menü/site yedeği indirme ve isteğe bağlı GitHub'a yayınlama

## Teknik mimari ve kullanılan teknolojiler

- **HTML5:** Tek sayfalı uygulama kabuğu, erişilebilir formlar ve semantik içerik.
- **CSS3:** Mobil öncelikli düzen, açık/koyu tema ve uygulama bileşenleri.
- **Vanilla JavaScript (ES6+):** Yönlendirme, dil seçimi, menü/alerjen filtreleri, yönetim paneli, QR üretimi ve çevrimdışı akış. React/Vue gibi framework veya çalışma zamanı paketi gerekmez.
- **syl veri/tema biçimi:** `data/menu.syl` ve `data/site.syl`, `@lang primary=tr secondary=en`, `[bölüm]` ve `anahtar: değer` yapısını kullanır. Gastrova'nın sıfır bağımlılıklı `syl.js` ayrıştırıcısı bu Syl sözdizimini, ayrıca CMS için noktalı alan yollarını ve türü korunmuş JSON dizi/nesne değerlerini işler. `data/tema.bezeme`, `@theme` yönergesi ile `[colors]`, `[type]` ve `[radius]` bölümlerini kullanır. Eski JSON biçimindeki dosyalar da geçiş için okunabilir; kaydetme ve dışa aktarma Syl biçimindedir.
- **Deflate + Base64 kapsayıcı:** `data/veritabani.sylambar`, sıkıştırılmış JSON menü yedeğidir. Tarayıcı `CompressionStream`/`DecompressionStream` destekliyorsa yerel sıkıştırılmış kayıt üretip açar.
- **Web Crypto API:** PBKDF2-HMAC-SHA-256 ile anahtar türetme ve AES-256-GCM ile tarayıcıdaki kasa verilerini şifreleme.
- **Service Worker, Web App Manifest ve Canvas:** PWA kurulumu/önbelleği, masa numaralı QR PNG üretimi ve dHash görsel benzerlik kontrolü.
- **GitHub REST API:** İşletme sahibi kendi sınırlı izinli token'ını sağlarsa menü, site ve sıkıştırılmış veri dosyalarını kendi deposuna yayımlama seçeneği.

Ön yüz statik dosyalardan oluştuğu için ayrı bir SQL veritabanı, Node.js/Python uygulama sunucusu veya derleme adımı istemez. GitHub Pages'in ücretsiz planı bu tür kişisel/küçük statik projeleri barındırabilir; kullanım koşulları, trafik limitleri ve GitHub'ın servis durumu geçerlidir. Site internete bağlı farklı telefon ve bilgisayarlardan açılabilir; çevrimdışı önbellek ve yerel düzenlemeler ise cihaz/tarayıcıya özeldir. Bir cihazdaki değişikliği başkalarına dağıtmak için depo dosyalarına yayımlayın.

## Kurulum ve GitHub Pages'te yayınlama

1. Depoyu kendi GitHub hesabınıza fork edin veya klonlayın.
2. **Settings → Pages** bölümünde `Deploy from a branch`, `main` ve `/ (root)` seçin.
3. Kaydedin; GitHub Pages URL'si `https://<hesap>.github.io/<depo>/` biçiminde olur.
4. Proje köküne özel alan adı bağlarsanız `CNAME` dosyanızı Pages ayarlarından oluşturun.

Tüm rotalar tek `index.html` uygulamasına gider. `404.html`, GitHub Pages'in SPA rotalarını geri yükler. Site dosyaları aynı origin üzerinden sunulmalıdır; Service Worker yalnızca HTTPS veya localhost üzerinde çalışır.

## `/admin` kullanımı

Demo sitesinde kullanıcı adı ve parola `admin` / `gastrova2026` olarak önceden doldurulur. Bu herkese açık demo girişidir; gerçek kimlik doğrulama değildir ve gizli veri korumaz. Demo verisi yalnızca ziyaretçinin tarayıcısında saklanır. Yönetim panelinde JSON metni yerine kategori, ürün, alerjen ve kurumsal sayfa formları kullanılır; ürünlere birden çok porsiyon/fiyat varyantı eklenebilir. Kategori, ürün, alerjen, ana sayfa, hakkımızda, iletişim ve özel sayfalar için ekleme/düzenleme/silme akışları vardır. Yeni dil kodu eklendiğinde çeviri alanları formlara eklenir. Değişiklikler otomatik olarak bu tarayıcıda sıkıştırılmış yerel depoya kaydedilir. **Dosyaları indir** seçeneği güncel `menu.syl`, `site.syl` ve `veritabani.sylambar` dosyalarını dışa aktarır.

GitHub Pages statik bir barındırma ortamıdır: istemci tarafındaki parola uygulama kodunu veya yayımlanmış içeriği gizlemez, gerçek erişim kontrolü oluşturmaz. Gizli yönetim verisi için özel depo/harici kimlik doğrulamalı servis kullanın. Web Crypto ile şifreleme, yalnızca desteklenen tarayıcılarda ve yerel kasada bekleyen veriler için koruma sağlar.

### GitHub API ile yayınlama (isteğe bağlı)

Panelde GitHub sahibi/depo adını girin ve yalnızca gerekli `Contents: Read and write` iznine sahip ince kapsamlı bir token sağlayın. Token, parola ile türetilen anahtarla tarayıcı depolamasında şifrelenir; yayın sırasında bellekte çözülür. **Kaydet ve yayınla**, `data/menu.syl`, `data/site.syl` ve `data/veritabani.sylambar` dosyalarını GitHub Contents API ile günceller. Token'ı URL'ye, kaynak koduna, issue'lara veya ortak bilgisayara koymayın; işiniz bitince iptal edin. Paylaşılmış/yanlışlıkla yayımlanmış token'ları derhal iptal edin.

## QR Damga üretimi ve doğrulama

Yönetim panelindeki **QR Damga** sekmesinde masa numarası ile çerçeve seçip PNG indirin. QR hedefi mevcut sitenin `/menu?masa=N` adresidir. **Damga doğrula** bölümüne masadaki etiketin fotoğrafını yükleyin; 64-bit dHash farkı, özgün damga görseliyle karşılaştırılır. Bu görsel benzerlik kontrolü sahteciliğe karşı kriptografik kanıt değildir; açı, ışık ve kırpma sonucu etkileyebilir.

## Veri biçimleri ve mevzuat notu

`.syl` dosyaları `@lang`, köşeli parantezli bölümler ve `anahtar: değer` satırlarından oluşur; örneğin `[product:corba]`, `name.tr: Günün çorbası` ve `variants: [{"name":"Kase","price":95}]`. Gastrova, Syl'in direktif/bölüm/anahtar-değer yapısını CMS için noktalı nested anahtarlar ve türü korumak üzere JSON biçimli dizi/nesne değerleriyle genişletir; bu uzantılar Gastrova'nın `syl.js` ayrıştırıcısı tarafından işlenir. `.bezeme` dosyası `@theme gastrova` ile başlar ve tema değerlerini bölüm bölüm tanımlar. JSON tabanlı eski dosyalar geriye dönük okunabilir. `data/veritabani.sylambar`, Deflate ile sıkıştırılmış JSON menü yedeği taşıyan metin kapsayıcısıdır. Menüde 14 temel alerjen, içerik ve beslenme uyarısı alanları örnek veri olarak yer alır.

Bu örnek uygulama mevzuat danışmanlığı veya uygunluk sertifikası değildir. Ürün bileşenleri, çapraz bulaşma, alerjen beyanı, porsiyon enerjisi, et/alkol bildirimleri ve fiyat bilgilerini işletme doğrulamalı; yürürlükteki Türkiye ve AB mevzuatını yetkin danışmanla teyit etmelidir. Bilgilerin eksik veya güncel olmamasından uygulama sorumlu tutulamaz.

## GitHub dil çubuğu

GitHub'daki Languages çubuğu GitHub Linguist'in desteklediği dil tanımlarından otomatik oluşturulur; depo ayarlarıyla yeni bir özel dil adı eklenemez. Bu depodaki `.syl` ve `.bezeme` dosyaları artık JSON belge değil, bölümlü Syl sözdizimidir ve tarayıcıda `syl.js` ile ayrıştırılır. Bununla birlikte GitHub Linguist'te Syl dil tanımı bulunmadığından, bu uygulama değişikliği Languages çubuğunda otomatik olarak yeni bir "Syl" dili oluşturmaz; bunun için Linguist'in ayrı bir upstream dil desteği kabul etmesi gerekir.

## English

Gastrova is a dependency-free static restaurant CMS demo for GitHub Pages, with an offline-first menu and browser-based editing tools.

### Setup and publishing

Fork or clone the repository. In **Settings → Pages**, choose **Deploy from a branch**, `main`, and `/ (root)`. The site URL is `https://<account>.github.io/<repository>/`. Routes are handled by the single-page app; `404.html` restores deep links on GitHub Pages. Service workers require HTTPS or localhost.

### Admin and local data

Open `/admin` to manage categories, products, allergens, translated content and site pages with forms rather than a raw JSON editor. Add and remove records, edit portion/price variants, and maintain the home, about, contact and custom pages. Changes are saved to compressed browser-local storage; download `menu.syl`, `site.syl` and the compressed database as a backup. The public demo pre-fills `admin` / `gastrova2026`; this is intentionally a demo-only login, not real authentication. Static client-side password checks cannot protect source code or provide server-side authorization. Use a private repository or an authenticated backend for confidential administration.

An optional fine-grained GitHub token with only **Contents: Read and write** permission can publish `data/menu.syl`, `data/site.syl` and `data/veritabani.sylambar` through the GitHub Contents API. The token is encrypted in browser storage using a key derived from the admin password and is decrypted in memory only when publishing. Never put tokens in source, URLs, or public repositories; revoke any exposed token.

### The syl ecosystem in this project

- **syl — language and theme engine:** this project stores content in sectioned `.syl` files (`@lang`, `[section]`, `key: value`) and theme tokens in `.bezeme` (`@theme`, `[colors]`, `[type]`, `[radius]`). The local `syl.js` parser handles Gastrova's dotted nested keys and typed JSON literals for CMS arrays/objects, without a build step, runtime package manager, or external parser dependency. Legacy JSON source files remain readable during migration.
- **sylambar — compressed local datastore:** packages JSON data with Deflate compression and supports local create/read/update/delete workflows. Here, `data/veritabani.sylambar` is the compressed menu snapshot; the browser can keep edits locally, export a backup, or publish the files to the restaurant's GitHub repository. The public menu can be opened from any internet-connected phone or computer, but browser-local edits do **not** automatically sync between devices. Publishing the files is what distributes an update to other visitors.
- **sylsir — encryption layer:** demonstrates browser-side AES-GCM encryption with a key derived using PBKDF2. This project uses that approach for a local password check and an optional encrypted GitHub-token vault. Encryption protects stored ciphertext only when the password and device are protected; it is not an absolute promise that nobody can decrypt data. A lost password cannot be recovered, and a static site's public source and published menu are still visible.
- **syldamga — visual identity and QR stamps:** creates framed QR PNGs and compares images using a 64-bit dHash and Hamming distance. In this demo, dHash is a visual similarity hint for a staff member; it is not encryption, face recognition, or cryptographic proof that a label is genuine. A photo-based “visual code that opens a link” would need a separate camera/recognition flow that maps a marker to a URL; this demo's image check does not navigate to a link. Image files, including face photos, would need a separate encryption design and explicit privacy safeguards.

GitHub Pages serves the static application without a dedicated SQL database or application server, which can avoid those hosting costs within GitHub Pages' terms and limits. It still needs a hosting provider and an internet connection for the first visit. The PWA can cache the menu for offline use on the same device/browser; it is not a shared cloud database or an automatic cross-device sync service.

### GitHub discovery metadata (copy-ready)

Suggested repository description: **Offline-first multilingual QR menu and restaurant CMS PWA for GitHub Pages — no SQL server; includes allergen filters, local encrypted token vault and table QR stamps.**

Suggested repository topics: `qr-menu`, `restaurant-menu`, `restaurant-cms`, `pwa`, `syl`, `sylambar`, `sylsir`, `syldamga`, `offline-first`, `turkey-food-regulation`, `allergen-filter`, `github-pages`, `static-site`, `multilingual`, `web-crypto`, `qr-code`, `menu-management`, `turkish-cuisine`.

Topics and a clear description can improve GitHub discovery, but cannot guarantee placement in every search result. The repository owner must set these in **Settings → General → About**.

Suggested profile Project:

- **Title:** Gastrova | Modern QR Menu & Restaurant CMS
- **Description:** Offline-first multilingual restaurant menu and browser CMS. Built with HTML, CSS and vanilla JavaScript; runs on static hosting without a SQL server and includes allergen filters, local encrypted token storage, PWA caching and table QR stamps.
- **Project README:** This repository contains the Gastrova restaurant menu demo. Browse the menu on mobile or desktop, try the public demo admin (`admin` / `gastrova2026`), edit multilingual product data, and generate table-specific QR codes. The demo stores edits in the current browser; it does not provide private authentication or automatic synchronization between devices. See the repository README for setup, GitHub Pages publishing, data formats, encryption limits and QR verification details.

### QR, dHash and compliance

The **QR Stamp** tab produces table-specific PNG codes for `/menu?masa=N`. The **Verify stamp** tab compares a photo with the original using 64-bit dHash. This is a visual similarity aid, not cryptographic anti-counterfeiting proof.

Allergen, ingredient, dietary, energy and warning fields are sample data. This project is not legal advice or a compliance certificate. The restaurant must verify all product declarations and current Turkish/EU requirements.

## Teşekkür / Acknowledgements

Bu proje, 'syl' ekosisteminin fikir babası ve geliştiricisi Mustafa SOYLU'nun açık kaynak mimarisi temel alınarak geliştirilmiştir. Kendisine açık kaynak dünyasına katkıları için teşekkür ederiz.

- [syl (Dil ve Tema Motoru)](https://github.com/mustafa-soylu-full-stack-developer/syl) — Çok dilli içerik ve tema kurallarını proje dosyalarında düzenlemeye yarar. Gastrova bu dosyaları derleme gerektirmeden tarayıcıda okur.
- [sylambar (Sıkıştırılmış Yerel Veri Deposu)](https://github.com/mustafa-soylu-full-stack-developer/sylambar) — JSON verisini Deflate ile sıkıştırır ve yerel CRUD/yedekleme akışına temel olur. Gastrova menüsü SQL sunucusu olmadan tarayıcıda saklanabilir; dışa aktarılabilir veya GitHub'a yayımlanabilir. Yerel kayıt cihazlar arasında kendiliğinden eşitlenmez.
- [sylsir (Şifreleme ve Güvenlik Katmanı)](https://github.com/mustafa-soylu-full-stack-developer/sylsir) — PBKDF2 ile anahtar türetme ve AES-GCM ile tarayıcı içi şifreleme yaklaşımını sunar. Gastrova bunu yerel token kasasında kullanır. Şifreleme mutlak koruma garantisi değildir; parola kaybolursa veri kurtarılamayabilir ve statik sitenin yayımlanan kaynak kodu/görünür içeriği gizli olmaz.
- [syldamga (Görsel Kimlik ve QR Damga Motoru)](https://github.com/mustafa-soylu-full-stack-developer/syldamga) — Çerçeveli QR görselleri üretir ve dHash/Hamming uzaklığıyla iki görselin benzerliğini yaklaşık ölçer. Bu, görsel kontrol yardımcısıdır; fotoğraf şifreleme, yüz tanıma veya kriptografik sahtecilik kanıtı değildir. Fotoğraftan URL açan ayrı bir görsel tanıma akışı geliştirilebilir; mevcut demo bunu yapmaz.

GitHub Pages gibi statik bir barındırma, bu örneği ayrı bir SQL veritabanı ve uygulama sunucusu olmadan yayınlamayı mümkün kılar; sağlayıcının kullanım koşulları ve limitleri yine geçerlidir. Site internete bağlı cihazlardan açılabilir. Çevrimdışı önbellek aynı cihaz/tarayıcı içindir; cihazlar arası otomatik eşitleme için değişiklikleri depoya yayımlamak veya ayrıca bir senkronizasyon servisi kurmak gerekir.
