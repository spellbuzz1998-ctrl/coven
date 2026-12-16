self.addEventListener('push', (event) => {
  const data = event.data?.json() ?? {}
  const title = data.title || 'ThirteenCoven'
  const options = {
    body: data.body || 'You have a new message',
    icon: '/images/icon-192.png',
    badge: '/images/icon-192.png',
    data: { url: data.url || '/account/messages' },
  }
  event.waitUntil(self.registration.showNotification(title, options))
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = event.notification.data?.url || '/account/messages'
  event.waitUntil(clients.openWindow(url))
})
