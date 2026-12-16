const scope = self.registration.scope;
const prefix = `inventory-pwa:${scope}:`;
const cacheName = prefix + 'a71c04d9e5b2f731';
const assets = ["index.html", "manifest.webmanifest", "app.v2.js", "install.js", "icon-192.png", "icon-512.png", "icon-maskable.png"].map(file => new URL(file, scope).href);
const entry = assets[0];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(url => new Request(url, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (!url.href.startsWith(scope)) return;
  if (event.request.mode === 'navigate' && ([entry, scope].includes(url.origin + url.pathname))) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      return await cache.match(entry) || fetch(event.request);
    })());
  } else if (assets.includes(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      return await cache.match(url.href) || fetch(event.request);
    })());
  }
});
