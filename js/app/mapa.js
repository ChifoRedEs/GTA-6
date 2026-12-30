/* Mapa interactivo */
/* ---------- MAPA INTERACTIVO: los puntos están en js/datos/puntos-mapa.js y se cargan al abrirlo ---------- */
const TILE='https://gta6.fbritoferreira.com/tiles/day/',TILES=[];
for(const [z,x0,x1,y0,y1] of [[2,2,9,3,12]])for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)TILES.push({u:TILE+z+'/'+z+','+y+','+x+'.webp'});
let GM=null,gmp;
const cargaMapa=()=>gmp||=new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/datos/puntos-mapa.js?v=2.2.0';s.onload=()=>{const g=window.GMAPA,K0=g.k.map(([key,n,c,e,gr,cu])=>({key,n,c,e,gr,cu,p:[]})),[K,capa]=separa(K0),P=g.p.split('\n').map(l=>{const [id,k,ty,x,y,n,d,lk,f]=l.split('|'),o={id:'m-'+id.toLowerCase(),k:capa(K0[k],g.t[ty]),ty:g.t[ty],x:x/10,y:y/10,n,d,it:lk?lk.split(',').map(i=>IDX[i]).filter(Boolean).map(a=>a[0]):[],lej:f&2};
o.cont=o.it.length&&o.it[0].max>1;o.k.p.push(o);return o});const B={};P.forEach(o=>o.it.forEach(i=>(B[i.id]=B[i.id]||[]).push(o)));const PI={};P.forEach(o=>PI[o.id]=o);const V={};for(const k in g.v||{}){const q=k[0]==='?';V[q?k.slice(1):k]={q,p:g.v[k].split(',').map(x=>PI['m-'+x]).filter(Boolean)}}for(const id in V)if(!V[id].q&&IDX[id])V[id].p.forEach(o=>(o.rel=o.rel||[]).push(IDX[id][0]));
P.forEach(o=>{if(o.it.length||o.rel)return;const i=pafin(o);if(!i)return;o.rel=[i];const v=V[i.id];if(!B[i.id]&&!(v&&v.q))(v||(V[i.id]={p:[]})).p.push(o)});
GM={K,P,B,V,Z:g.z.map(([n,x,y])=>({n,x:x/10,y:y/10,z:ZS.find(z=>z.n===n)})),D:g.d};ok(GM)};s.onerror=()=>{gmp=null;no()};document.head.append(s)});
/* tiendas, comida y transporte se separan por tipo: capa|tipos del mapa|nombre|dibujo */
const SUBC=L(`shop|Gasolinera|Gasolineras|⛽
shop|Cajero|Cajeros|🏧
shop|Tienda de ropa,Zapatería|Ropa y zapatos|👕
shop|Armería|Armerías|🎯
shop|Taller|Talleres|🔧
shop|Lavadero|Lavaderos|🚿
shop|Peluquería|Peluquerías|💈
shop|Tatuajes|Estudios de tatuaje|🖋
shop|Electrónica,Telefonía|Electrónica y móviles|📱
shop|Cargador eléctrico|Cargadores eléctricos|🔌
shop|Alquiler|Alquiler|🔑
shop||Otras tiendas|🛍
food|Restaurante|Restaurantes|🍽
food|Bar|Bares|🍺
food|Cafetería|Cafeterías|☕
food|Comida callejera|Puestos de comida|🌮
food|Discoteca|Discotecas|🎶
food||Otros sitios para comer|🍴
transport|Parada de autobús|Paradas de autobús|🚌
transport|Estación|Estaciones|🚉
transport|Puerto deportivo|Puertos deportivos|⛵
transport|Ferri|Ferris|⛴
transport|Aeropuerto|Aeropuertos|✈
transport|Helipuerto|Helipuertos|🚁
transport|Aparcamiento|Aparcamientos|🅿
transport||Más transporte|🧭`);
const BLO={shop:'Tiendas y servicios',food:'Comida y noche',transport:'Transporte'};
/* K: capas de los datos. Devuelve las capas ya separadas y la función que da la capa de cada punto */
const separa=K=>{const o=[],m={};K.forEach(k=>{if(!BLO[k.key])return o.push(k);SUBC.filter(s=>s[0]===k.key).forEach(([b,t,n,e])=>{const q={...k,key:b+'-'+slug(n),base:b,n,e,blo:BLO[b],p:[]};o.push(q);t.split(',').forEach(x=>m[b+'|'+x]=q)})});
/* quien tuviera encendida la capa antigua ve encendidas todas las suyas */
for(const b in BLO)if(capas.delete(b))o.forEach(k=>k.base===b&&capas.add(k.key));return [o,(k,ty)=>BLO[k.key]?m[k.key+'|'+ty]||m[k.key+'|']:k]};
const phe=o=>o.it.length&&!o.cont?o.it.every(i=>on(i.id)):on(o.id);
const pmarca=(o,v)=>{if(o.it.length&&!o.cont)o.it.forEach(i=>set(i.id,v?1:0));else{if(o.cont)set(o.it[0].id,Math.max(0,Math.min(o.it[0].max,get(o.it[0].id)+(v?1:-1))));set(o.id,v?1:0)}sub()};
const pnom=o=>o.it.length?o.it[0].n:o.n;
/* fichas de la guía que pueden corresponder a un punto sin unir */
const CAN2={flamingo:/^Flamencos/,hoop:/^Canastas/,watch:/^Reloj/,store:/^Tienda/,weapon:/^Arma única/,magazine:/^(Revista|Estilo|Tatuaje)/,kittylab:/^Laboratorio/,bank:/^(Banco|Cámara)/,streetart:/^Arte de Ahol/,bottle:/^Botella/,underwater:/^Submarino/,bret:/^Caza de Bret/,easteregg:/^(Secreto|Huevo)/,event:/^Encuentro/,playlist:/^Lista/,safehouse:/^Garaje/,race:/^(Carreras|Desafío de carr)/,drone:/^Drones/,waink:/^WAiNK/};
const cerca=o=>[...GM.Z].filter(z=>z.z).sort((a,b)=>Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y)).slice(0,2).map(z=>z.z);
const MV={x:405,y:497,s:0,sel:null,falta:false,ruta:null,q:''};let capas,mvis=[],mhit=[];
/* se guardan las capas elegidas y la categoría abierta; la primera vez no hay ninguna */
try{localStorage.removeItem('guia-gta6-capas');const g=JSON.parse(localStorage.getItem('guia-gta6-mapa'))||{};capas=new Set(g.c);if(g.cat>=0&&g.cat<5)MV.cat=g.cat}catch(_){capas=new Set}
const gcap=()=>{try{localStorage.setItem('guia-gta6-mapa',JSON.stringify({c:[...capas],cat:MV.cat}))}catch(_){}};
/* Fondo: la app lleva el mapa entero (fondo-0) y seis trozos con más detalle. De la web solo sale el detalle de cerca, encima; si falla, debajo sigue el de la app */
const TC=new Map,FO=[];let sinFondo=false,webOk=false,webMal=0;
const fondo=n=>{let i=FO[n];if(i)return i.ok?i:null;i=FO[n]=new Image;i.onload=()=>{i.ok=true;if(!n){sinFondo=false;const f=$('msf');if(f)f.hidden=true}mpinta()};i.onerror=()=>{if(!n){sinFondo=true;const f=$('msf');if(f)f.hidden=false}i.v=(i.v||0)+1;if(i.v<4)setTimeout(()=>{i.src='img/fondo-mapa/fondo-'+n+'.webp?r='+i.v},i.v*2000);mpinta()};i.src='img/fondo-mapa/fondo-'+n+'.webp';return null};
const losa=(z,y,x)=>{const u=TILE+z+'/'+z+','+y+','+x+'.webp';let i=TC.get(u);if(i){TC.delete(u);TC.set(u,i);return i.ok?i:null}if(!webOk&&webMal>=8)return null;
i=new Image;i.onload=()=>{i.ok=webOk=true;mpinta()};i.onerror=()=>{webMal++;i.v=(i.v||0)+1;/* una copia rota guardada se borra antes de volver a pedirla */
if(window.caches)caches.open('guia-gta6-mapas').then(c=>c.delete(u)).catch(()=>{});if(i.v<4&&(webOk||webMal<8))setTimeout(()=>{if(TC.get(u)===i){i.src='';i.src=u}},i.v*2500)};i.src=u;TC.set(u,i);if(TC.size>24)TC.delete(TC.keys().next().value);return null};
addEventListener('online',()=>{webMal=0;for(const [k,i] of TC)if(!i.ok)TC.delete(k);mpinta()});
let mrq=0;const mpinta=()=>{if(!mrq)mrq=requestAnimationFrame(()=>{mrq=0;mdib()})};
const mdib=()=>{const c=$('mcv');if(!c||!GM)return;const W=c.clientWidth,H=c.clientHeight,r=Math.min(2,devicePixelRatio||1);if(!W)return;if(c.width!==Math.round(W*r)||c.height!==Math.round(H*r)){c.width=Math.round(W*r);c.height=Math.round(H*r)}
const min=Math.min(W/470,H/575);if(!MV.s)MV.s=min;MV.s=Math.max(min*.8,Math.min(48,MV.s));MV.x=Math.max(170,Math.min(640,MV.x));MV.y=Math.max(210,Math.min(780,MV.y));
const g=c.getContext('2d'),s=MV.s,X=x=>(x-MV.x)*s+W/2,Y=y=>(y-MV.y)*s+H/2;g.setTransform(r,0,0,r,0,0);g.fillStyle='#015a90';g.fillRect(0,0,W,H);
const x0=MV.x-W/2/s,x1=MV.x+W/2/s,y0=MV.y-H/2/s,y1=MV.y+H/2/s;
let zz=0;while(zz<3&&4*2**zz<s*r*.7)zz++;
const f0=fondo(0);if(f0)g.drawImage(f0,X(128),Y(128),512*s,768*s);
if(s*r>2.6)for(let n=0;n<6;n++){const a=128+256*(n%2),b=128+256*(n>>1);if(a>x1||a+256<x0||b>y1||b+256<y0)continue;const i=fondo(n+1);if(i)g.drawImage(i,X(a),Y(b),256*s+.6,256*s+.6)}
if(zz>1)for(const z of zz>2?[2,3]:[2]){const u=256/2**z,m=4*2**z-1;for(let ty=Math.max(0,Math.floor(y0/u));ty<=Math.min(m,Math.floor(y1/u));ty++)for(let tx=Math.max(0,Math.floor(x0/u));tx<=Math.min(m,Math.floor(x1/u));tx++){const i=losa(z,ty,tx);if(i)g.drawImage(i,X(tx*u),Y(ty*u),u*s+.6,u*s+.6)}}
if(sinFondo){g.fillStyle='#e9dfc3';g.strokeStyle='#cbb98a';for(const d of GM.D){g.beginPath();for(let i=0;i<d.length;i+=2)g[i?'lineTo':'moveTo'](X(d[i]/10),Y(d[i+1]/10));g.closePath();g.fill();g.stroke()}}
g.textAlign='center';g.textBaseline='middle';mhit=[];
const L=mvis.filter(o=>o.x>x0-1&&o.x<x1+1&&o.y>y0-1&&o.y<y1+1),B=new Map,cel=s>=14&&L.length<500?0:38;
if(cel)for(const o of L){const k=Math.floor(o.x*s/cel)+','+Math.floor(o.y*s/cel),b=B.get(k);b?b.push(o):B.set(k,[o])}else L.forEach((o,i)=>B.set(i,[o]));
if(MV.sel&&!L.includes(MV.sel))B.set('s',[MV.sel]);
const dot=(o,sel)=>{const x=X(o.x),y=Y(o.y),h=phe(o);g.globalAlpha=h&&!sel?.45:1;g.beginPath();g.arc(x,y,sel?17:13,0,7);g.fillStyle='#0b3a42';g.fill();g.lineWidth=sel?4:3;g.strokeStyle=sel?'#ffcf4a':o.k.c;g.stroke();g.font='14px sans-serif';g.fillStyle='#fff';g.fillText(o.k.e,x,y+1);if(h){g.beginPath();g.arc(x+10,y-10,7,0,7);g.fillStyle='#1e9e6a';g.fill();g.font='700 10px sans-serif';g.fillStyle='#fff';g.fillText('✓',x+10,y-10)}g.globalAlpha=1;mhit.push({x,y,r:20,o})};
for(const b of B.values()){if(b.length===1){if(b[0]!==MV.sel)dot(b[0]);continue}
const x=X(b.reduce((a,o)=>a+o.x,0)/b.length),y=Y(b.reduce((a,o)=>a+o.y,0)/b.length),q=b.length>99?19:b.length>9?16:14;g.beginPath();g.arc(x,y,q,0,7);g.fillStyle=b.every(phe)?'#1e9e6a':'#0b3a42ee';g.fill();g.lineWidth=2;g.strokeStyle=b.every(o=>o.k===b[0].k)?b[0].k.c:'#fff';g.stroke();g.font='700 12px Figtree,sans-serif';g.fillStyle='#fff';g.fillText(b.length>999?'999+':b.length,x,y+1);mhit.push({x,y,r:q+6,b})}
if(s<16&&(s>=2.4||B.size<26)){g.font='700 12px Figtree,sans-serif';g.lineWidth=3;g.lineJoin='round';const U=[];for(const z of GM.Z){const x=X(z.x),y=Y(z.y)-22,w=g.measureText(z.n).width;if(x<0||x>W||y<0||y>H||U.some(u=>Math.abs(u[0]-x)<(u[2]+w)/2+8&&Math.abs(u[1]-y)<18))continue;U.push([x,y,w]);g.strokeStyle='#ffffffdd';g.strokeText(z.n,x,y);g.fillStyle='#06252b';g.fillText(z.n,x,y)}}
if(MV.ruta){const R=MV.ruta,n=MV.ri;g.beginPath();R.slice(n).forEach((o,i)=>g[i?'lineTo':'moveTo'](X(o.x),Y(o.y)));g.lineJoin='round';g.lineWidth=7;g.strokeStyle='#06252b';g.stroke();g.lineWidth=3;g.strokeStyle='#ffc83d';g.stroke();const pu=(o,i)=>{const x=X(o.x),y=Y(o.y),a=i===n,q=a?16:12;g.beginPath();g.arc(x,y,q,0,7);g.fillStyle=i<n?'#8fe8b4':a?'#ffc83d':'#ff86a5';g.fill();g.lineWidth=3;g.strokeStyle='#06252b';g.stroke();g.font=`700 ${a?15:12}px Figtree,sans-serif`;g.fillStyle='#06252b';g.fillText(i<n?'✓':i+1,x,y+1);mhit.push({x,y,r:20,o})};R.forEach((o,i)=>i!==n&&pu(o,i));if(R[n])pu(R[n],n)}
if(MV.sel&&!(MV.ruta&&MV.ruta.includes(MV.sel)))dot(MV.sel,true)};
const mfil=()=>{mvis=GM.P.filter(o=>capas.has(o.k.key)&&(!MV.falta||!phe(o)));$('mva').hidden=!!mvis.length||!!MV.sel||!!MV.ruta||!!capas.size;const e=$('mct'),n=GM.K.filter(k=>k.p.length&&capas.has(k.key)).length;
if(e){e.textContent=`${nf(mvis.length)} ${mvis.length===1?'punto':'puntos'}${MV.falta?' por hacer':''} en ${n} ${n===1?'capa':'capas'}`;const ig=f=>GM.K.every(k=>!k.p.length||capas.has(k.key)===!!f(k)),f={t:()=>1,n:()=>0,c:k=>k.cu};document.querySelectorAll('#mfm [data-mt]').forEach(b=>b.setAttribute('aria-checked',ig(f[b.dataset.mt])))}mpinta()};
/* las cinco categorías de capas: grupo de los datos, nombre corto, icono */
const MCT=[['Coleccionables','Colección','<path d="M7 3h11v14H7zM4 7v14h11"/><path d="M12.500 7l1 2 2 .3-1.500 1.400.4 2-1.900-1-1.900 1 .4-2-1.500-1.400 2-.3z"/>'],['Actividades','Actividades','<path d="M5 21V4M5 4h13l-3 4 3 4H5"/>'],['Robos','Robos','<rect x="3" y="7" width="18" height="11" rx="2"/><circle cx="12" cy="12.500" r="2.500"/><path d="M6 10v0M18 15v0"/>'],['Secretos y otros','Secretos','<path d="M9 9a3 3 0 115 2.200c-1 .9-2 1.400-2 3"/><path d="M12 18v0"/><circle cx="12" cy="12" r="9.500"/>'],['Lugares y servicios','Lugares','<path d="M12 21s7-6.500 7-11.500a7 7 0 10-14 0C5 14.500 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>']];
const mde=g=>GM.K.filter(k=>k.gr===g&&k.p.length);
const mcapas=()=>{const e=$('mcb'),p=$('mcp');if(!e||!GM)return;const fo=document.activeElement?.dataset||{},c=MV.cat;
e.innerHTML=MCT.map(([g,n,i],j)=>{const a=mde(g),v=a.filter(k=>capas.has(k.key)).length;return `<button data-mc="${j}" aria-expanded="${c===j}" aria-controls="mcp" aria-label="${g}: ${v} de ${a.length} capas a la vista"><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>${n}<small>${v?v+(v===1?' capa':' capas'):'ninguna'}</small></button>`}).join('');
p.hidden=c==null;if(c==null){p.innerHTML='';return}
const a=mde(MCT[c][0]),bo=k=>`<button data-mk="${k.key}" aria-pressed="${capas.has(k.key)}" style="--c:${k.c}"><i aria-hidden="true">${k.e}</i><span><b>${esc(k.n)}</b><small>${nf(k.p.filter(phe).length)} de ${nf(k.p.length)} hechos</small></span></button>`,x=a.filter(k=>k.cu),y=a.filter(k=>!k.cu),gr=(t,a,s)=>a.length?`${s||x.length&&y.length?`<h4>${t}</h4>`:''}<div class="mcg">${a.map(bo).join('')}</div>`:'';
const sc=p.scrollTop,ca=p.dataset.c;p.dataset.c=c;p.innerHTML=`<div class="mch"><h3>${MCT[c][0]}</h3><button data-mg="1">Todas</button><button data-mg="0">Ninguna</button></div>${gr('Para el 100 %',x)}${gr(y.some(k=>k.blo)?'Refugios y sitios de la ciudad':'Extra',y.filter(k=>!k.blo),y.some(k=>k.blo))}${Object.values(BLO).map(b=>gr(b,y.filter(k=>k.blo===b),1)).join('')}`;p.scrollTop=ca===String(c)?sc:0;
/* al repintar, el foco vuelve al botón que se ha pulsado */
const q=fo.mk?`[data-mk="${fo.mk}"]`:fo.mc?`[data-mc="${fo.mc}"]`:fo.mg?`[data-mg="${fo.mg}"]`:'';if(q)document.querySelector(q)?.focus({preventScroll:true})};
const mfm=v=>{const m=$('mfm');if(m){m.hidden=!v;/* si no cabe debajo, se abre hacia arriba */if(v)m.classList.toggle('up',innerHeight-$('mfb').getBoundingClientRect().bottom<m.offsetHeight+12);$('mfb').setAttribute('aria-expanded',!!v)}};
const mpan=()=>{const e=$('mpi'),o=MV.sel;if(!e)return;e.hidden=!o;if(!o){e.innerHTML='';return}const i=o.it[0],h=phe(o),fs=pfic(o),rx=CAN2[o.k.key];let ca='';
if(!fs.length&&rx){const zs=cerca(o),a=[...new Set(zs.flatMap(z=>z.i.map(x=>x[0])))].filter(x=>rx.test((IDX[x.id]||[,''])[1])&&!GM.B[x.id]);a.sort((p,q)=>on(p.id)-on(q.id));if(a.length)ca=`<details class="ps" style="margin:8px 0 0"><summary>¿Cuál es en tu guía? (${a.length})</summary><p>El mapa no dice cuál de estas es. Búscala por la descripción y márcala también aquí.</p><ul class="l">${a.slice(0,30).map(x=>x.max?cli(x):li(x)).join('')}</ul></details>`}
e.innerHTML=`<div class="mph"><b>${esc(pnom(o))}</b><button id="mpx" aria-label="Cerrar">✕</button></div><p class="src" style="margin:0">${esc(o.ty)}</p>${o.it.map(i=>i.d?`<p>${esc(i.d)}</p>`:'').slice(0,1).join('')}${o.d?`<p>${esc(o.d)}</p>`:''}${o.lej?`<p class="pdt">${o.k.key==='card'&&i&&!/\(/.test(i.n)?'Este cromo sale al azar en cajas amarillas: puede estar aquí o en el sitio de la guía.':'La guía y el mapa dan sitios distintos. Prueba los dos.'}</p>`:''}<div class="row"><button id="mpm" aria-pressed="${h}">${h?'Hecho ✓':'Marcar como hecho'}</button>${fs.length?fs.slice(0,4).map(f=>`<a class="bt" href="#ficha-${f.id}">${fs.length>1||!i&&nz(f.n)!==nz(o.n)?'Ficha: '+esc(f.n):'Ver ficha'}</a>`).join(''):`<a class="bt" href="${phref(o)}">Ver ficha</a>`}</div>${MV.gr&&MV.gr.a.includes(o)?`<p class="pdt">${MV.gr.q?'Posible sitio':'Sitio'} ${MV.gr.a.indexOf(o)+1} de ${MV.gr.a.length} de «${esc(MV.gr.n)}». ${MV.gr.a.length>1?'<button id="mgs">Siguiente</button>':''}${MV.gr.q?` <a href="#ficha-${MV.gr.id}">Volver a su ficha</a>`:''}</p>`:''}${ca}`;e.scrollTop=0};
/* centra un punto dejando sitio a su cuadro */
const cen=(o,s)=>{const c=$('mcv');MV.s=s;MV.x=o.x;MV.y=o.y+(c?c.clientHeight:500)*.27/s};
const msel=(o,ir)=>{MV.sel=o;MV.sel&&ir&&cen(o,Math.max(MV.s,12));mpan();mpinta()};
const mbus=()=>{const e=$('mre'),w=nz(MV.q).split(/\s+/).filter(Boolean);if(!e)return;if(cur!=='mapa'||!GM||MV.q.trim().length<2){e.hidden=true;e.innerHTML='';return}e.hidden=false;const a=GM.P.filter(o=>{const t=nz(o.n+' '+o.ty+' '+o.k.n+' '+o.it.map(i=>i.n+' '+(i.d||'')).join(' '));return w.every(x=>t.includes(x))});
const zs=GM.Z.filter(z=>w.every(x=>nz(z.n).includes(x)));e.innerHTML=`<div><p>${a.length+zs.length?nf(a.length+zs.length)+(a.length+zs.length===1?' resultado':' resultados')+' en el mapa'+(a.length>25?', los 25 primeros':''):'No hay nada con ese nombre en el mapa.'}</p><ul class="l">${zs.map(z=>`<li><div class="x"><b>${esc(z.n)}</b><small>Zona</small></div><button data-mir="${z.x},${z.y}">Ir</button></li>`).join('')}${a.slice(0,25).map(o=>`<li><div class="x"><b>${o.k.e} ${esc(pnom(o))}</b><small>${esc(o.ty)}</small></div><button data-mo="${o.id}">Ir</button></li>`).join('')}</ul></div>`;e.scrollTop=0};
const mruta=()=>{const c=$('mcv'),W=c.clientWidth/2/MV.s,H=c.clientHeight/2/MV.s;let a=mvis.filter(o=>!phe(o)&&Math.abs(o.x-MV.x)<W&&Math.abs(o.y-MV.y)<H);const n=a.length,d=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);a.sort((p,q)=>d(p,MV)-d(q,MV));a=a.slice(0,100);const R=[];let u=MV;while(a.length){let k=0;a.forEach((o,i)=>{if(d(o,u)<d(a[k],u))k=i});u=a.splice(k,1)[0];R.push(u)}
if(R.length>1)ruta(R,n>100?`Lleva 100 de los ${nf(n)} puntos que hay a la vista. Acerca el mapa si quieres otros.`:'');else $('mrt').textContent='No hay bastantes puntos pendientes a la vista. Mueve el mapa o enciende alguna capa.'};
/* ---------- ruta guiada: MV.ruta son las paradas y MV.ri la que toca. Se guarda para seguir otro día ---------- */
const KEYR='guia-gta6-ruta';let RUG=null;try{RUG=JSON.parse(localStorage.getItem(KEYR))}catch{}if(!RUG||!Array.isArray(RUG.p)||!RUG.p.length)RUG=null;
const gruta=()=>{RUG=MV.ruta?{p:MV.ruta.map(o=>o.id),i:MV.ri}:null;try{RUG?localStorage.setItem(KEYR,JSON.stringify(RUG)):localStorage.removeItem(KEYR)}catch{}};
/* encuadra la parada que toca y la siguiente */
const rcen=()=>{const c=$('mcv'),o=MV.ruta[MV.ri],n=MV.ruta[MV.ri+1]||o;if(!o||!c)return;const w=Math.abs(o.x-n.x),h=Math.abs(o.y-n.y);MV.x=(o.x+n.x)/2;MV.y=(o.y+n.y)/2;MV.s=Math.max(2,Math.min(12,(c.clientWidth||360)*.6/(w||.1),(c.clientHeight||360)*.6/(h||.1)))};
const ruta=(R,txt='')=>{MV.ruta=R;MV.ri=0;MV.sel=null;gruta();rcen();$('mrt').textContent=txt;mpan();mguia();mfil()};
/* ordena desde el punto más cercano a (x, y) y sigue siempre por el más próximo */
const ordena=(a,u)=>{const d=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y),R=[];a=[...a];while(a.length){let k=0;a.forEach((o,i)=>{if(d(o,u)<d(a[k],u))k=i});u=a.splice(k,1)[0];R.push(u)}return R};
const mguia=()=>{const e=$('mgi'),b=$('mru');if(!e)return;const R=MV.ruta;b.textContent=R?'Quitar ruta':'Trazar ruta';e.hidden=!R;document.querySelector('.mbx').classList.toggle('gui',!!R);if(!R)return;const n=MV.ri,o=R[n];
e.innerHTML=o?`<div class="gin"><b class="gnu">${n+1}<small>de ${R.length}</small></b><div><b>${esc(pnom(o))}</b><small>${esc([o.ty,o.it[0]?.d&&!tapaD(o.it[0])?o.it[0].d:o.d].filter(Boolean).join('. '))}</small></div></div><div class="gac"><button data-gi="ok">Conseguido</button><button data-gi="fin" ${n<R.length-1?'':'disabled'}>Al final</button><a href="${phref(o)}">Ficha</a></div>`:`<div class="gin"><b class="gnu">✓</b><div><b>Ruta terminada</b><small>${R.length} paradas</small></div></div><div class="gac"><button data-gi="ya">Quitar la ruta</button><a href="#inicio">Volver a Ahora</a></div>`};
/* pasa a la siguiente parada que no esté hecha */
const rsig=()=>{while(MV.ruta[MV.ri]&&phe(MV.ruta[MV.ri]))MV.ri++;gruta();rcen();mguia();mcapas();mfil()};
document.addEventListener('click',e=>{const g=e.target.closest('[data-gi]')?.dataset.gi;if(!g||!MV.ruta)return;if(g==='ya')return ruta0();const o=MV.ruta[MV.ri];
if(g==='ok'){const v=o.it.length&&!o.cont?o.it.map(i=>[i.id,get(i.id)]):[[o.id,get(o.id)],...(o.cont?[[o.it[0].id,get(o.it[0].id)]]:[])];pmarca(o,true);avisa('«'+pnom(o)+'» conseguido',v);rsig()}
else{MV.ruta.push(MV.ruta.splice(MV.ri,1)[0]);rsig()}});
const ruta0=()=>{MV.ruta=null;MV.ri=0;gruta();$('mrt').textContent='';mguia();mfil()};
/* ruta con las fichas que se piden desde otra página */
const rpide=ids=>{const f=ids.map(i=>(GM.B[i]||(GM.V[i]&&!GM.V[i].q?GM.V[i].p:[]))[0]).filter(o=>o&&!phe(o)),a=[...new Set(f)];if(!a.length){$('mrt').textContent='Esas piezas no tienen un punto en el mapa. Mira el sitio en su ficha.';return}
const x=a.reduce((s,o)=>s+o.x,0)/a.length,y=a.reduce((s,o)=>s+o.y,0)/a.length,far=[...a].sort((p,q)=>Math.hypot(q.x-x,q.y-y)-Math.hypot(p.x-x,p.y-y))[0];ruta(ordena(a,far),ids.length>a.length?`${ids.length-a.length} de las ${ids.length} piezas no salen en la ruta: comparten sitio con otra o no tienen punto en el mapa.`:'')};

