// Web app Control IVA: tot de la xarxa primer, i la còpia desada si no hi ha connexió.
const CACHE = "control-iva-v1";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "manifest.webmanifest", "icon-192.png", "apple-touch-icon.png"]))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url); url.search = "";
  e.respondWith(fetch(e.request).then(r => {
    const copia = r.clone(); caches.open(CACHE).then(c => c.put(url.href, copia)); return r;
  }).catch(() => caches.match(url.href)));
});
