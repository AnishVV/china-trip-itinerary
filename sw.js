// Saves the trip site on the phone so it opens with no signal.
const V="ct-4c2d681d50", CORE=["index.html", "itinerary.html", "places.html", "pack.html", "phrases.html", "places.json", "tripmap.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k.startsWith('ct-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&res.ok&&res.type==='basic'&&CORE.some(p=>u.pathname.endsWith('/'+p)))c.put(u.pathname.split('/').pop(),res.clone());return res});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}
  return net.catch(()=>r.mode==='navigate'?c.match('index.html'):Response.error());
 })))});
