/* Fichas de los puntos del mapa que no tienen una propia en la guía, y enlaces entre mapa y fichas */
/* ficha de la guía que habla de lo mismo que un punto sin unir: modelo, arma, carrera, animal o tesoro */
const pafin=o=>{const n=o.n,k=o.k.key;
if(k==='vehicle')return base({n,d:n},'Coche especial');
if(k==='weapon')return base({n},'Arma única');
if(k==='race'){const a=[/^Hit/,/^Animalotes/,/Gellhorn/,/Boone/,/Ambros/,/Thrillbilly/].findIndex(r=>r.test(n));return CAR[a]}
if(k==='range')return TIR[/Rodgers/.test(n)?0:/Griffin/.test(n)?1:9];
if(k==='treasure')return KEN[/Belpoint/.test(o.d)?6:/Bobcat/.test(o.d)?7:99];
if(k==='hunting'){const s=nz(n);return FAU.flatMap(f=>f[1]).find(i=>nz(i.n)===s||nz(i.n)+'s'===s)}};
/* todas las fichas de un punto: las unidas, las que lo usan y, si no hay, la suya */
const pfic=o=>[...new Map([...o.it,...(o.rel||[])].map(i=>[i.id,i])).values()];
const phref=o=>{const f=pfic(o);return f.length?'#ficha-'+f[0].id:'#punto-'+o.id.slice(2)};
let punto='';
VI.punto=['Punto del mapa',()=>{if(!GM){cargaMapa().then(()=>cur==='punto'&&draw(),()=>{const e=$('pca');if(e)e.textContent='No se han podido cargar los puntos del mapa.'});return '<p><button id="volver">Volver</button></p><p id="pca" role="status">Cargando…</p>'}
const o=GM.P.find(o=>o.id==='m-'+punto);if(!o)return '<p><button id="volver">Volver</button></p><h2>Punto del mapa</h2><p>Este punto ya no está en el mapa.</p>';
const a=o.k.p.filter(x=>!pfic(x).length),n=a.indexOf(o),f=pfic(o),d=x=>Math.hypot(x.x-o.x,x.y-o.y),z=cerca(o)[0],q=GM.P.filter(x=>x!==o&&pnom(x)!==pnom(o)).sort((x,y)=>d(x)-d(y)).slice(0,5);
const go=x=>`<li><div class="x"><b>${x.k.e} ${esc(pnom(x))}</b><small>${esc(x.ty)}</small></div><a href="${phref(x)}">Ficha</a></li>`;
return `<p><button id="volver">Volver</button></p><h2>${esc(o.n)}</h2><p><span class="tag o" style="margin:0">${esc(o.k.n)}</span></p>${ck([{id:o.id,n:o.n,d:o.ty}])}
<section><h3>Qué es</h3><p>${esc(KDS[o.k.base||o.k.key]||'')}</p></section>
${o.d?`<section><h3>Más detalles</h3><p>${esc(o.d)}</p></section>`:''}
<p><a class="bt" href="#mapa" data-mpo="${o.id}">Ver en el mapa</a></p>
${z?`<section><h3>Zona más cercana</h3><p><a href="#zona-${z.id}">${esc(z.n)}</a></p></section>`:''}
${f.length?`<section><h3>En la guía</h3><ul class="l">${f.map(i=>`<li><div class="x"><b>${esc(i.n)}</b><small>${esc((IDX[i.id]||[,''])[1])}</small></div><a href="#ficha-${i.id}">Ficha</a></li>`).join('')}</ul></section>`:''}
<section><h3>Cerca de aquí</h3><ul class="l">${q.map(go).join('')}</ul></section>
<div class="row">${n>0?`<a class="bt" href="#punto-${a[n-1].id.slice(2)}">Anterior: ${esc(a[n-1].n)}</a>`:''}${n>=0&&n<a.length-1?`<a class="bt" href="#punto-${a[n+1].id.slice(2)}">Siguiente: ${esc(a[n+1].n)}</a>`:''}</div>`}];
