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
Caza de Bret|misiones-de-bret-vogel|Se abre tras «Cazado por veteranos», capítulo 2. Usa el arma indicada y mata de un solo disparo. Son 15 encargos, pero solo se han publicado los 6 primeros.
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
Flamencos|flamencos-con-cocaina|Es un flamenco de jardín: rómpelo. Con 50 desbloqueas un truco y con 100 cumples el 100 %.
Colección|relojes-de-lujo|Todavía no se ha publicado dónde están.`);
const IDX={},ORD={};
[...ALL,...CNT].forEach(([i,t])=>{if(IDX[i.id])return;t=String(t);IDX[i.id]=[i,t];(ORD[t]=ORD[t]||[]).push(i)});
const pag=u=>(u||'').split('#')[0];
/* qué le falta a cada ficha: '' si está completa */
const falta=(i,t)=>/sin documentar|sin publicar/i.test(i.n)?'Todavía no se ha publicado dónde está.':/^Falta el sitio/.test(i.d||'')?'Falta añadir dónde está.':/Falta el código/.test(i.d||'')?'Falta el código de la caja fuerte.':PAS[i.id]?'':/^Capítulo/.test(t)?'Faltan los pasos. De momento tienes los datos y consejos importantes.':/^Secundaria|^Huevo|^Caza/.test(t)?'Faltan los pasos completos.':!i.d&&!/^(Vehículo|Desafío)/.test(t)?'Falta el detalle.':/^(WAiNK|Submarino|Reloj|Estilo|Tatuaje|Revista|Meditación|Arma única|Vehículo único|Garaje)/.test(t)&&ZS.some(z=>nz(z.n)===nz(i.d||'').replace(/\.$/,''))?'Solo tienes la zona. Falta el punto exacto.':'';
let ficha=null;
VI.ficha=['Ficha',()=>{const [i,t]=ficha,a=ORD[t],n=a.indexOf(i),co=COMO.find(c=>t.startsWith(c[0])),z=ZS.filter(z=>z.i.some(x=>x[0].id===i.id)),f=falta(i,t),
u=i.u||(co&&co[1]?V+co[1]:''),rel=i.u?Object.values(IDX).filter(([j,s])=>j!==i&&/^(Cap|Se pierde|Antes|Secund)/.test(s)&&pag(j.u)===pag(i.u)):[];
enF=true;const cab=i.max?cc([i]):ck([i]);enF=false;
const d=[i.d,...(i.k||[])].filter(Boolean);
return `<p><button id="volver">Volver</button></p><h2>${esc(i.n)}</h2><p><span class="tag o" style="margin:0">${esc(t)}</span>${i.miss?'<span class="tag">Se pierde</span>':''}</p>${cab}
${PAS[i.id]?`<section><h3>Paso a paso</h3><ol class="fp">${PAS[i.id].map(p=>`<li>${esc(p)}</li>`).join('')}</ol></section>`:''}
${imgs(i).length?`<p><button data-img="${i.id}">Ver imagen</button></p>`:''}
<p id="fmap" hidden><a class="bt" href="#mapa" data-mp="${i.id}">Ver en el mapa</a></p>
${co?`<section><h3>Cómo se hace</h3><p>${esc(co[2])}</p></section>`:''}
${z.length?`<section><h3>Zona</h3><p>${z.map(z=>`<a href="#zona-${z.id}">${esc(z.n)}</a>`).join(' · ')}</p></section>`:''}
${rel.length?`<section><h3>También en esta parte</h3><ul class="l">${rel.map(([j,s])=>`<li><div class="x"><b>${esc(j.n)}</b><small>${esc(s)}</small></div><a href="#ficha-${j.id}">Ficha</a></li>`).join('')}</ul></section>`:''}
${f?`<section class="pdt"><b>Ficha incompleta.</b> ${f}</section>`:''}
<div class="row">${n>0?`<a class="bt" href="#ficha-${a[n-1].id}">Anterior: ${esc(a[n-1].n)}</a>`:''}${n<a.length-1?`<a class="bt" href="#ficha-${a[n+1].id}">Siguiente: ${esc(a[n+1].n)}</a>`:''}</div>
${u&&u.startsWith('http')?`<p class="src">Fuente, solo por si quieres contrastar: ${link(u,/3djuegos/.test(u)?'3DJuegos':/vidaextra/.test(u)?'Vidaextra':/vandal/.test(u)?'Vandal':'web original')}. No hace falta para completar la guía.</p>`:''}`}];
VI.finales=['Finales',()=>{const b=a=>`<ul class="l">${L(a).map(([n,d])=>`<li><div class="x"><b>${esc(n)}</b><small>${esc(d)}</small></div></li>`).join('')}</ul>`;return `<h2>Finales</h2><p>Hay más de una docena, contando las escenas de los créditos. Esta página tiene spoilers.</p>
<section><h3>El mejor final</h3>${b(`Perfil Profesional o Reincidente|En los dos. Evita el trato con Méndez y que os disparen en el puente
Relación Al rojo vivo o Locos de amor|Al terminar el juego se queda fija: ya no se puede subir
2.000.000 $ en el ahorro familiar|Sin ellos, el final es parecido, pero algo peor
Disparar a Méndez|En «Custodia preventiva»
Escapar a nado|En la última decisión de «El final del camino»`)}</section>
<section><h3>Qué decide el final</h3>${b(`La relación|Al rojo vivo y Locos de amor abren los buenos. Cómplices y En la cuerda floja, los demás
El perfil criminal|Violento, Psicópata e Irremediable empeoran el resultado
El dinero|Los 2.000.000 $ cambian la escena posterior`)}</section>
<section><h3>Si no disparas a Méndez</h3>${b(`Cuándo se puede elegir|Solo si Jason es Violento, Psicópata o Irremediable. Con mejor perfil, Méndez muere igual
Qué pasa|El juego acaba antes, al huir del ático. No llegáis al coche
Resultados|Según relación y dinero: muere uno, mueren los dos, sobreviven juntos o separados, y pueden acabar libres o detenidos`)}</section>
<section><h3>Si disparas a Méndez</h3>${b(`Qué pasa|Sigue la huida en coche y llegas a la última decisión
Resultados|Según relación y perfil: puede morir uno o los dos, o quedar uno preso. La escena final cambia con los 2.000.000 $`)}</section>
<section><h3>Cómo verlos todos</h3>${b(`Guarda a mano antes de pagar a Abe|En una ranura aparte, y sin haber llegado aún a 2.000.000 $
Después de los créditos|Vuelves a justo antes de «Custodia preventiva». El perfil puede cambiar; la relación, no
Escena tras los créditos|Hay una: no los saltes`)}</section><p class="src">Fuente: ${link(V+'finales','Vandal')}</p>`}];
VI.estado=['Estado de las fichas',()=>{const G={};Object.values(IDX).forEach(([i,t])=>{const k=/^Capítulo/.test(t)?'Misiones de historia':/^Secundaria/.test(t)?'Secundarias':/^(Se pierde|Antes)/.test(t)?'Avisos de cada capítulo':/^(Saltos|Vuelos)/.test(t)?'Acrobacias':t.replace(/,.*/,'');(G[k]=G[k]||[0,[]])[0]++;if(falta(i,t))G[k][1].push([i,t])});
const T=Object.values(IDX).length,F=Object.values(G).reduce((s,g)=>s+g[1].length,0);
return `<h2>Estado de las fichas</h2><p>Cada elemento tiene su ficha dentro de la app. Aquí ves cuáles están incompletas.</p><div class="big">${nf(T-F)} de ${nf(T)}</div>${bar(T-F,T)}
${Object.entries(G).filter(g=>g[1][1].length).sort((a,b)=>b[1][1].length-a[1][1].length).map(([k,[n,x]])=>`<details><summary>${esc(k)}<span>faltan ${nf(x.length)} de ${nf(n)}</span></summary><ul class="l">${x.map(([i,t])=>`<li><div class="x"><b>${esc(i.n)}</b><small>${esc(t)}</small></div><a href="#ficha-${i.id}">Ficha</a></li>`).join('')}</ul></details>`).join('')}
<section><h3>Completas</h3><p>${Object.entries(G).filter(g=>!g[1][1].length).map(([k,[n]])=>esc(k)+' ('+nf(n)+')').join(' · ')}</p></section>`}];
const find=q=>{const w=nz(q).split(/\s+/).filter(Boolean),ok=s=>w.every(x=>nz(s).includes(x)),R=document.getElementById('res');

const a=ALL.filter(([i,t])=>ok(i.n+' '+(i.d||'')+' '+(i.k||[]).join(' ')+' '+t)),c=CNT.filter(([i,t])=>ok(i.n+' '+(i.d||'')+' '+t)),k=COD.filter(([n])=>ok(n+' codigo')),e=[...SRV.flatMap(s=>s.a.map(x=>[x.n===x.z?s.t+': '+x.z:x.n,s.t+', '+x.z+'. '+x.d,'servicios'])),...PER.flatMap(p=>p[1].map(([n,d])=>[n,'Personaje. '+d,'personajes'])),...VEN.map(v=>[v[0],'Compra lo robado en '+v[1],'vender']),...FAL.map(f=>[f[1],'Fallo del juego: '+f[2],'fallos'])].filter(x=>ok(x[0]+' '+x[1]));
R.innerHTML=a.length+c.length+k.length+e.length?`<p>${a.length+c.length+k.length+e.length} resultados</p><ul class="l">${k.map(([n,x])=>`<li><div class="x"><b>${esc(n)}</b></div><span class="k" style="letter-spacing:1px">${esc(x)}</span></li>`).join('')}${a.map(([i,t])=>li(i,`<span class="tag o">${t}</span>`)).join('')}${c.map(([i])=>cli(i)).join('')}${e.map(([n,d,u])=>`<li><div class="x"><b>${esc(n)}</b><small>${esc(d)}</small></div><a href="#${u}">Abrir</a></li>`).join('')}</ul>`:'<p>No hay resultados. Prueba con otra palabra o con menos letras.</p>'};
