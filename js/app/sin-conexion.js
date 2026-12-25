/* Copia del progreso en un archivo, avisos de conexión y uso sin internet */
$v.addEventListener('click',e=>{if(e.target.id==='down'){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([exportar()],{type:'application/json'}));a.href=u;a.download='progreso-guia-gta6.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}});
$v.addEventListener('change',async e=>{if(e.target.id==='up'&&e.target.files[0]){const n=importar(await e.target.files[0].text());draw();document.getElementById('impm').textContent=n<0?'Ese archivo no es una copia de la guía.':n?'Progreso importado: '+n+' datos.':'No había nada más reciente que importar.'}});
const st=document.getElementById('st'),red=()=>st.textContent='Progreso guardado en este dispositivo'+(navigator.onLine?'':' (sin conexión)');
red();addEventListener('online',red);addEventListener('offline',red);
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{document.getElementById('ver').textContent='Versión 1.40.0, lista para usar sin conexión.'}).catch(()=>{});
