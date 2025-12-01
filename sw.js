const CACHE_NAME = 'points-eleves-cache-v2';
const ASSETS = [
  'index.html',
  'manifest.webmanifest',
  'icon-192.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
