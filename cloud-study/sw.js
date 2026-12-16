const name="wiu-study-__VERSION__";
const core=["/","/study.js","/style.css","/course.json"];
self.addEventListener("install",e=>e.waitUntil(caches.open(name).then(c=>c.addAll(core.map(url=>new Request(url,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith("wiu-study-")&&key!==name)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=="GET"||url.origin!==location.origin)return;
 const voice=url.pathname.startsWith("/audio/");
 if(!voice&&!core.includes(url.pathname))return;
 e.respondWith((async()=>{
   const cache=await caches.open(voice?"wiu-recordings":name);
   const hit=await cache.match(url.pathname);
   if(hit)return hit;
   const res=await fetch(e.request);
   if(voice&&res.status===200)await cache.put(url.pathname,res.clone());
   return res;
 })());
});