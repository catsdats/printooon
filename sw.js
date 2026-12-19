const CACHE='print-studio-v164';
const FILES=['./','./index.html','./manifest.webmanifest','./lib/html2canvas.min.js','./lib/jspdf.umd.min.js','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// 新しい版があれば取りに行き（ブラウザに残った古い版は使わず、必ずサーバーに確かめる）、電波がない時は保存した版で開く
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const same=new URL(e.request.url).origin===location.origin;
 const req=same?new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'}):e.request;
 e.respondWith(fetch(req).then(r=>{if(r.redirected&&e.request.mode==='navigate')return Response.redirect(r.url,302);if(r.ok&&same){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
