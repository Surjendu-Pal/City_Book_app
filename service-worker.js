// Simple service-worker for Shopify PWA (cache-first for assets, offline fallback)
const CACHE_NAME = 'citybooks-simple-cache-v1';
const OFFLINE_URL = '{{ "offline.html" | asset_url }}';
const PRECACHE_URLS = ['/', '/collections/all', '/cart', OFFLINE_URL];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate' || (request.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(request).catch(() => caches.match(OFFLINE_URL))
    );
    return;
  }
  event.respondWith(
    caches.match(request).then(resp => resp || fetch(request).then(fetchResp => {
      // cache same-origin responses
      if (new URL(request.url).origin === location.origin) {
        caches.open(CACHE_NAME).then(cache => cache.put(request, fetchResp.clone()));
      }
      return fetchResp;
    }).catch(()=>{}))
  );
});

self.addEventListener('push', function(event) {
  let data = { title: 'City Books', body: 'You have a new notification', url: '/' };
  if (event.data) {
    try { data = event.data.json(); } catch(e) { data.body = event.data.text(); }
  }
  const options = {
    body: data.body,
    icon: '{{ "logo-192.jpg" | asset_url }}',
    badge: '{{ "logo-192.jpg" | asset_url }}',
    data: { url: data.url || '/' }
  };
  event.waitUntil(self.registration.showNotification(data.title, options));
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(clients.matchAll({type:'window'}).then(windowClients => {
    for (let i=0;i<windowClients.length;i++){
      const client = windowClients[i];
      if (client.url.includes(url) && 'focus' in client) return client.focus();
    }
    if (clients.openWindow) return clients.openWindow(url);
  }));
});
