// réseau d'abord, copie locale si hors ligne ; Open Food Facts n'est jamais mis en cache
const C='journal-v1';
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||(u.origin!==location.origin&&u.hostname!=='cdnjs.cloudflare.com'))return;
  const fresh=u.origin===location.origin?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request);
  e.respondWith(fresh.then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r})
    .catch(()=>caches.match(e.request).then(r=>r||Response.error())));
});
