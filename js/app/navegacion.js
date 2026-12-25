/* Menú y pintado de la pantalla */
/* ---------- FUNCIONAMIENTO ---------- */
const $=i=>document.getElementById(i),$v=$('v'),$m=$('m');let cur='';
/* menú: casilla, icono, [ruta, texto] */
const MENU=[['Inicio','<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',[['inicio','Resumen'],['cien','Requisitos del 100 %'],['finales','Finales'],['trofeos','Trofeos'],['fallos','Fallos del juego'],['personajes','Personajes'],['estado','Estado de las fichas'],['notas','Mis notas']]],
['Ruta','<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 000-7H9a3.5 3.5 0 010-7h6.5"/>',CAPS.map(c=>['capitulo-'+c.n,'Capítulo '+c.n+'. '+c.t])],
['Explorar','<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',[['mapa','Mapa interactivo'],['zonas','Por zonas'],['mapas','Mapas en imagen'],['coleccion','Coleccionables'],['enciclopedia','Vehículos, armas y animales'],['encuentros','Encuentros con personajes'],['secretos','Huevos de Pascua y animales únicos']]],
['Retos','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',[['atracos','Operaciones y atracos'],['actividades','Actividades'],['desafios','Desafíos']]],
['Equipo','<path d="M3 16v-4l2-5h14l2 5v4zM3 12h18M6 16v3M18 16v3"/>',[['armas','Armas únicas'],['vehiculos','Vehículos y garajes'],['vender','Vender lo robado'],['servicios','Gasolineras, talleres y tiendas'],['codigos','Trucos y códigos'],['consejos','Consejos']]]];
let open=-1;
const here=()=>cur==='ruta'?'capitulo-'+(cap+1):cur;
const menu=()=>{$('nav').innerHTML=MENU.map(([t,i,o],k)=>`<button data-m="${k}" aria-expanded="${k===open}" aria-controls="mn" class="${o.some(x=>x[0]===here())?'cur':''}"><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>${t}</button>`).join('');
$('mn').hidden=open<0;$('mn').innerHTML=open<0?'':'<div>'+MENU[open][2].map(([u,t])=>`<a href="#${u}" ${u===here()?'aria-current="page"':''}>${esc(t)}</a>`).join('')+'</div>'};
const sub=()=>$('sub').textContent='Capítulo '+(curCap()+1)+' · '+nf(pct())+' % completado';
/* en el mapa, la barra de arriba busca dentro del mapa */
const barra=()=>{const m=cur==='mapa',q=$('q');q.placeholder=m?'Buscar en el mapa: gasolinera, Capri…':'Buscar misión, zona, arma, código…';q.setAttribute('aria-label',m?'Buscar en el mapa':'Buscar en la guía');if(!m)$('mre').hidden=true};
/* si un elemento sale dos veces, la segunda casilla lleva otro id para que su texto no marque la primera */
const unicos=()=>{const v=new Set;$v.querySelectorAll('input[data-id]').forEach(e=>{if(!v.has(e.id)){v.add(e.id);return}const n=e.id+'--'+v.size,l=e.closest('li')?.querySelector('label');v.add(n);if(l&&l.htmlFor===e.id)l.htmlFor=n;e.id=n})};
const draw=()=>{live.length=0;barra();$v.innerHTML=VI[cur][1]();unicos();menu();sub();cur==='mapa'&&(mini(),pinta(),mgua());cur==='ficha'&&ficha&&cargaMapa().then(g=>{if(!ficha)return;const e=$('fmap'),i=ficha[0].id,b=g.B[i],v=g.V[i],k=b||v&&v.p,no=$('fnota'),ya=nz([ficha[0].d,DSC[i]].join(' ')),t=[...new Set((b||[]).map(o=>o.d))].filter(x=>x&&x.length>9&&!/^(Obra de Ahol|Tienda de|Supermercado de)/.test(x)&&!ya.includes(nz(x).replace(/\.$/,''))).slice(0,3);if(no&&t.length){no.hidden=false;no.lastChild.textContent=t.join(' ')}if(e&&k){e.hidden=false;const n=k.length;e.firstChild.textContent=(!b&&v.q?'Ver los sitios posibles':'Ver en el mapa')+(n>1?` (${n})`:'')}},()=>{})};
/* repinta sin perder los grupos abiertos ni la posición */
const redraw=()=>{const o=[...$v.querySelectorAll('details')].map(d=>d.open),y=scrollY;draw();$v.querySelectorAll('details').forEach((d,i)=>d.open=!!o[i]);scrollTo(0,y)};
const subir=()=>scrollTo(0,document.querySelector('header').offsetHeight);
const search=q=>{const on=q.trim().length>1,was=!$('res').hidden;$('res').hidden=!on;$v.hidden=on;if(on){find(q);if(!was||scrollY>document.querySelector('header').offsetHeight)subir()}else if(was){$('res').innerHTML='';redraw();subir()}};
let ant='',pos=null;
