import { precacheAndRoute } from 'workbox-precaching';

const sw = self as any;

// @ts-ignore
precacheAndRoute(self.__WB_MANIFEST);

sw.addEventListener('push', (event: any) => {
  const data = event.data?.json() ?? {};
  const title = data.title || 'Renew Rehoboth';
  const options = {
    body: data.body || 'New notification',
    icon: data.icon || '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    data: data.data || {}
  };

  event.waitUntil(sw.registration.showNotification(title, options));
});

sw.addEventListener('notificationclick', (event: any) => {
  event.notification.close();
  const url = event.notification.data?.url || '/';
  event.waitUntil(
    sw.clients.matchAll({ type: 'window' }).then((clientList: any[]) => {
      for (const client of clientList) {
        if (new URL(client.url).pathname === url && 'focus' in client) return client.focus();
      }
      if (sw.clients.openWindow) return sw.clients.openWindow(url);
    })
  );
});
