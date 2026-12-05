"use strict";

const CACHE_NAME = "gastrova-offline-v2";
const CORE_FILES = ["", "index.html", "styles.css", "syl.js", "app.js", "manifest.json", "data/menu.syl", "data/site.syl", "data/tema.bezeme", "data/veritabani.sylambar"];
const IMAGE_FILES = [
  "assets/favicon.svg", "assets/images/hero.jpg", "assets/images/meze.jpg", "assets/images/humus.jpg",
  "assets/images/kalamar.jpg", "assets/images/mantar.jpg", "assets/images/somon.jpg", "assets/images/sebze.jpg",
  "assets/images/kofte.jpg", "assets/images/tavuk.jpg", "assets/images/balik.jpg", "assets/images/sutlac.jpg",
  "assets/images/baklava.jpg", "assets/images/limonata.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const scope = self.registration.scope;
    await cache.addAll(CORE_FILES.map((path) => new URL(path, scope).href));
    await Promise.allSettled(IMAGE_FILES.map((path) => cache.add(new URL(path, scope).href)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("gastrova-offline-") && key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) {
      event.waitUntil(fetch(request).then((response) => {
        if (response.ok) return cache.put(request, response.clone());
        return undefined;
      }).catch(() => undefined));
      return cached;
    }
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    } catch (error) {
      if (request.mode === "navigate") {
        const fallback = await cache.match(new URL("index.html", self.registration.scope).href);
        if (fallback) return fallback;
      }
      throw error;
    }
  })());
});
