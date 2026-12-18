// Service worker : fonctionne hors ligne. Réseau d'abord (le site à jour s'affiche toujours), cache en secours.
const CACHE_NAME = 'hugo-portfolio-v3';
const ASSETS = ['/', '/index.html', '/css/style.css', '/js/script.js', '/html/about.html', '/html/contact.html', '/html/jaime.html', '/js/f1.js', '/html/cv.html', '/html/projets.html', '/images/favicon.svg'];

self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(r).then((res) => { if (res && res.status === 200) { const copy = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(r, copy)); } return res; })
    .catch(() => caches.match(r).then((hit) => hit || new Response('Vous êtes hors ligne. / You are offline.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }))));
});
