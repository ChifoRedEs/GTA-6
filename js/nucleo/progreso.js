/* Progreso: guardar, importar y exportar */
/* ---------- ESTADO ---------- */
const KEY='guia-gta6-v1';let S={};
try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const get=id=>S[id]?.v||0,on=id=>!!get(id);
const has=a=>a.filter(i=>on(i.id)).length,sum=a=>a.reduce((s,i)=>s+vI(i),0),max=a=>a.reduce((s,i)=>s+i.max,0),full=a=>a.filter(i=>get(i.id)>=i.max).length;
let push=()=>{};
const set=(id,v)=>{S[id]={v,t:Date.now()};local();push()};
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};

const importar=t=>{let o;try{o=JSON.parse(t)}catch{return -1}if(!o||o.app!=='guia-gta6'||typeof o.p!=='object'||!o.p)return -1;let n=0;
for(const [k,e] of Object.entries(o.p)){const tm=Number(e?.t);if(!/^[a-z0-9-]+$/.test(k)||!tm)continue;const v=k==='notas'?String(e.v||''):Math.max(0,Number(e.v)||0);if(!S[k]||tm>S[k].t){S[k]={v,t:Math.min(tm,Date.now())};n++}}local();push();return n};
const exportar=()=>JSON.stringify({app:'guia-gta6',p:S});
const MIS=CAPS.flatMap(c=>c.m),SEC=CAPS.flatMap(c=>c.s),ARMAS=ARM.flatMap(a=>a[1]),DESA=DES.flatMap(d=>d[1]);
const EST=OTR.slice(0,1);
