const CACHE='life-os-shell-1.2.0';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('life-os-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;if(r.mode==='navigate'){event.respondWith((async()=>{try{const res=await fetch(r,{cache:'no-store'});if(res.ok){try{const c=await caches.open(CACHE);await c.put('./index.html',res.clone());}catch(e){}}return res;}catch(e){return (await caches.match('./index.html'))||Response.error();}})());return;}event.respondWith(caches.match(r).then(hit=>hit||fetch(r)));});
