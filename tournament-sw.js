/* keeps the tournament page opening without internet. It does not touch any other page. */
const CACHE="ecl-tournament-1";
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.origin!==location.origin||!u.pathname.endsWith("/tournament.html"))return;
 const key=u.origin+u.pathname;
 /* newest copy when online, saved copy when not */
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(s=>s.put(key,c)))}return r}).catch(()=>caches.match(key)))
});
