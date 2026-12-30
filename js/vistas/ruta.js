/* Ruta por cajas: portada, capítulos, sus apartados y la ventana de cada misión */
/* ---------- fotos: cada cosa tiene la suya y ninguna se repite ---------- */
/* lo que no tiene foto propia usa la de otra ficha: el lugar, la persona o el objeto */
const FRT=Object.fromEntries(`s1-las-drogas-perdidas-de-donnie zona-cayo-corsario
s1-pesca-un-pez-grande fau-pez-loro
p1-lee-las-5-publicaciones-de-la-casa-de-jason rev-diseno-letal
q1-puros-de-mandy per-mandy
s2-recoge-el-regalo-de-moses uni-sultan-de-moses
p2-lee-los-2-libros-del-motel rev-los-ninos-de-wizard-wang
p2-recoge-el-dominator-y-el-garaje-paradise uni-dominator-buggy-de-wyman
p2-mira-el-baile-exclusivo-de-vicki per-vicki
q2-busca-en-snapmatic-la-publicacion-de-mr-enigma wv-valla-de-mariana
s3-explorad-capri-juntos zona-capri
s3-envia-dinero-a-lorena per-lorena-caminos
s3-recoge-el-regalo-de-tyrone arm-w-10-de-tyrone
s3-soplos-sobre-atracos-de-tyrone zona-little-cuba
p3-consigue-el-coche-de-spider-man egg-coche-de-spider-man
p3-lee-los-2-libros-del-apartamento rev-la-pasion-a-c
p3-mira-las-publicaciones-de-snapmatic mur-arquitectura-lagunar
p3-comprueba-las-dos-pistolas-unicas arm-kalinga-50-de-gil
p3-recoge-el-vapid-stanier-y-shore-court veh-stanier-g2
p3-practica-la-camara-con-nicole per-nicole-park
p3-haz-un-guardado-manual-y-no-lo-sobrescribas zona-bayside
q4-lmg-6-de-francisco arm-lmg-6-de-francisco
q4-pistola-de-dwnply arm-k17-de-dwnply
q4-los-dos-556-de-raul arm-556-cqb-de-raul`.split('\n').map(l=>l.split(' ')));
/* portada del capítulo, historia, secundarias, hazlo antes, cambio, atascos y fallos */
const FCP=`cayo-lento southwind kelly-norte bahia-de-leonida cayo-ganso bonanza frogswater
port-gellhorn hamlet leonard-norte moreau canon-de-manifest kelly-sur millport
centro la-perle stockyard aeropuerto-de-vice-city isla-waxman isla-washington puerto-de-vice-city
ocean-beach vice-beach vice-dale-oeste isla-starfish parque-richard-barebone waning-sands rockridge
washington-beach tequesta grayson isla-dalton islas-saint-attaway emerald-springs monte-kalaga`.split('\n').map(l=>l.split(' ').map(z=>'zona-'+z));
/* fotos que cuentan algo de la historia: se ven borrosas hasta que la misión esté hecha */
const FTS=new Set(`m1-terreno-pantanoso m1-hogar-dulce-hogar m1-hora-del-alta m2-hora-de-salida m3-pillados m3-el-eslabon-perdido m3-propiedad-de-la-empresa m3-la-vivienda-en-leonida-sur m4-otra-vida m4-cosas-de-crios m4-exceso-de-equipaje m4-juerga-de-cristal m4-pesos-pesados m4-robo-en-el-aivc m4-sangre-sudor-y-ciclos m4-empezar-de-cero m5-yo-naci-en-vc m5-operacion-bestia-gloriosa m5-custodia-preventiva m5-el-final-del-camino s2-persona-desaparecida s3-entre-hermanos s3-heroes-de-la-ciudad s4-mal-conductor`.split(' '));
const deRut=id=>/^[mspq][1-5]-/.test(id),fR=id=>FOV[id]?id:FRT[id]||'',tapF=id=>FTS.has(id)&&oculto(id);
const miR=(id,c='')=>mini(fR(id),c+(tapF(id)?' tap':'')+(fR(id)?'':' nof'));
/* foto grande de una ficha de la Ruta */
const foR=i=>{const f=fR(i.id);return f?tapF(i.id)?miR(i.id,'gra'):foto({id:f,n:i.n}):''};
/* ---------- piezas ---------- */
let port=false,RLI=[];
const pieR=(i,n)=>on(i.id)?'Hecha':n&&n.id===i.id?'Te toca ahora':mzon(i);
const caR=(h,f,t,d,cl='',b='')=>`<a class="los ${cl}" href="#${h}">${mini(f)}${b}<b>${esc(t)}</b><small>${d}</small></a>`;
const cosas=n=>n===1?'1 cosa':n+' cosas';
/* tarjetas con foto, resumen y botón para marcar; al tocarlas se abre la ventana */
const fisR=a=>{RLI.push(...a);return `<div class="fis">${a.map(i=>tarj(i)).join('')}</div>`};
const micR=(i,k,n)=>`<button class="mic${on(i.id)?' ya':''}${n&&n.id===i.id?' act':''}" data-cr="${i.id}">${miR(i.id)}<i class="num">${k+1}</i>${(i.k||[]).some(f=>f[0]==='!')?'<span class="tag">Se pierde algo</span>':''}<b>${esc(i.n)}</b><small>${esc(pieR(i,n))}</small></button>`;
const filR=()=>tog().replace('</div>',togSpo()+'</div>');
const cabR=(v,vt,f,t,n,cl='')=>`<p><a class="bt" href="#${v}">Volver ${vt}</a></p>${mini(f,'cabf')}<div class="cab gr ${cl}"><h2>${esc(t)}</h2><p>${n}</p></div>`;
const venR='<dialog id="crd" aria-label="Ficha"></dialog>';
/* ---------- pantallas ---------- */
const ATS=`Activa el combate accesible|Está en los ajustes, en el apartado de juego. Los enemigos aguantan menos y te hacen menos daño
Reduce los daños del coche|En ese mismo apartado
Simplifica los minijuegos|También ahí
Reintenta desde el punto de control|En pausa, en el panel de la misión. Desde ahí también puedes reiniciarla entera
Salta el tramo|Tras varios fallos seguidos, en la pantalla de misión fallida: Cuadrado en PS5, X en Xbox`;
const texR=a=>`<ul class="tca">${a.map(([n,d])=>`<li><b>${esc(n)}</b>${d?`<small>${esc(d)}</small>`:''}</li>`).join('')}</ul>`;
const APR={
historia:['Historia',c=>`${has(c.m)} de ${c.m.length}`,c=>{const n=c.m.find(m=>!on(m.id)),q=nPer(c);RLI=[...c.m];return `${filR()}${verSpo?'':'<p class="src">Lo que cuenta la historia está tapado. Al marcar una misión como hecha, se destapa.</p>'}<div class="mics">${c.m.map((m,k)=>(m.n===c.stop&&!cerrado(c)?`<a class="avr" href="#capitulo-${c.n}/antes"><b>Para antes de «${esc(m.n)}»</b><span>${q?'Te '+(q===1?'queda':'quedan')+' '+cosas(q)+' por hacer':'Ya lo tienes todo hecho'}</span></a>`:'')+micR(m,k,n)).join('')}</div>`}],
secundarias:['Secundarias',c=>`${has(c.s)} de ${c.s.length}`,c=>`${filR()}${c.wait?`<p>${c.wait}</p>`:''}${fisR(c.s)}`],
antes:['Hazlo antes de seguir',c=>nPer(c)?(nPer(c)===1?'Te queda 1':'Te quedan '+nPer(c)):'Todo hecho',c=>{const m=c.mid||[],r=perd(c).filter(i=>!m.includes(i)),n=nPer(c);
return `${cerrado(c)?`<p>Este capítulo ya está cerrado.${n?` ${n===1?'Quedó 1 cosa':'Quedaron '+n+' cosas'} sin marcar y ya no se ${n===1?'puede':'pueden'} conseguir en esta partida.`:''}</p>`:`<p>${c.stopt||`«${esc(c.stop)}» cierra el capítulo. Haz esto primero.`} <a href="#cambio-${c.n}">Qué se pierde y qué se conserva</a></p>`}${filR()}${m.length?`<h3 class="tip">Solo durante una misión</h3>${fisR(m)}`:''}<h3 class="tip">Antes de «${esc(c.stop)}»</h3>${fisR(r)}`}],
atascos:['Si te atascas',()=>'5 trucos',()=>texR(L(ATS))],
fallos:['Fallos conocidos',c=>(n=>n===1?'1 aviso':n+' avisos')(FAL.filter(f=>f[0]==c.n).length),c=>`<ul class="tca">${FAL.filter(f=>f[0]==c.n).map(falU).join('')}</ul><p><a href="#fallos">Ver todos los fallos del juego</a></p>`]};
VI.ruta=['Ruta',()=>{RLI=[];const ci=curCap();if(port){const c=CAPS[ci],h=has(c.m),fin=MIS.every(m=>on(m.id));
return `<h2>Ruta</h2><p>${fin?'Historia terminada.':`Vas por el capítulo ${c.n}.`} Toca un capítulo para abrirlo.</p>
<a class="grr" href="#capitulo-${c.n}">${mini(FCP[ci][0])}<span><small>Capítulo ${c.n}, ${fin?'hecho':h?'en marcha':'por empezar'}</small><b>${esc(c.t)}</b><i class="lb"><i style="width:${h/c.m.length*100}%"></i></i><small>${h} de ${c.m.length} misiones de la historia</small></span></a>
<div class="lss">${CAPS.filter(x=>x!==c).map(x=>{const a=has(x.m);return caR('capitulo-'+x.n,FCP[x.n-1][0],x.n+'. '+x.t,a===x.m.length?'Hecho':a?a+' de '+x.m.length+' misiones':x.m.length+' misiones','',`<span class="lb"><i style="width:${a/x.m.length*100}%"></i></span>`)}).join('')}</div>
<section><h2>No te dejes nada</h2><div class="lss">${caR('perdibles','zona-grassrivers','Todo lo que se pierde',cosas(CAPS.reduce((s,x)=>s+perd(x).length,0))+' en 5 capítulos','ros')}${caR('cambio','zona-salton','Cambio de capítulo',ci<4?'Qué pasa al llegar al '+(ci+2):'Qué pasa antes del final','lil')}</div></section>`}
const c=CAPS[cap],F=FCP[cap],u='capitulo-'+c.n,A=APR[apa];if(A&&(apa!=='secundarias'||c.s.length))return cabR(u,'al capítulo '+c.n,F[{historia:1,secundarias:2,antes:3,atascos:5,fallos:6}[apa]],A[0],A[1](c),apa==='antes'?'ros':'')+A[2](c)+venR;
const n=c.m.find(m=>!on(m.id)),q=nPer(c);RLI=c.m;
return `${cabR('ruta','a Ruta',F[0],c.n+'. '+c.t,`${has(c.m)} de ${c.m.length}`)}${n?`<button class="sig" data-cr="${n.id}">${miR(n.id)}<span><em>${cap<=ci?'Sigue por aquí':'Empieza por aquí'}</em><b>${esc(n.n)}</b><small>${esc(mzon(n))}</small></span></button>`:'<p>Ya has hecho toda la historia de este capítulo.</p>'}
<div class="lss">${caR(u+'/historia',F[1],'Historia',APR.historia[1](c))}${c.s.length?caR(u+'/secundarias',F[2],'Secundarias',APR.secundarias[1](c)):''}${caR(u+'/antes',F[3],'Hazlo antes de seguir',APR.antes[1](c),q?'ros':'')}${caR('cambio-'+c.n,F[4],c.n<5?'Cambio de capítulo':'Antes del final',c.n<5?'Qué pasa al llegar al '+(c.n+1):'Qué se queda como está','lil')}${caR(u+'/atascos',F[5],'Si te atascas','Trucos para cualquier misión')}${FAL.some(f=>f[0]==c.n)?caR(u+'/fallos',F[6],'Fallos conocidos',APR.fallos[1](c)+(verSpo?'':', con spoilers')):''}</div>
<div class="row">${cap?`<a class="bt" href="#capitulo-${cap}">Capítulo anterior</a>`:''}${cap<4?`<a class="bt" href="#capitulo-${cap+2}">Capítulo siguiente</a>`:''}</div>${venR}`}];
VI.perdibles=['Lo que se pierde',()=>`<p><a class="bt" href="#ruta">Volver a Ruta</a></p><h2>Todo lo que se pierde</h2><p>Casi nada de esto bloquea el 100 %, pero después no puedes volver a por ello.</p>
<div class="lss">${CAPS.map(c=>{const n=nPer(c),x=cerrado(c);return caR('capitulo-'+c.n+'/antes',FCP[c.n-1][0],c.n+'. '+c.t,x?n?'Cerrado':'Hecho':n?(n===1?'Queda ':'Quedan ')+cosas(n):'Todo hecho',n&&!x?'ros':'')}).join('')}</div>
<section><h2>Objetos con fecha límite</h2><p>Lo que marques aquí queda marcado también en su sección.</p>${otrPer().map(([t,a])=>det(({Cromo:'Cromos',Revista:'Revistas y libros',Reloj:'Relojes',WAiNK:'Vallas de Peewees',Trofeo:'Trofeos',Secreto:'Secretos',Encuentro:'Encuentros',Garaje:'Garajes','Mural de 1010':'Murales de 1010','Arma única':'Armas únicas','Vehículo único':'Vehículos únicos','Coche especial':'Coches especiales'})[t]||t,()=>has(a),a.length,ck(a))).join('')}</section>`];
VI.cambio=['Cambio de capítulo',()=>{RLI=[];const c=CAPS[camb-1],T=TRA[camb],ci=curCap()+1,tit=camb===5?'Antes del final':'Antes de pasar al capítulo '+(camb+1);
const arr=`<p><a class="bt" href="#capitulo-${camb}">Volver al capítulo ${camb}</a></p><div class="chs" role="group" aria-label="Capítulo">${CAPS.map(x=>`<a class="chip" href="#cambio-${x.n}"${x.n===camb?' aria-current="page"':''}>${x.n<5?x.n+' → '+(x.n+1):'Final'}</a>`).join('')}</div>`;
if(camb>ci&&!verSpo&&!vistos.has('cam-'+camb))return `${arr}<h2>${tit}</h2><p>Todavía no has llegado a este capítulo. Aquí se cuenta cómo acaba.</p>${btSpo('cam-'+camb,'Verlo de todas formas (spoiler)')}`;
const q=perd(c),n=nPer(c),gid='gua-'+camb,B=[['Se pierde','per',L(T.pie)],['Se conserva','con',L(T.con)],['Vuelve luego','vue',L(T.vue)],['Hazlo antes','aho',null,n?(n===1?'Queda 1':'Quedan '+n):'Todo hecho']],b=B[cbl];
return `${arr}${mini(FCP[camb-1][4],'cabf')}<div class="cab gr lil"><h2>${tit}</h2><p>${cerrado(c)?'Ya hecho':'Capítulo '+camb}</p></div><p>«${esc(c.stop)}» es el punto sin retorno. ${esc(c.lose)}</p>
<div class="gua${on(gid)?' ya':''}"><input type="checkbox" id="${gid}" data-id="${gid}" ${on(gid)?'checked':''}><label for="${gid}"><b>He guardado en otra ranura</b><small>${esc(T.gua)} Hay 15 ranuras y las misiones no se pueden repetir.</small></label></div>
<div class="blo" role="group" aria-label="Qué pasa con tus cosas">${B.map((x,k)=>`<button class="${x[1]}" data-blo="${k}" aria-pressed="${k===cbl}">${x[0]}<small>${x[3]||cosas(x[2].length)}</small></button>`).join('')}</div>${b[2]?texR(b[2]):fisR(q)}
${T.nota?`<p class="pdt">${esc(T.nota)}</p>`:''}
<div class="two"><div><h3>Cómo reconocerlo</h3><ul class="tca">${T.sen.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h3>Van seguidas</h3><ul class="tca"><li>${esc(T.cad)}.</li></ul></div></div>${venR}`}];
/* ---------- ventana ---------- */
/* contenido de una misión o tarea: cada cosa se dice una sola vez */
const venM=i=>{const z=i.mis?[zid(mzon(i))].filter(Boolean):ZS.filter(z=>z.i.some(x=>x[0].id===i.id)),t=oculto(i.id)&&esMis(i.id)&&PAS[i.id],f=fk(i),u=orig(i);
return `${foR(i)}<h3>${esc(i.n)}</h3>${i.miss||z.length?`<p class="vzo">${i.miss?'<span class="tag">Se pierde</span>':''}${z.length?'Zona: '+z.map(z=>`<a href="#zona-${z.id}">${esc(z.n)}</a>`).join(' · '):''}</p>`:''}${i.d&&!tapaD(i)?`<p>${esc(i.d)}</p>`:''}${f?`<div class="fks">${f}</div>`:''}${t||nOcu(i)?`<div class="pdt"><p>${t?'Los pasos cuentan':'Hay un detalle que cuenta'} algo de la historia.</p>${btSpo(i.id,t?'Ver los pasos (spoiler)':'Ver el detalle (spoiler)')}</div>`:''}${PAS[i.id]&&!t?`<h4>Paso a paso</h4>${pasos(i.id,'fp')}`:''}<p class="lk"><a href="#ficha-${i.id}">Ficha</a>${u?`<a class="web" href="${esc(u)}" target="_blank" rel="noopener">${WN(u)}</a>`:''}${imgs(i).length?`<button class="im" data-img="${i.id}">Imagen</button>`:''}</p>`};
const conV=()=>cur==='ruta'||cur==='cambio';
const pondR=()=>{document.querySelectorAll('.mic').forEach(b=>b.classList.toggle('ya',on(b.dataset.cr)))};
/* al cerrar la ventana se repinta: cambian contadores y se destapa lo hecho */
document.addEventListener('close',e=>{if(e.target.id==='crd'&&conV()){const x=e.target.dataset.id;redraw();$v.querySelector(`[data-cr="${x}"]`)?.focus({preventScroll:true})}},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-mk]');if(!b||!conV())return;const x=b.dataset.mk;set(x,on(x)?0:1);redraw();$v.querySelector(`[data-mk="${x}"]`)?.focus({preventScroll:true})});
