self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(d.title||'새 질문이 왔어요',{body:d.body||'',icon:'../icon-192.png',badge:'../icon-192.png',lang:'ko'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>{const w=c.find(x=>x.url.startsWith(self.registration.scope));return w?w.focus():self.clients.openWindow(self.registration.scope)}))});
