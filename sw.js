const V = 'svv-v3.1.0';
const FILES = ['./', 'index.html', 'css/game.css', 'js/vendor/d3-array.min.js', 'js/vendor/d3-geo.min.js', 'js/vendor/topojson-client.min.js', 'js/vendor/qrcode.js', 'data/world.js', 'data/seas.js', 'css/fonts.css', 'css/design.css', 'fonts/fraunces-italic-latin.woff2', 'fonts/fraunces-italic-latin-ext.woff2', 'fonts/fraunces-normal-latin.woff2', 'fonts/fraunces-normal-latin-ext.woff2', 'fonts/instrumentsans-normal-latin.woff2', 'fonts/instrumentsans-normal-latin-ext.woff2', 'js/icons.js', 'js/ui-kit.js', 'js/design-demo.js', 'design.html', 'js/content.js', 'js/kapitoly/k1.js', 'js/kapitoly/k2.js', 'js/kapitoly/k3.js', 'js/kapitoly/k4.js', 'js/kapitoly/k5.js', 'js/kapitoly/k6.js', 'js/kapitoly/k7.js', 'js/kapitoly/k8.js', 'js/expedice.js', 'js/kapitoly/glosar.js', 'js/player.js', 'js/store.js', 'js/sound.js', 'js/globe.js', 'js/graph.js', 'js/cert.js', 'js/app.js', 'ucitel.html', 'manifest.webmanifest', 'img/icon-192.png', 'img/icon-180.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
// síť napřed (aby se nové verze projevily hned), při výpadku cache
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); caches.open(V).then((c) => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('index.html'))));
});
