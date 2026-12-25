// Keeps the game on the device, so that it also works without internet. New versions replace old ones by themselves.
const PAGE='page-54a9e32496',VOICE='voice-8c8fdd33a0';
self.addEventListener('install',(e)=>{e.waitUntil(caches.open(PAGE).then((c)=>c.addAll(['./','manifest.webmanifest','icons/icon-192.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',(e)=>{e.waitUntil(caches.keys().then((k)=>Promise.all(k.filter((n)=>n!==PAGE&&n!==VOICE).map((n)=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',(e)=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
if(/\/voice\/v\d+\.mp3$/.test(u.pathname)){e.respondWith(caches.open(VOICE).then(async(c)=>{const had=await c.match(u.pathname);if(had)return had;const r=await fetch(u.pathname);if(r.ok)c.put(u.pathname,r.clone());return r}));return}
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then((r)=>{if(r.ok){const k=r.clone();caches.open(PAGE).then((c)=>c.put('./',k))}return r}).catch(()=>caches.match('./')));return}
e.respondWith(caches.match(e.request).then((r)=>r||fetch(e.request)))});
