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
  let generatedQr = null;

  const t = (key) => (UI[language] || UI.tr)[key] || UI.tr[key] || key;
  const localeValue = (value) => typeof value === "string" ? value : value?.[language] || value?.tr || value?.en || "";
  const localize = (value) => {
    if (!value) return "";
    if (typeof value === "object" && !Array.isArray(value)) return localeValue(value);
    return String(value);
  };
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
      if (LANGS.includes(saved)) return saved;
    } catch (error) {
      console.warn("Language preference could not be read.", error);
    }
    const browser = (navigator.language || "tr").slice(0, 2).toLowerCase();
    return LANGS.includes(browser) ? browser : "tr";
  }

  async function loadSource(file) {
    const response = await fetch(`${BASE_PATH}/data/${file}`, { cache: "no-cache" });
    if (!response.ok) throw new Error(`${file} yüklenemedi (${response.status}).`);
    return JSON.parse(await response.text());
  }
  function currentMenu() {
    try {
      const stored = localStorage.getItem(MENU_KEY);
      return stored ? JSON.parse(stored) : menu;
    } catch (error) {
      console.warn("Saved menu could not be read; using the published menu.", error);
      return menu;
    }
  }
  function currentSite() {
    try {
      const stored = localStorage.getItem(SITE_KEY);
      return stored ? JSON.parse(stored) : site;
    } catch (error) {
      console.warn("Saved site content could not be read; using the published content.", error);
      return site;
    }
  }
  function setDocumentLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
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
    if (!["/", "/menu", "/hakkimizda", "/iletisim", "/admin"].includes(path)) next = "/";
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
        ${isDemo() ? "" : navLink("/admin", "admin")}
      </nav>
      <div class="nav-tools"><select class="lang-select" id="language-select" aria-label="Language">
        ${LANGS.map((lang) => `<option value="${lang}" ${lang === language ? "selected" : ""}>${lang.toUpperCase()}</option>`).join("")}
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
    const pageTitle = page === "/menu" ? `${t("menu")} — Gastrova` :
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
    return `<article class="product-card" data-product="${escapeHtml(product.id)}">
      <img class="product-image" src="${escapeHtml(product.image)}" alt="${escapeHtml(localeValue(product.name))}" loading="lazy">
      <div class="product-body"><div class="product-topline"><h3>${escapeHtml(localeValue(product.name))}</h3><span class="price">${money(variant.price)}</span></div>
        <p class="product-description">${escapeHtml(localeValue(product.description))}</p>
        <div class="tag-row">${labels}${dietTags}${allergens}</div>
        <div class="product-actions"><span class="small-meta">${escapeHtml(variant.weight || "")} · ${Number(variant.kcal) || 0} kcal</span><button class="detail-link" data-product-detail="${escapeHtml(product.id)}">${escapeHtml(t("details"))} ↗</button></div>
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
      const search = `${localeValue(product.name)} ${localeValue(product.description)} ${product.ingredients || ""}`.toLocaleLowerCase(language);
      const searchMatches = !query || search.includes(query.toLocaleLowerCase(language));
      const filterMatches = [...activeFilters].every((filter) => {
        const [kind, value] = filter.split(":");
        return kind === "allergen" ? !(product.allergens || []).includes(value) : (product.diet || []).includes(value);
      });
      return categoryMatches && searchMatches && filterMatches;
    });
    grid.innerHTML = products.length ? products.map(cardMarkup).join("") : `<div class="empty-state">${escapeHtml(t("notFound"))}</div>`;
    grid.querySelectorAll("[data-product-detail]").forEach((button) => button.addEventListener("click", () => openProduct(button.dataset.productDetail)));
  }
  function openProduct(id) {
    const product = currentMenu()?.products?.find((item) => item.id === id);
    if (!product) return;
    const overlay = document.createElement("div");
    overlay.className = "modal-backdrop";
    overlay.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(localeValue(product.name))}">
      <button class="modal-close" aria-label="Close">×</button><img src="${escapeHtml(product.image)}" alt="${escapeHtml(localeValue(product.name))}">
      <div class="modal-content"><div class="eyebrow">${escapeHtml(localeValue(currentMenu().categories.find((category) => category.id === product.category)?.name))}</div>
      <h2>${escapeHtml(localeValue(product.name))}</h2><p>${escapeHtml(localeValue(product.description))}</p>
      <div class="field"><label for="variant-choice">${escapeHtml(t("details"))}</label><select id="variant-choice">${(product.variants || []).map((variant, index) => `<option value="${index}">${escapeHtml(variant.name)} · ${escapeHtml(variant.weight)} · ${variant.kcal} kcal · ${money(variant.price)}</option>`).join("")}</select></div>
      <div class="tag-row">${productLabels(product).map((label) => `<span class="tag">${escapeHtml(label)}</span>`).join("")}
        ${(product.allergens || []).map((id) => currentMenu().allergens.find((allergen) => allergen.id === id)).filter(Boolean).map((allergen) => `<span class="tag">${allergen.icon} ${escapeHtml(localeValue(allergen.label))}</span>`).join("")}</div>
      <p><strong>${escapeHtml(t("ingredients"))}:</strong> ${escapeHtml(product.ingredients || "—")}</p>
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
    const page = ["/", "/menu", "/hakkimizda", "/iletisim", "/admin"].includes(route) ? route : "/";
    setSchema(page);
    const body = page === "/" ? homePage() : page === "/menu" ? menuPage() : page === "/hakkimizda" ? storyPage() : page === "/iletisim" ? contactPage() : adminPage();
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
    const data = currentMenu();
    const siteData = currentSite();
    const tabs = [["menu", t("editor")], ["pages", t("pages")], ["qr", t("qr")], ["verify", t("verify")], ["settings", t("settings")]];
    let section = "";
    if (adminTab === "menu") section = `<section class="admin-section"><h2>${escapeHtml(t("editor"))}</h2><p class="admin-hint">Kategori, ürün, çeviri, varyant, içerik, 14 alerjen, diyet, enerji, et türü, uyarı ve görsel alanlarını JSON olarak düzenleyin.</p>
      <div class="field"><label for="menu-json">data/menu.syl</label><textarea id="menu-json" spellcheck="false">${escapeHtml(JSON.stringify(data, null, 2))}</textarea></div><div class="admin-actions"><button class="button small" id="save-menu">${escapeHtml(t("save"))}</button><button class="button secondary small" id="download-files">${escapeHtml(t("download"))}</button></div><p class="status-message" id="menu-status" role="status"></p></section>`;
    if (adminTab === "pages") section = `<section class="admin-section"><h2>${escapeHtml(t("pages"))}</h2><p class="admin-hint">Ana sayfa, hakkımızda, iletişim ve beş dildeki metinleri JSON olarak düzenleyin.</p>
      <div class="field"><label for="site-json">data/site.syl</label><textarea id="site-json" spellcheck="false">${escapeHtml(JSON.stringify(siteData, null, 2))}</textarea></div><div class="admin-actions"><button class="button small" id="save-site">${escapeHtml(t("save"))}</button></div><p class="status-message" id="site-status" role="status"></p></section>`;
    if (adminTab === "qr") section = qrMarkup();
    if (adminTab === "verify") section = verifyMarkup();
    if (adminTab === "settings") section = settingsMarkup();
    return `<main class="shell admin-page"><div class="eyebrow">GASTROVA CMS</div><h1>${escapeHtml(t("adminTitle"))}</h1><section class="admin-panel">
      <div class="admin-actions" style="justify-content:flex-end"><button class="button secondary small" id="logout">${escapeHtml(t("logout"))}</button></div>
      <nav class="admin-tabs">${tabs.map(([id, label]) => `<button class="admin-tab ${adminTab === id ? "active" : ""}" data-admin-tab="${id}">${escapeHtml(label)}</button>`).join("")}</nav>
      ${section}</section></main>`;
  }
  function loginMarkup() {
    const demo = isDemo();
    const existing = (() => { try { return Boolean(localStorage.getItem(VAULT_KEY)); } catch (_) { return false; } })();
    const message = demo ? `<div class="notice">${escapeHtml(t("demo"))}</div>` : "";
    return `<main class="shell admin-page"><div class="eyebrow">GASTROVA CMS</div><h1>${escapeHtml(t("adminTitle"))}</h1><section class="admin-login">${message}
      <form class="login-form" id="login-form">${demo ? `<div class="field"><label for="username">${escapeHtml(t("username"))}</label><input id="username" autocomplete="username" value="admin" required></div>` : ""}
      <div class="field"><label for="admin-password">${escapeHtml(t("password"))}</label><input id="admin-password" type="password" autocomplete="current-password" required minlength="8" value="${demo ? "gastrova2026" : ""}"></div>
      <button class="button" type="submit">${escapeHtml(demo || existing ? t("login") : t("create"))}</button>
      <p class="admin-hint">Statik bir sitede parola istemcide doğrulanır; bu özellik gerçek sunucu erişim kontrolü değildir. Parola unutulursa bu tarayıcıdaki kasa silinip yeniden kurulabilir.</p><p class="status-message" id="login-status" role="status"></p></form></section></main>`;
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
  function attachAdmin() {
    document.querySelectorAll("[data-admin-tab]").forEach((button) => button.addEventListener("click", () => { adminTab = button.dataset.adminTab; render(); }));
    document.getElementById("logout")?.addEventListener("click", () => { adminPassword = ""; adminPanel = false; render(); });
    document.getElementById("login-form")?.addEventListener("submit", authenticate);
    document.getElementById("save-menu")?.addEventListener("click", saveMenu);
    document.getElementById("download-files")?.addEventListener("click", downloadFiles);
    document.getElementById("save-site")?.addEventListener("click", saveSite);
    document.getElementById("generate-qr")?.addEventListener("click", generateQr);
    document.getElementById("download-qr")?.addEventListener("click", downloadQr);
    document.getElementById("verify-photo")?.addEventListener("click", verifyPhoto);
    document.getElementById("save-token")?.addEventListener("click", saveToken);
    document.getElementById("publish-menu")?.addEventListener("click", publishMenu);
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
  async function saveMenu() {
    try {
      const value = JSON.parse(document.getElementById("menu-json").value);
      if (!Array.isArray(value.categories) || !Array.isArray(value.products) || !Array.isArray(value.allergens)) throw new Error("Kategoriler, ürünler ve alerjenler diziler olmalı.");
      const archive = await makeSylambar(value);
      localStorage.setItem(MENU_KEY, JSON.stringify(value));
      localStorage.setItem(DATABASE_KEY, archive);
      menu = value;
      setStatus("menu-status", t("saved"), "success");
    } catch (error) {
      setStatus("menu-status", `JSON kaydedilemedi: ${error.message}`, "error");
    }
  }
  function saveSite() {
    try {
      const value = JSON.parse(document.getElementById("site-json").value);
      localStorage.setItem(SITE_KEY, JSON.stringify(value));
      site = value;
      setStatus("site-status", t("saved"), "success");
    } catch (error) {
      setStatus("site-status", `JSON kaydedilemedi: ${error.message}`, "error");
    }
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
      downloadBlob("menu.syl", new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
      downloadBlob("veritabani.sylambar", new Blob([archive], { type: "application/json" }));
      setStatus("menu-status", t("saved"), "success");
    } catch (error) {
      setStatus("menu-status", error.message, "error");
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
      setStatus(status, "GitHub API ile yayınlanıyor…");
      await putGitHubFile(ownerRepo, "data/menu.syl", JSON.stringify(data, null, 2), token);
      await putGitHubFile(ownerRepo, "data/veritabani.sylambar", archive, token);
      if (tokenInput) document.getElementById("github-token").value = "";
      setStatus(status, "Menü ve sıkıştırılmış yedek depoya gönderildi. GitHub Pages yayınını tamamlaması birkaç dakika sürebilir.", "success");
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
      [menu, site] = await Promise.all([loadSource("menu.syl"), loadSource("site.syl")]);
      try {
        const bundled = await loadSource("veritabani.sylambar");
        if (bundled.format !== "sylambar/1" || bundled.codec !== "deflate" || typeof bundled.payload !== "string") {
          throw new Error("Desteklenmeyen sylambar biçimi.");
        }
        const bundledMenu = JSON.parse(await gunzipBytes(base64ToBytes(bundled.payload)));
        if (!localStorage.getItem(MENU_KEY)) menu = bundledMenu;
      } catch (error) {
        console.warn("Bundled compressed database could not be restored; using menu.syl.", error);
      }
      try {
        const compressed = localStorage.getItem(DATABASE_KEY);
        if (!localStorage.getItem(MENU_KEY) && compressed) {
          const archive = JSON.parse(compressed);
          if (archive.format !== "sylambar/1" || archive.codec !== "deflate") throw new Error("Desteklenmeyen sylambar biçimi.");
          menu = JSON.parse(await gunzipBytes(base64ToBytes(archive.payload)));
        }
      } catch (error) {
        console.warn("Compressed local database could not be restored.", error);
      }
      try {
        const theme = await loadSource("tema.bezeme");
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
