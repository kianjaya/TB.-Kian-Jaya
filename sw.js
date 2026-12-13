/* ==========================================================================
   TB. Kian Jaya POS — Offline-First PWA Service Worker (v2.5.1)
   - Online : Network-First untuk HTML/CSS/JS agar update git push langsung tampil!
   - Offline: Fallback instan ke Cache Storage (tetap jalan 100% saat internet mati!)
   ========================================================================== */
const CACHE_NAME = 'tb-kasirku-pwa-v2.5.1';
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css?v=2.5.1',
  './js/config.js?v=2.5.1',
  './js/qr-hmac.js?v=2.5.1',
  './js/struk-printer.js?v=2.5.1',
  './js/api-store.js?v=2.5.1',
  './js/app.js?v=2.5.1',
  './icons/favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        STATIC_ASSETS.map((url) =>
          fetch(new Request(url, { cache: 'reload' }))
            .then((res) => (res && res.ok ? cache.put(url, res) : null))
            .catch(() => cache.add(url))
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  // Jangan pernah cache panggilan API Google Apps Script
  if (url.origin.includes('script.google.com') || url.origin.includes('googleusercontent.com')) {
    return;
  }

  const isAppCode =
    url.origin === self.location.origin &&
    (event.request.mode === 'navigate' || /\.(html|js|css|webmanifest)$/i.test(url.pathname) || url.pathname.endsWith('/'));

  // Network-First untuk HTML/JS/CSS agar pembaruan deploy langsung muncul tanpa nyangkut cache
  if (isAppCode) {
    event.respondWith(
      fetch(event.request)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200) {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
          }
          return networkRes;
        })
        .catch(() =>
          caches.match(event.request).then((exact) =>
            exact ||
            caches.match(event.request, { ignoreSearch: true }).then((noQuery) =>
              noQuery || caches.match('./index.html')
            )
          )
        )
    );
    return;
  }

  // Cache-First untuk ikon & font statis
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200 && (url.origin === self.location.origin || url.origin.includes('fonts.g'))) {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
          }
          return networkRes;
        })
        .catch(() => cached);

      return cached || fetchPromise;
    })
  );
});
