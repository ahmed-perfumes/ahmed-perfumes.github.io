// يعرض النسخة المحفوظة فوراً (فتح سريع) ويحدّثها بالخلفية؛ التحديث الجديد يظهر في الفتحة التالية.
const CACHE = 'ahmed-v3';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.destination === 'video' || e.request.headers.has('range')) return; // الفيديو يُبثّ مباشرة ولا يُخزَّن
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request);
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    if (hit) return hit; // تظهر فوراً وتتحدث بالخلفية
    return net;
  }));
});

// إشعارات Firebase: تصل بصيغة {notification:{title,body}} أو {data:{...}}
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch {}
  const n = d.notification || d.data || {};
  e.waitUntil(self.registration.showNotification(n.title || 'عطور أحمد المركزة', { body: n.body || '', icon: 'icon-192.png', badge: 'icon-192.png', dir: 'rtl', lang: 'ar' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  // زر «إيقاف الصوت» في إشعار الطلب الجديد: يوقف المنبّه في صفحة الإدارة دون فتحها
  if (e.action === 'ack' || e.notification.tag === 'order' && e.action === 'ack') {
    e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l.forEach(c => c.postMessage({ type: 'ack' }))));
    return;
  }
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l.length ? l[0].focus() : clients.openWindow('./')));
});
