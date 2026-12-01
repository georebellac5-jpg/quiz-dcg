const C="rihla-7ce9ceae",F=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("rihla-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(!u.pathname.includes("/rihla/"))return;
 if(r.mode==="navigate"||u.pathname.endsWith("/rihla/")||u.pathname.endsWith("index.html")||u.pathname.endsWith("sw.js")){
  e.respondWith(fetch(r,{cache:"no-store"}).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put("index.html",cp));return n}).catch(()=>caches.match("index.html")));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)))});
