// Shows The Den's alerts, and opens the app when one is tapped. It doesn't store pages, so it can never hold back a new version.
addEventListener('install', () => skipWaiting());
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('push', e => {
  let n = {}; try { n = e.data.json(); } catch (x) {}
  e.waitUntil(registration.showNotification(n.title || 'The Den', { body: n.body || 'Someone sent you something', tag: n.tag || 'den', renotify: true, icon: 'icon-192.png', badge: 'badge.png', lang: 'en-GB' }));
});
addEventListener('notificationclick', e => {
  e.notification.close(); const home = registration.scope, ours = u => u === home || u.startsWith(home + '#') || u.startsWith(home + '?') || u.startsWith(home + 'index.html');
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => { const w = l.find(c => ours(c.url)); return w ? w.focus() : clients.openWindow(home); }));
});
