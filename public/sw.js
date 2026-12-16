import {flush} from "./offline-db.js"
const version="wiu-static-17"
const files=[...Array.from({length:54},(_,i)=>"/toeic-photos/"+i+".jpg"),"/offline-order.js","/manifest.webmanifest","/install-icon?size=192","/install-icon?size=512","/lab/index.html","/lab/chat.js","/lab/runtime.js","/lab/runtime.wasm","/lab/license.txt","/offline.html","/offline.js","/offline-db.js","/offline-grade.js","/offline-fsrs.js","/offline-skills.js","/offline-recall.js","/offline-audio.js","/offline-tutor.js","/offline-tutor-data.js"]
self.addEventListener("install",event=>event.waitUntil(
  caches.open(version).then(cache=>cache.addAll(files.map(path=>new Request(path,{cache:"reload"})))).then(()=>self.skipWaiting())
))
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith("wiu-static-") && key!==version) await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener("fetch",event=>{
  const req=event.request,url=new URL(req.url)
  if(req.method!=="GET" || url.origin!==self.location.origin || url.pathname.startsWith("/api/")) return
  const asset=path=>caches.open(version).then(cache=>cache.match(path))
  const file=url.pathname+url.search
  if(files.includes(file)) event.respondWith(asset(file).then(hit=>hit||fetch(req)))
  else if(req.mode==="navigate") event.respondWith(fetch(req).catch(()=>asset("/offline.html")))
})
self.addEventListener("sync",event=>{
  if(event.tag==="wiu-practice") event.waitUntil(flush())
})
