"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

require("../syl.js");
const syl = globalThis.GastrovaSyl;
const root = path.join(__dirname, "..");

test("menu, site, and theme files round-trip without losing structured data", () => {
  const menu = syl.parseMenu(fs.readFileSync(path.join(root, "data/menu.syl"), "utf8"));
  const site = syl.parseSite(fs.readFileSync(path.join(root, "data/site.syl"), "utf8"));
  const theme = syl.parseTheme(fs.readFileSync(path.join(root, "data/tema.bezeme"), "utf8"));

  assert.deepEqual(syl.parseMenu(syl.serializeMenu(menu)), menu);
  assert.deepEqual(syl.parseSite(syl.serializeSite(site)), site);
  assert.deepEqual(syl.parseTheme(syl.serializeTheme(theme)), theme);
});

test("Syl round-trip preserves Unicode, nested translations, arrays, and escaped text", () => {
  const menu = {
    currency: "TRY",
    languages: ["tr", "en", "ar", "de", "ru", "ja"],
    categories: [{ id: "sicak", name: { tr: "Çorba: bugün", en: "Soup", ja: "スープ" } }],
    allergens: [{ id: "susam", label: { tr: "Susam", en: "Sesame" }, icon: "⚪" }],
    products: [{
      id: "corba", category: "sicak", name: { tr: "Günün çorbası", en: "Soup of the day" },
      ingredients: "Su, tuz\nve sebze", allergens: ["kereviz"], alcohol: false,
      variants: [{ name: "Kase", weight: "300 ml", kcal: 120, price: 95 }]
    }]
  };
  assert.deepEqual(syl.parseMenu(syl.serializeMenu(menu)), menu);
});

test("custom multilingual site pages round-trip as separate Syl sections", () => {
  const site = {
    brand: "Gastrova",
    pages: [{
      slug: "etkinlikler",
      title: { tr: "Özel günler", en: "Private events" },
      content: { tr: "İstanbul'da etkinlikler.", en: "Events in Istanbul." },
      image: "assets/images/etkinlik.jpg"
    }]
  };
  assert.deepEqual(syl.parseSite(syl.serializeSite(site)), site);
});

test("legacy JSON files remain readable during migration", () => {
  const menu = { categories: [], allergens: [], products: [], currency: "TRY" };
  const site = { brand: "Gastrova", pages: [] };
  const theme = { colors: { ink: "#14231f" } };
  assert.deepEqual(syl.parseMenu(JSON.stringify(menu)), menu);
  assert.deepEqual(syl.parseSite(JSON.stringify(site)), site);
  assert.deepEqual(syl.parseTheme(JSON.stringify(theme)), theme);
});

test("invalid and unsafe Syl input fails with a useful error", () => {
  assert.throws(() => syl.parseMenu("@lang primary=tr secondary=en\n[site]\n"), /\[menu\]/);
  assert.throws(() => syl.parseSite("@lang primary=tr secondary=en\n[site]\nconstructor.value: unsafe"), /güvenli olmayan/);
});
