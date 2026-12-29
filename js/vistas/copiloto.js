/* Copiloto: pantalla de inicio, plan según el rato que tengas, cambio de capítulo y lo que se pierde */
/* rato elegido (0, 1 o 2) y zona donde está el jugador ('' = la de la misión) */
let COP={t:1,z:''};try{const g=JSON.parse(localStorage.getItem('guia-gta6-copiloto'));if(g)COP={t:[0,1,2].includes(g.t)?g.t:1,z:typeof g.z==='string'?g.z:''}}catch{}
const gcop=()=>{try{localStorage.setItem('guia-gta6-copiloto',JSON.stringify(COP))}catch{}};
/* ---------- cambios con «Deshacer» ---------- */
let atras=null,avt=0;
const varias=p=>{const t=Date.now();for(const [k,v] of p)S[k]={v,t};local();push()};
/* marca varias cosas a la vez y deja un aviso para volver atrás */
const cambiar=(p,txt)=>{const q=p.filter(([k,v])=>get(k)!==v);if(!q.length)return;const v=q.map(([k])=>[k,get(k)]);varias(q);redraw();avisa(txt,v)};
const avisa=(txt,v)=>{let e=$('avi');if(!e){e=document.createElement('div');e.id='avi';document.body.append(e)}atras=v||null;e.innerHTML=`<span role="status">${esc(txt)}</span>${v?'<button id="des">Deshacer</button>':''}`;e.className=cur==='mapa'?'arr':'';e.hidden=false;clearTimeout(avt);avt=setTimeout(()=>e.hidden=true,9000)};
document.addEventListener('click',e=>{if(e.target.id!=='des')return;const v=atras;atras=null;$('avi').hidden=true;if(v){varias(v);redraw();if(cur==='mapa'&&GM){mfil();mcapas();mguia()}}});
/* ---------- lo que se pierde ---------- */
const perd=c=>[...new Map([...(c.mid||[]),...c.s.filter(i=>i.miss),...c.pre].map(i=>[i.id,i])).values()];
const nPer=c=>perd(c).filter(i=>!on(i.id)).length;
/* un capítulo queda cerrado al hacer la misión que lo cierra */
const cerrado=c=>on(c.m.find(m=>m.n===c.stop).id);
/* otras fichas con fecha límite que no están en las listas de los capítulos */
const otrPer=()=>{const g={};for(const k in IDX){const [i,t]=IDX[k];if(i.miss&&!/^[mspq]\d-/.test(k))(g[t.split(',')[0]]=g[t.split(',')[0]]||[]).push(i)}return Object.entries(g)};
VI.perdibles=['Lo que se pierde',()=>{const ci=curCap();return `<h2>Todo lo que se pierde</h2><p>Lo que tiene fecha límite, capítulo a capítulo. Casi nada de esto bloquea el 100 %, pero después no se puede volver a por ello.</p>${tog()}
${CAPS.map((c,k)=>{const a=perd(c),n=nPer(c),x=cerrado(c);return `<details${k===ci?' open':''}><summary>${c.n}. ${esc(c.t)}<span>${x?(n?'Cerrado':'Hecho'):n||'Listo'}</span></summary>${x?`<p>Este capítulo ya está cerrado.${n?` ${n===1?'Quedó 1 cosa':'Quedaron '+n+' cosas'} sin marcar y ya no se ${n===1?'puede':'pueden'} conseguir en esta partida.`:''}</p>`:`<p><a class="bt" href="#cambio-${c.n}">Qué pasa al acabar el capítulo</a></p>`}${ck(a)}</details>`}).join('')}
<section><h2>Objetos con fecha límite</h2><p>Están también en su sección. Lo que marques aquí queda marcado allí.</p>${otrPer().map(([t,a])=>det(({Cromo:'Cromos',Revista:'Revistas y libros',Reloj:'Relojes',WAiNK:'Vallas de Peewees',Trofeo:'Trofeos',Secreto:'Secretos',Encuentro:'Encuentros',Garaje:'Garajes','Mural de 1010':'Murales de 1010','Arma única':'Armas únicas','Vehículo único':'Vehículos únicos','Coche especial':'Coches especiales'})[t]||t,()=>has(a),a.length,ck(a))).join('')}</section>`}];
/* ---------- cambio de capítulo ---------- */
let camb=1,cbl=0;
VI.cambio=['Cambio de capítulo',()=>{const c=CAPS[camb-1],T=TRA[camb],ci=curCap()+1,fin=camb===5,tit=fin?'Antes del final':'Antes de pasar al capítulo '+(camb+1);
const pest=`<div class="chs" role="group" aria-label="Capítulo">${CAPS.map(x=>`<a class="chip" href="#cambio-${x.n}"${x.n===camb?' aria-current="page"':''}>${x.n<5?x.n+' → '+(x.n+1):'Final'}</a>`).join('')}</div>`;
if(camb>ci&&!verSpo&&!vistos.has('cam-'+camb))return `${pest}<h2>${tit}</h2><p>Todavía no has llegado a este capítulo. Aquí se cuenta cómo acaba.</p>${btSpo('cam-'+camb,'Verlo de todas formas (spoiler)')}`;
const fila=a=>`<ul class="l">${a.map(([n,d])=>`<li><div class="x"><b>${esc(n)}</b>${d?`<small>${esc(d)}</small>`:''}</div></li>`).join('')}</ul>`,solo=[...new Map([...(c.mid||[]),...c.s.filter(i=>i.miss)].map(i=>[i.id,i])).values()],gid='gua-'+camb;
const B=[['Se pierde','per',fila(L(T.pie))],['Se conserva','con',fila(L(T.con))],['Vuelve luego','vue',fila(L(T.vue))],['Solo ahora','aho',solo.length?ck(solo):'<p>Nada más, aparte de la lista de abajo.</p>']];
return `${pest}<div class="cab per"><p>${cerrado(c)?'Ya hecho':'Capítulo '+camb}</p><h2>${tit}</h2><p>«${esc(c.stop)}» es el punto sin retorno. ${esc(c.lose)}</p></div>
<div class="gua${on(gid)?' ya':''}"><input type="checkbox" id="${gid}" data-id="${gid}" ${on(gid)?'checked':''}><label for="${gid}"><b>He guardado en otra ranura</b><small>${esc(T.gua)} Hay 15 ranuras y las misiones no se pueden repetir.</small></label></div>
<div class="two"><div><h3>Cómo reconocerlo</h3><ul class="pun">${T.sen.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h3>Van seguidas</h3><p>${esc(T.cad)}.</p></div></div>
<div class="blo" role="group" aria-label="Qué pasa con tus cosas">${B.map((b,k)=>`<button class="${b[1]}" data-blo="${k}" aria-pressed="${k===cbl}">${b[0]}</button>`).join('')}</div>${B[cbl][2]}
${T.nota?`<p class="pdt">${esc(T.nota)}</p>`:''}
<section><h3>Hazlo antes</h3><p>${nPer(c)?`Te ${nPer(c)===1?'queda 1 cosa':'quedan '+nPer(c)+' cosas'} de este capítulo, contando las de «Solo ahora».`:'Lo tienes todo.'}</p>${ck(c.pre)}</section>
<p><a class="bt" href="#capitulo-${camb}">Ver el capítulo ${camb}</a></p>`}];
document.addEventListener('click',e=>{const b=e.target.closest('[data-blo]');if(b){cbl=+b.dataset.blo;redraw();document.querySelector(`[data-blo="${cbl}"]`)?.focus({preventScroll:true})}});
$m.addEventListener('change',e=>{if(/^gua-/.test(e.target.id))e.target.parentNode.classList.toggle('ya',e.target.checked)});
/* ---------- plan ---------- */
const mzon=m=>MZ[m.id]||CZ[m.id[1]],zid=n=>ZS.find(z=>z.n===n);
/* tipos que se recogen de paso y cuándo se pueden empezar a coger */
const PASO=[['Flamencos'],['Cromos'],['Canastas'],['WAiNK','m1-atencion-no-deseada'],['Acrobacias'],['Estilos de Jason','m1-atencion-no-deseada'],['Arte de Ahol','m1-atencion-no-deseada'],['Revistas y libros'],['Tatuajes','m1-atencion-no-deseada'],['Meditaciones'],['Intercambios de libros'],['Estilos de Lucía','m1-atencion-no-deseada'],['Submarinos']];
const zcop=n=>COP.z&&zid(COP.z)?COP.z:n?mzon(n):CZ[5];
const apart=new Set;
/* n piezas sin hacer cerca de una zona: primero las suyas, luego las de alrededor, alternando tipos */
const cercanas=(zn0,n)=>{const p=ZXY[zn0],o=[],ya=new Set,zs=p?ZS.filter(z=>ZXY[z.n]).map(z=>[Math.hypot(ZXY[z.n][0]-p[0],ZXY[z.n][1]-p[1]),z]).filter(x=>x[0]<75).sort((a,b)=>a[0]-b[0]).map(x=>x[1]):[zid(zn0)].filter(Boolean);
for(const z of zs){const T=PASO.filter(t=>!t[1]||on(t[1])).map(([t])=>z.i.filter(x=>x[1]===t&&!x[0].max&&!on(x[0].id)&&!apart.has(x[0].id)).map(x=>[x[0],t,z]));
for(let k=0;T.some(a=>a[k]);k++)for(const a of T)if(a[k]&&!ya.has(a[k][0].id)){ya.add(a[k][0].id);o.push(a[k]);if(o.length>=n)return o}}return o};
const RAT=[['Un rato',1,0,4],['Una hora',2,1,8],['Más',5,2,16]];
const plan=()=>{const ci=curCap(),c=CAPS[ci],n=c.m.find(m=>!on(m.id)),[,p,m,k]=RAT[COP.t],i=c.m.indexOf(n),seg=!!n&&SEG.has(n.id);
return {c,n,seg,z:zcop(n),per:seg||cerrado(c)?[]:perd(c).filter(x=>!on(x.id)).slice(0,p),mis:n?c.m.slice(i,i+Math.max(m,seg?1:0)).filter(x=>!on(x.id)):[],sec:!seg&&COP.t===2?c.s.filter(x=>!x.miss&&!on(x.id)).slice(0,1):[],cer:seg?[]:cercanas(zcop(n),k)}};
let pcap=0;
VI.inicio=['Ahora',()=>{const P=plan(),{c,n,seg,z}=P,isStop=n&&n.n===c.stop,left=nPer(c),pc=pct(),hm=has(MIS),fot=n&&!oculto(n.id)&&FOV[n.id]?n.id:'zona-'+(zid(n?mzon(n):CZ[5])||{}).id;
const fila=(cl,t,a,tag)=>a.length?`<h3 class="gt ${cl}">${t}</h3><ul class="l">${a.map(i=>li(i,tag)).join('')}</ul>`:'';
return `<div class="hero">${mini(fot)}<a class="cn" href="#ruta">Capítulo ${c.n} de 5</a>${n&&left&&!cerrado(c)?`<a class="cp" href="#cambio-${c.n}">${left===1?'1 cosa se pierde':left+' cosas se pierden'}</a>`:''}</div>
<div class="next">${n?`<p>Lo que toca ahora</p><h2>${esc(n.n)}</h2>${seg?'<p>Empieza sola: aquí no hay juego libre.</p>':`<p>Zona: <a href="#zona-${zid(mzon(n)).id}">${esc(mzon(n))}</a></p>`}${n.k?.length?`<details class="dat"><summary>Qué recoger y datos${n.k.some(f=>f[0]==='!')?': hay algo que se pierde':''}</summary>${fk(n)}${vso(n)}</details>`:''}${PAS[n.id]?`<details class="dat"><summary>Pasos${oculto(n.id)?' (con spoilers)':''}</summary><ol class="fp">${PAS[n.id].map(p=>`<li>${esc(p)}</li>`).join('')}</ol></details>`:''}${isStop&&left?`<p><b>Al empezarla se cierra el capítulo y te ${left===1?'queda 1 cosa':'quedan '+left+' cosas'} por hacer.</b> <a href="#cambio-${c.n}">Míralo antes</a></p>`:''}
<div class="acc"><button data-hecha="${n.id}">Hecha</button><a class="bt" href="#ficha-${n.id}">Cómo se hace</a></div>`:'<h2>Historia completada</h2><p><a href="#cien">Mira qué te falta para el 100 %</a></p>'}</div>
${RUG&&RUG.i<RUG.p.length?`<a class="seg" href="#mapa"><b>Sigue tu ruta</b><span>Parada ${RUG.i+1} de ${RUG.p.length}</span></a>`:''}
<section><h2>¿Cuánto rato tienes?</h2><div class="rat" role="group" aria-label="Rato para jugar">${RAT.map((r,k)=>`<button data-rato="${k}" aria-pressed="${k===COP.t}">${r[0]}</button>`).join('')}</div>
${fila('per','Antes de que se pierda',P.per)}
${P.mis.length&&!seg?`<h3 class="gt sol">La historia</h3><p>«${esc(n.n)}», con sus pasos arriba.${P.mis.length>1?' Si te da tiempo, sigue con esta:':''}</p>${P.mis.length>1?`<ul class="l">${P.mis.slice(1).map(i=>li(i)).join('')}</ul>`:''}`:''}
${fila('cor','Para ganar algo más',P.sec)}
${seg?'<p class="pdt">Esta misión va encadenada. Cuando puedas moverte otra vez, aquí saldrá lo que tengas cerca.</p>':`<h3 class="gt cie">De camino</h3><div class="zon"><label for="copz">Cerca de</label><select id="copz"><option value="">${esc(n?mzon(n):CZ[5])}${n?' (tu misión)':''}</option>${ZON.map(([co,t])=>`<optgroup label="${esc(co)}">${L(t).filter(([x])=>ZXY[x]).map(([x])=>`<option${COP.z===x?' selected':''}>${esc(x)}</option>`).join('')}</optgroup>`).join('')}</select></div>
${P.cer.length?`<ul class="l">${P.cer.slice(0,4).map(([i,t])=>li(i,`<span class="tag o">${t}</span>`)).join('')}</ul>${P.cer.length>4?`<details class="masd"><summary>Ver las otras ${P.cer.length-4}</summary><ul class="l">${P.cer.slice(4).map(([i,t])=>li(i,`<span class="tag o">${t}</span>`)).join('')}</ul></details>`:''}<div class="acc"><button class="pri" data-guiar="1">Guiarme en el mapa</button><button data-otras="1">Buscar otras</button></div>`:'<p>No queda nada que recoger por esta zona. Elige otra.</p>'}`}</section>
<section><h2>Tu partida</h2><div class="cif"><a href="#capitulo-${c.n}"><b>${has(c.m)}/${c.m.length}</b>de este capítulo</a><a href="#ruta"><b>${nf(Math.round(hm/MIS.length*100))} %</b>de la historia</a><a href="#cien"><b>${nf(pc)} %</b>del 100 %</a><a href="#coleccion"><b>${nf(nPie())}</b>de ${nf(tPie())} piezas</a></div><p class="src">El 100 % es la media de sus ${REQ.length} requisitos. Es orientativo: la cifra oficial sale en el juego al acabar la historia.</p>
<details id="voy"><summary>Voy por otro capítulo</summary><p>Marca de golpe las misiones principales de los capítulos anteriores. Las secundarias y los objetos no se tocan.</p><div class="row">${CAPS.slice(1).map(x=>`<button data-voy="${x.n}" ${x.n<=c.n&&n||!n?'disabled':''} aria-pressed="${pcap===x.n}">Capítulo ${x.n}</button>`).join('')}<button data-voy="6" ${n?'':'disabled'} aria-pressed="${pcap===6}">Historia terminada</button></div>${pcap>1&&n?(k=>`<div class="pdt"><p><b>Se ${k===1?'marcará 1 misión':'marcarán '+k+' misiones'}.</b> ${pcap===6?'La historia quedará completa.':'Lo siguiente será «'+esc(CAPS[pcap-1].m[0].n)+'».'}</p><div class="row"><button data-voysi="${pcap}">Marcar</button><button data-voy="0">Cancelar</button></div></div>`)(antesDe(pcap).filter(m=>!on(m.id)).length):''}</details></section>
<section><h2>Consejos de partida</h2>${gru('Para el mejor final, desde el principio',3,`<ul class="l"><li><div class="x"><b>Mata lo menos posible</b><small>El perfil debe quedar en Profesional o Reincidente. Dispara a piernas o manos.</small></div></li><li><div class="x"><b>Cuida la relación de Jason y Lucía</b><small>Contesta a los mensajes y haz planes juntos. Al terminar el juego ya no cambia.</small></div></li><li><div class="x"><b>Ahorra 2.000.000 $ en la cuenta familiar</b><small>El límite sube por capítulos: 5.000, 95.000, 500.000 y 1.000.000 $ en los cuatro primeros.</small></div></li></ul><p><a href="#finales">Ver todos los finales y sus requisitos</a> (con spoilers)</p>`)}
${gru('Cómo usar la guía sin perderte nada',4,`<ul class="l"><li><div class="x"><b>Empieza por esta pantalla</b><small>Dice qué misión toca y qué hacer según el rato que tengas.</small></div></li><li><div class="x"><b>Marca lo que vayas haciendo</b><small>Vale en cualquier sitio: listas, cromos o mapa. Queda marcado en toda la guía.</small></div></li><li><div class="x"><b>Párate en los bloques rosas</b><small>Avisan de lo que se pierde. Están antes de la misión que cierra cada capítulo.</small></div></li><li><div class="x"><b>Deja los trucos para otra partida</b><small>Si los activas, dejas de conseguir trofeos.</small></div></li></ul>`)}</section>`}];
const antesDe=n=>n>5?MIS:CAPS.slice(0,n-1).flatMap(c=>c.m);
/* «Buscar otras»: se dejan aparte las que ya se han enseñado hasta cerrar la app */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||cur!=='inicio')return;const d=b.dataset;
if(d.hecha){const i=IDX[d.hecha][0];cambiar([[i.id,1]],'«'+i.n+'» hecha');scrollTo({top:0})}
else if(d.rato){COP.t=+d.rato;gcop();redraw();document.querySelector(`[data-rato="${d.rato}"]`)?.focus({preventScroll:true})}
else if(d.voy!=null){pcap=+d.voy;redraw();$('voy').open=true}
else if(d.voysi){const n=+d.voysi;pcap=0;cambiar(antesDe(n).map(m=>[m.id,1]),n>5?'Historia terminada':'Vas por el capítulo '+n);scrollTo({top:0})}
else if(d.otras){const a=plan().cer.map(x=>x[0].id);a.forEach(i=>apart.add(i));if(!plan().cer.length)apart.clear();redraw()}
else if(d.guiar){MV.pr=[...plan().per,...plan().cer.map(x=>x[0])].map(i=>i.id);location.hash='mapa'}});
document.addEventListener('change',e=>{if(e.target.id==='copz'){COP.z=e.target.value;gcop();redraw();$('copz')?.focus({preventScroll:true})}});
