(function (root) {
  "use strict";

  const FORBIDDEN_KEYS = new Set(["__proto__", "prototype", "constructor"]);
  const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;

  function parseDocument(text, expectedDirective) {
    if (typeof text !== "string") throw new Error("Syl içeriği metin olmalı.");
    const directives = new Map();
    const sections = new Map();
    let activeSection = null;

    text.split(/\r?\n/).forEach((rawLine, index) => {
      const lineNumber = index + 1;
      const line = rawLine.trim();
      if (!line || line.startsWith("#") || line.startsWith(";")) return;

      if (line.startsWith("@")) {
        const directive = /^@([a-z][a-z0-9_-]*)(?:\s+(.+))?$/i.exec(line);
        if (!directive) throw new Error(`Syl ${lineNumber}. satırında yönerge biçimi geçersiz.`);
        const [, name, value = ""] = directive;
        if (directives.has(name)) throw new Error(`Syl ${lineNumber}. satırında @${name} yönergesi yineleniyor.`);
        directives.set(name, value.trim());
        return;
      }

      const sectionMatch = /^\[([a-z][a-z0-9_.:-]*)\]$/i.exec(line);
      if (sectionMatch) {
        const sectionName = sectionMatch[1];
        if (sections.has(sectionName)) throw new Error(`Syl ${lineNumber}. satırında [${sectionName}] bölümü yineleniyor.`);
        activeSection = {};
        sections.set(sectionName, activeSection);
        return;
      }

      if (!activeSection) throw new Error(`Syl ${lineNumber}. satırında bir bölüm başlığı bekleniyor.`);
      const separator = line.indexOf(":");
      if (separator < 1) throw new Error(`Syl ${lineNumber}. satırında anahtar: değer biçimi bekleniyor.`);
      const key = line.slice(0, separator).trim();
      if (!/^[a-z][a-z0-9_.-]*$/i.test(key)) throw new Error(`Syl ${lineNumber}. satırındaki anahtar geçersiz.`);
      const valueText = line.slice(separator + 1).trim();
      setPath(activeSection, key.split("."), parseValue(valueText, lineNumber), lineNumber);
    });

    if (!directives.has(expectedDirective)) {
      throw new Error(`Syl dosyasında @${expectedDirective} yönergesi bulunamadı.`);
    }
    if (expectedDirective === "lang") {
      const attributes = Object.fromEntries([...directives.get("lang").matchAll(/([a-z][a-z0-9_-]*)=([a-z0-9-]+)/gi)]
        .map(([, key, value]) => [key.toLowerCase(), value]));
      if (!attributes.primary || !attributes.secondary) {
        throw new Error("Syl @lang yönergesi primary ve secondary dil kodlarını içermeli.");
      }
    }
    return sections;
  }

  function parseValue(text, lineNumber) {
    try {
      return validateValue(JSON.parse(text), lineNumber);
    } catch (error) {
      if (error instanceof SyntaxError) return text;
      throw error;
    }
  }

  function validateValue(value, lineNumber) {
    if (Array.isArray(value)) {
      value.forEach((item) => validateValue(item, lineNumber));
    } else if (value && typeof value === "object") {
      for (const [key, item] of Object.entries(value)) {
        if (FORBIDDEN_KEYS.has(key)) throw new Error(`Syl ${lineNumber}. satırında güvenli olmayan anahtar var.`);
        validateValue(item, lineNumber);
      }
    }
    return value;
  }

  function setPath(target, path, value, lineNumber) {
    let current = target;
    for (const [index, part] of path.entries()) {
      if (FORBIDDEN_KEYS.has(part)) throw new Error(`Syl ${lineNumber}. satırında güvenli olmayan anahtar var.`);
      if (index === path.length - 1) {
        if (Object.prototype.hasOwnProperty.call(current, part)) throw new Error(`Syl ${lineNumber}. satırında "${path.join(".")}" anahtarı yineleniyor.`);
        current[part] = value;
      } else {
        if (Object.prototype.hasOwnProperty.call(current, part) && (!current[part] || typeof current[part] !== "object" || Array.isArray(current[part]))) {
          throw new Error(`Syl ${lineNumber}. satırında "${part}" anahtar yolu çakışıyor.`);
        }
        current[part] ||= {};
        current = current[part];
      }
    }
  }

  function parseMenu(text) {
    const legacy = parseLegacyJson(text);
    if (legacy) return requireArrays(legacy, ["categories", "allergens", "products"], "menu.syl");

    const sections = parseDocument(text, "lang");
    const menu = sections.get("menu");
    if (!menu) throw new Error("menu.syl dosyasında [menu] bölümü bulunamadı.");
    for (const name of sections.keys()) {
      if (name !== "menu" && !/^(category|allergen|product):[a-z0-9_-]+$/i.test(name)) {
        throw new Error(`menu.syl dosyasında bilinmeyen bölüm [${name}] var.`);
      }
    }
    menu.categories = collectRecords(sections, "category");
    menu.allergens = collectRecords(sections, "allergen");
    menu.products = collectRecords(sections, "product");
    return requireArrays(menu, ["categories", "allergens", "products"], "menu.syl");
  }

  function parseSite(text) {
    const legacy = parseLegacyJson(text);
    if (legacy) return legacy;

    const sections = parseDocument(text, "lang");
    const site = sections.get("site");
    if (!site) throw new Error("site.syl dosyasında [site] bölümü bulunamadı.");
    const pages = [];
    for (const [name, values] of sections) {
      if (name === "site") continue;
      const match = /^page:([a-z0-9_-]+)$/i.exec(name);
      if (!match) throw new Error(`site.syl dosyasında bilinmeyen bölüm [${name}] var.`);
      if (values.slug && values.slug !== match[1]) throw new Error(`[${name}] bölümündeki slug eşleşmiyor.`);
      values.slug ||= match[1];
      pages.push(values);
    }
    if (pages.length) site.pages = [...(site.pages || []), ...pages];
    return site;
  }

  function parseTheme(text) {
    const legacy = parseLegacyJson(text);
    if (legacy) return legacy;

    const sections = parseDocument(text, "theme");
    const theme = {};
    for (const [name, values] of sections) {
      if (!["colors", "type", "radius"].includes(name)) throw new Error(`tema.bezeme dosyasında bilinmeyen bölüm [${name}] var.`);
      theme[name] = values;
    }
    return theme;
  }

  function parseLegacyJson(text) {
    if (typeof text !== "string" || !text.trimStart().startsWith("{")) return null;
    try {
      return JSON.parse(text);
    } catch (error) {
      throw new Error(`Eski JSON verisi çözümlenemedi: ${error.message}`);
    }
  }

  function requireArrays(value, fields, label) {
    for (const field of fields) {
      if (!Array.isArray(value[field])) throw new Error(`${label} dosyasında "${field}" dizisi bulunamadı.`);
    }
    return value;
  }

  function collectRecords(sections, type) {
    const prefix = `${type}:`;
    return [...sections.entries()]
      .filter(([name]) => name.startsWith(prefix))
      .map(([name, value]) => {
        const id = name.slice(prefix.length);
        if (value.id && value.id !== id) throw new Error(`[${name}] bölümündeki id eşleşmiyor.`);
        value.id ||= id;
        return value;
      });
  }

  function serializeMenu(menu) {
    requireArrays(menu, ["categories", "allergens", "products"], "menu");
    const lines = ["@lang primary=tr secondary=en", "@version 1.0", ""];
    appendSection(lines, "menu", omit(menu, ["categories", "allergens", "products"]));
    for (const [type, records] of [["category", menu.categories], ["allergen", menu.allergens], ["product", menu.products]]) {
      for (const record of records) {
        appendSection(lines, `${type}:${recordId(record, type)}`, record);
      }
    }
    return `${lines.join("\n").trimEnd()}\n`;
  }

  function serializeSite(site) {
    if (!site || typeof site !== "object" || Array.isArray(site)) throw new Error("Site verisi bir nesne olmalı.");
    const lines = ["@lang primary=tr secondary=en", "@version 1.0", ""];
    appendSection(lines, "site", site.pages?.length ? omit(site, ["pages"]) : site);
    for (const page of site.pages || []) {
      appendSection(lines, `page:${recordId(page, "sayfa", "slug")}`, page);
    }
    return `${lines.join("\n").trimEnd()}\n`;
  }

  function serializeTheme(theme) {
    if (!theme || typeof theme !== "object" || Array.isArray(theme)) throw new Error("Tema verisi bir nesne olmalı.");
    const lines = ["@theme gastrova", "@version 1.0", ""];
    for (const section of ["colors", "type", "radius"]) {
      if (theme[section]) appendSection(lines, section, theme[section]);
    }
    return `${lines.join("\n").trimEnd()}\n`;
  }

  function recordId(record, label, property = "id") {
    const id = record?.[property];
    if (typeof id !== "string" || !ID_PATTERN.test(id)) throw new Error(`${label} kısa adı geçersiz.`);
    return id;
  }

  function appendSection(lines, name, value) {
    if (!/^[a-z][a-z0-9_.:-]*$/i.test(name)) throw new Error(`Syl bölüm adı geçersiz: ${name}`);
    lines.push(`[${name}]`);
    flattenValues(value, "", lines);
    lines.push("");
  }

  function flattenValues(value, prefix, lines) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return;
    for (const [key, item] of Object.entries(value)) {
      if (item === undefined) continue;
      if (!/^[a-z][a-z0-9_-]*$/i.test(key) || FORBIDDEN_KEYS.has(key)) throw new Error(`Syl anahtarı geçersiz: ${key}`);
      const path = prefix ? `${prefix}.${key}` : key;
      if (item && typeof item === "object" && !Array.isArray(item)) flattenValues(item, path, lines);
      else lines.push(`${path}: ${formatValue(item)}`);
    }
  }

  function formatValue(value) {
    if (typeof value !== "string") return JSON.stringify(value);
    if (value && value.trim() === value && !/[\r\n]/.test(value)) {
      try {
        const parsed = JSON.parse(value);
        if (typeof parsed === "string" && parsed === value) return value;
      } catch {
        return value;
      }
    }
    return JSON.stringify(value);
  }

  function omit(value, omitted) {
    return Object.fromEntries(Object.entries(value).filter(([key]) => !omitted.includes(key)));
  }

  root.GastrovaSyl = Object.freeze({ parseMenu, parseSite, parseTheme, serializeMenu, serializeSite, serializeTheme });
})(typeof window === "undefined" ? globalThis : window);