const mabre=async()=>{const c=$('mcv');if(!c)return;try{await cargaMapa()}catch(_){$('mrt').textContent='No se han podido cargar los puntos. Comprueba que está el archivo js/datos/puntos-mapa.js.';return}
const v=MV.ir;MV.ir=null;if(v){if(v.o){const o=GM.P.find(o=>o.id===v.o);if(o){capas.add(o.k.key);cen(o,14);MV.sel=o;MV.gr=null}}else if(v.p){const w=GM.V[v.p],a=GM.B[v.p]||w&&w.p||[],o=a[0];if(o){a.forEach(o=>capas.add(o.k.key));cen(o,14);MV.sel=o;const q=!GM.B[v.p]&&w.q;MV.gr=a.length>1||q?{a,id:v.p,n:(IDX[v.p]||[{}])[0].n,q}:null}}else{const z=GM.Z.find(z=>z.z&&z.z.id===v.z);if(z){MV.x=z.x;MV.y=z.y;MV.s=9;MV.sel=null}}}
if(MV.pr){const p=MV.pr;MV.pr=null;MV.sel=null;rpide(p)}else if(!MV.ruta&&RUG){const p=RUG.p.map(i=>GM.P.find(o=>o.id===i)).filter(Boolean);if(p.length){MV.ruta=p;MV.ri=Math.max(0,Math.min(p.length,RUG.i|0));if(!v)rcen()}}
$('msf').hidden=!sinFondo;$('mfa').setAttribute('aria-pressed',MV.falta);mguia();mcapas();mfil();mpan();mbus();
const T=new Map;let mov=0,d0=0;const pos=e=>{const b=c.getBoundingClientRect();return {x:e.clientX-b.left,y:e.clientY-b.top}},zoom=(f,q)=>{const W=c.clientWidth/2,H=c.clientHeight/2,s=MV.s,n=Math.max(.5,Math.min(48,s*f));MV.x+=(q.x-W)/s-(q.x-W)/n;MV.y+=(q.y-H)/s-(q.y-H)/n;MV.s=n;mpinta()};
c.onpointerdown=e=>{try{c.setPointerCapture(e.pointerId)}catch(_){}T.set(e.pointerId,pos(e));if(T.size===1)mov=0;else{mov=99;const [a,b]=[...T.values()];d0=Math.hypot(a.x-b.x,a.y-b.y)}};
c.onpointermove=e=>{const a=T.get(e.pointerId);if(!a)return;const q=pos(e);if(T.size===1){mov+=Math.hypot(q.x-a.x,q.y-a.y);if(mov>6){MV.x-=(q.x-a.x)/MV.s;MV.y-=(q.y-a.y)/MV.s;mpinta()}}T.set(e.pointerId,q);if(T.size===2){const [m,n]=[...T.values()],d=Math.hypot(m.x-n.x,m.y-n.y);if(d0)zoom(d/d0,{x:(m.x+n.x)/2,y:(m.y+n.y)/2});MV.x-=(q.x-a.x)/2/MV.s;MV.y-=(q.y-a.y)/2/MV.s;d0=d}};
c.onpointerup=c.onpointercancel=e=>{const q=T.get(e.pointerId);T.delete(e.pointerId);if(e.type==='pointerup'&&q&&!T.size&&mov<=6){let h=null,m=1e9;for(const k of mhit){const d=Math.hypot(k.x-q.x,k.y-q.y);if(d<k.r&&d<m){m=d;h=k}}if(!h)msel(null);else if(h.o)msel(h.o);else{const xs=h.b.map(o=>o.x),ys=h.b.map(o=>o.y),w=Math.max(Math.max(...xs)-Math.min(...xs),(Math.max(...ys)-Math.min(...ys))*.7,.01);if(MV.s>=47||w<.05){const k=h.b.indexOf(MV.sel);msel(h.b[(k+1)%h.b.length])}else{MV.x=(Math.max(...xs)+Math.min(...xs))/2;MV.y=(Math.max(...ys)+Math.min(...ys))/2;MV.s=Math.min(48,Math.max(MV.s*1.8,c.clientWidth*.6/w));mpinta()}}}};
c.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.2:1/1.2,pos(e))};MV.zoom=f=>zoom(f,{x:c.clientWidth/2,y:c.clientHeight/2});
if(window.ResizeObserver)new ResizeObserver(mpinta).observe(c)};
VI.mapa=['Mapas',()=>`<h2 class="mti">Mapa interactivo</h2><div class="mbx"><canvas id="mcv" role="img" aria-label="Mapa de Leónida con los puntos de las capas elegidas"></canvas><div class="mbt"><button data-mz="1.6" aria-label="Acercar">+</button><button data-mz=".62" aria-label="Alejar">−</button><button data-mz="0" aria-label="Ver todo el mapa">⛶</button></div><p id="mva" hidden>Elige abajo qué puntos quieres ver</p><div id="mpi" hidden></div></div><div id="mgi" hidden></div><div class="mto"><button id="mfa" aria-pressed="false">Solo lo que falta</button><button id="mru">Trazar ruta</button><div class="mfd"><button id="mfb" aria-haspopup="menu" aria-expanded="false" aria-controls="mfm">Filtro</button><div id="mfm" role="menu" hidden><button role="menuitemradio" aria-checked="false" data-mt="t">Todas</button><button role="menuitemradio" aria-checked="false" data-mt="n">Ninguna</button><button role="menuitemradio" aria-checked="false" data-mt="c">Solo el 100 %</button><p id="mct" role="status"></p></div></div></div><p id="mrt" role="status"></p><p id="msf" class="pdt" hidden>No se ve la imagen de fondo: falta algún archivo de la carpeta «fondo-mapa». Los puntos funcionan igual.</p><div id="mcb" role="group" aria-label="Categorías del mapa"></div><section id="mcp" hidden></section><div id="mus"><h3>Cómo usar el mapa</h3><ul><li><b>Elige qué ver:</b> toca una de las cinco categorías y marca lo que quieras. Tu selección se guarda para la próxima vez.</li><li><b>Muévete:</b> arrastra con un dedo y acerca con dos, o usa + y −. El botón ⛶ vuelve al mapa entero.</li><li><b>Toca un punto:</b> verás qué es y podrás marcarlo como hecho o abrir su ficha. Lo que marques aquí queda marcado en toda la guía.</li><li><b>Toca un número:</b> son varios puntos juntos; el mapa se acerca para separarlos.</li><li><b>Solo lo que falta:</b> esconde lo que ya has hecho.</li><li><b>Trazar ruta:</b> une los puntos pendientes que se ven en pantalla y te guía de uno en uno. «Conseguido» marca la parada y pasa a la siguiente; «Al final» la deja para la última. La ruta se guarda aunque cierres la guía y va en línea recta, no por carretera.</li><li><b>Filtro:</b> enciende o apaga todos los puntos de golpe.</li><li><b>Buscar:</b> con el mapa abierto, la barra de arriba busca sitios y puntos.</li></ul></div>${mapImg()}<div id="mgd"></div><p id="bajr" role="status"></p>`];
document.addEventListener('click',e=>{const a=e.target.closest('[data-mp],[data-mzo],[data-mpo]');if(a){MV.ir=a.dataset.mpo?{o:a.dataset.mpo}:a.dataset.mp?{p:a.dataset.mp}:{z:a.dataset.mzo};return}
if(!e.target.closest('.mfd'))mfm(false);const b=e.target.closest('button');if(!b||cur!=='mapa'||!GM)return;const d=b.dataset;
if('mz' in d){if(d.mz==='0'){MV.x=405;MV.y=497;MV.s=0;mpinta()}else MV.zoom(+d.mz)}
else if(b.id==='mfa'){MV.falta=!MV.falta;b.setAttribute('aria-pressed',MV.falta);mfil()}
else if(b.id==='mru'){MV.ruta?ruta0():mruta()}
else if(b.id==='mgs'){const G=MV.gr.a;msel(G[(G.indexOf(MV.sel)+1)%G.length],1)}
else if(b.id==='mpx')msel(null);
else if(b.id==='mpm'){pmarca(MV.sel,!phe(MV.sel));if(MV.ruta)rsig();mpan();mfil();mcapas()}
else if(b.id==='mfb')mfm($('mfm').hidden);
else if(d.mc){MV.cat=MV.cat===+d.mc?null:+d.mc;gcap();mcapas();if(MV.cat!=null)$('mcp').scrollIntoView({block:'nearest'})}
else if(d.mk){capas.has(d.mk)?capas.delete(d.mk):capas.add(d.mk);gcap();mcapas();mfil()}
else if(d.mg){mde(MCT[MV.cat][0]).forEach(k=>d.mg==='1'?capas.add(k.key):capas.delete(k.key));gcap();mcapas();mfil()}
else if(d.mt){capas=new Set(GM.K.filter(k=>d.mt==='t'||d.mt==='c'&&k.cu).map(k=>k.key));gcap();mcapas();mfil();mfm(false);$('mfb').focus()}
else if(d.mo){const o=GM.P.find(o=>o.id===d.mo);msel(o,true);mcie()}
else if(d.mir){const [x,y]=d.mir.split(',');MV.x=+x;MV.y=+y;MV.s=9;msel(null);mcie()}});
/* cierra los resultados y deja el mapa a la vista */
const mcie=()=>{$('mre').hidden=true;$('q').blur();$('mcv').scrollIntoView({block:'center'})};
document.addEventListener('change',e=>{const x=e.target;if(cur!=='mapa'||!GM)return;if(x.dataset.id)setTimeout(()=>{mfil();mcapas()},0)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cur==='mapa'){if(!$('mfm').hidden){mfm(false);$('mfb').focus()}$('mre').hidden=true}});
document.addEventListener('pointerdown',e=>{if(cur==='mapa'&&!e.target.closest('nav'))$('mre').hidden=true});
$('q').addEventListener('focus',()=>{if(cur==='mapa')mbus()});
