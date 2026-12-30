/* Páginas por cajas: los grupos de una pantalla se ven como cajas con foto y cada uno se abre en su propia página.
 Las vistas siguen escribiendo desplegables; aquí se convierten al pintar, y así no se pierde ningún texto */
const CAJ=['cien','trofeos','finales','personajes','vehiculos','servicios','zonas','atracos','actividades','desafios','secretos','encuentros','consejos','codigos','fallos','perdibles'];
/* foto de cada caja: título del grupo → ficha con foto. Con «vista/» delante, solo en esa pantalla */
const FCJ=Object.fromEntries(`perdibles/cromos p2-coge-los-3-cromos-del-motel
perdibles/trofeos zona-bahia-de-peacock
perdibles/garajes zona-crosstown
historia-y-tareas m1-prologo
atracos-y-operaciones m3-el-golpe-del-cartel
ventas m3-trabajos-de-joyerias-de-yasmani
coleccionables wp-periscopio-del-centro
actividades-y-desafios wp-dock-ring
vehiculos-armas-y-animales zona-ocean-beach
historia m1-de-vuelta-a-casa
secundarias m1-oye-arnold
atracos m3-comprobacion-de-credito
coleccionables-y-actividades wp-feria-de-gellhorn
ocultos egg-portal-vice-city-retro
el-mejor-final m4-ocaso
que-decide-el-final m1-construyendo-una-vida
si-no-disparas-a-mendez m5-pajaro-en-mano
si-disparas-a-mendez m5-custodia-preventiva
como-verlos-todos m5-operacion-bestia-gloriosa
protagonistas m1-libertad-por-un-dia
los-cayos zona-cayo-lento
port-gellhorn-y-el-norte zona-port-gellhorn
vice-city m3-bienvenidos-a-vice-city
el-equipo-de-raul m3-primeras-impresiones
capitulos-4-y-5 m4-espiritu-de-equipo
desconocidos zona-frogswater
lista-de-deseos-de-randy m3-clonando-llaves-haciendome-de-oro
garajes m4-coches-de-empresa
vehiculos-unicos uni-coquette-telarana
coches-y-barcos-especiales stv-murica-dominator
contenedores-con-vehiculo-gratis zona-puerto-de-vice-city
clasicos-de-wyman wym-mamba-gt-1964
premios-y-sin-zona egg-coche-de-spider-man
condado-de-mariana zona-cayo-lento
condado-de-kelly zona-gellhorn
condado-de-vice-dale zona-centro
condado-de-leonard zona-belpoint
condado-de-lummox zona-monte-kalaga
pay-n-spray m1-es-solo-un-rasguno
talleres m2-moses
gasolineras m2-persiguiendo-ambulancias
peluquerias m3-servicio-de-vehiculos
tiendas-de-ropa m4-la-hora-de-la-verdad
operaciones-ilegales m2-hora-de-salida
joyerias-y-casas-de-empeno m3-trabajos-de-joyerias-de-yasmani
casas-de-empeno zona-crosstown
joyerias zona-bahia-de-peacock
prestamos-rapidos m1-prologo
bancos-pequenos m3-sinfrontera-national-bank
bancos-grandes zona-tequesta
camaras-acorazadas m4-solo-amateurs
laboratorios-de-tyrone m3-ven-gatito-gatito
tiendas-a-mano-armada m1-equipate
como-entrar-en-una-camara-acorazada m4-metodo-de-entrega
como-atracar-un-banco m3-el-golpe-del-cartel
carreras zona-gellhorn
desafios-de-carreras stv-driveshaft-banshee
galerias-de-tiro m3-especialista-en-seguridad
drones-top-fun m4-monitoreo
canastas-de-baloncesto wp-sahara-arena
rivales-de-billar per-vicki
minigolf ani-caiman-del-campo-de-golf
videojuegos-arcade egg-doom
acrobacias zona-kelly-sur
saltos-en-mariana zona-cayo-ganso
saltos-en-kelly zona-kelly-sur
saltos-en-vice-dale zona-stockyard
saltos-en-leonard zona-waning-sands
saltos-en-lummox zona-parque-richard-barebone
puentes-en-vice-dale zona-isla-waxman
puentes-en-kelly zona-ambrosia
puentes-en-mariana zona-cayo-abismo
puentes-en-leonard zona-islas-de-rialto
puentes-en-lummox zona-millport
vuelos-a-cuchillo m1-cielos-despejados
saltos-base m3-costes-explosivos
combate m3-el-eslabon-perdido
crimen m2-que-hay-en-la-bolsa
exploracion wp-puesto-de-observacion-de-kalaga
aptitud-fisica m4-se-va-notando
desafios/tiendas m2-desayuno-turbulento
deportes wp-estadio-aqua
supervivencia zona-pantano-de-buckskin
vehiculos m4-inyeccion-de-capital
huevos-de-pascua egg-coche-de-spider-man
otros-secretos egg-bunker-presidencial
con-recompensa zona-bahia-de-leonida
coches-de-cine-gratis egg-coches-de-fast-furious
solo-para-ver wp-cartel-de-vice-city
encuentros/solo-para-ver zona-la-perle
mas-secretos-con-premio wp-cabana-de-los-forajidos
mas-guinos-y-curiosidades wp-viejo-goliat
animales-unicos ani-caiman-de-pantano-de-snapmatic
lista-de-caza-de-bret per-bret-vogel
mejoran-al-personaje-o-dan-ventajas zona-hamlet
dinero m4-asesoramiento-juridico
armas-relojes-coches-y-ropa rel-balsero-octane-midas
abren-una-mision-o-un-sitio zona-moreau
cuidado-te-roban-o-te-atacan m1-hogar-dulce-hogar
tambien-en-huevos-de-pascua egg-mascaras-de-luchador
perfil-criminal m3-el-golpe-del-cartel
relacion-de-jason-y-lucia m1-construyendo-una-vida
mejorar-a-los-personajes m4-sangre-sudor-y-ciclos
controles-poco-conocidos m3-correr-o-morir
tiendas-bancos-y-locales m3-de-dudosa-procedencia
bunkeres-secretos-y-contrasenas egg-bunker-presidencial
escondites-casas-y-almacenes m1-entrega-de-donnie
cambian-en-cada-partida m2-pausa-para-el-cafe
dinero-salud-y-mundo m4-ocean-beach
armas arm-w-10-de-roxy
filtros zona-cayo-abismo
capitulo-1 m1-prologo
capitulo-2 m2-que-hay-en-la-bolsa
capitulo-3 m3-a-eleccion-del-repartidor
capitulo-4 m4-ocean-beach
capitulo-5 m5-a-cara-de-perro
en-cualquier-momento wp-thicc-herbie
si-una-mision-no-avanza m3-trafico-en-crosstown
1-como-en-el-paraiso zona-cayo-lento
2-el-paraiso-perdido m2-que-hay-en-la-bolsa
3-bienvenidos-a-vice-city zona-ocean-beach
4-vice-city-nena m4-ocean-beach
5-el-final m5-a-cara-de-perro
cromos zona-ocean-beach
revistas-y-libros rev-diseno-letal
relojes rel-balsero-octane-midas
vallas-de-peewees wv-valla-de-vice-dale
murales-de-1010 mur-arquitectura-lagunar
trofeos m5-operacion-bestia-gloriosa
armas-unicas arm-w-10-de-roxy
secretos egg-portal-vice-city-retro
encuentros zona-little-cuba
coches-especiales stv-murica-dominator
waink wp-base-de-radares
flamencos fau-flamenco-del-caribe
arte-de-ahol aho-i-contenedor-410
canastas wp-sahara-arena
intercambios-de-libros m1-trampa-para-turistas
submarinos fau-tiburon-tigre
meditaciones zona-monte-kalaga
botellas zona-cayos-descalzos
tesoros zona-cayo-abismo
estilos-de-jason zona-stockyard
estilos-de-lucia zona-vice-beach
tatuajes tat-the-freedom-raft
listas-de-reproduccion m4-aventuras-de-canguro
bancos m3-sinfrontera-national-bank
empenos-y-joyerias m3-trabajos-de-joyerias-de-yasmani
tiendas m1-equipate
laboratorios m3-ven-gatito-gatito
animales fau-tigre-de-bengala
coches-de-randy m3-clonando-llaves-haciendome-de-oro
drones m4-monitoreo
billar per-vicki
tiro m3-especialista-en-seguridad
servicios m1-es-solo-un-rasguno`.split('\n').map(l=>l.split(' ')));
/* qué cuenta la cifra de los grupos sin progreso: una, varias */
const UCJ={finales:['clave','claves'],personajes:['personaje','personajes'],servicios:['sitio','sitios'],consejos:['consejo','consejos'],codigos:['código','códigos'],fallos:['aviso','avisos'],perdibles:['cosa pendiente','cosas pendientes'],zonas:['zona','zonas'],atracos:['paso','pasos']};
/* caja abierta, elemento pedido en la dirección (#pantalla--elemento), parte elegida en cada caja y piezas a la vista */
let apa='',pide='',CJI=[],CJS=[];const parC={};
const bcj=()=>cur==='zonas'&&zona?'zona-'+zona.id:cur;
const fcj=(t,id)=>FCJ[cur+'/'+slug(t)]||FCJ[slug(t)]||(id&&zpi(id)?'zona-'+zpi(id).id:'zona-centro');
const tcj=d=>{const s=d.querySelector('summary').cloneNode(true);s.querySelector('span')?.remove();return s.textContent.trim()};
/* «3/40» → «3 de 40»; «7» → «7 consejos». Conserva el número que se actualiza solo */
const ccj=d=>{const s=d.querySelector('summary>span'),r=document.createElement('small');if(!s)return r;const i=s.querySelector('[data-live]');if(i){i.remove();r.append(i,' de '+s.textContent.replace('/','').trim())}else{const t=s.textContent.trim(),u=UCJ[zona?'servicios':cur]||['ficha','fichas'];r.textContent=/^\d+$/.test(t)?t+' '+u[t==='1'?0:1]:t}return r};
/* barra de una caja: se recalcula a partir de su número */
const lcj=r=>{const i=r.querySelector('[data-live]');return i?`<span class="lb"><i data-lb="${i.dataset.live}" data-t="${r.textContent.split(' de ')[1].replace(/\D/g,'')}"></i></span>`:''};
const caja=(d,h)=>{const t=tcj(d),r=ccj(d),a=document.createElement('a');a.className='los';a.href='#'+h+'/'+slug(t);a.innerHTML=mini(fcj(t))+lcj(r)+`<b>${esc(t)}</b>`;a.append(r);return a};
const zpi=id=>ZS.find(z=>z.i.some(x=>x[0].id===id));
const eti=l=>l.querySelector('label>.tag.o')?.textContent||'';
/* tarjeta de una pieza sin foto propia: la de su zona, nombre, resumen y botón para marcarla */
const tarj=(i,e)=>{const z=zpi(i.id),x=on(i.id),r=deRut(i.id),f=r?1:FOV[i.id]&&!tapaD(i)?i.id:z?'zona-'+z.id:'';return `<div class="fic${x?' ya':''}" data-fi="${i.id}"><button class="fib" data-cr="${i.id}">${r?miR(i.id):f?mini(f):''}<span class="fit"><b>${esc(i.n)}</b>${i.miss?'<span class="tag">Se pierde</span>':''}${i.d?`<small>${tapaD(i)?'Detalle oculto: cuenta algo de la historia.':esc(i.d)}</small>`:''}${(a=>a.length?`<em>${esc(a.join(' · '))}</em>`:'')([e,z&&!(i.d||'').startsWith(z.n)&&z.n].filter(Boolean))}</span></button><button class="mk" data-mk="${i.id}" aria-pressed="${x}" aria-label="Marcar ${esc(i.n)}"></button></div>`};
/* convierte una lista de las de siempre */
const lisC=u=>{const l=[...u.children],p=l.map(x=>x.querySelector(':scope>input[type=checkbox]')?.dataset.id);
if(l.length&&p.every(Boolean)){const I=l.map((x,k)=>{const i=IDX[p[k]][0];return {i,e:eti(x),h:x.outerHTML}});CJI.push(...I.map(x=>({...x.i,_e:x.e,_h:x.h})));if(lista)return;const f=I.filter(x=>FOV[x.i.id]&&!tapaD(x.i)).length,d=document.createElement('div');if(f>I.length/2){d.className='crs gde';d.innerHTML=I.map(x=>cromo(x.i)).join('')}else{d.className='fis';d.innerHTML=I.map(x=>tarj(x.i,x.e)).join('');if(cur==='perdibles'){const v=new Set;d.querySelectorAll('.fib>.mini img').forEach(m=>{const u=m.getAttribute('src');v.has(u)?m.parentNode.remove():v.add(u)})}}u.replaceWith(d);return}
if(l.length&&l.every(x=>x.querySelector(':scope>.fc'))){const d=document.createElement('div');d.className='crs ret';d.innerHTML=l.map(x=>{const id=x.querySelector('.fc').dataset.fg,n=x.querySelector('.x b').textContent;CJI.push({id,n,d:x.querySelector('.x small').textContent,_p:1});return `<button class="cr fo" id="${x.id}" data-cr="${id}" aria-label="${esc(n)}">${mini(id)}<span>${esc(n)}</span></button>`}).join('');u.replaceWith(d);return}
u.classList.add('tar');l.forEach(x=>{const a=x.querySelector(':scope>a[href^="#zona-"]');if(a){const m=document.createElement('template');m.innerHTML=mini(a.getAttribute('href').slice(1));x.prepend(m.content)}})};
/* partes de una caja: desplegables de dentro o trozos con título propio */
const partC=d=>{const n=[...d.children].slice(1),D=n.filter(x=>x.tagName==='DETAILS'&&!x.classList.contains('ps')),H=n.filter(x=>x.tagName==='H3');
if(D.length>1)return [n.filter(x=>!D.includes(x)),D.map(x=>({t:tcj(x),n:[...x.children].slice(1),e:x}))];
if(H.length>1){const k=n.indexOf(H[0]),P=[];n.slice(k).forEach(x=>{if(x.tagName==='H3')P.push({t:x.textContent,n:[]});else P[P.length-1].n.push(x)});return [n.slice(0,k),P]}return [n,null]};
const idsC=n=>n.flatMap(x=>[...x.querySelectorAll('li>input[type=checkbox]')]).map(x=>x.dataset.id);
const cueC=p=>p.ids.length?`${p.ids.filter(on).length} de ${p.ids.length}`:nf(p.q);
/* requisitos del 100 %: a qué caja lleva cada uno */
const RCJ={'req-operaciones-de-bandas':'operaciones-ilegales','req-golpes-a-bancos':'bancos-pequenos','req-bovedas-de-banco':'camaras-acorazadas','req-locales-de-prestamos-rapidos':'prestamos-rapidos','req-smash-n-grabs':'joyerias-y-casas-de-empeno','req-atracos-a-mano-armada':'tiendas-a-mano-armada','req-carreras-unicas':'carreras','req-oros-en-desafios-de-carreras':'desafios-de-carreras','req-oros-en-galerias-de-tiro':'galerias-de-tiro','req-videojuegos-arcade':'videojuegos-arcade','req-rivales-de-billar':'rivales-de-billar','req-locales-de-minigolf':'minigolf','req-canastas-de-baloncesto':'canastas-de-baloncesto','req-contrarrelojes-con-dron':'drones-top-fun','req-acrobacias':'acrobacias','req-target-decks-de-bret':'lista-de-caza-de-bret'};
const pondCaj=()=>{document.querySelectorAll('[data-lb]').forEach(i=>i.style.width=Math.min(100,live[i.dataset.lb]()/i.dataset.t*100)+'%');document.querySelectorAll('[data-fi]').forEach(f=>{const x=on(f.dataset.fi);f.classList.toggle('ya',x);f.lastChild.setAttribute('aria-pressed',x)});document.querySelectorAll('.cr[data-cr]').forEach(b=>b.classList.toggle('ya',on(b.dataset.cr)));document.querySelectorAll('[data-pc] small').forEach((s,k)=>{if(CJS[k])s.textContent=cueC(CJS[k])})};
const cajas=()=>{CJI=[];CJS=[];if(!CAJ.includes(cur)){pide='';return}
const D=[...$v.querySelectorAll('details')].filter(d=>!d.parentElement.closest('details,li')&&!/\b(ps|masd)\b/.test(d.className)),b=bcj(),pi=pide&&$('ir-'+pide);pide='';if(!D.length)return;
if(pi){const d=D.find(d=>d.contains(pi));if(d)apa=slug(tcj(d))}
const d=apa&&D.find(d=>slug(tcj(d))===apa);
if(!d){apa='';$v.querySelector('#pend')?.closest('.row').remove();D.forEach(d=>{if(!d.isConnected)return;const g=document.createElement('div');g.className='lss';d.before(g);let x=d;while(x&&x.tagName==='DETAILS'){const s=x.nextElementSibling;g.append(caja(x,b));x.remove();x=s}});pondCaj();return}
const t=tcj(d),r=ccj(d),[an,P]=partC(d),key=b+'/'+apa,otr=D.filter(x=>x!==d).map(x=>caja(x,b));let k=0;
if(P){P.forEach(p=>{p.ids=idsC(p.n);p.q=p.n.reduce((s,x)=>s+x.querySelectorAll('.l>li').length,0)});const q=pi?P.findIndex(p=>p.n.some(x=>x.contains(pi))):-1;if(q>=0)parC[key]=q;k=parC[key]??Math.max(0,P.findIndex(p=>p.ids.some(i=>!on(i))));if(!P[k])k=0;CJS=P}
const hay=[...d.querySelectorAll('li>input[type=checkbox]')].length,mapa=idsC([d]).some(zpi),fp=an.findIndex(x=>x.tagName!=='P'),int=fp<0?P?an:[]:an.slice(0,fp),nom=zona&&cur==='zonas'?zona.n:cur==='cien'?'Requisitos':VI[cur][0],txt=int.map(x=>x.outerHTML).join('');
const w=document.createElement('div');w.innerHTML=`<p><a class="bt" href="#${b}">Volver a ${esc(nom)}</a></p>${mini(fcj(t),'cabf')}<div class="cab gr"><h2>${esc(t)}</h2><p></p></div>${txt?(int.reduce((s,x)=>s+x.textContent.length,0)>130?`<details class="masd"><summary>Lo que hay que saber</summary>${txt}</details>`:txt):''}${hay?`<div class="row"><button id="glis" aria-pressed="${lista}">Lista</button><button id="pend" aria-pressed="${document.body.classList.contains('pend')}">Solo pendientes</button>${mapa?'<button data-ggu="1">Guiarme</button>':''}</div>`:''}${P?`<div class="tir" role="group" aria-label="Partes">${P.map((p,j)=>`<button data-pc="${j}" aria-pressed="${j===k}">${mini(fcj(p.t,(p.ids.find(zpi))))}<b>${esc(p.t.replace(/^Condado de /,''))}</b><small>${cueC(p)}</small></button>`).join('')}</div><h3 class="tip">${esc(P[k].t)}</h3>`:''}<div class="ccj"></div>${otr.length?'<section class="otr"><h3>Otros apartados</h3><div class="tir"></div></section>':''}<dialog id="crd" aria-label="Pieza"></dialog>`;
w.querySelector('.cab p').append(...r.childNodes);w.querySelector('.ccj').append(...an.filter(x=>!int.includes(x)),...(P?P[k].n:[]));w.querySelector('.otr .tir')?.append(...otr);
$v.replaceChildren(...w.childNodes);$v.querySelectorAll('.ccj ul.l').forEach(u=>u.parentElement.closest('li')||lisC(u));pondCaj();
const s=$v.querySelector('.tir [aria-pressed=true]');if(s)s.parentNode.scrollLeft=s.offsetLeft-s.parentNode.offsetLeft-16};
document.addEventListener('click',e=>{if(!CAJ.includes(cur))return;const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.mk){set(d.mk,on(d.mk)?0:1);lives();sub();pondCaj()}
else if(d.pc){parC[bcj()+'/'+apa]=+d.pc;const y=scrollY,x=b.parentNode.scrollLeft;draw();scrollTo(0,y);const t=$v.querySelector('.tir');t.scrollLeft=x;t.children[d.pc].focus({preventScroll:true})}});
document.addEventListener('change',()=>{if(CAJ.includes(cur))setTimeout(pondCaj,0)});
