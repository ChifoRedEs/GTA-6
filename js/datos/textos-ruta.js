/* Ruta sin textos repetidos: dónde se cuenta cada dato de una misión.
 Un signo por dato, en su orden: «=» se enseña aparte, «>n» ya lo cuenta el paso n (ese paso lleva la etiqueta) y «-» ya está en los pasos o en otra ficha */
const KRU=Object.fromEntries(`m1-prologo =
m1-dia-de-pesca >5 >3 >9 >4 >8
m1-equipate >2 >3 >4
m1-es-solo-un-rasguno >3
m1-costes-de-laboratorio >3 >4 >2 -
m1-fontaneria >2 >5 >4
m1-atencion-no-deseada = =
m1-oye-arnold >6 >5
m1-island-dreams >5 =
m1-feng-shui >4
m1-de-vuelta-a-casa >3
m1-entrega-de-donnie >2 >6 >5
m1-buckme >5 = >2
m1-con-los-pies-en-la-tierra = -
m1-cielos-despejados >5 >6 >7
m1-libertad-por-un-dia >6 >7 >8
m1-terreno-pantanoso >8 =
m1-don-desaparecido >2 >6 >5 >7 >9
m1-trampa-para-turistas >2 >5
m1-hogar-dulce-hogar >1 >5 >2
m1-hora-del-alta >2 >8
m2-que-hay-en-la-bolsa >1 >5 = =
m2-viaje-de-chicas =
m2-moses =
m2-persiguiendo-ambulancias >3 >5 >4
m2-donde-las-dunk-las-toman >6 >6 >5
m2-desayuno-turbulento >3 -
m2-pausa-para-el-cafe = >1
m2-preparate-para-vice-city >1 - - - - - - -
m2-delicias-vespertinas =
m2-hora-de-salida >1 = =
m3-bienvenidos-a-vice-city >3 -
m3-a-eleccion-del-repartidor >3
m3-de-dudosa-procedencia =
m3-sabiduria-materna >4
m3-ven-gatito-gatito >3 >6 =
m3-intimando-con-boobie >4 =
m3-trabajos-de-joyerias-de-yasmani >3 >7 >11 >5 - -
m3-de-cena-con-los-heder >6 - >3
m3-servicio-de-vehiculos - >2 =
m3-primeras-impresiones >2 >3 >5 >1
m3-artista-principal >3 >5
m3-trafico-en-crosstown >8
m3-comprobacion-de-credito >2 - >5 =
m3-correr-o-morir >3 >4 >6 >7
m3-pillados >3 >2
m3-sinfrontera-national-bank -
m3-especialista-en-seguridad >3 >2 -
m3-clonando-llaves-haciendome-de-oro >3
m3-propiedad-de-la-empresa >1 >6
m3-palabra-de-seguridad >9 -
m3-cooties >4
m3-el-eslabon-perdido >4
m3-costes-explosivos >1 = >8
m3-fardo-a-fardo >4 - >9
m3-la-vivienda-en-leonida-sur >4
m3-el-golpe-del-cartel = = - -
m4-ocean-beach =
m4-otra-vida >2 >5
m4-coches-de-empresa >2 >4
m4-pesos-pesados >4 - >6
m4-juerga-de-cristal >6
m4-dispara-a-la-camara >6
m4-se-va-notando >3 =
m4-inyeccion-de-capital >1 >4
m4-la-hora-de-la-verdad >4
m4-trabajo-sucio >3
m4-aventuras-de-canguro >2 >3
m4-pruebas-dantescas >2 >5 >8 >7
m4-cosas-de-crios >2 >3 >8
m4-despliegue-ofensivo >3 >5 >7
m4-metodo-de-entrega >5 >4
m4-monitoreo >1 >3
m4-espiritu-de-equipo >3
m4-a-pedir-de-boca >3
m4-cabezas-de-cartel >4 >3 >8 >8
m4-robo-en-el-aivc >11 >4 >5 =
m4-ocaso >3 >7 >5
m4-empezar-de-cero >3 >6 >9
m5-pajaro-en-mano =
m5-demasiadas-libertades >3
m5-a-cara-de-perro >5 >6 >4
m5-yo-naci-en-vc >6 >4 >2
m5-operacion-bestia-gloriosa >6 >8
m5-abe-el-honesto >6 >3
m5-custodia-preventiva = = >5
m5-el-final-del-camino >9 =`.split('\n').map(l=>{const [i,...a]=l.split(' ');return [i,a]}));
const kpar=f=>{const p=f[0]==='!',[a,b]=f.slice(p?1:0).split('|');return {p,a,b}};
/* datos que se enseñan aparte. Con los pasos a la vista, solo los que no cuenta ningún paso */
const kvis=i=>(i.k||[]).map((f,n)=>({...kpar(f),n,w:KRU[i.id]?.[n]||'='})).filter(f=>f.w!=='-'&&(f.w==='='||!PAS[i.id]||esMis(i.id)&&oculto(i.id)));
/* pasos con su etiqueta: Código, Arma, Dinero… */
const pasT=(i,k)=>(i.k||[]).map((f,n)=>[kpar(f),KRU[i.id]?.[n]]).filter(x=>x[1]==='>'+k).filter((x,j,a)=>a.findIndex(y=>y[0].a===x[0].a)===j).map(([f])=>/^(Consejo|Perfil|Aviso|Clave|Efecto|Final|Dudoso)$/.test(f.a)&&!f.p?'':`<span class="pt${f.p?' p':''}">${f.a}${f.p?': se pierde':''}</span>`).join('');
const pasos=(id,c='')=>{const i=IDX[id]?.[0]||{id};return `<ol${c?` class="${c}"`:''}>${PAS[id].map((p,k)=>`<li>${pasT(i,k+1)}${esc(p)}</li>`).join('')}</ol>`};
