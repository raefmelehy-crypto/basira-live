const CACHE='basira-1a062904884b';
const files=['./','index.html','style.css','app.js','core.js','storage.js','bank.js','advanced-behaviors.js','app.webmanifest','station.webp','face-1.webp','face-2.webp','face-3.webp','hero-art.webp','shell.js','shell.css','basira-arabic.woff','app-icon-192-v2.png','app-icon-512-v2.png','apple-touch-icon-v2.png','favicon-32-v2.png','delight.js','delight.css','welcome-v1.mp3','soft-chime-v1.mp3','share-basira-v2-branded.jpg','insights.js','backup.js','backup-ui.js','faces-v1-atlas.webp','faces-v2-atlas.webp','faces-v3-atlas.webp','faces-v4-atlas.webp','memory-flow.js','daily.js','i18n.js','lang-boot.js','content.js','bank-en.js','advanced-behaviors-en.js'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(files.map(file=>new Request(new URL(file,self.registration.scope),{cache:'reload'}))))));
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
