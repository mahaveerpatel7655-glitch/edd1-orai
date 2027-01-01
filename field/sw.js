const CACHE='edd1-app-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/live/'))return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    try{const n=await fetch(r);if(n.ok)await c.put(r,n.clone());return n}
    catch(x){const o=await c.match(r,{ignoreSearch:true});if(o)return o;throw x}
  })());
});