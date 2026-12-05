const CACHE='l3-v2';
const SHELL=['./train.html','./l3map.js','./manifest.json','./icon/icon-192.png','./icon/icon-512.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.pathname.endsWith('train_data.json')){
    e.respondWith(caches.open(CACHE).then(async c=>{
      const cached=await c.match(e.request);
      const net=fetch(e.request).then(r=>{c.put(e.request,r.clone());return r;}).catch(()=>cached);
      return cached||net;
    }));
    return;
  }
  if(e.request.mode==='navigate'){
    e.respondWith(caches.match('./train.html').then(r=>r||fetch(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
