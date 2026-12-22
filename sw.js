const prefix='kingdoms-'+self.registration.scope+'-'
const name=prefix+'ce79da4f445b'
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(["./","app.js","cyrillic.woff2","icon-180.png","icon-192.png","icon-512.png","index.html","latin.woff2","manifest.webmanifest","nunito-license.txt","phaser-license.txt","style.css","world-1.png","world-2.png","world-3.png"]))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.method==='GET') e.respondWith(caches.open(name).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))})