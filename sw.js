// Guía GTA 6: service worker. Cambia VERSION en cada actualización.
const VERSION='1.36.2',PRE='guia-gta6-',APP=PRE+VERSION,MAPAS=PRE+'mapas';
const BASE=['./','index.html','mapa-datos.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-180.png'];
// El fondo del mapa va aparte: si faltara un archivo, la app se instala igual
const FONDO=[0,1,2,3,4,5,6].map(n=>'fondo-mapa/fondo-'+n+'.webp');
self.addEventListener('install',e=>e.waitUntil(caches.open(APP).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'}))).then(()=>Promise.all(FONDO.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting())));
// Solo borra las cachés de esta guía: en github.io el dominio se comparte con otras apps
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PRE)&&n!==APP&&n!==MAPAS).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
// Imágenes: se guardan al verlas y sobreviven a las actualizaciones
const ext=/^(media\.vandal\.net|gtaplaybook\.com|gta6\.fbritoferreira\.com)$/.test(u.hostname),loc=u.origin===location.origin&&u.pathname.includes('/mapas/');
if(ext||loc){if(ext&&q.mode!=='no-cors')return;e.respondWith(caches.open(MAPAS).then(async c=>{if(ext){const m=await c.match(q.url);if(m)return m;let r;if(u.hostname.startsWith('gta6.'))r=await fetch(q.url,{credentials:'omit'}).catch(()=>null);if(!r)r=await fetch(q);if(r.ok||r.type==='opaque')c.put(q.url,r.clone()).catch(()=>{});return r}
try{const r=await fetch(q);if(r.ok)c.put(q.url,r.clone()).catch(()=>{});return r}catch(x){const m=await c.match(q.url);if(m)return m;throw x}}));return}
if(u.origin!==location.origin)return;
if(q.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(APP),m=await c.match('./');
const red=fetch(q).then(r=>{if(r.ok)c.put('./',r.clone());return r});if(!m)return red;red.catch(()=>{});
return Promise.race([red.then(r=>r.ok?r:m).catch(()=>m),new Promise(s=>setTimeout(()=>s(m),2500))])})());return}
e.respondWith(caches.open(APP).then(async c=>await c.match(q,{ignoreSearch:u.pathname.includes('/fondo-')})||fetch(q)))});
