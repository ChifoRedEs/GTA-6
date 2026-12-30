/* Vender lo robado: eliges qué llevas y salen los compradores ordenados por lo que pagan */
/* lo que se vende: id, nombre, requisito del 100 % que suma y consejo */
const GEN=[['drogas','Drogas','req-narcoticos-vendidos','Los narcóticos de operaciones y laboratorios. El comprador se queda con la bolsa entera.'],
['joyas','Joyas','req-joyas-vendidas','El botín de joyerías y casas de empeño. Los trabajos de Yasmani las dejan a tiro.'],
['billetes','Billetes marcados','req-billetes-marcados-vendidos','Salen de bancos, préstamos rápidos y furgones. Lleva el inhibidor de tinta o perderán valor.'],
['coches','Coches','req-vehiculos-vendidos','Lo que importa es el localizador: escanea el coche con WAiNK antes de llevártelo. El escaneo también dice cuánto vale.'],
['tesoros','Tesoros y cromos','','Doblones, meteoritos y cromos repetidos. No suman en las ventas del 100 %.'],
['caza','Caza','','Los animales que cazas. No suman en las ventas del 100 %.']];
const NIV={Alto:[4,1],Medio:[3,.7],Bajo:[2,.3],'Muy bajo':[1,0]};
/* compradores: los cinco primeros conservan el orden de siempre, del que dependen los enlaces #vender--N.
 ab: [misión que lo abre, capítulo desde el que ya está seguro] · ci: misión tras la que se va */
