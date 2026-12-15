// Service worker mínimo: permite instalar la app. Siempre busca la versión nueva en internet (no guarda copias viejas).
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:sans-serif;padding:24px;background:#faf6ee;color:#2b2620"><h2>Sin conexión</h2><p>No hay internet en este momento. Volvé a intentar cuando tengas señal.</p><button onclick="location.reload()" style="padding:12px 18px">Reintentar</button>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
