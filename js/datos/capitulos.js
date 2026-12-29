/* Copiloto: dónde se juega cada misión, sitio de cada zona y qué pasa al cambiar de capítulo */
/* zona de partida de cada capítulo; debajo, las misiones que se juegan en otra */
const CZ={1:'Cayo Lento',2:'Gellhorn',3:'Bayside',4:'Ocean Beach',5:'Ocean Beach'};
const MZ=Object.fromEntries(L(`m1-entrega-de-donnie|Hamlet
m1-con-los-pies-en-la-tierra|Cayo Lince
m1-cielos-despejados|Cayos Riquezas
m1-don-desaparecido|Cayo Corsario
m2-viaje-de-chicas|Port Gellhorn
m2-moses|Port Gellhorn
m2-desayuno-turbulento|Port Gellhorn
m2-delicias-vespertinas|Port Gellhorn
m3-bienvenidos-a-vice-city|Crosstown
m3-a-eleccion-del-repartidor|Crosstown
m3-de-dudosa-procedencia|Capri
m3-ven-gatito-gatito|Rockridge
m3-intimando-con-boobie|Crosstown
m3-trabajos-de-joyerias-de-yasmani|Ocean Beach
m3-primeras-impresiones|Isla Waxman
m3-artista-principal|Crosstown
m3-trafico-en-crosstown|Crosstown
m3-correr-o-morir|Crosstown
m3-clonando-llaves-haciendome-de-oro|Ocean Beach
m3-propiedad-de-la-empresa|Hamlet
m3-palabra-de-seguridad|Stockyard
m3-cooties|Crosstown
m3-costes-explosivos|Stockyard
m3-la-vivienda-en-leonida-sur|Hamlet
m3-el-golpe-del-cartel|Stockyard
m4-juerga-de-cristal|Aeropuerto de Vice City
m4-dispara-a-la-camara|Tequesta
m4-se-va-notando|Stockyard
m4-exceso-de-equipaje|Aeropuerto de Vice City
m4-la-hora-de-la-verdad|Isla Washington
m4-trabajo-sucio|Stockyard
m4-aventuras-de-canguro|Isla Starfish
m4-pruebas-dantescas|Crosstown
m4-metodo-de-entrega|Stockyard
m4-espiritu-de-equipo|Little Cuba
m4-a-pedir-de-boca|Aeropuerto de Vice City
m4-robo-en-el-aivc|Stockyard`));
/* misiones que empiezan solas, sin juego libre antes */
const SEG=new Set('m1-prologo m1-hogar-dulce-hogar m1-hora-del-alta m3-bienvenidos-a-vice-city m4-ocean-beach m4-empezar-de-cero m5-pajaro-en-mano m5-demasiadas-libertades m5-a-cara-de-perro m5-yo-naci-en-vc m5-operacion-bestia-gloriosa m5-el-final-del-camino'.split(' '));
/* centro de cada zona en el mapa: zona|x|y */
const ZXY=Object.fromEntries(L(`Bonanza|388|249
Moreau|393|278
Monte Kalaga|408|300
Grayson|339|298
Millport|484|309
Leonard Norte|447|326
Parque Richard Barebone|497|333
Cañón de Manifest|346|350
Isla Draper|283|356
Kelly Norte|389|346
Frogswater|383|382
Waning Sands|503|387
Port Gellhorn|306|380
Ambrosía|416|381
Gellhorn|313|444
Emerald Springs|385|431
Punta Wild Hog|278|411
La Perle|482|465
Washington Beach|570|455
Vice Beach|558|457
Ocean Beach|572|491
Bayside|499|483
Kelly Sur|328|477
Balsero|448|490
Crosstown|493|474
Vice-Dale Oeste|399|507
Aeropuerto de Vice City|436|529
Centro|495|515
Little Cuba|475|512
Mariana Norte|383|555
Puerto de Vice City|548|531
Tequesta|484|548
Salton|463|517
Isla Dalton|571|559
Southside|456|579
Bahía de Peacock|482|581
Vice-Dale Sur|451|597
Hamlet|421|611
Cayo Corsario|485|658
Grassrivers|388|640
Cayo Lento|437|700
Cayo Abismo|374|747
Cayos Riquezas|279|725
Tallaloko|470|293
Belville|473|423
Isla Washington|560|448
Pantano de Buckskin|393|470
Islas de Rialto|516|474
Capri|289|507
Isla Waxman|522|501
Cayo Lince|307|586
Watson Bay|359|620
Stockyard|500|457
Isla Starfish|531|500
Cayos Descalzos|391|682
Rockridge|471|487
Belpoint|263|528
Isla Little Hardin|533|328
Decor District|505|443
Cayo Gloriana|533|557
Cayo Catalán|512|567
Bancos de arena|220|433
Islas Featherstone|343|266
Cayos Pámpano|328|707
Lummox Suroeste|351|299
Bahía de Leónida|326|677`).map(([n,x,y])=>[n,[+x,+y]]));
/* cambio de capítulo. sen: cómo se reconoce; gua: cuándo guardar; cad: misiones seguidas; pie, con, vue: nombre|explicación; nota: dudas */
const TRA={
1:{sen:['Ya has hecho «Recalibración»','Kat y Mattia llaman: vuelve a haber trabajo de recogida','No queda otra misión principal en el mapa'],
gua:'Nada más acabar «Recalibración», antes de ir a por Lucía.',cad:'«Trampa para turistas», «Hogar, dulce hogar» y «Hora del alta»',
pie:`Efectivo y cuenta corriente|También lo guardado bajo el suelo del dormitorio
La casa de Cayo Lento|Con todo lo que tiene dentro
La camioneta de Jason y los coches robados|En este capítulo todavía no se pueden registrar
Brian y Donnie como compradores|Véndeles antes el botín. Donnie deja de comprar en «Terreno pantanoso»`,
con:`Ahorro familiar|Hasta 5.000 $
Armas compradas y únicas|Se recuperan en el armario de las armerías
Tatuajes, relación y decisiones|Siguen igual en el capítulo 2`,
vue:`Tesoros de Kenton|Te volverá a escribir
Pesca con Cal|En el capítulo 2 no está, pero vuelve
La consola de casa|Sus juegos vuelven en el capítulo 3
El collar de Lucía|Lo dejas en el motel y lo recuperas pagando a Linda`,
nota:'Las guías no se ponen de acuerdo sobre la ropa de Jason. Por si acaso, no gastes mucho en ella.'},
2:{sen:['Has terminado las demás misiones principales','Tienes 15.000 $ o más','Tu pareja te llama y el motel sale marcado en el mapa'],
gua:'Cuando salga la marca del motel, antes de tocar la puerta del baño de la habitación.',cad:'«Hora de salida» y «Bienvenidos a Vice City»',
pie:`El motel Starlet|Con sus cromos, sus libros y sus actividades`,
con:`Dinero|Efectivo, cuenta y ahorro familiar
Armas compradas y únicas|En el armario de las armerías
Coches registrados y garajes|Registra con Moses los que quieras guardar`,
vue:`El cromo de Vicki|También está en Southside
Port Gellhorn|Puedes volver, pero al principio del capítulo 3 te busca la policía`},
3:{sen:['Has hecho los preparativos del golpe','Raúl te cita para empezar'],
gua:'Antes de reunirte con Raúl. El golpe no se puede repetir de otra forma.',cad:'«El golpe del cártel». Al acabar puedes quedarte un rato por la ciudad; el capítulo 4 empieza al volver al apartamento',
pie:`El apartamento de Bayside|Con el portátil y sus dos libros
Carreras y encargos de Yago|Con ellos se van 9 carreras
Las acrobacias de Papa AudaCity|Si has empezado la cadena, termínala
Murales de 1010 y vallas de Peewees|Solo si no has abierto sus publicaciones en Snapmatic`,
con:`Dinero|Efectivo, cuenta y ahorro familiar
Armas y coches|Los tuyos siguen contigo`,
vue:`Las misiones de Dodos Rising|Tardan mucho en volver a salir`,
nota:'Algunas guías dicen que las secundarias ya abiertas se conservan. Como no coinciden, es mejor acabarlas antes.'},
4:{sen:['Has terminado «Robo en el AIVC»','Llaman del hotel y te piden que pases por recepción'],
gua:'Antes de acercarte a la recepción. Reserva alrededor de una hora: vienen siete misiones seguidas.',cad:'Desde «Ocaso» hasta «Operación Bestia Gloriosa», ya en el capítulo 5',
pie:`La suite del hotel|Y los servicios de Santino
El encargo de Shayna|Y lo que no hayas hecho de este capítulo
Coches sin registrar|Pueden desaparecer`,
con:`Coches registrados y garajes|Siguen siendo tuyos`,
vue:`Cuentas, armas y ropa|Se bloquean. Las recuperas al terminar «Operación Bestia Gloriosa»
Las cámaras de los bancos|Siguen disponibles más adelante`},
5:{sen:['Has pagado a Abe y te cita en su despacho','En la puerta puedes elegir si sigues o lo aplazas'],
gua:'Antes de pagar a Abe y otra vez antes de volver a su despacho. Usa dos ranuras.',cad:'«Custodia preventiva» y «El final del camino»',
pie:`Subir la relación de la pareja|Se queda para siempre en el nivel que tenga`,
con:`El dinero|No cambia durante el final
Todo lo que tengas a medias|Podrás seguir con ello después`,
vue:`El juego libre|Tras los créditos vuelves a justo antes de «Custodia preventiva»`}};
