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
const avisog=()=>{let e=document.getElementById('nog');if(!nog){e?.remove();return}if(!e){e=document.createElement('p');e.id='nog';e.className='warn';e.setAttribute('role','alert');e.textContent='No se puede guardar tu progreso: falta espacio o el navegador lo impide. Copia tu progreso en Mis notas antes de cerrar.';document.getElementById('m').prepend(e)}};

const importar=t=>{let o;try{o=JSON.parse(t)}catch{return -1}if(!o||o.app!=='guia-gta6'||typeof o.p!=='object'||!o.p)return -1;let n=0;
for(const [k,e] of Object.entries(o.p)){const tm=Number(e?.t);if(!/^[a-z0-9-]+$/.test(k)||!tm)continue;const v=k==='notas'?String(e.v||''):Math.max(0,Number(e.v)||0);if(!S[k]||tm>S[k].t){S[k]={v,t:Math.min(tm,Date.now())};n++}}local();push();return n};
const exportar=()=>JSON.stringify({app:'guia-gta6',p:S});
const MIS=CAPS.flatMap(c=>c.m),SEC=CAPS.flatMap(c=>c.s),ARMAS=ARM.flatMap(a=>a[1]),DESA=DES.flatMap(d=>d[1]);
const EST=OTR.slice(0,1);
