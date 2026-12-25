/* Copia del progreso en un archivo, avisos de conexión y uso sin internet */
$v.addEventListener('click',e=>{if(e.target.id==='down'){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([exportar()],{type:'application/json'}));a.href=u;const h=new Date();a.download='guia-gta6-copia-'+[h.getFullYear(),h.getMonth()+1,h.getDate()].map(x=>String(x).padStart(2,'0')).join('-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);document.getElementById('impm').textContent='Copia guardada en tus descargas.'}});
const st=document.getElementById('st'),red=()=>st.textContent='Progreso guardado en este dispositivo'+(navigator.onLine?'':' (sin conexión)');
red();addEventListener('online',red);addEventListener('offline',red);
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{document.getElementById('ver').textContent='Versión 1.42.0, lista para usar sin conexión.'}).catch(()=>{});
