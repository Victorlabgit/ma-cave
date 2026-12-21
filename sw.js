const V='macave-v14';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.hostname==='api.anthropic.com'||u.pathname.endsWith('cave.json')||u.pathname.endsWith('plats.json'))return;
  // page : réseau d'abord (mises à jour), sinon cache ; reste : cache d'abord
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{caches.open(V).then(c=>c.put('index.html',r.clone()));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r})))});
