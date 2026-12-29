/* Spoilers: qué se oculta en la Ruta y en las fichas de misión, y cómo se enseña */
/* id de la misión → número de cada dato que cuenta la historia (empezando en 0), o «d» si es la descripción */
const SPO=Object.fromEntries(`m1-dia-de-pesca 0 1
m1-costes-de-laboratorio 2
m1-fontaneria 1 2
m1-oye-arnold 0 1
m1-entrega-de-donnie 1
m1-cielos-despejados 2
m1-don-desaparecido 2 3 4
m1-trampa-para-turistas 1
m1-hogar-dulce-hogar 1 2
m1-hora-del-alta 0 1
m2-que-hay-en-la-bolsa 0
m2-persiguiendo-ambulancias 0 1 2
m2-donde-las-dunk-las-toman 0 1 2
m2-desayuno-turbulento 0 1
m3-a-eleccion-del-repartidor 0
m3-ven-gatito-gatito 0 1
m3-servicio-de-vehiculos 1 2
m3-primeras-impresiones 1 2
m3-artista-principal 0 1
m3-trafico-en-crosstown 0
m3-pillados 0 1
m3-sinfrontera-national-bank 0
m3-especialista-en-seguridad 1
m3-propiedad-de-la-empresa 1
m3-el-eslabon-perdido 0
m3-costes-explosivos 1 2
m3-fardo-a-fardo 2
m3-la-vivienda-en-leonida-sur 0
m3-el-golpe-del-cartel 0 1 2 3
m4-coches-de-empresa 1
m4-pesos-pesados 0 1 2
m4-se-va-notando 0 1
m4-inyeccion-de-capital 1
m4-trabajo-sucio 0
m4-pruebas-dantescas 1 2 3
m4-cosas-de-crios 0 1 2
m4-despliegue-ofensivo 1
m4-metodo-de-entrega 0 1
m4-monitoreo 0 1
m4-espiritu-de-equipo 0
m4-a-pedir-de-boca 0
m4-cabezas-de-cartel 0 1 3
m4-robo-en-el-aivc 0 1 2 3
m4-ocaso 0 1 2
m4-empezar-de-cero 0 1 2
m5-a-cara-de-perro 2
m5-yo-naci-en-vc 0 1 2
m5-operacion-bestia-gloriosa 0 1
m5-abe-el-honesto 0
m5-custodia-preventiva 0 1 2
m5-el-final-del-camino 0
q1-puros-de-mandy d
q3-salva-las-tres-cajas-de-armas d
q4-lmg-6-de-francisco d
q4-pistola-de-dwnply d
q4-los-dos-556-de-raul d
p5-ten-2-000-000-en-el-ahorro-familiar d
s2-monomofetonomia-avanzada d
s2-persona-desaparecida d
s3-entre-hermanos d
s3-heroes-de-la-ciudad d
s4-mal-conductor d
s4-recoge-el-regalo-de-felipe d`.split('\n').map(l=>{const [i,...n]=l.split(' ');return [i,n]}));
let verSpo=false;try{verSpo=localStorage.getItem('guia-gta6-spoilers')==='1'}catch{}
const vistos=new Set;
/* ¿hay que tapar lo de esta misión? No, si se han pedido los spoilers, si ya está hecha o si se ha destapado */
const oculto=id=>!verSpo&&!vistos.has(id)&&!on(id);
const esMis=id=>/^[ms][1-5]-/.test(id);
const tapaD=i=>oculto(i.id)&&!!SPO[i.id]?.includes('d');
const nOcu=i=>oculto(i.id)?(SPO[i.id]||[]).length:0;
const btSpo=(id,t)=>`<button class="spo" data-spo="${id}">${t}</button>`;
const vso=i=>{const n=nOcu(i);return n?btSpo(i.id,tapaD(i)?'Ver el detalle (spoiler)':n===1?'Ver 1 dato oculto (spoiler)':`Ver ${n} datos ocultos (spoilers)`):''};
/* cuadro que sale en la ficha de una misión en lugar de lo que se tapa */
const cajaSpo=i=>{if(!oculto(i.id))return '';const a=[],n=nOcu(i);if(FOV[i.id]&&esMis(i.id))a.push('la foto');if(PAS[i.id]&&esMis(i.id))a.push('el paso a paso');if(n)a.push(tapaD(i)?'el detalle':n===1?'un dato':n+' datos');
return a.length?`<section class="pdt" style="margin-top:12px"><h3>Contenido oculto</h3><p>Aquí hay spoilers: ${a.length>1?a.slice(0,-1).join(', ')+' y '+a.at(-1):a[0]}.</p>${btSpo(i.id,'Ver el contenido oculto')}</section>`:''};
const togSpo=()=>`<button id="tspo" aria-pressed="${verSpo}">Mostrar spoilers</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-spo],#tspo');if(!b)return;e.preventDefault();
if(b.id==='tspo'){verSpo=!verSpo;if(!verSpo)vistos.clear();try{localStorage.setItem('guia-gta6-spoilers',verSpo?'1':'0')}catch{}}else vistos.add(b.dataset.spo);
if($('res').hidden)redraw();else find($('q').value);
(b.id==='tspo'?$('tspo'):$(b.dataset.spo))?.focus({preventScroll:true})});
