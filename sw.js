self.addEventListener('push',event=>{
 event.waitUntil(self.registration.showNotification('Looma',{body:'A new alert is ready. Open My agents for details.',tag:'looma-alert'}))
})
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil(clients.openWindow('/?dashboard=1#board'))
})
