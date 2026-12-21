const version = "wird-2a5d24bbca3255a8";
const assets = ["./","index.html","style.css","app.js","manifest.webmanifest","icon.png","data/credits.txt","22.mp3","23.mp3","24.mp3","25.mp3",...Array.from({length:114},(_,i)=>"data/"+(i+1)+".json")];
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 for(let i=0;i<assets.length;i+=6){
   await cache.addAll(assets.slice(i,i+6).map(url=>new Request(new URL(url,self.location),{cache:"reload"})));
 }
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const key of await caches.keys()){
  if(key.startsWith("wird-")&&key!==version) await caches.delete(key);
 }
 await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=="GET"||!url.href.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
 const cache=await caches.open(version);
 const match=await cache.match(event.request,{ignoreSearch:true});
 return match||fetch(event.request);
 })());
});
