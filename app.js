(() => {
  "use strict";

  const REPO_BASES = ["/Gastrova-Modern-Yeni-Nesil-QR-Restaurant-Menu", "/gastrova-demo-qr-menu"];
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const matchingBase = REPO_BASES.find((base) => {
    const lowerPath = pathname.toLowerCase();
    const lowerBase = base.toLowerCase();
    return lowerPath === lowerBase || lowerPath.startsWith(`${lowerBase}/`);
  });
  const BASE_PATH = matchingBase ? pathname.slice(0, matchingBase.length) : "";
  const ROUTE_KEY = "gastrova-route";
  const STORAGE_PREFIX = `gastrova:${BASE_PATH || "root"}`;
  const MENU_KEY = `${STORAGE_PREFIX}:menu`;
  const DATABASE_KEY = `${STORAGE_PREFIX}:sylambar`;
  const SITE_KEY = `${STORAGE_PREFIX}:site`;
  const VAULT_KEY = `${STORAGE_PREFIX}:vault`;
  const TOKEN_KEY = `${STORAGE_PREFIX}:github-vault`;
  const HASH_KEY = `${STORAGE_PREFIX}:stamp-hashes`;
  const LANGS = ["tr", "en", "ar", "de", "ru"];
  const LANGUAGE_NAMES = { tr: "Türkçe", en: "English", ar: "العربية", de: "Deutsch", ru: "Русский" };
  const UI = {
    tr: { home: "Ana Sayfa", menu: "Menü", about: "Hakkımızda", contact: "İletişim", admin: "Yönetim", menuTitle: "Mevsimin lezzetleri", search: "Menüde ara…", filters: "Alerjen & diyet filtreleri", all: "Tümü", ingredients: "İçindekiler", allergens: "Alerjenler", meat: "Et türü", calories: "Enerji", alcohol: "Alkol içerir", pork: "Domuz eti/türevi içerir", legal: "Fiyatlarımıza KDV dahildir. Cihazı olmayan misafirlerimiz için basılı menü ve alerjen listemiz mevcuttur.", details: "Detayları gör", notFound: "Bu filtrelerle eşleşen ürün bulunamadı.", adminTitle: "Yönetim paneli", password: "Ana parola", username: "Kullanıcı adı", login: "Panele gir", create: "Parola oluştur ve devam et", demo: "Demo Modu Aktif: Yaptığınız değişiklikler tarayıcınızda anlık test edilir ancak demo sunucuya kaydedilmez. Kendi işletmenizde kullanmak için projeyi indirin veya kendi GitHub Token'ınızı bağlayarak değişiklikleri doğrudan kendi deponuza kaydedin.", save: "Yerel kaydet", download: "Dosyaları indir", publish: "Kaydet ve yayınla", qr: "QR Damga", verify: "Damga doğrula", editor: "Menü verisi", pages: "Kurumsal sayfalar", settings: "Yayın ayarları", table: "Masa numarası", frame: "Çerçeve", generate: "QR oluştur", photo: "Etiket fotoğrafı", compare: "Fotoğrafı karşılaştır", locked: "Parola doğrulanamadı.", saved: "Değişiklikler bu tarayıcıya kaydedildi.", logout: "Oturumu kapat", repo: "GitHub sahibi/depo", token: "Fine-grained GitHub token", savedToken: "Token şifreli kasaya kaydedildi.", loading: "Yükleniyor…" },
    en: { home: "Home", menu: "Menu", about: "Our story", contact: "Contact", admin: "Admin", menuTitle: "Flavours of the season", search: "Search the menu…", filters: "Allergen & diet filters", all: "All", ingredients: "Ingredients", allergens: "Allergens", meat: "Meat type", calories: "Energy", alcohol: "Contains alcohol", pork: "Contains pork/derivatives", legal: "Prices include VAT. Printed menus and allergen lists are available for guests without a device.", details: "View details", notFound: "No items match these filters.", adminTitle: "Admin panel", password: "Master password", username: "Username", login: "Sign in", create: "Create password and continue", demo: "Demo mode: changes are stored in this browser for testing and are not saved to a demo server. Download the project for your business, or connect your own GitHub token to publish to your repository.", save: "Save locally", download: "Download files", publish: "Save and publish", qr: "QR stamp", verify: "Verify stamp", editor: "Menu data", pages: "Site pages", settings: "Publishing settings", table: "Table number", frame: "Frame", generate: "Generate QR", photo: "Label photo", compare: "Compare photo", locked: "Password could not be verified.", saved: "Changes saved in this browser.", logout: "Sign out", repo: "GitHub owner/repository", token: "Fine-grained GitHub token", savedToken: "Token saved in the encrypted vault.", loading: "Loading…" },
    ar: { home: "الرئيسية", menu: "القائمة", about: "قصتنا", contact: "اتصل بنا", admin: "الإدارة", menuTitle: "نكهات الموسم", search: "ابحث في القائمة…", filters: "مرشحات الحساسية والنظام الغذائي", all: "الكل", ingredients: "المكونات", allergens: "مسببات الحساسية", meat: "نوع اللحم", calories: "الطاقة", alcohol: "يحتوي على كحول", pork: "يحتوي على مشتقات لحم الخنزير", legal: "الأسعار تشمل الضريبة. تتوفر قوائم مطبوعة للضيوف.", details: "التفاصيل", notFound: "لا توجد أطباق مطابقة.", adminTitle: "لوحة الإدارة", password: "كلمة المرور الرئيسية", username: "اسم المستخدم", login: "دخول", create: "إنشاء كلمة مرور", demo: "وضع تجريبي: تُحفظ التغييرات في هذا المتصفح فقط.", save: "حفظ محلي", download: "تنزيل الملفات", publish: "حفظ ونشر", qr: "ختم QR", verify: "تحقق من الختم", editor: "بيانات القائمة", pages: "صفحات الموقع", settings: "إعدادات النشر", table: "رقم الطاولة", frame: "الإطار", generate: "إنشاء QR", photo: "صورة الملصق", compare: "مقارنة الصورة", locked: "تعذر التحقق من كلمة المرور.", saved: "تم الحفظ محلياً.", logout: "تسجيل الخروج", repo: "المالك/المستودع", token: "رمز GitHub محدود الصلاحيات", savedToken: "تم حفظ الرمز مشفراً.", loading: "جار التحميل…" },
    de: { home: "Start", menu: "Speisekarte", about: "Über uns", contact: "Kontakt", admin: "Verwaltung", menuTitle: "Aromen der Saison", search: "Speisekarte durchsuchen…", filters: "Allergen- & Ernährungsfilter", all: "Alle", ingredients: "Zutaten", allergens: "Allergene", meat: "Fleischart", calories: "Energie", alcohol: "Enthält Alkohol", pork: "Enthält Schwein/Derivate", legal: "Preise inkl. MwSt. Gedruckte Speisekarten und Allergenlisten sind verfügbar.", details: "Details ansehen", notFound: "Keine passenden Gerichte.", adminTitle: "Adminbereich", password: "Hauptpasswort", username: "Benutzername", login: "Anmelden", create: "Passwort erstellen", demo: "Demomodus: Änderungen werden nur in diesem Browser getestet, nicht auf einem Demodienst gespeichert.", save: "Lokal speichern", download: "Dateien herunterladen", publish: "Speichern und veröffentlichen", qr: "QR-Stempel", verify: "Stempel prüfen", editor: "Menüdaten", pages: "Website-Seiten", settings: "Veröffentlichung", table: "Tischnummer", frame: "Rahmen", generate: "QR erstellen", photo: "Etikettfoto", compare: "Foto vergleichen", locked: "Passwort konnte nicht geprüft werden.", saved: "Im Browser gespeichert.", logout: "Abmelden", repo: "GitHub Besitzer/Repository", token: "Fine-grained GitHub-Token", savedToken: "Token verschlüsselt gespeichert.", loading: "Lädt…" },
    ru: { home: "Главная", menu: "Меню", about: "О нас", contact: "Контакты", admin: "Управление", menuTitle: "Вкус сезона", search: "Поиск по меню…", filters: "Фильтры аллергенов и питания", all: "Все", ingredients: "Состав", allergens: "Аллергены", meat: "Тип мяса", calories: "Энергия", alcohol: "Содержит алкоголь", pork: "Содержит свинину/производные", legal: "Цены включают НДС. Доступны печатные меню и списки аллергенов.", details: "Подробнее", notFound: "Нет подходящих блюд.", adminTitle: "Панель управления", password: "Главный пароль", username: "Имя пользователя", login: "Войти", create: "Создать пароль", demo: "Демо-режим: изменения сохраняются только в этом браузере для проверки.", save: "Сохранить локально", download: "Скачать файлы", publish: "Сохранить и опубликовать", qr: "QR-штамп", verify: "Проверить штамп", editor: "Данные меню", pages: "Страницы сайта", settings: "Публикация", table: "Номер стола", frame: "Рамка", generate: "Создать QR", photo: "Фото этикетки", compare: "Сравнить фото", locked: "Не удалось проверить пароль.", saved: "Сохранено в браузере.", logout: "Выйти", repo: "Владелец/репозиторий GitHub", token: "Токен GitHub с ограниченными правами", savedToken: "Токен сохранён в зашифрованном хранилище.", loading: "Загрузка…" }
  };
  const ALLERGEN_TRANSLATIONS = {
    beef: { tr: "Dana", en: "Beef", ar: "لحم بقري", de: "Rind", ru: "Говядина" },
    lamb: { tr: "Kuzu", en: "Lamb", ar: "ضأن", de: "Lamm", ru: "Баранина" },
    chicken: { tr: "Tavuk", en: "Chicken", ar: "دجاج", de: "Hähnchen", ru: "Курица" },
    seafood: { tr: "Deniz ürünü", en: "Seafood", ar: "مأكولات بحرية", de: "Meeresfrüchte", ru: "Морепродукты" },
    none: { tr: "Et içermez", en: "No meat", ar: "بدون لحم", de: "Fleischlos", ru: "Без мяса" }
  };
  const DIETS = [
    { id: "gluten-free", label: { tr: "Glutensiz", en: "Gluten-free", ar: "خالٍ من الغلوتين", de: "Glutenfrei", ru: "Без глютена" } },
    { id: "dairy-free", label: { tr: "Laktozsuz", en: "Dairy-free", ar: "خالٍ من الألبان", de: "Milchfrei", ru: "Без молочного" } },
    { id: "vegan", label: { tr: "Vegan", en: "Vegan", ar: "نباتي", de: "Vegan", ru: "Веганское" } },
    { id: "peanut-free", label: { tr: "Fıstıksız", en: "Peanut-free", ar: "خالٍ من الفول السوداني", de: "Erdnussfrei", ru: "Без арахиса" } },
    { id: "vegetarian", label: { tr: "Vejetaryen", en: "Vegetarian", ar: "نباتي", de: "Vegetarisch", ru: "Вегетарианское" } }
  ];

  let language = chooseLanguage();
  let menu = null;
  let site = null;
  let route = "/";
  let activeCategory = "all";
  let activeFilters = new Set();
  let query = "";
  let adminPassword = "";
  let adminPanel = false;
  let adminTab = "menu";
  let menuView = "overview";
  let editingCategoryId = null;
  let editingProductId = null;
  let editingAllergenId = null;
  let editingCustomPageId = null;
  let sitePage = "home";
  let adminMessage = "";
  let adminMessageType = "success";
  let generatedQr = null;

  const t = (key) => (UI[language] || UI.tr)[key] || UI.tr[key] || key;
  const availableLanguages = () => [...new Set([
    ...LANGS,
    ...(currentMenu()?.languages || []),
    ...(currentSite()?.languages || [])
  ])];
  const languageLabel = (code) => LANGUAGE_NAMES[code] || code.toUpperCase();
  const safeLanguageCode = (code) => {
    try {
      const canonical = Intl.getCanonicalLocales(code.trim())[0];
      return /^[a-z]{2,3}(?:-[A-Z][a-z]{3})?(?:-[A-Z]{2}|-[0-9]{3})?$/.test(canonical) ? canonical : "";
    } catch (_) {
      return "";
    }
  };
  const localeValue = (value) => typeof value === "string" ? value : value?.[language] || value?.tr || value?.en || "";
  const localize = (value) => {
    if (!value) return "";
    if (typeof value === "object" && !Array.isArray(value)) return localeValue(value);
    return String(value);
  };
  const cloneData = (value) => JSON.parse(JSON.stringify(value));
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const money = (value) => new Intl.NumberFormat(language === "tr" ? "tr-TR" : language, {
    style: "currency", currency: menu?.currency || "TRY", maximumFractionDigits: 0
  }).format(Number(value) || 0);
  const appRoot = document.getElementById("app");
  const href = (path) => `${BASE_PATH}${path === "/" ? "/" : path}`;
  const routeFromLocation = () => {
    let path = window.location.pathname.replace(/\/+$/, "") || "/";
    if (BASE_PATH && path.startsWith(BASE_PATH)) path = path.slice(BASE_PATH.length) || "/";
    return path === "" ? "/" : path;
  };
  const isDemo = () => {
    const host = window.location.hostname.toLowerCase();
    return host.includes("gastrova-demo-qr-menu") || host.startsWith("demo.") ||
      (host.endsWith(".github.io") && (window.location.pathname.toLowerCase().includes("gastrova-modern-yeni-nesil-qr-restaurant-menu") || window.location.pathname.toLowerCase().includes("gastrova-demo-qr-menu")));
  };
  function chooseLanguage() {
    try {
      const saved = localStorage.getItem("gastrova:language");
      if (saved && availableLanguages().includes(saved)) return saved;
    } catch (error) {
      console.warn("Language preference could not be read.", error);
    }
    const browser = (navigator.language || "tr").slice(0, 2).toLowerCase();
    return LANGS.includes(browser) ? browser : "tr";
  }
  function customPageView(page) {
    const content = localeValue(page.content);
    const image = page.image ? `<img src="${escapeHtml(page.image)}" alt="${escapeHtml(localeValue(page.title))}" loading="lazy">` : "";
    return `<main class="shell section"><article class="custom-page">
      ${image}<div class="eyebrow">GASTROVA</div><h1>${escapeHtml(localeValue(page.title))}</h1>
      <div class="custom-page-content">${escapeHtml(content).replace(/\n/g, "<br>")}</div>
    </article></main>`;
  }

  async function loadText(file) {
    const response = await fetch(`${BASE_PATH}/data/${file}`, { cache: "no-cache" });
    if (!response.ok) throw new Error(`${file} yüklenemedi (${response.status}).`);
    return response.text();
  }
  async function loadSource(file) {
    return JSON.parse(await loadText(file));
  }
  function currentMenu() {
    return menu;
  }
  function currentSite() {
    return site;
  }
  function setDocumentLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language.split("-")[0] === "ar" ? "rtl" : "ltr";
  }
  function setupTheme(theme) {
    if (!theme?.colors) return;
    const rules = [];
    for (const [name, value] of Object.entries(theme.colors)) {
      if (/^[a-z-]+$/.test(name) && /^#[\da-f]{3,8}$/i.test(value)) rules.push(`--${name}:${value}`);
    }
    if (theme.radius?.card && /^[\d.]+(?:px|rem)$/.test(theme.radius.card)) rules.push(`--radius:${theme.radius.card}`);
    const style = document.createElement("style");
    style.id = "gastrova-theme";
    style.textContent = `:root:not([data-theme="dark"]){${rules.join(";")}}`;
    document.head.append(style);
  }
  function goto(next, push = true) {
    const path = next.split("?")[0];
    const customPage = (currentSite()?.pages || []).some((page) => `/${page.slug}` === path);
    if (!["/", "/menu", "/hakkimizda", "/iletisim", "/admin"].includes(path) && !customPage) next = "/";
    if (push) history.pushState({}, "", href(next));
    route = routeFromLocation();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function navLink(path, key) {
    return `<a href="${escapeHtml(href(path))}" data-route="${path}" class="${route === path ? "active" : ""}">${escapeHtml(t(key))}</a>`;
  }
  function header() {
    return `<header class="site-header"><div class="shell nav">
      <a class="brand" href="${href("/")}" data-route="/">gastro<span>va</span></a>
      <nav class="nav-links" aria-label="Main navigation">
        ${navLink("/", "home")}${navLink("/menu", "menu")}${navLink("/hakkimizda", "about")}${navLink("/iletisim", "contact")}
        ${(currentSite()?.pages || []).map((page) => `<a href="${escapeHtml(href(`/${page.slug}`))}" data-route="/${escapeHtml(page.slug)}" class="${route === `/${page.slug}` ? "active" : ""}">${escapeHtml(localeValue(page.title))}</a>`).join("")}
        ${navLink("/admin", "admin")}
      </nav>
      <div class="nav-tools"><select class="lang-select" id="language-select" aria-label="Language">
        ${availableLanguages().map((lang) => `<option value="${escapeHtml(lang)}" ${lang === language ? "selected" : ""}>${escapeHtml(languageLabel(lang))}</option>`).join("")}
      </select><button class="icon-button" id="theme-toggle" aria-label="Toggle dark mode">${document.documentElement.dataset.theme === "dark" ? "☀" : "☾"}</button></div>
    </div></header>`;
  }
  function footer() {
    const data = currentSite();
    const credits = (data?.credits || []).map((item) => `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.name)}</a>`).join("");
    return `<footer class="site-footer"><div class="shell">
      <div class="footer-top"><div><a class="brand" href="${href("/")}" data-route="/">gastro<span>va</span></a><p>${escapeHtml(localeValue(data?.tagline))}<br>${escapeHtml(data?.footer || "")}</p></div>
      <div class="footer-links" aria-label="Open source credits">${credits}</div></div>
      <div class="copyright">© ${new Date().getFullYear()} Gastrova · ${escapeHtml(data?.contact?.address || "")}</div>
    </div></footer>`;
  }
  function attachCommon() {
    document.querySelectorAll("[data-route]").forEach((link) => link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      goto(link.dataset.route);
    }));
    document.getElementById("language-select")?.addEventListener("change", (event) => {
      language = event.target.value;
      try { localStorage.setItem("gastrova:language", language); } catch (error) { console.warn("Language preference could not be saved.", error); }
      setDocumentLanguage();
      render();
    });
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("gastrova:theme", next); } catch (error) { console.warn("Theme preference could not be saved.", error); }
      render();
    });
  }
  function setSchema(page) {
    const schema = document.getElementById("schema-data");
    const siteData = currentSite();
    const customPage = siteData?.pages?.find((item) => `/${item.slug}` === page);
    const pageTitle = customPage ? `${localeValue(customPage.title)} — Gastrova` :
      page === "/menu" ? `${t("menu")} — Gastrova` :
      page === "/hakkimizda" ? `${t("about")} — Gastrova` :
        page === "/iletisim" ? `${t("contact")} — Gastrova` : "Gastrova — Mevsimin Sofrası";
    document.title = page === "/admin" ? `${t("adminTitle")} — Gastrova` : pageTitle;
    const canonicalUrl = `${window.location.origin}${href(page === "/" ? "/" : page)}`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = canonicalUrl;
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = canonicalUrl;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = localeValue(siteData?.intro) || "Gastrova restaurant menu";
    const base = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: siteData?.brand || "Gastrova",
      servesCuisine: ["Turkish", "Mediterranean"],
      address: { "@type": "PostalAddress", addressLocality: "İstanbul", addressCountry: "TR", streetAddress: siteData?.contact?.address || "" },
      telephone: siteData?.contact?.phone || "",
      url: window.location.origin + href("/")
    };
    if (page === "/menu") {
      base.hasMenu = { "@type": "Menu", name: localeValue(siteData?.tagline), hasMenuSection: currentMenu()?.categories?.map((category) => ({
        "@type": "MenuSection",
        name: localeValue(category.name),
        hasMenuItem: currentMenu()?.products?.filter((product) => product.category === category.id).map((product) => ({
          "@type": "MenuItem", name: localeValue(product.name), description: localeValue(product.description),
          offers: { "@type": "Offer", price: product.variants?.[0]?.price || 0, priceCurrency: currentMenu()?.currency || "TRY" }
        }))
      })) };
    }
    schema.textContent = JSON.stringify(base);
  }
  function homePage() {
    const data = currentSite();
    return `<main>
      <section class="hero"><div class="shell"><div class="hero-content">
        <div class="eyebrow">GASTROVA · KARAKÖY</div><h1>${escapeHtml(localeValue(data?.tagline))}</h1>
        <p>${escapeHtml(localeValue(data?.intro))}</p><a class="button" href="${href("/menu")}" data-route="/menu">${escapeHtml(t("menu"))} <span aria-hidden="true">↗</span></a>
      </div></div></section>
      <section class="section shell"><div class="section-heading"><div><div class="eyebrow">FROM OUR KITCHEN</div><h2>${escapeHtml(t("menuTitle"))}</h2></div><a class="text-link" href="${href("/menu")}" data-route="/menu">${escapeHtml(t("details"))} ↗</a></div>
        <div class="feature-grid">${(currentMenu()?.products || []).slice(0, 3).map((product) => `<article class="feature-card"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(localeValue(product.name))}" loading="lazy"><div class="feature-card-body"><h3>${escapeHtml(localeValue(product.name))}</h3><p>${escapeHtml(localeValue(product.description))}</p></div></article>`).join("")}</div>
      </section>
      <section class="shell section"><div class="story-layout"><img src="assets/images/hero.jpg" alt="Gastrova mevsim mutfağından sofra" loading="lazy"><div><div class="eyebrow">OUR PHILOSOPHY</div><h2>${escapeHtml(t("about"))}</h2><p>${escapeHtml(localeValue(data?.story))}</p><a class="text-link" href="${href("/hakkimizda")}" data-route="/hakkimizda">${escapeHtml(t("details"))} ↗</a></div></div></section>
    </main>`;
  }
  function productLabels(product) {
    const meat = ALLERGEN_TRANSLATIONS[product.meat] || ALLERGEN_TRANSLATIONS.none;
    const labels = [`🥩 ${meat[language] || meat.tr}`];
    if (product.alcohol) labels.push(`🍷 ${t("alcohol")}`);
    if (product.pork) labels.push(`⚠ ${t("pork")}`);
    return labels;
  }
  function cardMarkup(product) {
    const variant = product.variants?.[0] || {};
    const allergens = (product.allergens || []).map((id) => {
      const item = menu.allergens.find((allergen) => allergen.id === id);
      return item ? `<span class="tag">${item.icon} ${escapeHtml(localeValue(item.label))}</span>` : "";
    }).join("");
    const labels = productLabels(product).map((label) => `<span class="tag">${escapeHtml(label)}</span>`).join("");
    const dietTags = (product.diet || []).map((id) => DIETS.find((diet) => diet.id === id)).filter(Boolean)
      .slice(0, 2).map((diet) => `<span class="tag">${escapeHtml(localeValue(diet.label))}</span>`).join("");
    const variants = product.variants || [];
    return `<article class="product-card" data-product="${escapeHtml(product.id)}">
      <img class="product-image" src="${escapeHtml(product.image)}" alt="${escapeHtml(localeValue(product.name))}" loading="lazy">
      <div class="product-body"><div class="product-topline"><h3>${escapeHtml(localeValue(product.name))}</h3><span class="price">${money(variant.price)}</span></div>
        <p class="product-description">${escapeHtml(localeValue(product.description))}</p>
        <div class="tag-row">${labels}${dietTags}${allergens}</div>
        <div class="product-actions"><select class="variant-select" data-card-variant="${escapeHtml(product.id)}" aria-label="Porsiyon seç">${variants.map((item, index) => `<option value="${index}">${escapeHtml(item.name || "")}${item.weight ? ` · ${escapeHtml(item.weight)}` : ""}</option>`).join("")}</select>
        <span class="small-meta">${escapeHtml(variant.weight || "")} · ${Number(variant.kcal) || 0} kcal</span><button class="detail-link" data-product-detail="${escapeHtml(product.id)}">${escapeHtml(t("details"))} ↗</button></div>
      </div>
    </article>`;
  }
  function menuPage() {
    const catalog = currentMenu();
    const categories = catalog?.categories || [];
    const categoryName = (category) => escapeHtml(localeValue(category.name));
    const allFilters = [...(catalog?.allergens || []).map((allergen) => ({
      id: `allergen:${allergen.id}`, label: `${allergen.icon} ${localeValue(allergen.label)}`
    })), ...DIETS.map((diet) => ({ id: `diet:${diet.id}`, label: localeValue(diet.label) }))];
    return `<main class="shell">
      <section class="menu-intro"><div class="eyebrow">GASTROVA · KARAKÖY</div><h1>${escapeHtml(t("menuTitle"))}</h1><p>${escapeHtml(localeValue(currentSite()?.intro))}</p></section>
      <div class="menu-tools"><div class="search-row"><input class="search-input" id="menu-search" type="search" placeholder="${escapeHtml(t("search"))}" value="${escapeHtml(query)}"><button class="button secondary small filter-toggle" id="filter-toggle">${escapeHtml(t("filters"))}</button></div>
        <div class="filters" id="filter-list" ${activeFilters.size ? "" : "hidden"}>${allFilters.map((filter) => `<label class="filter-chip"><input type="checkbox" value="${escapeHtml(filter.id)}" ${activeFilters.has(filter.id) ? "checked" : ""}>${escapeHtml(filter.label)}</label>`).join("")}</div>
      </div>
      <nav class="category-bar" aria-label="Menu categories"><div class="category-list"><button class="category-chip ${activeCategory === "all" ? "selected" : ""}" data-category="all">${escapeHtml(t("all"))}</button>${categories.map((category) => `<button class="category-chip ${activeCategory === category.id ? "selected" : ""}" data-category="${escapeHtml(category.id)}">${categoryName(category)}</button>`).join("")}</div></nav>
      <section class="product-grid" id="product-grid" aria-live="polite"></section>
      <p class="legal-note">${escapeHtml(t("legal"))}</p>
    </main>`;
  }
  function renderProducts() {
    const grid = document.getElementById("product-grid");
    if (!grid) return;
    const catalog = currentMenu();
    const products = (catalog?.products || []).filter((product) => {
      const categoryMatches = activeCategory === "all" || product.category === activeCategory;
      const search = `${localeValue(product.name)} ${localeValue(product.description)} ${localeValue(product.ingredients)}`.toLocaleLowerCase(language);
      const searchMatches = !query || search.includes(query.toLocaleLowerCase(language));
      const filterMatches = [...activeFilters].every((filter) => {
        const [kind, value] = filter.split(":");
        return kind === "allergen" ? !(product.allergens || []).includes(value) : (product.diet || []).includes(value);
      });
      return categoryMatches && searchMatches && filterMatches;
    });
    grid.innerHTML = products.length ? products.map(cardMarkup).join("") : `<div class="empty-state">${escapeHtml(t("notFound"))}</div>`;
    grid.querySelectorAll("[data-product-detail]").forEach((button) => button.addEventListener("click", () => {
      const selected = Number(button.closest(".product-card")?.querySelector("[data-card-variant]")?.value) || 0;
      openProduct(button.dataset.productDetail, selected);
    }));
    grid.querySelectorAll("[data-card-variant]").forEach((select) => select.addEventListener("change", () => {
      const product = catalog.products.find((item) => item.id === select.dataset.cardVariant);
      const variant = product?.variants?.[Number(select.value)];
      const card = select.closest(".product-card");
      if (!variant || !card) return;
      card.querySelector(".price").textContent = money(variant.price);
      card.querySelector(".small-meta").textContent = `${variant.weight || ""} · ${Number(variant.kcal) || 0} kcal`;
    }));
  }
  function openProduct(id, selectedVariant = 0) {
    const product = currentMenu()?.products?.find((item) => item.id === id);
    if (!product) return;
    const overlay = document.createElement("div");
    overlay.className = "modal-backdrop";
    overlay.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(localeValue(product.name))}">
      <button class="modal-close" aria-label="Close">×</button><img src="${escapeHtml(product.image)}" alt="${escapeHtml(localeValue(product.name))}">
      <div class="modal-content"><div class="eyebrow">${escapeHtml(localeValue(currentMenu().categories.find((category) => category.id === product.category)?.name))}</div>
      <h2>${escapeHtml(localeValue(product.name))}</h2><p>${escapeHtml(localeValue(product.description))}</p>
      <div class="field"><label for="variant-choice">${escapeHtml(t("details"))}</label><select id="variant-choice">${(product.variants || []).map((variant, index) => `<option value="${index}" ${index === selectedVariant ? "selected" : ""}>${escapeHtml(variant.name)} · ${escapeHtml(variant.weight)} · ${variant.kcal} kcal · ${money(variant.price)}</option>`).join("")}</select></div>
      <div class="tag-row">${productLabels(product).map((label) => `<span class="tag">${escapeHtml(label)}</span>`).join("")}
        ${(product.allergens || []).map((id) => currentMenu().allergens.find((allergen) => allergen.id === id)).filter(Boolean).map((allergen) => `<span class="tag">${allergen.icon} ${escapeHtml(localeValue(allergen.label))}</span>`).join("")}</div>
      <p><strong>${escapeHtml(t("ingredients"))}:</strong> ${escapeHtml(localeValue(product.ingredients) || "—")}</p>
      <p><strong>${escapeHtml(t("allergens"))}:</strong> ${escapeHtml((product.allergens || []).map((id) => localeValue(currentMenu().allergens.find((item) => item.id === id)?.label)).filter(Boolean).join(", ") || "—")}</p>
      <p id="variant-summary" class="small-meta"></p></div></section>`;
    document.body.append(overlay);
    const close = () => overlay.remove();
    overlay.querySelector(".modal-close").addEventListener("click", close);
    overlay.addEventListener("click", (event) => { if (event.target === overlay) close(); });
    document.addEventListener("keydown", function onEscape(event) {
      if (event.key === "Escape") { close(); document.removeEventListener("keydown", onEscape); }
    }, { once: true });
    const select = overlay.querySelector("#variant-choice");
    const updateVariant = () => {
      const variant = product.variants?.[Number(select.value)] || {};
      overlay.querySelector("#variant-summary").textContent = `${variant.weight || ""} · ${variant.kcal || 0} kcal · ${money(variant.price)}`;
    };
    select.addEventListener("change", updateVariant);
    updateVariant();
  }
  function storyPage() {
    const data = currentSite();
    return `<main class="shell section"><div class="story-layout"><img src="assets/images/hero.jpg" alt="Gastrova mutfağı" loading="lazy"><div><div class="eyebrow">GASTROVA · KARAKÖY</div><h1>${escapeHtml(t("about"))}</h1><p>${escapeHtml(localeValue(data?.story))}</p><a class="button" href="${href("/menu")}" data-route="/menu">${escapeHtml(t("menu"))} ↗</a></div></div></main>`;
  }
  function contactPage() {
    const contact = currentSite()?.contact || {};
    return `<main class="shell section"><div class="eyebrow">COME SAY HELLO</div><h1>${escapeHtml(t("contact"))}</h1><div class="contact-grid">
      <section class="contact-card"><h2>Gastrova</h2><p>${escapeHtml(contact.address || "")}<br><a href="tel:${escapeHtml(contact.phone || "")}">${escapeHtml(contact.phone || "")}</a><br><a href="mailto:${escapeHtml(contact.email || "")}">${escapeHtml(contact.email || "")}</a></p><p>${escapeHtml(localeValue(contact.hours))}</p></section>
      <section class="contact-card"><h2>Find us</h2><p>${escapeHtml(contact.address || "")}</p><a class="text-link" target="_blank" rel="noopener noreferrer" href="https://maps.google.com/?q=${encodeURIComponent(contact.address || "Karaköy İstanbul")}">Open map ↗</a></section>
    </div></main>`;
  }

  function render() {
    route = routeFromLocation();
    setDocumentLanguage();
    const customPage = currentSite()?.pages?.find((item) => `/${item.slug}` === route);
    const page = ["/", "/menu", "/hakkimizda", "/iletisim", "/admin"].includes(route) || customPage ? route : "/";
    setSchema(page);
    const body = page === "/" ? homePage() : page === "/menu" ? menuPage() : page === "/hakkimizda" ? storyPage() : page === "/iletisim" ? contactPage() : page === "/admin" ? adminPage() : customPageView(customPage);
    appRoot.innerHTML = `${header()}${isDemo() && page === "/admin" ? `<div class="shell"><div class="notice">${escapeHtml(t("demo"))}</div></div>` : ""}${body}${footer()}`;
    attachCommon();
    if (page === "/menu") attachMenu();
    if (page === "/admin") attachAdmin();
  }
  function attachMenu() {
    renderProducts();
    document.getElementById("menu-search")?.addEventListener("input", (event) => { query = event.target.value; renderProducts(); });
    document.getElementById("filter-toggle")?.addEventListener("click", () => {
      const list = document.getElementById("filter-list");
      list.hidden = !list.hidden;
    });
    document.querySelectorAll("[data-category]").forEach((button) => button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      document.querySelectorAll("[data-category]").forEach((item) => item.classList.toggle("selected", item === button));
      renderProducts();
    }));
    document.querySelectorAll("#filter-list input").forEach((input) => input.addEventListener("change", () => {
      if (input.checked) activeFilters.add(input.value); else activeFilters.delete(input.value);
      renderProducts();
    }));
  }

  function adminPage() {
    if (!adminPanel) return loginMarkup();
    const tabs = [["menu", "Menü yönetimi", "▤"], ["pages", "Site sayfaları", "▣"], ["qr", t("qr"), "▦"], ["verify", t("verify"), "◉"], ["settings", t("settings"), "⚙"]];
    let section = "";
    if (adminTab === "menu") section = menuAdminMarkup();
    if (adminTab === "pages") section = siteAdminMarkup();
    if (adminTab === "qr") section = qrMarkup();
    if (adminTab === "verify") section = verifyMarkup();
    if (adminTab === "settings") section = settingsMarkup();
    return `<main class="shell admin-page">
      <div class="admin-titlebar"><div><div class="eyebrow">GASTROVA CMS · ${isDemo() ? "DEMO" : "YÖNETİM"}</div><h1>${escapeHtml(t("adminTitle"))}</h1></div>
        <button class="button secondary small" id="download-all">↓ İçeriği yedekle</button></div>
      <p id="admin-flash" class="admin-flash ${adminMessageType}" role="status" ${adminMessage ? "" : "hidden"}>${escapeHtml(adminMessage)}</p>
      <div class="admin-layout"><aside class="admin-sidebar">
        <div class="admin-side-brand"><span class="admin-brand-mark">g</span><div><strong>Gastrova</strong><small>Restaurant CMS</small></div></div>
        <nav class="admin-tabs" aria-label="Yönetim bölümleri">${tabs.map(([id, label, icon]) => `<button class="admin-tab ${adminTab === id ? "active" : ""}" data-admin-tab="${id}"><span aria-hidden="true">${icon}</span>${escapeHtml(label)}</button>`).join("")}</nav>
        <a class="admin-side-link" href="${href("/menu")}" data-route="/menu">↗ Menüyü görüntüle</a>
        <button class="admin-logout" id="logout">Oturumu kapat</button>
      </aside><section class="admin-panel">${section}</section></div>
    </main>`;
  }
  function localizedFields(field, label, value, multiline = false) {
    const values = typeof value === "string" ? { tr: value } : value || {};
    const control = (lang) => multiline
      ? `<textarea data-i18n="${field}" data-lang="${escapeHtml(lang)}" rows="3" placeholder="${escapeHtml(label)}">${escapeHtml(values[lang] || "")}</textarea>`
      : `<input data-i18n="${field}" data-lang="${escapeHtml(lang)}" value="${escapeHtml(values[lang] || "")}" placeholder="${escapeHtml(label)}">`;
    return `<fieldset class="translation-group"><legend>${escapeHtml(label)} · Çoklu dil</legend><div class="translation-grid">${availableLanguages().map((lang) => `<label class="field"><span>${escapeHtml(languageLabel(lang))}</span>${control(lang)}</label>`).join("")}</div></fieldset>`;
  }
  function readLocalized(form, field) {
    const values = {};
    form.querySelectorAll(`[data-i18n="${field}"]`).forEach((input) => {
      const value = input.value.trim();
      if (value) values[input.dataset.lang] = value;
    });
    return values;
  }
  function languageManagerMarkup() {
    return `<section class="language-manager"><div><h3>Site dilleri</h3><p class="admin-hint">Yeni bir dil kodu ekleyin; çeviri alanları tüm ürün ve sayfalarda görünür.</p></div>
      <div class="language-manager-row"><input id="new-language-code" placeholder="fr, es, it, zh-Hans" aria-label="Yeni dil kodu"><button class="button secondary small" id="add-language">Dil ekle</button></div>
      <div class="language-badges">${availableLanguages().map((code) => `<span class="language-badge">${escapeHtml(languageLabel(code))} <small>${escapeHtml(code)}</small></span>`).join("")}</div>
    </section>`;
  }
  function menuAdminMarkup() {
    const subnav = [
      ["overview", "Genel bakış"], ["categories", "Kategoriler"], ["products", "Yemekler & ürünler"], ["allergens", "Alerjenler"]
    ];
    let content = "";
    if (menuView === "overview") {
      const data = currentMenu();
      content = `<div class="cms-stats">
        <article class="cms-stat"><span>Kategoriler</span><strong>${data.categories.length}</strong><button data-menu-view="categories">Yönet →</button></article>
        <article class="cms-stat"><span>Ürünler</span><strong>${data.products.length}</strong><button data-menu-view="products">Yönet →</button></article>
        <article class="cms-stat"><span>Alerjenler</span><strong>${data.allergens.length}</strong><button data-menu-view="allergens">Yönet →</button></article>
      </div><div class="cms-callout"><strong>İçerik kodu değil, form ekranı.</strong><p>Ürün, fiyat varyantı, kategori, alerjen ve çevirileri aşağıdaki yönetim bölümlerinden ekleyip düzenleyin. Kaydettiğiniz değişiklikler bu tarayıcıya yazılır; yayınlamak için GitHub yayın ayarlarını kullanın.</p></div>`;
    } else if (menuView === "categories") content = categoryManagerMarkup();
    else if (menuView === "category-form") content = categoryFormMarkup();
    else if (menuView === "products") content = productManagerMarkup();
    else if (menuView === "product-form") content = productFormMarkup();
    else if (menuView === "allergens") content = allergenManagerMarkup();
    else if (menuView === "allergen-form") content = allergenFormMarkup();
    return `<section class="admin-section">
      <div class="admin-section-heading"><div><div class="eyebrow">MENU CMS</div><h2>Menü yönetimi</h2><p>Kategorileri, yemek kartlarını, porsiyon/fiyat seçeneklerini ve alerjenleri yönetin.</p></div>
        <button class="button secondary small" id="download-files">Dosyaları indir</button></div>
      ${languageManagerMarkup()}
      <nav class="cms-subnav">${subnav.map(([key, label]) => `<button class="cms-subtab ${menuView === key || menuView === `${key}-form` ? "active" : ""}" data-menu-view="${key}">${label}</button>`).join("")}</nav>
      ${content}<p class="status-message" id="cms-status" role="status"></p>
    </section>`;
  }
  function categoryManagerMarkup() {
    const categories = currentMenu().categories;
    return `<div class="cms-list-header"><div><h3>Menü kategorileri</h3><p>Başlangıçlar, ana yemekler, ızgaralar gibi bölümleri yönetin.</p></div><button class="button small" id="add-category">＋ Kategori ekle</button></div>
      <div class="cms-item-list">${categories.map((category) => {
        const count = currentMenu().products.filter((product) => product.category === category.id).length;
        return `<article class="cms-item"><div class="cms-item-icon">▤</div><div class="cms-item-main"><strong>${escapeHtml(localeValue(category.name) || category.id)}</strong><small>${escapeHtml(category.id)} · ${count} ürün</small></div>
          <div class="cms-item-actions"><button class="button secondary small" data-edit-category="${escapeHtml(category.id)}">Düzenle</button><button class="button danger small" data-delete-category="${escapeHtml(category.id)}">Sil</button></div></article>`;
      }).join("") || `<p class="empty-state">Henüz kategori yok.</p>`}</div>
      ${menuView === "category-form" ? categoryFormMarkup() : ""}`;
  }
  function categoryFormMarkup() {
    const category = currentMenu().categories.find((item) => item.id === editingCategoryId);
    return `<form class="cms-form" id="category-form"><div class="cms-form-heading"><div><div class="eyebrow">CATEGORY</div><h3>${category ? "Kategoriyi düzenle" : "Yeni kategori"}</h3></div><button type="button" class="button secondary small" data-menu-view="categories">Vazgeç</button></div>
      <label class="field"><span>Kategori kısa adı (URL/kimlik)</span><input name="id" value="${escapeHtml(category?.id || "")}" placeholder="ornek-kategori" required pattern="[a-zA-Z0-9_-]+"></label>
      ${localizedFields("category-name", "Kategori adı", category?.name)}
      <div class="admin-actions"><button class="button" type="submit">Kategoriyi kaydet</button></div></form>`;
  }
  function productManagerMarkup() {
    const data = currentMenu();
    const categoryFilter = data.categories.map((category) => `<option value="${escapeHtml(category.id)}">${escapeHtml(localeValue(category.name))}</option>`).join("");
    return `<div class="cms-list-header"><div><h3>Yemekler ve ürünler</h3><p>İçerik, alerjen, fotoğraf ve sınırsız porsiyon/fiyat varyantları.</p></div><button class="button small" id="add-product">＋ Ürün ekle</button></div>
      <div class="cms-toolbar"><input class="search-input" id="cms-product-search" placeholder="Ürün ara…"><select class="cms-filter" id="cms-category-filter"><option value="">Tüm kategoriler</option>${categoryFilter}</select></div>
      <div class="cms-item-list" id="cms-product-list">${productRowsMarkup(data.products)}</div>
      ${menuView === "product-form" ? productFormMarkup() : ""}`;
  }
  function productRowsMarkup(products) {
    return products.map((product) => {
      const category = currentMenu().categories.find((item) => item.id === product.category);
      const variants = product.variants || [];
      const prices = variants.map((item) => money(item.price)).join(" · ");
      return `<article class="cms-item"><img class="cms-thumb" src="${escapeHtml(product.image || "assets/images/hero.jpg")}" alt="" loading="lazy">
        <div class="cms-item-main"><strong>${escapeHtml(localeValue(product.name) || product.id)}</strong>
          <small>${escapeHtml(localeValue(category?.name) || "Kategorisiz")} · ${variants.length} varyant · ${escapeHtml(prices)}</small></div>
        <div class="cms-item-actions"><button class="button secondary small" data-edit-product="${escapeHtml(product.id)}">Düzenle</button><button class="button danger small" data-delete-product="${escapeHtml(product.id)}">Sil</button></div></article>`;
    }).join("") || `<p class="empty-state">Arama sonucunda ürün yok.</p>`;
  }
  function productFormMarkup() {
    const product = currentMenu().products.find((item) => item.id === editingProductId);
    const allergens = currentMenu().allergens.map((item) => `<label class="check-option"><input type="checkbox" name="allergens" value="${escapeHtml(item.id)}" ${(product?.allergens || []).includes(item.id) ? "checked" : ""}><span>${escapeHtml(item.icon || "•")} ${escapeHtml(localeValue(item.label) || item.id)}</span></label>`).join("");
    const diets = DIETS.map((item) => `<label class="check-option"><input type="checkbox" name="diet" value="${escapeHtml(item.id)}" ${(product?.diet || []).includes(item.id) ? "checked" : ""}><span>${escapeHtml(localeValue(item.label))}</span></label>`).join("");
    const meat = ["none", "beef", "lamb", "chicken", "seafood"].map((id) => `<option value="${id}" ${(product?.meat || "none") === id ? "selected" : ""}>${escapeHtml(ALLERGEN_TRANSLATIONS[id].tr)}</option>`).join("");
    return `<form class="cms-form" id="product-form"><div class="cms-form-heading"><div><div class="eyebrow">PRODUCT</div><h3>${product ? "Ürünü düzenle" : "Yeni ürün ekle"}</h3></div><button type="button" class="button secondary small" data-menu-view="products">Vazgeç</button></div>
      <div class="form-grid two"><label class="field"><span>Ürün kısa adı</span><input name="id" value="${escapeHtml(product?.id || "")}" placeholder="urun-adi" required pattern="[a-zA-Z0-9_-]+"></label>
        <label class="field"><span>Kategori</span><select name="category" required>${currentMenu().categories.map((category) => `<option value="${escapeHtml(category.id)}" ${product?.category === category.id ? "selected" : ""}>${escapeHtml(localeValue(category.name))}</option>`).join("")}</select></label></div>
      ${localizedFields("product-name", "Ürün adı", product?.name)}
      ${localizedFields("product-description", "Kısa açıklama", product?.description, true)}
      ${localizedFields("product-ingredients", "İçindekiler", product?.ingredients, true)}
      <div class="form-grid two"><label class="field"><span>Görsel yolu veya URL</span><input id="product-image-path" name="image" value="${escapeHtml(product?.image || "")}" placeholder="assets/images/yemek.jpg"></label>
        <label class="field"><span>Bilgisayardan/telefondan görsel yükle</span><input id="product-image-file" type="file" accept="image/*"><small>Tarayıcıda küçültülüp bu cihazda saklanır.</small></label></div>
      <div class="image-preview-wrap"><img id="product-image-preview" class="cms-image-preview" src="${escapeHtml(product?.image || "assets/images/hero.jpg")}" alt="Ürün görseli önizleme"></div>
      <div class="form-grid two"><label class="field"><span>Et türü</span><select name="meat">${meat}</select></label>
        <div class="field"><span>Şeffaflık uyarıları</span><div class="check-grid"><label class="check-option"><input type="checkbox" name="alcohol" ${product?.alcohol ? "checked" : ""}><span>Alkol içerir</span></label><label class="check-option"><input type="checkbox" name="pork" ${product?.pork ? "checked" : ""}><span>Domuz eti/türevi içerir</span></label></div></div></div>
      <fieldset class="cms-fieldset"><legend>14 temel alerjen</legend><div class="check-grid">${allergens}</div></fieldset>
      <fieldset class="cms-fieldset"><legend>Diyet etiketleri</legend><div class="check-grid">${diets}</div></fieldset>
      <fieldset class="cms-fieldset"><legend>Porsiyon / gramaj / enerji / fiyat</legend><div id="variant-list" class="variant-list">${variantRowsMarkup(product?.variants)}</div><button type="button" class="button secondary small" id="add-variant">＋ Varyant ekle</button></fieldset>
      <div class="admin-actions"><button class="button" type="submit">Ürünü kaydet</button></div></form>`;
  }
  function variantRowsMarkup(variants = []) {
    const rows = variants.length ? variants : [{ name: "", weight: "", kcal: "", price: "" }];
    return rows.map((variant, index) => `<div class="variant-row">
      <label class="field"><span>Seçenek adı</span><input data-variant="name" value="${escapeHtml(variant.name || "")}" placeholder="1 porsiyon / Büyük"></label>
      <label class="field"><span>Gramaj / hacim</span><input data-variant="weight" value="${escapeHtml(variant.weight || "")}" placeholder="200 g / 500 ml"></label>
      <label class="field"><span>Enerji (kcal)</span><input data-variant="kcal" type="number" min="0" step="1" value="${escapeHtml(variant.kcal ?? "")}"></label>
      <label class="field"><span>Fiyat (TRY)</span><input data-variant="price" type="number" min="0" step="0.01" value="${escapeHtml(variant.price ?? "")}" required></label>
      <button type="button" class="button danger small remove-variant" aria-label="Varyantı sil" ${index === 0 && rows.length === 1 ? "disabled" : ""}>×</button>
    </div>`).join("");
  }
  function allergenManagerMarkup() {
    return `<div class="cms-list-header"><div><h3>Alerjen kataloğu</h3><p>İkon ve dil etiketlerini düzenleyin; ürün kartlarındaki alerjen seçimleri buradan beslenir.</p></div><button class="button small" id="add-allergen">＋ Alerjen ekle</button></div>
      <div class="cms-item-list">${currentMenu().allergens.map((item) => `<article class="cms-item"><div class="cms-item-icon">${escapeHtml(item.icon || "•")}</div><div class="cms-item-main"><strong>${escapeHtml(localeValue(item.label) || item.id)}</strong><small>${escapeHtml(item.id)}</small></div>
      <div class="cms-item-actions"><button class="button secondary small" data-edit-allergen="${escapeHtml(item.id)}">Düzenle</button><button class="button danger small" data-delete-allergen="${escapeHtml(item.id)}">Sil</button></div></article>`).join("")}
      ${menuView === "allergen-form" ? allergenFormMarkup() : ""}</div>`;
  }
  function allergenFormMarkup() {
    const item = currentMenu().allergens.find((allergen) => allergen.id === editingAllergenId);
    return `<form class="cms-form" id="allergen-form"><div class="cms-form-heading"><div><div class="eyebrow">ALLERGEN</div><h3>${item ? "Alerjeni düzenle" : "Alerjen ekle"}</h3></div><button type="button" class="button secondary small" data-menu-view="allergens">Vazgeç</button></div>
      <div class="form-grid two"><label class="field"><span>Kısa ad</span><input name="id" value="${escapeHtml(item?.id || "")}" required pattern="[a-zA-Z0-9_-]+"></label><label class="field"><span>İkon / emoji</span><input name="icon" value="${escapeHtml(item?.icon || "⚠")}" maxlength="8"></label></div>
      ${localizedFields("allergen-label", "Alerjen adı", item?.label)}
      <div class="admin-actions"><button class="button" type="submit">Alerjeni kaydet</button></div></form>`;
  }
  function siteAdminMarkup() {
    const pages = [["home", "Ana sayfa"], ["about", "Hakkımızda"], ["contact", "İletişim"], ["custom", "Ek sayfalar"]];
    let editor = "";
    if (sitePage === "home") editor = `<form id="site-home-form" class="cms-form"><h3>Ana sayfa içeriği</h3>${localizedFields("tagline", "Başlık / slogan", currentSite().tagline)}${localizedFields("intro", "Tanıtım metni", currentSite().intro, true)}<div class="admin-actions"><button class="button" type="submit">Ana sayfayı kaydet</button></div></form>`;
    if (sitePage === "about") editor = `<form id="site-about-form" class="cms-form"><h3>Hakkımızda içeriği</h3>${localizedFields("story", "Hikâyemiz", currentSite().story, true)}<div class="admin-actions"><button class="button" type="submit">Sayfayı kaydet</button></div></form>`;
    if (sitePage === "contact") {
      const contact = currentSite().contact || {};
      editor = `<form id="site-contact-form" class="cms-form"><h3>İletişim bilgileri</h3><div class="form-grid two">
        <label class="field"><span>Adres</span><input name="address" value="${escapeHtml(contact.address || "")}"></label>
        <label class="field"><span>Telefon</span><input name="phone" type="tel" value="${escapeHtml(contact.phone || "")}"></label>
        <label class="field"><span>E-posta</span><input name="email" type="email" value="${escapeHtml(contact.email || "")}"></label></div>
        ${localizedFields("hours", "Çalışma saatleri", contact.hours, true)}<div class="admin-actions"><button class="button" type="submit">İletişimi kaydet</button></div></form>`;
    }
    if (sitePage === "custom") editor = customPagesMarkup();
    return `<section class="admin-section"><div class="eyebrow">WEBSITE CMS</div><h2>Site sayfaları</h2>
      ${languageManagerMarkup()}<nav class="cms-subnav">${pages.map(([id, label]) => `<button class="cms-subtab ${sitePage === id || (sitePage === "custom-form" && id === "custom") ? "active" : ""}" data-site-page="${id}">${label}</button>`).join("")}</nav>
      ${editor}<p class="status-message" id="site-status" role="status"></p></section>`;
  }
  function customPagesMarkup() {
    const pages = currentSite().pages || [];
    const page = pages.find((item) => item.slug === editingCustomPageId);
    return `<div class="cms-list-header"><div><h3>Ek kurumsal sayfalar</h3><p>Özel kampanya, etkinlik veya restoran bilgi sayfaları ekleyin.</p></div>
      <button type="button" class="button small" id="add-custom-page">＋ Sayfa ekle</button></div>
      ${sitePage === "custom-form" ? `<form id="custom-page-form" class="cms-form"><div class="cms-form-heading"><div><div class="eyebrow">CUSTOM PAGE</div><h3>${page ? "Sayfayı düzenle" : "Yeni sayfa"}</h3></div><button type="button" class="button secondary small" data-site-page="custom">Vazgeç</button></div>
        <label class="field"><span>Adres kısa adı (ör. etkinlikler)</span><input name="slug" value="${escapeHtml(page?.slug || "")}" required pattern="[a-z0-9-]+" placeholder="etkinlikler"></label>
        ${localizedFields("custom-title", "Sayfa başlığı", page?.title)}
        ${localizedFields("custom-content", "Sayfa metni", page?.content, true)}
        <label class="field"><span>Görsel yolu / URL (isteğe bağlı)</span><input name="image" value="${escapeHtml(page?.image || "")}" placeholder="assets/images/etkinlik.jpg"></label>
        <div class="admin-actions"><button class="button" type="submit">Sayfayı kaydet</button></div></form>` :
        `<div class="cms-item-list">${pages.map((item) => `<article class="cms-item"><div class="cms-item-icon">▣</div><div class="cms-item-main"><strong>${escapeHtml(localeValue(item.title) || item.slug)}</strong><small>/${escapeHtml(item.slug)}</small></div><div class="cms-item-actions"><button class="button secondary small" data-edit-custom-page="${escapeHtml(item.slug)}">Düzenle</button><button class="button danger small" data-delete-custom-page="${escapeHtml(item.slug)}">Sil</button></div></article>`).join("") || `<p class="empty-state">Henüz özel sayfa eklenmedi.</p>`}</div>`}`;
  }
  function loginMarkup() {
    const demo = isDemo();
    const existing = (() => { try { return Boolean(localStorage.getItem(VAULT_KEY)); } catch (_) { return false; } })();
    return `<main class="login-page"><section class="login-card">
      <a class="login-brand" href="${href("/")}" data-route="/"><span class="login-brand-mark">g</span><span>gastrova<small>RESTAURANT CMS</small></span></a>
      <div class="login-heading"><span class="login-kicker">${demo ? "PUBLIC DEMO · TEST PANELİ" : "GÜVENLİ YÖNETİM"}</span><h1>Hoş geldiniz</h1><p>Menünüzü ve restoran içeriğinizi tek panelden yönetin.</p></div>
      ${demo ? `<div class="demo-login-note"><strong>Demo hesabı</strong><span>Kullanıcı adı ve parola otomatik dolduruldu: <b>admin / gastrova2026</b></span><small>Bu herkesin erişebildiği bir test hesabıdır; gizli veya gerçek işletme verisi kullanmayın.</small></div>` : ""}
      <form class="login-form" id="login-form">${demo ? `<label class="field"><span>${escapeHtml(t("username"))}</span><input id="username" autocomplete="username" value="admin" required></label>` : ""}
        <label class="field"><span>${escapeHtml(t("password"))}</span><div class="password-control"><input id="admin-password" type="password" autocomplete="current-password" required minlength="${demo ? "1" : "8"}" value="${demo ? "gastrova2026" : ""}"><button type="button" id="toggle-password" aria-label="Parolayı göster">Göster</button></div></label>
        <button class="button login-submit" type="submit">${escapeHtml(demo || existing ? "Yönetim paneline gir" : t("create"))}<span aria-hidden="true">→</span></button>
        <p class="status-message" id="login-status" role="status"></p>
      </form>
      <div class="login-security"><span aria-hidden="true">🔒</span><p>${demo ? "Demo düzenlemeleri bu tarayıcıda saklanır; demo sunucuya gönderilmez." : "Parolanız sunucuya gönderilmez. Statik sitelerde istemci tarafı parola kontrolü gerçek sunucu güvenliği sağlamaz."}</p></div>
      <a class="login-back" href="${href("/menu")}" data-route="/menu">← Menüye dön</a>
    </section></main>`;
  }
  function qrMarkup() {
    return `<section class="admin-section"><h2>${escapeHtml(t("qr"))}</h2><p class="admin-hint">Masa numarasına özel QR kodu, bu sitenin /menu?masa=N adresini açar. dHash karşılaştırma için oluşturulan orijinal damga bu tarayıcıda saklanır.</p>
      <div class="qr-layout"><div><div class="field"><label for="table-number">${escapeHtml(t("table"))}</label><input id="table-number" type="number" min="1" max="999" value="1"></div>
      <div class="field"><label for="qr-frame">${escapeHtml(t("frame"))}</label><select id="qr-frame"><option value="kilim">Kilim</option><option value="gokturk">Göktürk</option><option value="minimal">Minimal</option></select></div>
      <div class="admin-actions"><button class="button small" id="generate-qr">${escapeHtml(t("generate"))}</button><button class="button secondary small" id="download-qr" disabled>PNG indir</button></div><p class="status-message" id="qr-status" role="status"></p></div><div class="qr-preview"><canvas id="qr-canvas" width="1000" height="1000" aria-label="QR preview"></canvas></div></div></section>`;
  }
  function verifyMarkup() {
    return `<section class="admin-section"><h2>${escapeHtml(t("verify"))}</h2><p class="admin-hint">Etiket fotoğrafını seçin. dHash yalnızca görsel benzerliğini ölçer; perspektif, ışık ve kadraj sonucu etkiler ve bu yöntem kriptografik doğrulama sağlamaz.</p>
      <div class="field"><label for="table-check">${escapeHtml(t("table"))}</label><input id="table-check" type="number" min="1" max="999" value="1"></div>
      <div class="field"><label for="stamp-photo">${escapeHtml(t("photo"))}</label><input id="stamp-photo" type="file" accept="image/*"></div>
      <div class="admin-actions"><button class="button small" id="verify-photo">${escapeHtml(t("compare"))}</button></div><p class="status-message" id="verify-status" role="status"></p></section>`;
  }
  function settingsMarkup() {
    return `<section class="admin-section"><h2>${escapeHtml(t("settings"))}</h2>
      <p class="admin-hint">PAT yalnızca bu tarayıcıda, yönetici parolanızdan türetilen anahtarla şifrelenir. Yayınlama sırasında bellekte çözülür. Public reposuna hassas içerik göndermeyin; token'a yalnızca gerekli Contents yazma iznini verin.</p>
      <div class="field"><label for="github-repo">${escapeHtml(t("repo"))}</label><input id="github-repo" placeholder="hesap/depo" autocomplete="off"></div>
      <div class="field"><label for="github-token">${escapeHtml(t("token"))}</label><input id="github-token" type="password" autocomplete="new-password" placeholder="ghp_… / github_pat_…"></div>
      <div class="admin-actions"><button class="button secondary small" id="save-token">Şifreli kasaya al</button><button class="button small" id="publish-menu">${escapeHtml(t("publish"))}</button></div><p class="status-message" id="publish-status" role="status"></p>
      <p class="admin-hint">Bu GitHub API işlemi bu oturumun paylaşılan gizli token'ını kullanmaz; yalnızca bu formdan sağladığınız token ile çalışır. İptal edilen token'ları yeniden kullanmayın.</p></section>`;
  }
  function showAdminMessage(message, type = "success", keepForm = false) {
    adminMessage = message;
    adminMessageType = type;
    if (keepForm) {
      const flash = document.getElementById("admin-flash");
      if (flash) {
        flash.textContent = message;
        flash.className = `admin-flash ${type}`;
        flash.hidden = false;
        return;
      }
    }
    render();
  }
  function slugify(value) {
    return String(value || "").trim().toLowerCase().replace(/ı/g, "i").normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "");
  }
  async function persistMenu() {
    const archive = await makeSylambar(menu);
    localStorage.setItem(DATABASE_KEY, archive);
    localStorage.removeItem(MENU_KEY);
  }
  function persistSite() {
    localStorage.setItem(SITE_KEY, JSON.stringify(site));
  }
  function attachAdmin() {
    document.querySelectorAll("[data-admin-tab]").forEach((button) => button.addEventListener("click", () => {
      adminTab = button.dataset.adminTab;
      adminMessage = "";
      render();
    }));
    document.querySelectorAll("[data-menu-view]").forEach((button) => button.addEventListener("click", () => {
      menuView = button.dataset.menuView;
      if (menuView === "categories") editingCategoryId = null;
      if (menuView === "products") editingProductId = null;
      if (menuView === "allergens") editingAllergenId = null;
      render();
    }));
    document.querySelectorAll("[data-site-page]").forEach((button) => button.addEventListener("click", () => {
      sitePage = button.dataset.sitePage === "custom" && button.closest("#custom-page-form") ? "custom" : button.dataset.sitePage;
      if (sitePage === "custom") editingCustomPageId = null;
      render();
    }));
    document.getElementById("logout")?.addEventListener("click", () => { adminPassword = ""; adminPanel = false; render(); });
    document.getElementById("login-form")?.addEventListener("submit", authenticate);
    document.getElementById("toggle-password")?.addEventListener("click", (event) => {
      const field = document.getElementById("admin-password");
      field.type = field.type === "password" ? "text" : "password";
      event.currentTarget.textContent = field.type === "password" ? "Göster" : "Gizle";
    });
    document.getElementById("download-all")?.addEventListener("click", downloadFiles);
    document.getElementById("download-files")?.addEventListener("click", downloadFiles);
    document.getElementById("add-language")?.addEventListener("click", addLanguage);

    document.getElementById("add-category")?.addEventListener("click", () => { editingCategoryId = null; menuView = "category-form"; render(); });
    document.querySelectorAll("[data-edit-category]").forEach((button) => button.addEventListener("click", () => { editingCategoryId = button.dataset.editCategory; menuView = "category-form"; render(); }));
    document.querySelectorAll("[data-delete-category]").forEach((button) => button.addEventListener("click", () => deleteCategory(button.dataset.deleteCategory)));
    document.getElementById("category-form")?.addEventListener("submit", saveCategory);

    document.getElementById("add-product")?.addEventListener("click", () => { editingProductId = null; menuView = "product-form"; render(); });
    document.querySelectorAll("[data-edit-product]").forEach((button) => button.addEventListener("click", () => { editingProductId = button.dataset.editProduct; menuView = "product-form"; render(); }));
    document.querySelectorAll("[data-delete-product]").forEach((button) => button.addEventListener("click", () => deleteProduct(button.dataset.deleteProduct)));
    document.getElementById("product-form")?.addEventListener("submit", saveProduct);
    document.getElementById("cms-product-search")?.addEventListener("input", updateProductList);
    document.getElementById("cms-category-filter")?.addEventListener("change", updateProductList);
    document.getElementById("product-image-path")?.addEventListener("input", (event) => {
      const preview = document.getElementById("product-image-preview");
      if (preview) preview.src = event.target.value || "assets/images/hero.jpg";
    });
    document.getElementById("product-image-file")?.addEventListener("change", uploadProductImage);
    document.getElementById("add-variant")?.addEventListener("click", () => {
      document.getElementById("variant-list").insertAdjacentHTML("beforeend", variantRowsMarkup([{ name: "", weight: "", kcal: "", price: "" }]));
      bindVariantRemoval();
    });
    bindVariantRemoval();

    document.getElementById("add-allergen")?.addEventListener("click", () => { editingAllergenId = null; menuView = "allergen-form"; render(); });
    document.querySelectorAll("[data-edit-allergen]").forEach((button) => button.addEventListener("click", () => { editingAllergenId = button.dataset.editAllergen; menuView = "allergen-form"; render(); }));
    document.querySelectorAll("[data-delete-allergen]").forEach((button) => button.addEventListener("click", () => deleteAllergen(button.dataset.deleteAllergen)));
    document.getElementById("allergen-form")?.addEventListener("submit", saveAllergen);

    document.getElementById("site-home-form")?.addEventListener("submit", saveHomePage);
    document.getElementById("site-about-form")?.addEventListener("submit", saveAboutPage);
    document.getElementById("site-contact-form")?.addEventListener("submit", saveContactPage);
    document.getElementById("add-custom-page")?.addEventListener("click", () => { editingCustomPageId = null; sitePage = "custom-form"; render(); });
    document.querySelectorAll("[data-edit-custom-page]").forEach((button) => button.addEventListener("click", () => { editingCustomPageId = button.dataset.editCustomPage; sitePage = "custom-form"; render(); }));
    document.querySelectorAll("[data-delete-custom-page]").forEach((button) => button.addEventListener("click", () => deleteCustomPage(button.dataset.deleteCustomPage)));
    document.getElementById("custom-page-form")?.addEventListener("submit", saveCustomPage);

    document.getElementById("generate-qr")?.addEventListener("click", generateQr);
    document.getElementById("download-qr")?.addEventListener("click", downloadQr);
    document.getElementById("verify-photo")?.addEventListener("click", verifyPhoto);
    document.getElementById("save-token")?.addEventListener("click", saveToken);
    document.getElementById("publish-menu")?.addEventListener("click", publishMenu);
  }
  function bindVariantRemoval() {
    document.querySelectorAll(".remove-variant").forEach((button) => button.onclick = () => {
      const rows = document.querySelectorAll(".variant-row");
      if (rows.length > 1) button.closest(".variant-row").remove();
    });
  }
  function updateProductList() {
    const search = document.getElementById("cms-product-search").value.trim().toLocaleLowerCase(language);
    const category = document.getElementById("cms-category-filter").value;
    const filtered = currentMenu().products.filter((product) => {
      const productName = localeValue(product.name).toLocaleLowerCase(language);
      return (!search || productName.includes(search)) && (!category || product.category === category);
    });
    document.getElementById("cms-product-list").innerHTML = productRowsMarkup(filtered);
    document.querySelectorAll("[data-edit-product]").forEach((button) => button.addEventListener("click", () => { editingProductId = button.dataset.editProduct; menuView = "product-form"; render(); }));
    document.querySelectorAll("[data-delete-product]").forEach((button) => button.addEventListener("click", () => deleteProduct(button.dataset.deleteProduct)));
  }
  async function addLanguage() {
    const field = document.getElementById("new-language-code");
    const code = safeLanguageCode(field.value);
    if (!code) { showAdminMessage("Dil kodu geçersiz. Örnek: fr, es, it, zh-Hans.", "error"); return; }
    const previousMenu = cloneData(menu);
    const previousSite = cloneData(site);
    menu.languages = [...new Set([...(menu.languages || LANGS), code])];
    site.languages = [...new Set([...(site.languages || LANGS), code])];
    try {
      await persistMenu();
      persistSite();
      showAdminMessage(`${languageLabel(code)} dili eklendi. Çeviri alanları düzenleme formlarında hazır.`, "success");
    } catch (error) {
      menu = previousMenu;
      site = previousSite;
      showAdminMessage(`Dil eklenemedi: ${error.message}`, "error");
    }
  }
  async function saveCategory(event) {
    event.preventDefault();
    const form = event.currentTarget;
    let id = slugify(form.elements.id.value);
    const name = readLocalized(form, "category-name");
    if (!id) id = slugify(name.tr || Object.values(name)[0]);
    if (!id || !Object.keys(name).length) { showAdminMessage("Kategori adı ve kısa adı gereklidir.", "error", true); return; }
    if (menu.categories.some((item) => item.id === id && item.id !== editingCategoryId)) { showAdminMessage("Bu kategori kısa adı zaten kullanılıyor.", "error", true); return; }
    const previousMenu = cloneData(menu);
    const existing = menu.categories.find((item) => item.id === editingCategoryId);
    if (existing) {
      const oldId = existing.id;
      Object.assign(existing, { id, name });
      if (oldId !== id) menu.products.forEach((product) => { if (product.category === oldId) product.category = id; });
    }
    else menu.categories.push({ id, name });
    try {
      await persistMenu();
      editingCategoryId = null;
      menuView = "categories";
      showAdminMessage("Kategori kaydedildi.", "success");
    } catch (error) { menu = previousMenu; showAdminMessage(`Kategori kaydedilemedi: ${error.message}`, "error", true); }
  }
  async function deleteCategory(id) {
    const count = menu.products.filter((product) => product.category === id).length;
    if (count) { showAdminMessage(`Bu kategoride ${count} ürün var. Önce ürünleri başka kategoriye taşıyın veya silin.`, "error"); return; }
    if (!window.confirm("Bu kategoriyi silmek istiyor musunuz?")) return;
    const previousMenu = cloneData(menu);
    menu.categories = menu.categories.filter((item) => item.id !== id);
    try { await persistMenu(); showAdminMessage("Kategori silindi."); }
    catch (error) { menu = previousMenu; showAdminMessage(`Kategori silinemedi: ${error.message}`, "error"); }
  }
  async function saveProduct(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = readLocalized(form, "product-name");
    const description = readLocalized(form, "product-description");
    const ingredients = readLocalized(form, "product-ingredients");
    let id = slugify(form.elements.id.value);
    if (!id) id = slugify(name.tr || Object.values(name)[0]);
    const category = form.elements.category.value;
    const variants = [...form.querySelectorAll(".variant-row")].map((row) => ({
      name: row.querySelector('[data-variant="name"]').value.trim(),
      weight: row.querySelector('[data-variant="weight"]').value.trim(),
      kcal: Number(row.querySelector('[data-variant="kcal"]').value) || 0,
      price: row.querySelector('[data-variant="price"]').value === "" ? NaN : Number(row.querySelector('[data-variant="price"]').value)
    })).filter((variant) => variant.name || variant.weight || Number.isFinite(variant.price));
    if (!id || !Object.keys(name).length || !category) { showAdminMessage("Ürün adı, kısa adı ve kategori gereklidir.", "error", true); return; }
    if (menu.products.some((item) => item.id === id && item.id !== editingProductId)) { showAdminMessage("Bu ürün kısa adı zaten kullanılıyor.", "error", true); return; }
    if (!variants.length || variants.some((variant) => !variant.name || !Number.isFinite(variant.price) || variant.price < 0)) { showAdminMessage("Her fiyat seçeneğine bir ad ve geçerli bir fiyat girin.", "error", true); return; }
    const previousMenu = cloneData(menu);
    const existing = menu.products.find((item) => item.id === editingProductId);
    const product = {
      ...(existing || {}),
      id, category, name, description, ingredients,
      image: form.elements.image.value.trim() || "assets/images/hero.jpg",
      allergens: [...form.querySelectorAll('input[name="allergens"]:checked')].map((input) => input.value),
      diet: [...form.querySelectorAll('input[name="diet"]:checked')].map((input) => input.value),
      meat: form.elements.meat.value,
      alcohol: form.elements.alcohol.checked,
      pork: form.elements.pork.checked,
      variants
    };
    if (existing) Object.assign(existing, product); else menu.products.push(product);
    try {
      await persistMenu();
      editingProductId = null;
      menuView = "products";
      showAdminMessage("Ürün ve fiyat seçenekleri kaydedildi.", "success");
    } catch (error) { menu = previousMenu; showAdminMessage(`Ürün kaydedilemedi: ${error.message}`, "error", true); }
  }
  async function deleteProduct(id) {
    const product = menu.products.find((item) => item.id === id);
    if (!product || !window.confirm(`“${localeValue(product.name)}” ürününü silmek istiyor musunuz?`)) return;
    const previousMenu = cloneData(menu);
    menu.products = menu.products.filter((item) => item.id !== id);
    try { await persistMenu(); showAdminMessage("Ürün silindi."); }
    catch (error) { menu = previousMenu; showAdminMessage(`Ürün silinemedi: ${error.message}`, "error"); }
  }
  async function uploadProductImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    try {
      if (!file.type.startsWith("image/") || file.size > 12 * 1024 * 1024) throw new Error("Görsel seçin; yükleme dosyası 12 MB'tan küçük olmalı.");
      const objectUrl = URL.createObjectURL(file);
      const image = new Image();
      let blob;
      try {
        image.src = objectUrl;
        await image.decode();
        const scale = Math.min(1, 1400 / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        blob = await new Promise((resolve, reject) => canvas.toBlob((result) => result ? resolve(result) : reject(new Error("Görsel küçültülemedi.")), "image/jpeg", 0.82));
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
      if (blob.size > 900 * 1024) throw new Error("Küçültülen görsel 900 KB sınırını aşıyor; daha küçük bir görsel deneyin.");
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Görsel okunamadı."));
        reader.readAsDataURL(blob);
      });
      document.getElementById("product-image-path").value = dataUrl;
      document.getElementById("product-image-preview").src = dataUrl;
    } catch (error) {
      showAdminMessage(`Görsel eklenemedi: ${error.message}`, "error", true);
    }
  }
  async function saveAllergen(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const id = slugify(form.elements.id.value);
    const label = readLocalized(form, "allergen-label");
    if (!id || !Object.keys(label).length) { showAdminMessage("Alerjen kısa adı ve en az bir dilde etiketi gerekli.", "error", true); return; }
    if (menu.allergens.some((item) => item.id === id && item.id !== editingAllergenId)) { showAdminMessage("Bu alerjen kısa adı zaten kullanılıyor.", "error", true); return; }
    const previousMenu = cloneData(menu);
    const existing = menu.allergens.find((item) => item.id === editingAllergenId);
    const allergen = { id, label, icon: form.elements.icon.value.trim() || "⚠" };
    if (existing) {
      const oldId = existing.id;
      Object.assign(existing, allergen);
      if (oldId !== id) menu.products.forEach((product) => { product.allergens = (product.allergens || []).map((value) => value === oldId ? id : value); });
    } else menu.allergens.push(allergen);
    try {
      await persistMenu();
      editingAllergenId = null;
      menuView = "allergens";
      showAdminMessage("Alerjen kaydedildi.");
    } catch (error) { menu = previousMenu; showAdminMessage(`Alerjen kaydedilemedi: ${error.message}`, "error", true); }
  }
  async function deleteAllergen(id) {
    if (!window.confirm("Alerjen kataloğundan silinsin mi? İlgili ürün etiketleri de kaldırılır; mevzuat beyanlarını ayrıca doğrulayın.")) return;
    const previousMenu = cloneData(menu);
    menu.allergens = menu.allergens.filter((item) => item.id !== id);
    menu.products.forEach((product) => { product.allergens = (product.allergens || []).filter((value) => value !== id); });
    try { await persistMenu(); showAdminMessage("Alerjen ve ürün etiketleri güncellendi."); }
    catch (error) { menu = previousMenu; showAdminMessage(`Alerjen silinemedi: ${error.message}`, "error"); }
  }
  async function saveHomePage(event) {
    event.preventDefault();
    const previousSite = cloneData(site);
    site.tagline = readLocalized(event.currentTarget, "tagline");
    site.intro = readLocalized(event.currentTarget, "intro");
    try { persistSite(); showAdminMessage("Ana sayfa içeriği bu tarayıcıya kaydedildi."); }
    catch (error) { site = previousSite; showAdminMessage(`Ana sayfa kaydedilemedi: ${error.message}`, "error", true); }
  }
  async function saveAboutPage(event) {
    event.preventDefault();
    const previousSite = cloneData(site);
    site.story = readLocalized(event.currentTarget, "story");
    try { persistSite(); showAdminMessage("Hakkımızda içeriği bu tarayıcıya kaydedildi."); }
    catch (error) { site = previousSite; showAdminMessage(`Hakkımızda kaydedilemedi: ${error.message}`, "error", true); }
  }
  async function saveContactPage(event) {
    event.preventDefault();
    const previousSite = cloneData(site);
    const form = event.currentTarget;
    site.contact = { ...(site.contact || {}), address: form.elements.address.value.trim(), phone: form.elements.phone.value.trim(), email: form.elements.email.value.trim(), hours: readLocalized(form, "hours") };
    try { persistSite(); showAdminMessage("İletişim bilgileri bu tarayıcıya kaydedildi."); }
    catch (error) { site = previousSite; showAdminMessage(`İletişim bilgileri kaydedilemedi: ${error.message}`, "error", true); }
  }
  async function saveCustomPage(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const slug = slugify(form.elements.slug.value);
    const title = readLocalized(form, "custom-title");
    const content = readLocalized(form, "custom-content");
    if (!slug || !Object.keys(title).length || !Object.keys(content).length) { showAdminMessage("Adres kısa adı, başlık ve metin gereklidir.", "error", true); return; }
    if (["menu", "admin", "hakkimizda", "iletisim"].includes(slug)) { showAdminMessage("Bu adres sistem sayfası tarafından kullanılıyor.", "error", true); return; }
    if ((site.pages || []).some((page) => page.slug === slug && page.slug !== editingCustomPageId)) { showAdminMessage("Bu sayfa adresi zaten kullanılıyor.", "error", true); return; }
    const previousSite = cloneData(site);
    const page = { slug, title, content, image: form.elements.image.value.trim() };
    site.pages ||= [];
    const existing = site.pages.find((item) => item.slug === editingCustomPageId);
    if (existing) Object.assign(existing, page); else site.pages.push(page);
    try {
      persistSite();
      sitePage = "custom";
      editingCustomPageId = null;
      showAdminMessage("Özel sayfa kaydedildi; menüde bağlantısı oluşturuldu.");
    } catch (error) { site = previousSite; showAdminMessage(`Sayfa kaydedilemedi: ${error.message}`, "error", true); }
  }
  async function deleteCustomPage(slug) {
    const page = site.pages?.find((item) => item.slug === slug);
    if (!page || !window.confirm(`“${localeValue(page.title)}” sayfası silinsin mi?`)) return;
    const previousSite = cloneData(site);
    site.pages = site.pages.filter((item) => item.slug !== slug);
    try { persistSite(); showAdminMessage("Özel sayfa silindi."); }
    catch (error) { site = previousSite; showAdminMessage(`Sayfa silinemedi: ${error.message}`, "error"); }
  }
  async function authenticate(event) {
    event.preventDefault();
    const field = document.getElementById("admin-password");
    const password = field.value;
    const status = document.getElementById("login-status");
    status.className = "status-message";
    try {
      if (isDemo()) {
        const username = document.getElementById("username")?.value;
        if (username !== "admin" || password !== "gastrova2026") throw new Error(t("locked"));
      } else {
        const stored = localStorage.getItem(VAULT_KEY);
        if (!stored) {
          if (password.length < 8) throw new Error("Parola en az 8 karakter olmalı.");
          localStorage.setItem(VAULT_KEY, await encryptText(password, "gastrova-vault-check-v1"));
        } else {
          const valid = await decryptText(password, stored);
          if (valid !== "gastrova-vault-check-v1") throw new Error(t("locked"));
        }
      }
      adminPassword = password;
      adminPanel = true;
      render();
    } catch (error) {
      status.textContent = error.message || t("locked");
      status.classList.add("error");
    }
  }
  async function deriveKey(password, salt) {
    const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 310000, hash: "SHA-256" }, material, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  async function encryptText(password, text) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(password, salt);
    const encrypted = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(text)));
    return JSON.stringify({ version: 1, salt: bytesToBase64(salt), iv: bytesToBase64(iv), data: bytesToBase64(encrypted) });
  }
  async function decryptText(password, record) {
    const item = typeof record === "string" ? JSON.parse(record) : record;
    const key = await deriveKey(password, base64ToBytes(item.salt));
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: base64ToBytes(item.iv) }, key, base64ToBytes(item.data));
    return new TextDecoder().decode(plain);
  }
  function bytesToBase64(bytes) {
    let binary = "";
    for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(binary);
  }
  function base64ToBytes(value) {
    return Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
  }
  function setStatus(id, text, kind = "") {
    const node = document.getElementById(id);
    if (!node) return;
    node.textContent = text;
    node.className = `status-message ${kind}`.trim();
  }
  async function gzipBytes(text) {
    if (!("CompressionStream" in window)) throw new Error("Bu tarayıcı sıkıştırılmış yedek üretimini desteklemiyor.");
    const stream = new Blob([text]).stream().pipeThrough(new CompressionStream("deflate"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  async function gunzipBytes(bytes) {
    if (!("DecompressionStream" in window)) throw new Error("Bu tarayıcı sıkıştırılmış yedekleri açmayı desteklemiyor.");
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate"));
    return new Response(stream).text();
  }
  function downloadBlob(filename, blob) {
    const anchor = document.createElement("a");
    anchor.href = URL.createObjectURL(blob);
    anchor.download = filename;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
  }
  async function makeSylambar(value) {
    const compressed = await gzipBytes(JSON.stringify(value));
    return JSON.stringify({ format: "sylambar/1", codec: "deflate", payload: bytesToBase64(compressed) }, null, 2);
  }
  async function downloadFiles() {
    try {
      const data = currentMenu();
      const archive = await makeSylambar(data);
      const siteData = currentSite();
      downloadBlob("menu.syl", new Blob([window.GastrovaSyl.serializeMenu(data)], { type: "text/plain;charset=utf-8" }));
      downloadBlob("veritabani.sylambar", new Blob([archive], { type: "application/json" }));
      downloadBlob("site.syl", new Blob([window.GastrovaSyl.serializeSite(siteData)], { type: "text/plain;charset=utf-8" }));
      showAdminMessage("Menü, sıkıştırılmış veri tabanı ve site içerikleri indirildi.");
    } catch (error) {
      showAdminMessage(`Yedek indirilemedi: ${error.message}`, "error", true);
    }
  }
  async function saveToken() {
    const token = document.getElementById("github-token")?.value.trim();
    if (!token) { setStatus("publish-status", "Önce token girin.", "error"); return; }
    try {
      localStorage.setItem(TOKEN_KEY, await encryptText(adminPassword, token));
      document.getElementById("github-token").value = "";
      setStatus("publish-status", t("savedToken"), "success");
    } catch (error) {
      setStatus("publish-status", `Token kasaya alınamadı: ${error.message}`, "error");
    }
  }
  async function publishMenu() {
    const status = "publish-status";
    try {
      const ownerRepo = document.getElementById("github-repo").value.trim();
      if (!/^[\w.-]+\/[\w.-]+$/.test(ownerRepo)) throw new Error("Depo biçimi owner/repository olmalı.");
      const tokenInput = document.getElementById("github-token").value.trim();
      let token = tokenInput;
      if (!token) {
        const record = localStorage.getItem(TOKEN_KEY);
        if (!record) throw new Error("Token girin veya önce şifreli kasaya alın.");
        token = await decryptText(adminPassword, record);
      }
      const data = currentMenu();
      const archive = await makeSylambar(data);
      const siteData = currentSite();
      setStatus(status, "GitHub API ile yayınlanıyor…");
      await putGitHubFile(ownerRepo, "data/menu.syl", window.GastrovaSyl.serializeMenu(data), token);
      await putGitHubFile(ownerRepo, "data/veritabani.sylambar", archive, token);
      await putGitHubFile(ownerRepo, "data/site.syl", window.GastrovaSyl.serializeSite(siteData), token);
      if (tokenInput) document.getElementById("github-token").value = "";
      setStatus(status, "Menü, site içerikleri ve sıkıştırılmış yedek depoya gönderildi. GitHub Pages yayını birkaç dakika sürebilir.", "success");
    } catch (error) {
      setStatus(status, `Yayınlama başarısız: ${error.message}`, "error");
    }
  }
  async function putGitHubFile(ownerRepo, path, text, token) {
    const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
    const endpoint = `https://api.github.com/repos/${ownerRepo}/contents/${path}`;
    const currentResponse = await fetch(endpoint, { headers });
    let sha;
    if (currentResponse.ok) sha = (await currentResponse.json()).sha;
    else if (currentResponse.status !== 404) throw new Error(`${path}: GitHub GET ${currentResponse.status}`);
    const response = await fetch(endpoint, {
      method: "PUT", headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ message: `Update ${path} from Gastrova admin`, content: btoa(unescape(encodeURIComponent(text))), ...(sha ? { sha } : {}) })
    });
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      throw new Error(`${path}: GitHub PUT ${response.status}${result.message ? ` — ${result.message}` : ""}`);
    }
  }

  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (() => {
    let value = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = value;
      GF_LOG[value] = i;
      value <<= 1;
      if (value & 0x100) value ^= 0x11d;
    }
    for (let i = 255; i < GF_EXP.length; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();
  function gfMul(a, b) { return !a || !b ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]]; }
  function rsRemainder(data, degree) {
    let generator = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(generator.length + 1).fill(0);
      generator.forEach((value, index) => {
        next[index] ^= value;
        next[index + 1] ^= gfMul(value, GF_EXP[i]);
      });
      generator = next;
    }
    const work = [...data, ...new Array(degree).fill(0)];
    for (let i = 0; i < data.length; i++) {
      const factor = work[i];
      if (factor) for (let j = 0; j < generator.length; j++) work[i + j] ^= gfMul(generator[j], factor);
    }
    return work.slice(data.length);
  }
  function pushBits(target, value, count) {
    for (let i = count - 1; i >= 0; i--) target.push((value >>> i) & 1);
  }
  function encodeQrData(text) {
    const bytes = new TextEncoder().encode(text);
    const specs = [{ version: 1, data: 19, ecc: 7 }, { version: 2, data: 34, ecc: 10 }, { version: 3, data: 55, ecc: 15 }, { version: 4, data: 80, ecc: 20 }, { version: 5, data: 108, ecc: 26 }];
    const spec = specs.find((item) => bytes.length <= item.data - 2);
    if (!spec) throw new Error("Bu QR üretici en fazla 106 UTF-8 bayt kodlayabilir.");
    const bits = [];
    pushBits(bits, 0b0100, 4);
    pushBits(bits, bytes.length, 8);
    bytes.forEach((byte) => pushBits(bits, byte, 8));
    const maxBits = spec.data * 8;
    for (let i = 0; i < Math.min(4, maxBits - bits.length); i++) bits.push(0);
    while (bits.length % 8) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((acc, bit) => (acc << 1) | bit, 0));
    let pad = 0;
    while (data.length < spec.data) data.push(pad++ % 2 ? 0x11 : 0xec);
    return { spec, codewords: [...data, ...rsRemainder(data, spec.ecc)] };
  }
  function bchFormat(data) {
    let value = data << 10;
    for (let bit = 14; bit >= 10; bit--) if ((value >>> bit) & 1) value ^= 0x537 << (bit - 10);
    return ((data << 10) | value) ^ 0x5412;
  }
  function qrMask(mask, row, col) {
    if (mask === 0) return (row + col) % 2 === 0;
    if (mask === 1) return row % 2 === 0;
    if (mask === 2) return col % 3 === 0;
    if (mask === 3) return (row + col) % 3 === 0;
    if (mask === 4) return (Math.floor(row / 2) + Math.floor(col / 3)) % 2 === 0;
    if (mask === 5) return (row * col) % 2 + (row * col) % 3 === 0;
    if (mask === 6) return ((row * col) % 2 + (row * col) % 3) % 2 === 0;
    return ((row + col) % 2 + (row * col) % 3) % 2 === 0;
  }
  function drawFormat(matrix, reserved, mask) {
    const size = matrix.length;
    const bits = bchFormat((1 << 3) | mask);
    const set = (row, col, bit) => { matrix[row][col] = Boolean((bits >>> bit) & 1); reserved[row][col] = true; };
    for (let i = 0; i <= 5; i++) set(i, 8, i);
    set(7, 8, 6); set(8, 8, 7); set(8, 7, 8);
    for (let i = 9; i < 15; i++) set(8, 14 - i, i);
    for (let i = 0; i < 8; i++) set(8, size - 1 - i, i);
    for (let i = 8; i < 15; i++) set(size - 15 + i, 8, i);
    matrix[size - 8][8] = true;
    reserved[size - 8][8] = true;
  }
  function makeQrMatrix(text, forcedMask) {
    const { spec, codewords } = encodeQrData(text);
    const size = 17 + 4 * spec.version;
    const matrix = Array.from({ length: size }, () => new Array(size).fill(false));
    const reserved = Array.from({ length: size }, () => new Array(size).fill(false));
    const setFunction = (row, col, dark) => {
      if (row >= 0 && row < size && col >= 0 && col < size) {
        matrix[row][col] = dark;
        reserved[row][col] = true;
      }
    };
    const finder = (top, left) => {
      for (let dy = -1; dy <= 7; dy++) for (let dx = -1; dx <= 7; dx++) {
        const row = top + dy;
        const col = left + dx;
        const inside = dy >= 0 && dy <= 6 && dx >= 0 && dx <= 6;
        const dark = inside && (dy === 0 || dy === 6 || dx === 0 || dx === 6 || (dy >= 2 && dy <= 4 && dx >= 2 && dx <= 4));
        setFunction(row, col, dark);
      }
    };
    finder(0, 0); finder(0, size - 7); finder(size - 7, 0);
    for (let i = 8; i < size - 8; i++) {
      setFunction(6, i, i % 2 === 0);
      setFunction(i, 6, i % 2 === 0);
    }
    if (spec.version >= 2) {
      const center = 4 * spec.version + 10;
      const centers = [6, center];
      for (const row of centers) for (const col of centers) {
        if (reserved[row][col]) continue;
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
          const distance = Math.max(Math.abs(dx), Math.abs(dy));
          setFunction(row + dy, col + dx, distance === 2 || distance === 0);
        }
      }
    }
    drawFormat(matrix, reserved, 0);
    const stream = [];
    codewords.forEach((byte) => pushBits(stream, byte, 8));
    const build = (mask) => {
      const result = matrix.map((row) => row.slice());
      const lock = reserved.map((row) => row.slice());
      let bit = 0;
      let upward = true;
      for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        for (let step = 0; step < size; step++) {
          const row = upward ? size - 1 - step : step;
          for (let offset = 0; offset < 2; offset++) {
            const col = right - offset;
            if (lock[row][col]) continue;
            const value = bit < stream.length ? stream[bit++] === 1 : false;
            result[row][col] = value !== qrMask(mask, row, col);
          }
        }
        upward = !upward;
      }
      drawFormat(result, lock, mask);
      return result;
    };
    if (forcedMask !== undefined) return build(forcedMask);
    const score = (grid) => {
      let penalty = 0;
      const checkLine = (line) => {
        let run = 1;
        for (let i = 1; i < line.length; i++) {
          if (line[i] === line[i - 1]) run++;
          else { if (run >= 5) penalty += run - 2; run = 1; }
        }
        if (run >= 5) penalty += run - 2;
        const lineString = line.map((bit) => bit ? "1" : "0").join("");
        for (let i = 0; i <= lineString.length - 11; i++) {
          const pattern = lineString.slice(i, i + 11);
          if (pattern === "10111010000" || pattern === "00001011101") penalty += 40;
        }
      };
      for (let row = 0; row < size; row++) checkLine(grid[row]);
      for (let col = 0; col < size; col++) checkLine(grid.map((row) => row[col]));
      let dark = 0;
      for (let row = 0; row < size; row++) for (let col = 0; col < size; col++) {
        if (grid[row][col]) dark++;
        if (row < size - 1 && col < size - 1 && grid[row][col] === grid[row + 1][col] && grid[row][col] === grid[row][col + 1] && grid[row][col] === grid[row + 1][col + 1]) penalty += 3;
      }
      penalty += Math.floor(Math.abs((dark * 100 / (size * size)) - 50) / 5) * 10;
      return penalty;
    };
    let best;
    let min = Infinity;
    for (let mask = 0; mask < 8; mask++) {
      const candidate = build(mask);
      const candidateScore = score(candidate);
      if (candidateScore < min) { min = candidateScore; best = candidate; }
    }
    return best;
  }
  function drawQrToCanvas(text, frame, canvas) {
    const matrix = makeQrMatrix(text);
    const context = canvas.getContext("2d");
    const quiet = 4;
    const padding = 70;
    const codeSize = 860;
    const module = codeSize / (matrix.length + quiet * 2);
    canvas.width = canvas.height = 1000;
    context.fillStyle = frame === "kilim" ? "#f5ead2" : frame === "gokturk" ? "#e5edf0" : "#ffffff";
    context.fillRect(0, 0, 1000, 1000);
    context.strokeStyle = frame === "minimal" ? "#17231e" : frame === "gokturk" ? "#36718b" : "#bd7047";
    context.lineWidth = frame === "minimal" ? 5 : 10;
    context.strokeRect(26, 26, 948, 948);
    if (frame === "kilim") {
      context.lineWidth = 2;
      for (let i = 0; i < 14; i++) {
        const inset = 42 + i * 6;
        context.strokeRect(inset, inset, 1000 - inset * 2, 1000 - inset * 2);
      }
    }
    if (frame === "gokturk") {
      context.fillStyle = "#36718b";
      for (const x of [70, 930]) for (const y of [70, 930]) {
        context.beginPath(); context.arc(x, y, 16, 0, Math.PI * 2); context.fill();
      }
    }
    const total = module * (matrix.length + quiet * 2);
    const left = (1000 - total) / 2;
    const top = (1000 - total) / 2;
    context.fillStyle = "#fff";
    context.fillRect(left, top, total, total);
    context.fillStyle = "#101713";
    for (let row = 0; row < matrix.length; row++) for (let col = 0; col < matrix.length; col++) {
      if (matrix[row][col]) context.fillRect(left + (col + quiet) * module, top + (row + quiet) * module, Math.ceil(module), Math.ceil(module));
    }
    context.fillStyle = frame === "gokturk" ? "#285e74" : "#14231f";
    context.font = "600 24px system-ui, sans-serif";
    context.textAlign = "center";
    const table = new URLSearchParams(new URL(text).search).get("masa");
    context.fillText(`GASTROVA  ·  MASA ${table || ""}`, 500, padding + 15);
  }
  async function generateQr() {
    const table = Number(document.getElementById("table-number").value);
    if (!Number.isInteger(table) || table < 1 || table > 999) { setStatus("qr-status", "Masa numarası 1–999 arasında olmalı.", "error"); return; }
    const url = `${window.location.origin}${BASE_PATH}/menu?masa=${table}`;
    try {
      const canvas = document.getElementById("qr-canvas");
      drawQrToCanvas(url, document.getElementById("qr-frame").value, canvas);
      const hash = await dHashFromCanvas(canvas);
      let hashes = {};
      try { hashes = JSON.parse(localStorage.getItem(HASH_KEY) || "{}"); } catch (error) { console.warn("Stamp hashes could not be read.", error); }
      hashes[String(table)] = hash;
      localStorage.setItem(HASH_KEY, JSON.stringify(hashes));
      generatedQr = { canvas, table };
      document.getElementById("download-qr").disabled = false;
      setStatus("qr-status", `Masa ${table} için QR oluşturuldu: ${url}`, "success");
    } catch (error) {
      setStatus("qr-status", `QR oluşturulamadı: ${error.message}`, "error");
    }
  }
  function downloadQr() {
    if (!generatedQr) return;
    generatedQr.canvas.toBlob((blob) => {
      if (blob) downloadBlob(`gastrova-masa-${generatedQr.table}.png`, blob);
      else setStatus("qr-status", "PNG dosyası oluşturulamadı.", "error");
    }, "image/png");
  }
  async function dHashFromCanvas(canvas) {
    const small = document.createElement("canvas");
    small.width = 9; small.height = 8;
    const context = small.getContext("2d", { willReadFrequently: true });
    context.drawImage(canvas, 0, 0, 9, 8);
    const pixels = context.getImageData(0, 0, 9, 8).data;
    let hash = 0n;
    for (let row = 0; row < 8; row++) for (let col = 0; col < 8; col++) {
      const left = (row * 9 + col) * 4;
      const right = left + 4;
      const grayLeft = 0.299 * pixels[left] + 0.587 * pixels[left + 1] + 0.114 * pixels[left + 2];
      const grayRight = 0.299 * pixels[right] + 0.587 * pixels[right + 1] + 0.114 * pixels[right + 2];
      hash = (hash << 1n) | (grayLeft > grayRight ? 1n : 0n);
    }
    return hash.toString(16).padStart(16, "0");
  }
  function hammingDistance(first, second) {
    let value = BigInt(`0x${first}`) ^ BigInt(`0x${second}`);
    let count = 0;
    while (value) { count += Number(value & 1n); value >>= 1n; }
    return count;
  }
  async function verifyPhoto() {
    const file = document.getElementById("stamp-photo").files[0];
    const table = document.getElementById("table-check").value;
    if (!file) { setStatus("verify-status", "Önce fotoğraf seçin.", "error"); return; }
    try {
      const hashes = JSON.parse(localStorage.getItem(HASH_KEY) || "{}");
      if (!hashes[table]) throw new Error("Bu masa için damga kaydı yok. QR Damga sekmesinde önce özgün kodu üretin.");
      const image = new Image();
      image.src = URL.createObjectURL(file);
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 9; canvas.height = 8;
      canvas.getContext("2d").drawImage(image, 0, 0, 9, 8);
      URL.revokeObjectURL(image.src);
      const distance = hammingDistance(hashes[table], await dHashFromCanvas(canvas));
      setStatus("verify-status", `dHash Hamming uzaklığı: ${distance}/64. Düşük değer benzerliğe işaret eder; bu sonuç sahtecilik kanıtı değildir.`, distance <= 12 ? "success" : "error");
    } catch (error) {
      setStatus("verify-status", error.message, "error");
    }
  }

  async function init() {
    try {
      [menu, site] = await Promise.all([
        loadText("menu.syl").then((text) => window.GastrovaSyl.parseMenu(text)),
        loadText("site.syl").then((text) => window.GastrovaSyl.parseSite(text))
      ]);
      try {
        const savedSite = localStorage.getItem(SITE_KEY);
        if (savedSite) {
          const parsedSite = JSON.parse(savedSite);
          if (!parsedSite || typeof parsedSite !== "object" || Array.isArray(parsedSite)) throw new Error("Kaydedilmiş site verisi geçersiz.");
          site = parsedSite;
        }
      } catch (error) {
        console.warn("Saved site content could not be restored; using site.syl.", error);
      }
      try {
        const localArchive = localStorage.getItem(DATABASE_KEY);
        const oldMenu = localStorage.getItem(MENU_KEY);
        if (localArchive) {
          const archive = JSON.parse(localArchive);
          if (archive.format !== "sylambar/1" || archive.codec !== "deflate" || typeof archive.payload !== "string") {
            throw new Error("Desteklenmeyen yerel sylambar biçimi.");
          }
          menu = JSON.parse(await gunzipBytes(base64ToBytes(archive.payload)));
        } else if (oldMenu) {
          menu = JSON.parse(oldMenu);
          const migratedArchive = await makeSylambar(menu);
          localStorage.setItem(DATABASE_KEY, migratedArchive);
          localStorage.removeItem(MENU_KEY);
        } else {
          const bundled = await loadSource("veritabani.sylambar");
          if (bundled.format !== "sylambar/1" || bundled.codec !== "deflate" || typeof bundled.payload !== "string") {
            throw new Error("Desteklenmeyen sylambar biçimi.");
          }
          menu = JSON.parse(await gunzipBytes(base64ToBytes(bundled.payload)));
        }
      } catch (error) {
        console.warn("Bundled compressed database could not be restored; using menu.syl.", error);
      }
      const savedLanguage = localStorage.getItem("gastrova:language");
      if (savedLanguage && availableLanguages().includes(savedLanguage)) language = savedLanguage;
      try {
        const theme = window.GastrovaSyl.parseTheme(await loadText("tema.bezeme"));
        setupTheme(theme);
      } catch (error) {
        console.warn("Theme data could not be loaded; CSS defaults will be used.", error);
      }
      const savedTheme = localStorage.getItem("gastrova:theme");
      if (savedTheme === "light" || savedTheme === "dark") document.documentElement.dataset.theme = savedTheme;
      const restore = sessionStorage.getItem(ROUTE_KEY);
      if (restore) {
        sessionStorage.removeItem(ROUTE_KEY);
        const target = new URL(restore, window.location.origin);
        const restoredPath = BASE_PATH && !target.pathname.toLowerCase().startsWith(BASE_PATH.toLowerCase())
          ? `${BASE_PATH}${target.pathname === "/" ? "/" : target.pathname}`
          : target.pathname;
        history.replaceState({}, "", `${restoredPath}${target.search}${target.hash}`);
      }
      route = routeFromLocation();
      render();
      if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
        navigator.serviceWorker.register(`${BASE_PATH}/sw.js`, { scope: `${BASE_PATH}/` }).catch((error) => console.warn("Offline worker registration failed.", error));
      }
    } catch (error) {
      appRoot.innerHTML = `<main class="shell section"><h1>Gastrova</h1><p role="alert">Uygulama verileri yüklenemedi: ${escapeHtml(error.message)}</p></main>`;
      console.error("Gastrova startup failed.", error);
    }
  }
  window.addEventListener("popstate", () => { route = routeFromLocation(); render(); });
  init();
})();
