// Garde le jeu utilisable sans réseau : réponse immédiate depuis le cache, mise à jour en arrière-plan
const C='imposteur-v1',F=['./','peerjs.min.js','qrcode.js','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const cle=e.request.mode==='navigate'?'./':e.request,vu=await c.match(cle),net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(cle,r.clone());return r});
  if(vu){e.waitUntil(net.catch(()=>{}));return vu}return net}))});
