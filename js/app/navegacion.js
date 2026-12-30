/* Menú y pintado de la pantalla */
/* ---------- FUNCIONAMIENTO ---------- */
const $=i=>document.getElementById(i),$v=$('v'),$m=$('m');let cur='';
/* menú: casilla, icono y página a la que va o grupos [título, [ruta, texto]…]. Las páginas de la cuarta columna también encienden la casilla. Un 1 al final: grupos en desplegables */
const MENU=[['Ahora','<path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"/>','inicio'],
['Ruta','<path d="M6 21V4h11l-2 4 2 4H6"/>',[['Capítulos',...CAPS.map(c=>['capitulo-'+c.n,c.n+'. '+c.t])],['No te dejes nada',['perdibles','Todo lo que se pierde'],['cambio','Cambio de capítulo']]]],
['Mapa','<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>','mapa'],
['Colección','<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>','coleccion',['grupo']],
['Más','<path d="M4 7h16M4 12h16M4 17h16"/>',[['Partida',['cien','Requisitos del 100 %'],['finales','Finales'],['trofeos','Trofeos'],['personajes','Personajes']],['Equipo',['vehiculos','Vehículos especiales y garajes'],['vender','Vender lo robado'],['servicios','Gasolineras, talleres y tiendas'],['zonas','Por zonas']],['Retos',['atracos','Operaciones y atracos'],['actividades','Actividades'],['desafios','Desafíos'],['secretos','Huevos de Pascua y animales únicos'],['encuentros','Encuentros con personajes']],['Ayuda',['consejos','Consejos'],['codigos','Trucos y códigos'],['fallos','Fallos del juego'],['ajustes','Ajustes']]],[],1]];
const enMenu=m=>typeof m[2]==='string'?m[2]===here()||(m[3]||[]).includes(cur):m[2].some(g=>g.slice(1).some(x=>x[0]===here()||x[0]===cur));
let open=-1;
const here=()=>cur==='ruta'?'capitulo-'+(cap+1):cur==='cambio'?'cambio-'+camb:cur;
const menu=()=>{$('nav').innerHTML=MENU.map((m,k)=>`<button data-m="${k}" ${typeof m[2]==='string'?'':`aria-expanded="${k===open}" aria-controls="mn" `}${enMenu(m)?'aria-current="true" ':''}class="${enMenu(m)?'cur':''}"><svg viewBox="0 0 24 24" aria-hidden="true">${m[1]}</svg>${m[0]}</button>`).join('');
$('mn').hidden=open<0;$('mn').innerHTML=open<0?'':'<div>'+MENU[open][2].map(([g,...a])=>{const es=x=>x[0]===here()||x[0]===cur,l=a.map(x=>`<a href="#${x[0]}" ${es(x)?'aria-current="page"':''}>${esc(x[1])}</a>`).join('');return MENU[open][4]?`<details${a.some(es)?' open':''}><summary>${g}</summary>${l}</details>`:`<section><h2>${g}</h2>${l}</section>`}).join('')+'</div>'};
const sub=()=>$('sub').textContent='Capítulo '+(curCap()+1)+' · '+nf(pct())+' % completado';
/* en el mapa, la barra de arriba busca dentro del mapa */
const barra=()=>{const m=cur==='mapa',q=$('q');q.placeholder=m?'Buscar en el mapa: gasolinera, Capri…':'Buscar misión, zona, arma, código…';q.setAttribute('aria-label',m?'Buscar en el mapa':'Buscar en la guía');if(!m)$('mre').hidden=true};
/* si un elemento sale dos veces, la segunda casilla lleva otro id para que su texto no marque la primera */
const unicos=()=>{const v=new Set;$v.querySelectorAll('input[data-id]').forEach(e=>{if(!v.has(e.id)){v.add(e.id);return}const n=e.id+'--'+v.size,l=e.closest('li')?.querySelector('label');v.add(n);if(l&&l.htmlFor===e.id)l.htmlFor=n;e.id=n})};
const draw=()=>{live.length=0;barra();$v.innerHTML=VI[cur][1]();cajas();unicos();menu();sub();cur==='mapa'&&(mabre(),pinta(),mgua());cur==='ficha'&&ficha&&cargaMapa().then(g=>{if(!ficha)return;const e=$('fmap'),i=ficha[0].id,b=g.B[i],v=g.V[i],k=b||v&&v.p,no=$('fnota'),ya=nz([ficha[0].d,DSC[i]].join(' ')),t=[...new Set((b||[]).map(o=>o.d))].filter(x=>x&&x.length>9&&!/^(Obra de Ahol|Tienda de|Supermercado de)/.test(x)&&!ya.includes(nz(x).replace(/\.$/,''))).slice(0,3);if(no&&t.length&&!(oculto(i)&&esMis(i))){no.hidden=false;no.lastChild.textContent=t.join(' ')}if(e&&k){e.hidden=false;const n=k.length;e.firstChild.textContent=(!b&&v.q?'Ver los sitios posibles':'Ver en el mapa')+(n>1?` (${n})`:'')}},()=>{})};
/* repinta sin perder los grupos abiertos ni la posición */
const redraw=()=>{const o=[...$v.querySelectorAll('details')].map(d=>d.open),y=scrollY;draw();$v.querySelectorAll('details').forEach((d,i)=>d.open=!!o[i]);scrollTo(0,y)};
const subir=()=>scrollTo(0,document.querySelector('header').offsetHeight);
const search=q=>{const on=q.trim().length>1,was=!$('res').hidden;$('res').hidden=!on;$v.hidden=on;if(on){find(q);if(!was||scrollY>document.querySelector('header').offsetHeight)subir()}else if(was){$('res').innerHTML='';redraw();subir()}};
let ant='',pos=null;