const COM=[
{n:'Tyrone',per:'Tyrone Russo',z:'La Perle',p:'m-fence-012',ab:['m3-ven-gatito-gatito',4],g:{drogas:'Alto',joyas:'Medio',billetes:'Medio'},t:['Lleva también a Lucía una vez a verlo: hasta entonces ella no puede venderle','Puede mandar a alguien a recogerlo a tu garaje, a cambio de una parte']},
{n:'Yasmani',per:'Yasmani Cabrera',z:'Little Cuba',p:'m-fence-013',ab:['m3-intimando-con-boobie',4],g:{drogas:'Medio',joyas:'Alto',billetes:'Alto'},t:['Está en su tienda de vapeadores. Pasa por allí al menos una vez con cada protagonista','También recoge en tu garaje, a cambio de una parte']},
{n:'Dunk',per:'Dunk Porter',z:'Port Gellhorn',p:'m-fence-008',ab:['m2-donde-las-dunk-las-toman',3],g:{drogas:'Bajo',joyas:'Bajo',billetes:'Muy bajo'},t:['Está en su caravana. Desaparece un tiempo durante la historia y luego vuelve']},
{n:'Donnie',per:'Donnie Carter',z:'Cayo Lento',p:'m-fence-006',ab:['',1],ci:['m1-terreno-pantanoso',2],g:{drogas:'Bajo',joyas:'Muy bajo',billetes:'Muy bajo'},t:['Solo en el capítulo 1. Se va con «Terreno pantanoso»']},
{n:'Brian',per:'Brian Heder',z:'Cayo Lento',p:'m-fence-005',ab:['m1-costes-de-laboratorio',2],ci:['',2],g:{drogas:'Muy bajo',joyas:'Muy bajo',billetes:'Muy bajo'},t:['Está en su trastero. Solo en el capítulo 1']},
{n:'Moses',per:'Moses Watkins',z:'Port Gellhorn',p:'m-fence-007',ab:['m2-moses',3],c:{sin:[1,'De 1.000 a 3.000 $']},t:['Solo coches sin localizador, y no de sus vecinos: róbalos lejos de allí','Tras cada venta tarda en aceptar otro. También repara, pinta y registra coches a tu nombre','Tras «Vehículo de diario» te pide seis coches por mensaje. Con todos, te regala su Sultan']},
{n:"Pay 'n' Spray",z:'',p:'',ab:['m3-bienvenidos-a-vice-city',4],c:{sin:[2,'De 2.500 a 4.000 $'],normal:[2,'De 2.500 a 4.000 $'],avanzado:[1,'Según el coche']},t:['Hasta 3 coches robados cada 24 horas del juego','También puedes vender desde aquí los coches que tienes guardados en el garaje']},
{n:'Randy',per:'Randy Kozlov',z:'Balsero',p:'m-fence-009',ab:['m3-clonando-llaves-haciendome-de-oro',4],c:{normal:[1,'Solo coches caros'],avanzado:[3,'30.000 $ o más los de su lista']},t:['Quiere coches caros con localizador avanzado, y al principio solo los de su lista de deseos','En perfecto estado, hasta 10.000 $ más','Conduce rápido y sin parar: el localizador avisa a la policía. Se apaga al acercarte a su local']},
{n:'Kenton',per:'Kenton Rees',z:'Cayo Lento',p:'m-fence-014',ab:['m1-island-dreams',2],g:{tesoros:''},t:['Compra lo que sacas del fondo del mar: doblones y tesoros de pecios. Los 10 primeros doblones, a 200 $ cada uno']},
{n:'Casas de empeño',z:'',p:'',ab:['',1],g:{tesoros:''},t:['Compran cromos, doblones y meteoritos','Son también sitios que atracar: vende antes de dar el golpe']},
{n:'Bret Vogel',per:'Bret Vogel',z:'Monte Kalaga',p:'m-fence-010',ab:['',1],g:{caza:''},t:['Compra algunos animales en Killtelligence Provisions','Tras su primera misión de caza te da el rifle SM-69 Killtelligence']}];
/* sitios con varios locales: punto del mapa, nombre, x, y */
const SPR=`Southwind|311|708
Cayo Lento|435|701
Watson Bay|356|620
Grassrivers|315|533
Hamlet|420|620
Salton|463|563
Vice-Dale Oeste|381|520
Centro|492|520
Balsero|455|501
La Perle|477|474
Stockyard|498|457
Isla Waxman|516|503
Ocean Beach|569|483
Washington Beach|559|445
Waning Sands|522|395
Port Gellhorn|306|390
Ambrosía|428|387
Grayson|332|305
Millport|478|308`.split('\n').map((l,k)=>{const [n,x,y]=l.split('|');return ['m-pay-n-spray-'+String(k+1).padStart(3,'0'),n,+x,+y]});
const EMX=EMP.map((i,k)=>{const [n,x,y]=[['002',360,619],['004',432,625],['005',457,581],['006',460,577],['009',467,531],['014',475,505],['017',475,490],['018',476,477],['019',488,484],['020',491,476],['021',493,460],['027',568,480],['033',311,416],['034',313,392],['035',425,369]][k];return ['m-smash-n-grab-'+n,i.n+', '+i.d.split('.')[0],x,y]});
/* qué llevas, localizador del coche y valor del botín */
let VDR={g:'drogas',c:'sin',v:10000};try{const o=JSON.parse(localStorage.getItem('guia-gta6-vender'));if(o)VDR={g:GEN.some(x=>x[0]===o.g)?o.g:'drogas',c:['sin','normal','avanzado'].includes(o.c)?o.c:'sin',v:o.v>0?+o.v:10000}}catch{}
const gvdr=()=>{try{localStorage.setItem('guia-gta6-vender',JSON.stringify(VDR))}catch{}};
/* 1: compra ya · 0: más adelante · -1: ya no está */
const venAbre=c=>{const n=curCap()+1,[m,k]=c.ab,[f,h]=c.ci||[];if(c.ci&&(f&&on(f)||n>=h))return -1;return !m||on(m)||n>=k?1:0};
const compra=c=>VDR.g==='coches'?!!c.c?.[VDR.c]:!!c.g&&VDR.g in c.g;
const nota=c=>VDR.g==='coches'?c.c[VDR.c][0]:(NIV[c.g[VDR.g]]||[0])[0];
/* el localizador avanzado solo se abre del todo tras robar el Mamba */
const mamba=c=>c.n==="Pay 'n' Spray"&&VDR.g==='coches'&&VDR.c==='avanzado'&&!on('s4-dale-mamba');
const estado=c=>mamba(c)&&venAbre(c)>=0?0:venAbre(c);
const enlM=c=>{const m=mamba(c)?'s4-dale-mamba':c.ab[0];return `<a href="#ficha-${m}">«${esc(IDX[m][0].n)}»</a>`};
const dinero=v=>nf(Math.round(v/50)*50)+' $';
const pagaria=c=>{const q=NIV[c.g[VDR.g]];return q[1]?'Unos '+dinero(VDR.v*q[1]):'Menos de '+dinero(VDR.v*.3)};
const cerquita=a=>{const n=CAPS[curCap()].m.find(m=>!on(m.id)),z=zcop(n),p=ZXY[z];return [z,p?[...a].sort((q,r)=>Math.hypot(q[2]-p[0],q[3]-p[1])-Math.hypot(r[2]-p[0],r[3]-p[1])):a]};
const locales=a=>{const [z,o]=cerquita(a),f=([id,n])=>`<li><div class="x"><b>${esc(n)}</b></div><a href="#mapa" data-mpo="${id}">Mapa</a></li>`;return `<div class="zon"><label for="copz">Cerca de</label><select id="copz"><option value="">${esc(COP.z?'Mi misión':z+' (tu misión)')}</option>${ZON.map(([co,t])=>`<optgroup label="${esc(co)}">${L(t).filter(([x])=>ZXY[x]).map(([x])=>`<option${COP.z===x?' selected':''}>${esc(x)}</option>`).join('')}</optgroup>`).join('')}</select></div><ul class="l">${o.slice(0,3).map(f).join('')}</ul><details class="masd"><summary>Ver los otros ${o.length-3}</summary><ul class="l">${o.slice(3).map(f).join('')}</ul></details>`};
const persona=n=>{for(const [j,p] of PER.entries()){const k=p[1].findIndex(x=>x[0]===n);if(k>=0)return `personajes--${j}-${k}`}};
const ficom=(c,pri)=>{const e=estado(c),j=COM.indexOf(c),q=c.g&&c.g[VDR.g],b=q?NIV[q][0]:0,z=c.z&&zid(c.z),pe=c.per&&persona(c.per);
return `<li class="vco${pri?' top':''}${e<1?' no':''}" id="ir-${j}">${pri?'<p class="vtp">Tu mejor opción ahora</p>':''}<div class="vca">${c.per?cara('per-'+slug(c.per),c.per):''}<div><h3>${esc(c.n)}</h3><p>${z?`<a href="#zona-${z.id}">${esc(c.z)}</a>`:c.n==='Casas de empeño'?EMX.length+' en el mapa':SPR.length+' en el mapa'}</p></div></div>
${q?`<div class="vni" role="img" aria-label="Paga ${q.toLowerCase()}">${[1,2,3,4].map(k=>`<i${k<=b?' class="s"':''}></i>`).join('')}</div><p class="vpr"><b data-est="${j}">${pagaria(c)}</b> Paga ${q.toLowerCase()}</p>`:VDR.g==='coches'?`<p class="vpr"><b>${esc(c.c[VDR.c][1])}</b></p>`:''}
${e===1?'':`<p class="ves">${e<0?'Ya no compra: se fue al avanzar la historia':'Se abre con '+enlM(c)}</p>`}
<ul class="pun">${c.t.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${c.p||c.per?`<div class="acc">${c.p&&e>=0?`<a class="bt${pri?' pri':''}" href="#mapa" data-mpo="${c.p}">Ver en el mapa</a>`:''}${pe?`<a class="bt" href="#${pe}">Quién es</a>`:''}</div>`:locales(c.n==='Casas de empeño'?EMX:SPR)}</li>`};
/* de dónde sale cada cosa: nombre, detalle, enlace, hechos, total */
const ORI={drogas:()=>[['Operaciones ilegales','Escondites y narcopisos de bandas','atracos/operaciones-ilegales',has(OPS),OPS.length],['Laboratorios de Tyrone','Los que te encarga cerrar','atracos/laboratorios-de-tyrone',has(LAB),LAB.length],['Soplos de Dunk','Sitios con droga en Kelly, con icono de pastilla','ficha-s2-soplos-sobre-atracos-de-dunk'],['Flamencos con cocaína','Los de pico blanco','grupo-flamencos',sum(FLA),125]],
joyas:()=>[['Joyerías','De 1.000 a 25.000 $ cada una','atracos/joyerias-y-casas-de-empeno',has(JOY),JOY.length],['Casas de empeño','De 1.000 a 12.000 $ cada una','atracos/joyerias-y-casas-de-empeno',has(EMP),EMP.length],['Trabajos de joyerías de Yasmani','Capítulo 3, con los códigos','ficha-m3-trabajos-de-joyerias-de-yasmani']],
billetes:()=>[['Bancos','Los pequeños, desde el capítulo 4 con Yasmani','atracos/bancos-pequenos',has(BAN)+has(BAG),BAN.length+BAG.length],['Préstamos rápidos','Unos 12.000 $ por caja','atracos/prestamos-rapidos',has(PRS),PRS.length],['Furgón de seguridad','Unos 100.000 $ por cámara','ficha-s4-sigue-el-furgon-de-seguridad']],
coches:()=>[['Lista de deseos de Randy','Dónde sale cada coche','vehiculos/lista-de-deseos-de-randy',has(RAN),RAN.length],['Los seis coches de Moses','Yosemite 500, Futo, Hellion, Bandito, Vamos y Nightblade','ficha-s2-roba-vehiculos-para-moses'],['Vehículos especiales y garajes','No vendas los únicos: guárdalos','vehiculos']],
tesoros:()=>[['Tesoros de Kenton','Siete pecios con doblones','grupo-tesoros'],['Cromos','Vende solo los repetidos','grupo-cromos'],['Meteoritos','Cráteres con humo en colinas y campamentos','secretos/otros-secretos']],
caza:()=>[['Animales','Dónde vive cada uno','grupo-animales'],['Cacerías de Bret','Sus 15 encargos cuentan para el 100 %','secretos/lista-de-caza-de-bret',has(BRE),BRE.length]]};
VI.vender=['Vender lo robado',()=>{const ir=location.hash.match(/^#vender--(\d+)$/);if(ir&&COM[ir[1]]&&!compra(COM[ir[1]])){const c=COM[ir[1]];VDR.g=c.c?'coches':Object.keys(c.g)[0];if(c.c&&!c.c[VDR.c])VDR.c=Object.keys(c.c)[0]}
const G=GEN.find(x=>x[0]===VDR.g),a=COM.filter(compra).sort((p,q)=>(estado(q)===1)-(estado(p)===1)||estado(q)-estado(p)||nota(q)-nota(p)),m=a[0]&&estado(a[0])===1?a[0]:null,l=a.filter(c=>!estado(c)&&(!m||nota(c)>nota(m))).sort((p,q)=>nota(q)-nota(p))[0],rq=REQ.find(r=>r.id===G[2]),nv=c=>c.g&&NIV[c.g[VDR.g]];
return `<h2>Vender lo robado</h2><p>Elige qué llevas y verás quién lo paga mejor en el capítulo ${curCap()+1}, que es por donde vas.</p>
<div class="vge" role="group" aria-label="Qué quieres vender">${GEN.map(([k,t])=>`<button data-vg="${k}" aria-pressed="${k===VDR.g}">${t}</button>`).join('')}</div>
${VDR.g==='coches'?`<h3 class="vsu">¿Qué localizador lleva?</h3><div class="vge tr" role="group" aria-label="Localizador del coche">${[['sin','Ninguno'],['normal','Normal'],['avanzado','Avanzado']].map(([k,t])=>`<button data-vc="${k}" aria-pressed="${k===VDR.c}">${t}</button>`).join('')}</div>`:''}
<p>${G[3]}</p>
${a.some(nv)?`<div class="zon"><label for="vdv">Valor del botín, en $</label><input id="vdv" type="text" inputmode="numeric" autocomplete="off" value="${nf(VDR.v)}"></div>`:''}
${l?`<p class="pdt">${m?`Si puedes esperar, <b>${esc(l.n)}</b> paga más. Se abre con ${enlM(l)}.`:`Todavía no hay quien lo compre. <b>${esc(l.n)}</b> lo hará tras ${enlM(l)}.`}</p>`:''}
<ul class="vli">${a.map(c=>ficom(c,c===m)).join('')}</ul>${a.some(nv)?'<p class="src">El dinero es orientativo: sale de comparar lo que ofrecieron varios compradores por el mismo botín. La cifra exacta la ves en el juego antes de vender.</p>':''}
${rq?`<section><h2>Tus ventas</h2><p>Para el 100 % hace falta vender ${nf(rq.goal)} $ de esto.</p>${bar(val(rq),rq.goal)}<div class="zon"><label for="vds">He cobrado</label><input id="vds" type="text" inputmode="numeric" autocomplete="off" placeholder="4.500"><button data-vs="${rq.id}">Sumar</button></div><ul class="l">${cli(rq,rq.goal)}</ul><p><a href="#cien">Ver las cuatro ventas del 100 %</a></p></section>`:''}
<section><h2>De dónde sale</h2><ul class="l">${ORI[VDR.g]().map(([n,d,u,h,t])=>`<li><div class="x"><b>${esc(n)}</b><small>${esc(d)}${t?`. Llevas ${nf(h)} de ${nf(t)}`:''}</small></div><a href="#${u}">Abrir</a></li>`).join('')}</ul></section>
${VDR.g==='coches'?gru('Cómo se vende un coche',5,cons([['Escanéalo con WAiNK','Verás el localizador y su valor'],['Repáralo antes','Los golpes bajan el precio. Vale una gasolinera o un Pay \'n\' Spray'],['Llévalo al comprador','En el mapa del juego, al pasar por encima ves si lo quiere'],['Solo coches y motos','Barcos y aeronaves no se venden'],['Si te lo quieres quedar','Regístralo a tu nombre en lugar de venderlo']])):/^(drogas|joyas|billetes)$/.test(VDR.g)?gru('Cómo se vende',7,cons([['Deja la bolsa en el contenedor del comprador','Sale en el mapa con un icono verde. Al pasar por encima ves cuánto paga'],['Se vende la bolsa entera','Si llevas de todo, ve al que pague mejor lo que más abunda'],['Al principio cobras por el buzón','El dinero llega al de casa de Jason. Más adelante, por transferencia'],['Desde que conoces a Yasmani','Puedes dejar el botín en un garaje tuyo y elegir comprador'],['Con tu pareja','Mete la bolsa en el maletero y pídele que la venda. No siempre sale la opción'],['Billetes marcados','Lleva el inhibidor de tinta o perderán valor'],['Antes del capítulo 3','Nadie paga bien: vende solo lo que necesites']])):''}
<p class="src">Fuentes: ${link('https://www.powerpyx.com/gta-6-all-fence-locations-how-to-fence-stolen-goods/','PowerPyx')}, ${link('https://allthings.how/gta-6-fences/','AllThings.how')} y ${link('https://timesaver.gg/blog/gta-6-how-to-sell-cars','Timesaver')}</p>`}];
const cifra=e=>+e.value.replace(/\D/g,'')||0;
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||cur!=='vender')return;const d=b.dataset;
if(d.vg||d.vc){if(d.vg)VDR.g=d.vg;else VDR.c=d.vc;gvdr();if(/--/.test(location.hash))history.replaceState(history.state,'','#vender');const y=scrollY;draw();scrollTo(0,y);document.querySelector(d.vg?`[data-vg="${d.vg}"]`:`[data-vc="${d.vc}"]`)?.focus({preventScroll:true})}
else if(d.vs){const v=cifra($('vds'));if(!v){$('vds').focus();return}const r=REQ.find(r=>r.id===d.vs),n=Math.min(r.max,get(r.id)+v);if(n===get(r.id)){avisa('Ese requisito ya está completo');return}cambiar([[r.id,n]],'Sumados '+nf(n-get(r.id))+' $. Llevas '+nf(n)+' $')}});
document.addEventListener('input',e=>{if(e.target.id!=='vdv')return;VDR.v=cifra(e.target)||0;document.querySelectorAll('[data-est]').forEach(b=>b.textContent=VDR.v?pagaria(COM[b.dataset.est]):'')});
document.addEventListener('change',e=>{if(e.target.id==='vdv'){if(!VDR.v)VDR.v=10000;e.target.value=nf(VDR.v);gvdr();document.querySelectorAll('[data-est]').forEach(b=>b.textContent=pagaria(COM[b.dataset.est]))}});
