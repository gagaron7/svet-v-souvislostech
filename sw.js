const V = 'svv-v1.0.2';
const FILES = ['./', 'index.html', 'css/style.css', 'js/vendor/d3-array.min.js', 'js/vendor/d3-geo.min.js', 'js/vendor/topojson-client.min.js', 'js/vendor/qrcode.js', 'data/world.js', 'js/content.js', 'js/store.js', 'js/sound.js', 'js/globe.js', 'js/graph.js', 'js/cert.js', 'js/app.js', 'ucitel.html', 'manifest.webmanifest', 'img/icon-192.png', 'img/icon-180.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
// síť napřed (aby se nové verze projevily hned), při výpadku cache
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); caches.open(V).then((c) => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('index.html'))));
});
