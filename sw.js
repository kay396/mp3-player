// Network first: always try the latest files; if the network is slow (4s) or offline, use the saved copy.
const CACHE = 'playlist-v2';
const FILES = ['/', '/index.html', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(req, { cache: 'no-store' }).then(r => { if (r.ok) cache.put(req, r.clone()); return r; });
    const timeout = new Promise(res => setTimeout(res, 4000));
    const first = await Promise.race([net.catch(() => null), timeout]);
    if (first) return first;
    const saved = await cache.match(req) || (req.mode === 'navigate' && await cache.match('/index.html'));
    return saved || net;
  })());
});
