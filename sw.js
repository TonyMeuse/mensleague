// Old address (/mensleague/): still shows alerts for phones that turned them on here, and opens the new address when tapped.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Score Flight', { body: d.body || 'New results are posted.', icon: '/scoreflight/icon-192.png', badge: '/scoreflight/icon-192.png', data: { url: d.url || './' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const rel = (e.notification.data && e.notification.data.url) || './', url = '/scoreflight/' + rel.replace(/^\.\//, '');
  const note = caches.open('ml-open').then(c => c.put('/__open', new Response(url))).catch(() => {});
  e.waitUntil(note.then(() => self.clients.openWindow(url)));
});
