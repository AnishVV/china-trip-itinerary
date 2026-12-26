// Saves the trip site on the phone so it opens with no signal.
const V="ct-712194fc3a", CORE=["index.html", "itinerary.html", "places.html", "pack.html", "phrases.html", "places.json", "tripmap.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k.startsWith('ct-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const core=CORE.some(p=>u.pathname.endsWith('/'+p));
 const fresh=r.mode==='navigate'||/\.(html|json)$/.test(u.pathname)||u.pathname.endsWith('/');
 e.respondWith(caches.open(V).then(c=>{
  const net=fetch(r).then(res=>{if(res&&res.ok&&res.type==='basic'&&core)c.put(u.pathname.split('/').pop(),res.clone());return res});
  const cached=()=>c.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?c.match('index.html'):undefined));
  if(fresh){
   // Newest copy when there's signal; the saved copy after 3 seconds or with no signal.
   return new Promise(res=>{let done=false;const t=setTimeout(()=>cached().then(h=>{if(h&&!done){done=true;res(h)}}),3000);
    net.then(x=>{if(!done){done=true;clearTimeout(t);res(x)}},()=>cached().then(h=>{if(!done){done=true;clearTimeout(t);res(h||Response.error())}}))})}
  return cached().then(h=>{if(h){e.waitUntil(net.catch(()=>{}));return h}return net});
 }))});
