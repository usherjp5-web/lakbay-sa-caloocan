const CACHE = 'lakbay-v1'
const BASE = '/lakbay-sa-caloocan/'

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([
    BASE,
    `${BASE}manifest.webmanifest`,
    `${BASE}icon.svg`
  ])))
})

self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)))
})
