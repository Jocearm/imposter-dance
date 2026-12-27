// Garde le jeu utilisable sans réseau. La page est prise en ligne si possible, sinon dans le cache.
// Les morceaux (sons/) sont gardés par la page elle-même, dans IndexedDB.
const C='imposteur-v3',F=['./','peerjs.min.js','qrcode.js','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{const vieux=(await caches.keys()).filter(k=>k.startsWith('imposteur-')&&k!==C);await Promise.all(vieux.map(k=>caches.delete(k)));await clients.claim();
 if(vieux.length)for(const c of await clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{})})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/sons/'))return;
 e.respondWith((async()=>{const c=await caches.open(C),page=e.request.mode==='navigate',cle=page?'./':e.request,vu=await c.match(cle);
  const net=fetch(e.request,page?{cache:'no-cache'}:{}).then(r=>{if(r.ok)c.put(cle,r.clone());return r});
  if(!vu)return net;if(!page){e.waitUntil(net.catch(()=>{}));return vu}
  return Promise.race([net.catch(()=>vu),new Promise(ok=>setTimeout(()=>ok(vu),2500))])})())});
