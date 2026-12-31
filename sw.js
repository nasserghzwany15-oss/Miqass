const V='muqass-v3',F=['/','/index.html','/manifest.json','/icon-192.png','/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('muqass-')&&n!=V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),mine=u.origin==location.origin,lib=/jsdelivr|fonts\.g/.test(u.host);if(r.method!='GET'||!(mine||lib))return;
const net=()=>fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(s=>s.put(r,c))}return x});
e.respondWith(lib?caches.match(r).then(x=>x||net()):net().catch(()=>caches.match(r).then(x=>x||caches.match('/index.html'))))});