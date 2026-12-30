// Jednostavna predmemorija ljuske aplikacije; podaci uvijek idu na mrežu.
const VERZIJA = 'animolio-v33';
const LJUSKA = ['./', 'index.html', 'style.css', 'app.js', 'agent.js', 'teren.js', 'novo.js', 'urednica.js', 'mozon.js', 'partner.js', 'ugovor-partner.js', 'ugovor-agent.js', 'letak-partner.js', 'objave-partner.js', 'logo-animolio.png', 'tema.js', 'motiv-sven.jpg', 'motiv-marcy.jpg', 'motiv-fluffy.jpg', 'config.js', 'manifest.webmanifest', 'ikona-192.png', 'ikona-512.png', 'push.js', 'znacka-96.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERZIJA).then((c) => c.addAll(LJUSKA))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== VERZIJA).map((x) => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const kopija = r.clone(); caches.open(VERZIJA).then((c) => c.put(e.request, kopija)); return r; }).catch(() => caches.match(e.request)));
});

// Obavijesti na mobitel (3.12.2026.)
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { tekst: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.naslov || 'Animolio', {
    body: d.tekst || '', icon: 'ikona-192.png', badge: 'znacka-96.png', lang: 'hr', data: { url: d.url || './' }
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const cilj = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((lista) => {
    for (const c of lista) { if (c.url.split('#')[0] === cilj && 'focus' in c) return c.focus(); }
    return self.clients.openWindow(cilj);
  }));
});
