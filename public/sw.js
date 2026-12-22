/* Mr.Speechie service worker: the app opens offline; API calls always go to the network. */
const V='speechie-v1',SHELL=['/','/index.html','/manifest.webmanifest','/icon-192.png','/icon-512.png','/logo.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
 const nav=r.mode==='navigate';
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(nav?'/index.html':r,cp))}return res}).catch(()=>caches.match(nav?'/index.html':r).then(m=>m||(nav?caches.match('/'):Response.error()))))});
