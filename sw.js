// Service Worker: lädt immer zuerst die neueste Version aus dem Netz,
// fällt offline auf den Zwischenspeicher zurück.
const CACHE = 'italiano-v4';
const ASSETS = ['./', 'index.html', 'css/style.css', 'js/data-vocab.js',
  'js/vocab/vocab-a.js', 'js/vocab/vocab-b.js', 'js/vocab/vocab-c.js', 'js/vocab/vocab-d.js',
  'js/data-grammar.js', 'js/grammar/grammar-a.js', 'js/grammar/grammar-b.js', 'js/grammar/grammar-c.js',
  'js/data-reading.js', 'js/app.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req.url, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
