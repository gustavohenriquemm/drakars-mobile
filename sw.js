const CACHE_NAME = 'drakars-pwa-v12';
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
  './assets/companions-2d/dany-coffee.png',
  './assets/companions-2d/dany-dragon.png',
  './assets/companions-2d/dany-patrol.png',
  './assets/companions-2d/dany-reading.png',
  './assets/companions-2d/dany-sleep.png',
  './assets/companions-2d/dany-startled.png',
  './assets/companions-2d/hat-dev-spell.png',
  './assets/companions-2d/hat-home-coffee.png',
  './assets/companions-2d/hat-home-patrol.png',
  './assets/companions-2d/hat-home-reading.png',
  './assets/companions-2d/hat-home-sleep.png',
  './assets/companions-2d/hat-home-spell.png',
  './assets/companions-2d/hat-home-startled.png',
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
