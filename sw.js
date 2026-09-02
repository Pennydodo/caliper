/* Caliper service worker — cache the shell so the app opens with no signal.
   Food-database lookups always go to the network and are never cached here;
   products you have already used are stored in IndexedDB by the app itself. */
const CACHE = 'caliper-2.7-search-back';
const SHELL = [
  './', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-180.png',
  // The typefaces are part of the shell now. They used to be fetched from
  // Google on first paint, which meant a cold start on a bad signal blocked on
  // somebody else's server before the app would draw.
  './plex-sans-var.woff2', './plex-sans-cond-600.woff2',
  './plex-mono-400.woff2', './plex-mono-500.woff2',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.origin === 'https://world.openfoodfacts.org') return;          // always live
  if (url.origin !== location.origin) return;
  // The page itself is network-first, so re-uploading the app takes effect the
  // next time it opens online instead of hiding behind a cached copy.
  if (e.request.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/')) {
    e.respondWith(fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
    return res;
  // A font or an icon that misses should fail as a font or an icon.
  // Handing back the app's HTML made a missing asset look like a corrupt one.
  }).catch(() => Response.error())));
});
