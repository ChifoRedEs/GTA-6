/* Progreso: guardar, importar y exportar */
/* ---------- ESTADO ---------- */
const KEY='guia-gta6-v1';let S={};
/* lo guardado, o vacío si está dañado */
const leer=()=>{try{const o=JSON.parse(localStorage.getItem(KEY));return o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch{return {}}};
/* añade a S lo que otra ventana haya guardado después; dice si ha cambiado algo */
const juntar=()=>{let n=0;const o=leer();for(const k in o)if(o[k]&&(!S[k]||o[k].t>S[k].t)){S[k]=o[k];n++}return n};
juntar();
const get=id=>S[id]?.v||0,on=id=>!!get(id);
const has=a=>a.filter(i=>on(i.id)).length,sum=a=>a.reduce((s,i)=>s+vI(i),0),max=a=>a.reduce((s,i)=>s+i.max,0),full=a=>a.filter(i=>get(i.id)>=i.max).length;
let push=()=>{};
const set=(id,v)=>{S[id]={v,t:Date.now()};local();push()};
let nog=false;
const local=()=>{juntar();try{localStorage.setItem(KEY,JSON.stringify(S));nog=false}catch{nog=true}avisog()};
/* si el dispositivo no deja guardar, se dice */
const avisog=()=>{let e=document.getElementById('nog');if(!nog){e?.remove();return}if(!e){e=document.createElement('p');e.id='nog';e.className='warn';e.setAttribute('role','alert');e.textContent='No se puede guardar tu progreso: falta espacio o el navegador lo impide. Guarda una copia en Ajustes antes de cerrar.';document.getElementById('m').prepend(e)}};

/* lee una copia: sus datos ya limpios, o null si el archivo no es de la guía */
const copia=t=>{let o;try{o=JSON.parse(t)}catch{return null}if(!o||o.app!=='guia-gta6'||typeof o.p!=='object'||!o.p||Array.isArray(o.p))return null;const p={};
for(const [k,e] of Object.entries(o.p)){const v=Math.max(0,Number(e?.v)||0);if(/^[a-z0-9-]+$/.test(k)&&v)p[k]=v}return {p,n:Object.keys(p).length,f:o.fecha}};
/* deja el progreso tal como estaba en la copia */
const restaurar=p=>{const t=Date.now();for(const k in S)S[k]={v:0,t};for(const k in p)S[k]={v:p[k],t};local();push()};
const nmar=()=>Object.values(S).filter(e=>e?.v).length;
const exportar=()=>JSON.stringify({app:'guia-gta6',fecha:new Date().toISOString(),p:S});
const MIS=CAPS.flatMap(c=>c.m),SEC=CAPS.flatMap(c=>c.s),ARMAS=ARM.flatMap(a=>a[1]),DESA=DES.flatMap(d=>d[1]);
const EST=OTR.slice(0,1);
