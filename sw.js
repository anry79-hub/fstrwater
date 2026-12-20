var CACHE='fstrwater-v37';
var ASSETS=['./','./index.html','./manifest.json','./logo.png',
 './launchericon-48x48.png','./launchericon-72x72.png','./launchericon-96x96.png',
 './launchericon-144x144.png','./launchericon-192x192.png','./launchericon-512x512.png'];

self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ASSETS); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){ if(k!==CACHE) return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch',function(e){
  e.respondWith(
    fetch(e.request).then(function(r){
      if(e.request.method==='GET' && r.ok){
        var copy=r.clone();
        caches.open(CACHE).then(function(c){ c.put(e.request,copy); });
      }
      return r;
    }).catch(function(){
      return caches.match(e.request).then(function(r){ return r||caches.match('./index.html'); });
    })
  );
});
