const CACHE = "same-loto-v3";
const LOCAL = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"];
const EXCEL = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(async c => {
  await c.addAll(LOCAL);
  try { await c.put(EXCEL, await fetch(EXCEL, {mode: "no-cors"})); } catch (err) {}
})));
self.addEventListener("fetch", e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n))))));
