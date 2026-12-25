// Guarda el juego en el móvil para poder jugar sin conexión; con conexión coge siempre lo último
const C='vespinos-6449d759', F=['./','app.webmanifest','icono-180.png','icono-192.png','icono-512.png'];
addEventListener('install',e=>{ skipWaiting(); e.waitUntil(caches.open(C).then(c=>c.addAll(F))); });
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vespinos-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{ if (e.request.method!=='GET'||!e.request.url.startsWith(registration.scope)) return; e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{ if (r.ok) { const q=r.clone(); caches.open(C).then(c=>c.put(e.request,q)); } return r; }).catch(()=>caches.match(e.request,{ignoreSearch:true}))); });
