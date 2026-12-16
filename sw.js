// يجلب من الشبكة أولاً حتى لا تبقى نسخة قديمة، ويرجع للمخزون عند انقطاع النت.
const CACHE = 'ahmed-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.destination === 'video' || e.request.headers.has('range')) return; // الفيديو يُبثّ مباشرة ولا يُخزَّن
  e.respondWith(
    fetch(e.request)
      .then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
      .catch(() => caches.match(e.request))
  );
});

// إشعارات Firebase: تصل بصيغة {notification:{title,body}} أو {data:{...}}
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch {}
  const n = d.notification || d.data || {};
  e.waitUntil(self.registration.showNotification(n.title || 'عطور أحمد المركزة', { body: n.body || '', icon: 'icon-192.png', badge: 'icon-192.png', dir: 'rtl', lang: 'ar' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l.length ? l[0].focus() : clients.openWindow('./')));
});
