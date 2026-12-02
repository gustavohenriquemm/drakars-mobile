const CACHE_NAME = 'drakars-pwa-v19';
const PRESERVED_CACHES = new Set([CACHE_NAME, 'drakars-persist-cfg-v1', 'nos-azul-persist-cfg-v1']);
const ASSETS = [
  './',
  './index.html',
  './assistente.html',
  './drakars-app.css',
  './drakars-app.js',
  './scriptable-casinha.js',
  './gasto.html',
  './widget.html',
  './financeiro.html',
  './financeiro.css',
  './financeiro.js',
  './manifest.json',
  './manifest-azul.json',
  './icon.svg',
  './assets/companions-2d/hat-slytherin-patrol.png',
  './assets/companions-2d/hat-slytherin-spell.png',
  './assets/companions-2d/hat-slytherin-coffee.png',
  './assets/companions-2d/hat-slytherin-reading.png',
  './assets/companions-2d/hat-slytherin-sleep.png',
  './assets/companions-2d/hat-slytherin-startled.png',
  './assets/companions-2d/hat-gryffindor-patrol.png',
  './assets/companions-2d/hat-gryffindor-spell.png',
  './assets/companions-2d/hat-gryffindor-coffee.png',
  './assets/companions-2d/hat-gryffindor-reading.png',
  './assets/companions-2d/hat-gryffindor-sleep.png',
  './assets/companions-2d/hat-gryffindor-startled.png',
  './assets/companions-2d/hat-ravenclaw-patrol.png',
  './assets/companions-2d/hat-ravenclaw-spell.png',
  './assets/companions-2d/hat-ravenclaw-coffee.png',
  './assets/companions-2d/hat-ravenclaw-reading.png',
  './assets/companions-2d/hat-ravenclaw-sleep.png',
  './assets/companions-2d/hat-ravenclaw-startled.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => !PRESERVED_CACHES.has(k)).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.hostname === 'api.github.com' || url.pathname.startsWith('/api/')) {
    return;
  }
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (event.request.method === 'GET' && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
