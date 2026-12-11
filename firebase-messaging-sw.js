// スマホへの通知を受け取る係（Service Worker）。GitHub の一番上（index.html と同じ場所）に置く。
// 通知が届いたら必ず表示し（アプリを開いている最中でも）、押されたら Manabili を開く。
// 宛先づくり（getToken）は入口ページの Firebase がする。ここでは Firebase を読み込まず、届いた中身をそのまま表示する。
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) {}
  const n = d.notification || {};
  const link = (d.fcmOptions && d.fcmOptions.link) || (d.data && d.data.link) || './';
  e.waitUntil(self.registration.showNotification(n.title || 'Manabili', {
    body: n.body || '新しいお知らせがあります',
    icon: n.icon || 'icon-192.png',
    data: { link: link }
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.link) || './', self.location.href).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if (c.url.indexOf(self.registration.scope) === 0 && 'focus' in c) return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
