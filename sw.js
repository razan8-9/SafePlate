const C='safeplate-v29';const A=['./','index.html','styles.css?v=29','core.js?v=29','app.js?v=29','qr.js?v=29','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).catch(()=>{}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
// Network-first: a stale cache must never mix old HTML with new JS (blank-page bug, 2026-12-18). Cache is offline fallback only.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(e.request.url.indexOf('hits.sh')>=0)return;e.respondWith(fetch(e.request).then(res=>{const copy=res.clone();caches.open(C).then(c=>c.put(e.request,copy)).catch(()=>{});return res;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));});
