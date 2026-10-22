const CACHE='glass-workout-form-v4-'+self.registration.scope;
const ASSETS=['./','index.html','demo.html','sound-cues.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith(caches.open(CACHE).then(async c=>{const cached=await c.match(e.request);if(cached)return cached;
    try{return await fetch(e.request)}catch(err){if(e.request.mode==='navigate')return c.match('index.html');throw err}
  }));
});
