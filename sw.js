const C='wildbound-v2',T='wildbound-tiles',F=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==T).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  if(r.url.includes('basemap.nationalmap.gov')){e.respondWith(caches.open(T).then(c=>c.match(r.url).then(m=>m||fetch(r).then(n=>{if(n.ok||n.type==='opaque')c.put(r.url,n.clone());return n}).catch(()=>new Response('',{status:504})))));return}
  e.respondWith(fetch(r).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(r,cp));return n}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
