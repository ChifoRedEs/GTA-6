/* Copia del progreso en un archivo, avisos de conexión y uso sin internet */
$v.addEventListener('click',e=>{if(e.target.id==='down'){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([exportar()],{type:'application/json'}));a.href=u;const h=new Date();a.download='guia-gta6-copia-'+[h.getFullYear(),h.getMonth()+1,h.getDate()].map(x=>String(x).padStart(2,'0')).join('-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);document.getElementById('impm').textContent='Copia guardada en tus descargas.'}});
const st=document.getElementById('st'),red=()=>st.textContent='Progreso guardado en este dispositivo'+(navigator.onLine?'':' (sin conexión)');
red();addEventListener('online',red);addEventListener('offline',red);
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(async()=>{const ver=document.getElementById('ver'),fin='Versión 1.57.0, lista para usar sin conexión.';
/* Termina de guardar las fotos que faltaban, por ejemplo si se subieron después que la app */
const c=await caches.open('guia-gta6-fotos'),ya=new Set((await c.keys()).map(r=>r.url)),U=new Set(Object.values(FOV).map(f=>new URL(f.u,location.href).href)),q=[...U].filter(u=>!ya.has(u));for(const u of ya)if(!U.has(u))await c.delete(u);let mal=0;
if(q.length&&navigator.onLine){ver.textContent='Guardando '+q.length+' fotos…';await Promise.all([0,1,2,3].map(async()=>{while(q.length){const u=q.shift();try{const r=await fetch(u,{cache:'reload'});if(r.ok)await c.put(u,r);else mal++}catch(e){mal++}}}))}
ver.textContent=mal?fin+' Fotos que faltan en la web: '+mal+'.':fin}).catch(()=>{});
