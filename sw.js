/* Hält die App offline verfügbar. Die Kennung setzt web_bauen.py bei jedem Stand neu. */
const NAME = "kreuzwort-72a8bf9b589e";
const DATEIEN = ["./", "index.html", "manifest.webmanifest", "symbol-192.png", "symbol-512.png",
  "symbol-maske.png", "symbol-apple.png"];
self.addEventListener("install", e => e.waitUntil(
  caches.open(NAME).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: "reload" }))))
    .then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(alle => Promise.all(alle.filter(n => n.startsWith("kreuzwort-") && n !== NAME)
    .map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method === "GET" && new URL(e.request.url).origin === location.origin)
    e.respondWith(caches.open(NAME).then(c => c.match(e.request, { ignoreSearch: true }))
      .then(t => t || fetch(e.request)));
});
