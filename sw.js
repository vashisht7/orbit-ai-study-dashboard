const CACHE = 'orbit-pwa-v6';
const CORE = [
  './',
  './index.html',
  './watch.html',
  './watch.css',
  './watch.js',
  './prep30.html',
  './prep30.css',
  './prep30.js',
  './prep30-data/schedule.js',
  './prep30-data/week1.js',
  './prep30-data/week2.js',
  './prep30-data/week3.js',
  './prep30-data/week4.js',
  './prep30-data/guides-w12.js',
  './prep30-data/guides-w34.js',
  './practice.html',
  './visual-map.html',
  './manifest.webmanifest',
  './icons/orbit-192.png',
  './icons/apple-touch-icon.png',
  './reader/vendor/katex.min.css',
  './reader/vendor/katex.min.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(c => c.addAll(CORE).catch(() => {})).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
