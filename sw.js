// Bump the version on every release, or installed apps keep showing the old files
const CACHE = 'life-counter-v2';
const FILES = [
  './', './index.html', './manifest.json', './icon.png',
  './fonts/cinzel.woff2', './fonts/alegreya-sans-500.woff2', './fonts/alegreya-sans-700.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});
