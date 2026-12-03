const prefix = 'ufs-stock-reel-maker-';
const cacheName = prefix + 'v1';
const shell = [
  'index.html', 'manifest.webmanifest', 'icons/icon-192.png',
  'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'
].map(path => new URL(path, self.registration.scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(shell)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    const old = names.filter(name => name.startsWith(prefix) && name !== cacheName);
    await Promise.all(old.map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const home = url.href.startsWith(self.registration.scope)
    && (url.pathname === new URL(self.registration.scope).pathname
      || url.pathname === new URL(shell[0]).pathname);
  if (request.mode === 'navigate' && home) {
    event.respondWith(fetch(request).catch(() => caches.match(shell[0], { cacheName })));
  } else if (shell.includes(request.url)) {
    event.respondWith(caches.match(request, { cacheName }).then(response => response || fetch(request)));
  }
});
