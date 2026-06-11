const CACHE_NAME = 'royal-games-v1';
const urlsToCache = [
  './',
  './index.html',
  './click.mp3' // دڵنیابە ناوی فایلە دەنگییەکەت 'click.mp3' بێت
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)));
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
