const CACHE='basira-5d8d6cc5056c';
const files=['./','index.html','style.css','app.js','core.js','storage.js','bank.js','advanced-behaviors.js','app.webmanifest','icon.svg','icon-192.png','icon-512.png','station.webp','face-1.webp','face-2.webp','face-3.webp'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(files))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('basira-')&&key!==CACHE).map(key=>caches.delete(key))))));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||request.headers.has('range')||!request.url.startsWith(self.registration.scope))return;
 event.respondWith(caches.open(CACHE).then(async cache=>{
  if(request.mode==='navigate'){
   try{return await fetch(request);}catch{return cache.match('./index.html');}
  }
  return (await cache.match(request))||fetch(request);
 }));
});

self.addEventListener('message',event=>{
 if(event.data?.type==='ACTIVATE')self.skipWaiting();
});
