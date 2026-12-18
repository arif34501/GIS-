var CACHE='gis-prep-v1';
var FILES=['./','./index.html','./fonts.css','./manifest.webmanifest',
'./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./favicon-32.png',
'./font-noto-serif-bengali-bengali-400-normal.woff2','./font-noto-serif-bengali-bengali-600-normal.woff2','./font-noto-serif-bengali-bengali-800-normal.woff2',
'./font-noto-serif-bengali-latin-400-normal.woff2','./font-noto-serif-bengali-latin-600-normal.woff2','./font-noto-serif-bengali-latin-800-normal.woff2'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==CACHE}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
if(e.request.method!=='GET')return;
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){
if(r)return r;
return fetch(e.request).then(function(n){var cp=n.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp)});return n}).catch(function(){return e.request.mode==='navigate'?caches.match('./index.html'):undefined})}))});
