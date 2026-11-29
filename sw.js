self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const ch = e.notification.data && e.notification.data.channel;
  e.waitUntil((async () => {
    const cs = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
    const c = cs[0];
    if (c) { await c.focus(); if (ch) c.postMessage({type: 'open-channel', channel: ch}); }
    else await self.clients.openWindow('./');
  })());
});
