// NefroClinic — service worker. Para publicar uma versão nova, basta trocar o index.html (rede primeiro).
const V = "nefroclinic-v29";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "rim.jpg", "glomerulo.jpg", "barreira.jpg", "cortex.jpg", "jga.jpg", "medula.jpg", "cel-prox.jpg", "cel-cd.jpg", "cel-tal.jpg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return; // chamadas de IA e outros domínios passam direto
  if (r.mode === "navigate") {
    e.respondWith(fetch(r).then(x => { const c = x.clone(); caches.open(V).then(h => h.put("index.html", c)); return x; }).catch(() => caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(x => { const c = x.clone(); caches.open(V).then(h => h.put(r, c)); return x; })));
});
