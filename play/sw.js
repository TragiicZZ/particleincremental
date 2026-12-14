// Opens the game you already have (fast, works offline), and the game itself checks version.json
// and offers "Update Now". Update Now saves the newest game into this cache and reloads.
const CACHE='particle-incremental-game';
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  try{const r=await fetch('./',{cache:'no-store'});if(r.ok){await c.put('./',r.clone());await c.put('./index.html',r)}}catch(err){}
  self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const req=e.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==location.origin)return;
  if(url.pathname.endsWith('version.json'))return; // always from the network
  if(req.cache==='no-store'||req.cache==='reload')return; // Update Now asks for the newest copy
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const key=req.mode==='navigate'?url.pathname:req;
    const hit=await c.match(key,{ignoreSearch:true});
    if(hit)return hit;
    try{const r=await fetch(req);if(r.ok)c.put(key,r.clone());return r}
    catch(err){return (await c.match('./'))||Response.error()}
  })());
});
