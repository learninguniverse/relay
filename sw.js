const name='relay-'+self.registration.scope+'-2'
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','./index.html','./app.css','./app.js','./qr.js','./scan.js','./favicon.svg','./transfer.svg','./manifest.webmanifest'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{const r=e.request;if(r.method==='GET'&&r.url.startsWith(self.registration.scope))e.respondWith(fetch(r).then(res=>{if(!res.ok)throw Error();return res}).catch(()=>caches.open(name).then(c=>c.match(r,{ignoreSearch:true}))))}
