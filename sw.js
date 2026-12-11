/* Service worker: la app funciona sin internet y se actualiza sola.
   Al publicar una versión nueva cambia VERSION (lo hace build.sh). */
const VERSION="1.6.0";
const CACHE="app-"+VERSION;
const SHELL=["./","index.html","app.webmanifest","vendor/chart.umd.js","icons/icon.svg","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","plantilla-movimientos.csv"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!=="fonts").map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("message",e=>{if(e.data==="skipWaiting")self.skipWaiting()});
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;const url=new URL(req.url);
  // tipografías de Google: caché permanente
  if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.open("fonts").then(c=>c.match(req).then(r=>r||fetch(req).then(res=>{if(res.ok||res.type==="opaque")c.put(req,res.clone());return res}))));return}
  if(url.origin!==location.origin)return;
  // la página: primero la red (para recibir mejoras), si no hay internet la copia guardada
  if(req.mode==="navigate"){
    e.respondWith(fetch(req).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put("index.html",cp));return res}).catch(()=>caches.match("index.html")));return}
  e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return res})));
});
