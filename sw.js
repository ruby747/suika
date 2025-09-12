const CACHE = 'suika-v5';
const BASE = self.registration.scope;
function url(p){ return new URL(p, BASE).toString(); }
const ASSETS = [ '', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png' ].map(url);

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => (k !== CACHE) && caches.delete(k)))));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  e.respondWith(
    caches.match(req).then(r => r || fetch(req).catch(() => caches.match(url('index.html'))))
  );
});