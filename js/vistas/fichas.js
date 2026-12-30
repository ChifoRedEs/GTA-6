/* Ficha de cada elemento y buscador */
/* ---------- FICHAS: una pantalla por elemento ---------- */
/* tipo (principio) | página de origen | cómo se hace */
const COMO=L(`Cromo|cromos-coleccionables|Acércate y cógelo. Para el 100 % necesitas 15 de las 18 colecciones completas.
Submarino|${BUR}|Lleva un barco con equipo de buceo, baja hasta el punto y acércate. Hacen falta los 33.
Revista|revistas-libros-y-comics|Acércate y léela. Necesitas 30 de 34, contando los intercambios de libros.
Meditación|meditaciones|Ve al punto con el personaje indicado y medita. Sube la concentración. Necesitas 15 de las 18.
Botella|mensajes-en-botella|Recoge la botella y lee el mensaje. No cuenta para el 100 %.
Intercambio|intercambios-de-libros|Abre la caja de libros y coge el que hay. El juego no te dice cuáles llevas.
Reloj|relojes-de-lujo|Cógelo en el sitio indicado. Cuenta como estilo: necesitas 70 de 79 entre todos.
Estilo de Jason|estilos-de-revista-para-jason|Escanéalo con WAiNK desde el móvil de Jason. El mando vibra al acercarte.
Estilo de Lucía|estilos-de-revista-para-lucia|Escanéalo con WAiNK desde el móvil de Lucía. El mando vibra al acercarte.
Tatuaje|tatuajes-de-revista|Escanéalo con WAiNK. Está disponible desde el principio.
Lista de reproducción|listas-de-reproduccion-unicas|Escanéalo con WAiNK. Son dos listas: una con el cartel y otra con los cuatro folletos.
WAiNK|ubicaciones-de-waink|Mantén la cruceta arriba para abrir WAiNK, apunta y mantén R1 o RB. El mando vibra cuando estás cerca. Necesitas 100 de 108.
Mural|murales-de-1010|Tras «A elección del repartidor», capítulo 3, abre en Snapmatic la publicación de 1010 con GROTTI. Luego haz una foto al mural.
Caza de Bret|misiones-de-bret-vogel|Se abre tras «Cazado por veteranos», capítulo 2. Usa el arma indicada y mata de un solo disparo. Son 15 encargos.
Desafío de carreras|desafios-de-carreras|Corre hasta lograr el oro. Necesitas 10 de 13.
Operación|operaciones-ilegales|Observa a los guardias, entra por el sitio menos vigilado y vacía la caja fuerte. Necesitas 39 de 40. Se puede repetir, con menos botín.
Banco|robar-bancos|Desde «Comprobación de crédito», capítulo 3. Lleva ganzúa e inhibidor de tinta. Reduce a los guardias sin disparar, vacía los mostradores y saca la combinación al cajero. Al huir, cámbiate de ropa.
Cámara|robar-camaras-acorazadas|Está en el mismo banco grande y se marca aparte. Se abren al final del capítulo 4. Hacen falta las 8.
Préstamos||Desde «Comprobación de crédito», capítulo 3. Amenaza al empleado y vacía la caja. Hacen falta los 7.
Casa de empeño||Desde «Pausa para el café», capítulo 2. Rompe las vitrinas y abre también la caja fuerte de la trastienda.
Joyería|trabajos-de-joyerias-de-yasmani|Desde los trabajos de Yasmani, capítulo 3. Rompe las vitrinas y abre también la caja fuerte de la trastienda.
Tienda|atracos-a-mano-armada|Entra con la cara tapada, apunta al dependiente y espera a que vacíe la caja. Necesitas 50.
Laboratorio|misiones-de-tyrone|Es parte de «Limpia la arena de gato», capítulo 3. Saca a los inconscientes, dispara a los matraces y aléjate.
Saltos base|saltos-acrobaticos|Lleva paracaídas. Sube en ascensor desde la planta baja, casi siempre, y salta entre los dos conos. Pasa por los aros y cae en la zona.
Saltos|saltos-acrobaticos|Coge velocidad, salta la rampa y aterriza sin volcar. El reto del mapa es opcional.
Vuelos bajo|saltos-acrobaticos|Pasa volando por debajo sin tocar nada. Va bien la avioneta Mallard: la hay al sur de Hamlet y en Waning Sands.
Vuelos a cuchillo|saltos-acrobaticos|Inclina la avioneta 90 grados y pasa por el hueco sin tocar.
Vehículo único|vehiculos|Ve al sitio indicado y llévatelo. Regístralo si quieres conservarlo.
Vehículo|vehiculos|Mantén la cruceta arriba para abrir WAiNK, apunta y mantén R1 o RB. No hace falta robarlo. Necesitas 200 de 277.
Clásico||Reúne las piezas y llévaselas a Wyman.
Arma única|variantes|Cógela en el sitio indicado. Si la pierdes después, la recuperas en un armario armero.
Arma|armas|Basta con tenerla una vez, comprada en Ammu-Nation o recogida de un enemigo. Necesitas 50 de 66.
Animal único|animales-unicos-de-snapmatic|Espera la pista de Bret y ve a la zona con cuidado de no espantarlo.
Animal|animales|Míralo con los prismáticos y mantén R1 o RB. No hace falta cazarlo. Los submarinos, buceando. Necesitas 100 de 255.
Trofeo||Se desbloquea solo al cumplir el requisito. Con los trucos activados no se consigue.
Arcade|videojuegos-arcade|Basta con jugar una vez. Necesitas los 4.
Billar|rivales-del-billar|Apunta al rival para retarlo y gánale. Necesitas 5 de 7.
Minigolf|campos-de-golf-y-minigolf|Termina todos los hoyos, con la puntuación que sea. Necesitas 2 de 3.
Desafío||Cúmplelo y se marca en el menú de progreso. Necesitas 70 de 80. En los de crimen, casi siempre sin morir ni ser arrestado.
Coche de Randy||Busca el coche, escanéalo y llévaselo a Randy en perfecto estado: paga hasta 10.000 $ extra. Si no aparece, aléjate y vuelve.
Garaje|desbloquear-garajes|Ve a la puerta y cómpralo o ábrelo con su código.
Tesoro|tesoros-de-kenton|Bucea con el detector: luz verde, avanza; pitido rápido, cava. Está siempre en la arena.
Arte de Ahol|arte-urbano-de-ahol|Es basura pintada en la calle. Escanéala con WAiNK. No cuenta para el 100 %.
Carreras|carreras|Ve al punto de salida y corre. Necesitas 30 de 40.
Tiro|galerias-de-tiro|La entrada cuesta 5 $. Hacen falta los 42 oros. Practicar sube la concentración.
Canastas|canastas-de-baloncesto|Coge el balón de la pista y encesta. Necesitas 90 de 100.
Drones|drones-top-fun|Cada participación cuesta 250 $. En las dos primeras de cada sitio bate el tiempo; en la tercera basta con terminar. Hacen falta los 42.
Flamencos|flamencos-con-cocaina|Es un flamenco de jardín con el pico blanco y la punta negra: rómpelo. Los de pico amarillo o naranja son de adorno. Si el paquete no sale al momento, espera un poco. Con 50 desbloqueas un truco y con 100 cumples el 100 %.
Colección|relojes-de-lujo|Todavía no se ha publicado dónde están.`);
const IDX={},ORD={};
[...ALL,...CNT].forEach(([i,t])=>{if(IDX[i.id])return;t=String(t);IDX[i.id]=[i,t];(ORD[t]=ORD[t]||[]).push(i)});
const pag=u=>(u||'').split('#')[0];
/* qué le falta a cada ficha: '' si está completa */
const falta=(i,t)=>/sin documentar|sin publicar/i.test(i.n)?'Todavía no se ha publicado dónde está.':/^Falta el sitio/.test(i.d||'')?'Falta añadir dónde está.':/Falta el código/.test(i.d||'')?'Falta el código de la caja fuerte.':PAS[i.id]?'':/^Capítulo/.test(t)?'Faltan los pasos. De momento tienes los datos y consejos importantes.':/^Secundaria|^Huevo|^Caza/.test(t)?'Faltan los pasos completos.':!i.d&&!/^(Vehículo|Desafío)/.test(t)?'Falta el detalle.':/^(WAiNK|Submarino|Reloj|Estilo|Tatuaje|Revista|Meditación|Arma única|Vehículo único|Garaje)/.test(t)&&ZS.some(z=>nz(z.n)===nz(i.d||'').replace(/\.$/,''))?'Solo tienes la zona. Falta el punto exacto.':'';
let ficha=null;
/* modelo de serie de una variante: el nombre más largo que aparezca en el suyo */
const ARB=[[/Nipper/,'scorpio-nipper-38'],[/K17 MCD/,'klose-k17-mcd'],[/K17/,'klose-k17'],[/ES9/,'girardi-es9'],[/ES18/,'girardi-es18'],[/\b1922\b/,'duke-1922'],[/\.357|Mustang/,'duke-arms-mustang-357'],[/\.50|Kalinga/,'fairview-kalinga-50'],[/Morgan/,'hawk-little-morgan'],[/\.38/,'hawk-little-38'],[/DRX/,'schlamm-drx'],[/WCR1/,'wortham-wcr1'],[/Akulus/,'scorpio-akulus'],[/PD-90/,'adb-pd-90'],[/Vatra/,'bzi-vatra'],[/DSG/,'deever-tech-dsg'],[/DW-9/,'schlamm-dw-9'],[/VF5C/,'vom-feuer-vf5c'],[/VF5/,'vom-feuer-vf5'],[/W-10/,'wortham-w-10'],[/Type 9/,'zhang-wu-type-9'],[/Moreland|\b850\b/,'fortune-son-moreland-850'],[/Gorse|\b425\b/,'fortune-son-gorse-425'],[/AZ1200/,'girardi-az1200'],[/Super400/,'girardi-super400'],[/Verro/,'girardi-verro'],[/Comshot/,'goodwin-comshot-12'],[/KVGA/,'kozlov-kvga-12'],[/Longshot/,'mason-keen-longshot'],[/Shortstraw/,'mason-keen-shortstraw'],[/Drifter/,'shrewsbury-drifter'],[/Hobo/,'shrewsbury-hobo'],[/Mediator/,'hawk-little-mediator'],[/W-14/,'wortham-w-14'],[/\b556\b/,'duke-arms-556'],[/FRA\b/,'adb-fra'],[/Heathen/,'hillinger-heathen'],[/Hind/,'kozlov-hind'],[/KZ-59/,'kozlov-kz-59'],[/VF-G1/,'vom-feuer-vf-g1'],[/M306 TMR/,'hillinger-m306-tmr'],[/M306/,'hillinger-m306'],[/M350/,'adb-m350'],[/LMG 6/,'goodwin-lmg-6'],[/Laird/,'fortune-son-laird-350'],[/W-22/,'wortham-w-22'],[/SM-69/,'shrewsbury-sm-69'],[/SMS-01/,'shrewsbury-sms-01'],[/FF-SR/,'fairview-ff-sr'],[/FF-50/,'fairview-ff-50'],[/Boomer/,'hillinger-boomer'],[/GLR40/,'deever-tech-glr40'],[/H-AT/,'hauners-h-at']];
const ALI={Airboat:'airboat-09',Sovereign:'sovereign-107',Cavalcade:'cavalcade-xl',RSX:'itali-rsx',CB69:'calder',Alvino:'alvino-v1',FCR:'fcr-1000',Vigero:'vigero-zx-convertible',Supervolito:'supervolito',Zorusso:'zorrusso','Baller-STD':'baller-st-d',Windsor:'windsor-drop'};
const VEB=VEH.flatMap(v=>v[1]).map(i=>[i.n.replace(/^'\d\d /,''),i]).filter(([n])=>n.length>3&&!['Como','Dump','Taxi'].includes(n)).sort((a,b)=>b[0].length-a[0].length);
/* los que tienen varias generaciones con el mismo nombre se indican a mano */
const BSE=Object.fromEntries(`uni-youga-circles-of-hell stv-acid-youga stv-elven-queen-youga stv-tropic-dawn-youga stv-driveshaft-youga=79-youga-xl
stv-blue-drake-penumbra=97-penumbra-ff
stv-pink-gin-tulip=78-tulip-m-100
stv-gentrifier-comet=comet-s2
stv-gator-shack-bison=95-bison-900
stv-beer-nuts-yosemite=yosemite-1500
uni-sanchez-bandolero=sanchez
uni-gauntlet-soga-del-diablo stv-copperheads-gauntlet=gauntlet-hellfire
stv-driveshaft-gauntlet stv-bullion-gauntlet stv-revenant-gauntlet=69-gauntlet-custom
uni-dominator-piromania=dominator
stv-anarchist-dominator=65-dominator
stv-darkling-dominator stv-kinetic-dominator stv-murica-dominator=dominator-asp
uni-sandking-cultivo=sandking-xt
uni-sandking-de-audacity=sandking-xl
uni-caracara-contrabandista uni-caracara-justicia-y-verdad stv-jackals-caracara stv-old-glory-caracara=caracara-4x4
uni-chavos-diy=chavos-xs
uni-coquette-telarana stv-oubliette-coquette stv-raul-s-coquette-classic=64-coquette
stv-enforcer-coquette stv-vice-vinyl-coquette=coquette-d10
uni-la-fortuna-de-la-parca=fortune
uni-impaler-de-felipe=80-impaler
wym-coche-de-kit-reynolds=kit-car
stv-applesauce-bobcat stv-broken-oak-bobcat=55-bobcat-500
stv-beach-candy-bobcat stv-flamingo-bobcat=84-bobcat-xl
stv-nightlight-schafter stv-lagoon-schafter=schafter-s
stv-camo-caddy stv-donk-caddy stv-glamor-caddy stv-lowrider-caddy stv-partytime-caddy stv-pink-champagne-caddy stv-punk-putter-caddy stv-swampy-sal-s-caddy stv-sweet-land-caddy stv-tactical-caddy stv-cellerica-caddy=caddy
stv-celebration-caddy=82-caddy
stv-millionaire-bmx stv-immortal-bmx=bmx
stv-rudolph-tao=tao
stv-phantom-1776=81-phantom-custom
stv-peppermint-stanier=stanier-g2
stv-finns-reclaimer=70-reclaimer`.split('\n').flatMap(l=>{const [a,b]=l.split('=');return a.split(' ').map(x=>[x,'veh-'+b])}));
const base=(i,t)=>{if(BSE[i.id])return IDX[BSE[i.id]]?.[0];if(/^Arma única/.test(t)){const a=ARB.find(([r])=>r.test(i.n));return a&&IDX['std-'+a[1]]?.[0]}
if(/^(Vehículo único|Coche especial|Coche de Randy|Clásico)/.test(t)){const s=' '+i.n+' ',m=VEB.filter(([n])=>s.includes(' '+n+' '));if(!m.length){const k=Object.keys(ALI).find(k=>s.includes(' '+k+' '));return k?IDX['veh-'+ALI[k]]?.[0]:null}const eq=m.filter(([n])=>n===m[0][0]),y=(i.n+' '+(i.d||'')).match(/\b(?:19|20)(\d\d)\b/);return eq.length===1?eq[0][1]:y&&eq.find(([,v])=>v.n.startsWith("'"+y[1]))?.[1]}return null};
/* explicación por tipo, para lo que no tiene una propia */
const QES=L(`Vuelos bajo|Es uno de los puentes que tienes que cruzar volando por debajo, sin tocarlo.
Vuelos a cuchillo|Es un hueco entre edificios que solo se cruza con la avioneta de lado.
Saltos base|Es un salto en paracaídas desde un punto alto, casi siempre una azotea.
Saltos|Es una rampa para saltar con un coche o una moto a toda velocidad.
Cámara|Es la sala blindada del banco, donde está el botín grande.
Préstamos|Es un local de préstamos que puedes atracar. El dinero sale en billetes marcados: lleva el inhibidor de tinta.
Submarino|Es un punto bajo el agua que se descubre al acercarte buceando.
Revista|Es una publicación que puedes leer en el sitio. Se marca al abrirla.
Cromo|Es una carta de esta colección. Muchos personajes tienen varias versiones, que cambian de color.
WAiNK|Es un punto que tienes que escanear con la aplicación WAiNK del móvil.
Carreras|Es un grupo de carreras del mismo tipo. Ganar da dinero y cuenta para el 100 %.
Billar|Es un rival que te espera en este local para jugar una partida.
Minigolf|Es un campo de minigolf donde puedes jugar una partida completa.
Arcade|Es un videojuego que se puede jugar dentro del juego.
Reloj|Es un reloj de lujo que puedes llevarte y ponerte.
Se pierde|Es un aviso: si sigues con la historia sin hacerlo, luego ya no se puede.
Antes|Es un aviso: conviene dejarlo hecho antes de acabar el capítulo.
Encuentro|Es un suceso al azar: sale mientras te mueves por la zona. Si no aparece, aléjate y vuelve más tarde.
Secreto|Es una curiosidad escondida. Ve al sitio y mírala de cerca.
Meditación|Es un punto tranquilo donde el personaje puede sentarse a meditar.
Botella|Es una botella con un mensaje dentro.
Flamencos|Es uno de los flamencos de plástico que esconden cocaína. Se reconoce por el pico blanco con la punta negra; los de pico amarillo o naranja no llevan nada.
Canastas|Es una canasta donde tienes que encestar al menos una vez.
Arte de Ahol|Es un objeto tirado en la calle que el artista Ahol ha pintado.
Estilo|Es un peinado o un aspecto que se desbloquea al escanear su foto.
Tatuaje|Es un diseño que se desbloquea al escanear su revista.
Intercambio|Es una caja de la calle con libros para coger y dejar.
Mural|Es una pintura grande en una pared, hecha por 1010.
Operación|Es un negocio ilegal con guardias, dinero y objetos únicos.
Banco|Es una sucursal que puedes atracar. El dinero sale en billetes marcados.
Casa de empeño|Es una tienda con vitrinas que puedes atracar. También compra objetos de valor.
Joyería|Es una tienda con vitrinas de joyas que puedes atracar.
Laboratorio|Es un laboratorio de drogas que Tyrone quiere destruir.
Tesoro|Es un tesoro enterrado bajo el agua, de los que busca Kenton.
Garaje|Es una plaza para guardar tus coches. Dentro no te los quita nadie.
Arma única|Es un arma con diseño propio, distinta de la de serie.
Vehículo único|Es un vehículo con diseño propio, distinto de los que circulan por la calle.
Coche especial|Es un vehículo con diseño propio que está aparcado en un sitio fijo.
Coche de Randy|Es un coche de la lista de encargos de Randy.
Drones|Es una zona de carreras de drones con tres pruebas.
Tiro|Es una prueba de puntería con medallas.`);
/* datos de serie de un vehículo */
const vda=id=>{const d=VDA[id];if(!d)return '';const [tr,ve,ac,to,rg,c]=d,o=[];if(ve)o.push(['Velocidad',ve+' de 10']);if(ac)o.push(['Aceleración',ac+' de 10']);if(to)o.push(['Fuera del asfalto',to+' de 10']);if(tr)o.push(['Tracción',{T:'Total',D:'Delantera',I:'Trasera'}[tr]]);
if(/[kc]/.test(c))o.push(['Cerradura',c[0]==='c'?'Electrónica: hace falta el clonador de llaves':'De llave normal']);if(/[012m]/.test(c))o.push(['Localizador',{0:'No tiene',1:'Normal',2:'Avanzado',m:'Militar'}[c.match(/[012m]/)[0]]]);if(rg)o.push(['Registrarlo cuesta',nf(+rg)+' $']);
return o.length?`<section><h3>Datos de serie</h3><ul class="l">${o.map(([a,b])=>`<li><div class="x"><b>${a}</b><small>${b}</small></div></li>`).join('')}</ul></section>`:''};
/* misiones y secundarias que se nombran en la ficha */
const citas=i=>{const s=nz([i.d,DSC[i.id],...(i.k||[])].filter(Boolean).join(' '));return s?[...MIS,...SEC].filter(m=>m.id!==i.id&&m.n.length>7&&!ZS.some(z=>z.n===m.n)&&s.includes(nz(m.n))).slice(0,3):[]};
VI.ficha=['Ficha',()=>{const [i,t]=ficha,a=ORD[t],n=a.indexOf(i),co=COMO.find(c=>t.startsWith(c[0])),z=ZS.filter(z=>z.i.some(x=>x[0].id===i.id)),f=falta(i,t),
u=i.u||(co&&co[1]?V+co[1]:''),rel=i.u?Object.values(IDX).filter(([j,s])=>j!==i&&/^(Cap|Se pierde|Antes|Secund)/.test(s)&&pag(j.u)===pag(i.u)):[];
enF=true;const cab=i.max?cc([i]):ck([i]);enF=false;
const bs=base(i,t),ds=DSC[i.id]||(QES.find(q=>t.startsWith(q[0]))||[])[1],ci=/^(Cap|Se pierde|Antes)/.test(t)?[]:citas(i);
return `<p><button id="volver">Volver</button></p><h2>${esc(i.n)}</h2><p><span class="tag o" style="margin:0">${esc(t)}</span>${i.miss?'<span class="tag">Se pierde</span>':''}</p>${oculto(i.id)&&esMis(i.id)?'':foto(i)}${cab}${cajaSpo(i)}
${ds?`<section><h3>${/^Consejo: /.test(ds)?'Consejo':'Qué es'}</h3><p>${esc(ds.replace(/^Consejo: ./,m=>m.slice(-1).toUpperCase()))}</p></section>`:''}${bs?`<section><h3>Modelo de serie</h3>${foto(bs,bs.n+', modelo de serie')}<p>${esc((DSC[bs.id]||'').replace(/ Se ha visto en .*/,''))}</p><p><a class="bt" href="#ficha-${bs.id}">${esc(bs.n)}</a></p></section>`:''}${vda(i.id)}
${PAS[i.id]&&!(oculto(i.id)&&esMis(i.id))?`<section><h3>Paso a paso</h3><ol class="fp">${PAS[i.id].map(p=>`<li>${esc(p)}</li>`).join('')}</ol></section>`:''}
${imgs(i).length?`<p><button data-img="${i.id}">Ver imagen</button></p>`:''}
<p id="fmap" hidden><a class="bt" href="#mapa" data-mp="${i.id}">Ver en el mapa</a></p><section id="fnota" hidden><h3>Más detalles</h3><p></p></section>
${co?`<section><h3>Cómo se hace</h3><p>${esc(co[2])}</p></section>`:''}
${z.length?`<section><h3>Zona</h3><p>${z.map(z=>`<a href="#zona-${z.id}">${esc(z.n)}</a>`).join(' · ')}</p></section>`:''}
${ci.length?`<section><h3>Misión relacionada</h3><ul class="l">${ci.map(m=>`<li><div class="x"><b>${esc(m.n)}</b><small>${esc(IDX[m.id]?.[1]||'')}</small></div><a href="#ficha-${m.id}">Ficha</a></li>`).join('')}</ul></section>`:''}
${rel.length?`<section><h3>También en esta parte</h3><ul class="l">${rel.map(([j,s])=>`<li><div class="x"><b>${esc(j.n)}</b><small>${esc(s)}</small></div><a href="#ficha-${j.id}">Ficha</a></li>`).join('')}</ul></section>`:''}
${f?`<section class="pdt"><b>Ficha incompleta.</b> ${f}</section>`:''}
<div class="row">${n>0?`<a class="bt" href="#ficha-${a[n-1].id}">Anterior: ${esc(a[n-1].n)}</a>`:''}${n<a.length-1?`<a class="bt" href="#ficha-${a[n+1].id}">Siguiente: ${esc(a[n+1].n)}</a>`:''}</div>
${u&&u.startsWith('http')?`<p class="src">Fuente, solo por si quieres contrastar: ${link(u,/3djuegos/.test(u)?'3DJuegos':/vidaextra/.test(u)?'Vidaextra':/vandal/.test(u)?'Vandal':'web original')}. No hace falta para completar la guía.</p>`:''}`}];
VI.finales=['Finales',()=>{const b=a=>`<ul class="l">${L(a).map(([n,d])=>`<li><div class="x"><b>${esc(n)}</b><small>${esc(d)}</small></div></li>`).join('')}</ul>`;return `<h2>Finales</h2><p>Hay más de una docena, contando las escenas de los créditos. Esta página tiene spoilers.</p>
${gru('El mejor final',5,b(`Perfil Profesional o Reincidente|En los dos. Evita el trato con Méndez y que os disparen en el puente
Relación Al rojo vivo o Locos de amor|Al terminar el juego se queda fija: ya no se puede subir
2.000.000 $ en el ahorro familiar|Sin ellos, el final es parecido, pero algo peor
Disparar a Méndez|En «Custodia preventiva»
Escapar a nado|En la última decisión de «El final del camino»`))}
${gru('Qué decide el final',3,b(`La relación|Al rojo vivo y Locos de amor abren los buenos. Cómplices y En la cuerda floja, los demás
El perfil criminal|Violento, Psicópata e Irremediable empeoran el resultado
El dinero|Los 2.000.000 $ cambian la escena posterior`))}
${gru('Si no disparas a Méndez',3,b(`Cuándo se puede elegir|Solo si Jason es Violento, Psicópata o Irremediable. Con mejor perfil, Méndez muere igual
Qué pasa|El juego acaba antes, al huir del ático. No llegáis al coche
Resultados|Según relación y dinero: muere uno, mueren los dos, sobreviven juntos o separados, y pueden acabar libres o detenidos`))}
${gru('Si disparas a Méndez',2,b(`Qué pasa|Sigue la huida en coche y llegas a la última decisión
Resultados|Según relación y perfil: puede morir uno o los dos, o quedar uno preso. La escena final cambia con los 2.000.000 $`))}
${gru('Cómo verlos todos',3,b(`Guarda a mano antes de pagar a Abe|En una ranura aparte, y sin haber llegado aún a 2.000.000 $
Después de los créditos|Vuelves a justo antes de «Custodia preventiva». El perfil puede cambiar; la relación, no
Escena tras los créditos|Hay una: no los saltes`))}<p class="src">Fuente: ${link(V+'finales','Vandal')}</p>`}];
const find=q=>{const w=nz(q).split(/\s+/).filter(Boolean),ok=s=>w.every(x=>nz(s).includes(x)),R=document.getElementById('res');

const a=ALL.filter(([i,t])=>ok(i.n+' '+(i.d||'')+' '+(i.k||[]).join(' ')+' '+t)),c=CNT.filter(([i,t])=>ok(i.n+' '+(i.d||'')+' '+t)),k=COD.filter(([n])=>ok(n+' codigo')),e=[...SRV.flatMap((s,j)=>s.a.map((x,k)=>[x.n===x.z?s.t+': '+x.z:x.n,s.t+', '+x.z+'. '+x.d,'servicios--'+j+'-'+k])),...PER.flatMap((p,j)=>p[1].map(([n,d],k)=>[n,'Personaje. '+d,'personajes--'+j+'-'+k])),...COM.map((v,j)=>[v.n,'Compra '+(v.c?'coches':v.g.drogas?'lo robado':v.g.caza!=null?'animales':'tesoros')+(v.z?' en '+v.z:''),'vender--'+j]),...FAL.map((f,j)=>[f[1],'Fallo del juego: '+f[2],'fallos--'+j])].filter(x=>ok(x[0]+' '+x[1]));
R.innerHTML=a.length+c.length+k.length+e.length?`<p>${a.length+c.length+k.length+e.length} resultados</p><ul class="l">${k.map(([n,x])=>`<li><div class="x"><b>${esc(n)}</b></div><span class="k" style="letter-spacing:1px">${esc(x)}</span></li>`).join('')}${a.map(([i,t])=>li(i,`<span class="tag o">${t}</span>`)).join('')}${c.map(([i])=>cli(i)).join('')}${e.map(([n,d,u])=>`<li><div class="x"><b>${esc(n)}</b><small>${esc(d)}</small></div><a href="#${u}">Abrir</a></li>`).join('')}</ul>`:'<p>No hay resultados. Prueba con otra palabra o con menos letras.</p>'};
