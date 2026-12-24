self.addEventListener('install',e=>e.waitUntil(caches.open('driver').then(c=>c.add('./'))));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(url.pathname==='/driver/')e.respondWith(caches.open('driver').then(c=>c.match('./')));
});
