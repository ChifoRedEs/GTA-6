/* Animales únicos, secretos y encuentros */
const ANI=mk('ani',`
Ciervo macho de Snapmatic|Costa al nordeste de Grayson, entre la carretera y el mar. SM-69. Hasta 11.250 $. Da el trofeo «Juego limpio»|animales-unicos-de-snapmatic
Karkinos|Enciende antes la luz y revisa el ordenador del puesto de Grassrivers. Luego, isla de la bahía de Wetman. SM-69, en su punto débil: míralo con concentración. Hasta 20.250 $|animales-unicos-de-snapmatic
Oso negro de Snapmatic|Hamlet: borde sur, arboleda con rocas. Tiene cicatrices y una cuerda al cuello. SM-69. Hasta 12.000 $|animales-unicos-de-snapmatic
Caimán de pantano de Snapmatic|Pantano de Buckskin: islas del interior, al sur del punto de meditación. Cubierto de algas. Ve en hidrodeslizador. SM-69. Hasta 13.750 $|animales-unicos-de-snapmatic
Jabalí de Snapmatic|Punta Wild Hog: barro junto al radar viejo. Va con una manada que embiste. SM-69. Hasta 18.250 $|animales-unicos-de-snapmatic
Caimán del campo de golf|Vice Beach: hoyo 4 de Leaf Links, junto al estanque. Ve temprano y con silenciador: la seguridad llama a la policía. Hasta 25.000 $|animales-unicos-de-snapmatic
Cocodrilo de Snapmatic|Grassrivers: isla al oeste del lago Cottonmouth, al sur de Hamlet. SM-69. Es el que más paga: hasta 28.250 $|animales-unicos-de-snapmatic
Pantera de Snapmatic|Belpoint. Sale con la parte 13 de Bret y ataca. Hasta 15.000 $|animales-unicos-de-snapmatic
Coyote de Snapmatic|Belville: granjas del norte. Sale con la parte 14 de Bret. Hasta 16.750 $|animales-unicos-de-snapmatic
Zorro blanco de Snapmatic|Emerald Springs: oeste, junto a dos estanques. Sale con la parte 15 de Bret. Hasta 18.250 $|animales-unicos-de-snapmatic
Pantera de banda|Islas Frampton: lado sudeste. Lleva un collar de cuentas. Sin pista de Bret y muy agresiva. SM-69. Hasta 13.000 $|animales-unicos-de-snapmatic`);
const MGT='https://mygta6tracker.com/secrets/',KPW='https://gtavi.kpwr.dev/',GSU='https://gtaside.com/tips/gta6/easter-eggs/',TKR='https://tracker.gg/gta6/map/standout-vehicles';
const SCG=[['Con recompensa',mk('scr',`
Cuchillo de Tallaloko|Tallaloko: cabaña Evergreen, al oeste del lago. Código 7304. Da el cuchillo único y unos 67.000 $|${GSU}
Laberinto de setas|Tallaloko: contenedor naranja con un ojo pintado, en la orilla sudeste del lago. Mejora la resistencia para siempre y da un tatuaje. Desde el capítulo 1|${GSU}
Hotel Marbelle embrujado|Crosstown: hotel tapiado en NO 8th Street. Caja fuerte 955214. Da un reloj y dinero|${GSU}
Barco fantasma|Isla Little Hardin: faro de Santa Lucía, de noche. Da el Cursed Knife|${GSU}
Garaje de Nancy|Moreau: garaje cerrado de su casa. Código 6156. Da un Crawler especial|${GSU}
El rescate de la vaca Tootsie|Kelly Sur: naranjal cercano a la granja McKittrick. Sale al azar. Hasta 1.000 $|${GSU}
Tony, el loro que habla|Cayo Lento: Three Sheets Liquor. Más de 2.000 $ entre la rejilla y la caja fuerte|${GSU}
Perro en moto de agua|Cayo Lento: mar abierto, por ejemplo en la bahía de Gambit. Unos 1.200 $|${GSU}
The Undaunted|Grassrivers: libreta de un piloto muerto en el valle del Pelican. 650 $ y tres paquetes de cocaína al oeste de Cayo Lince|${GSU}
Chase, el del disfraz|Bayside: suceso al azar. Da el Furry DW-9 o dinero|${GSU}
Celda de la policía de Capri|Capri: tras «Pausa para el café». Da la CPD Moreland 850|${GSU}
Ballena varada|Gellhorn: costa, al norte de Capri. Acércate y explota: suelta cocaína y un trozo de meteorito|${GSU}
Piso de Dexter|Washington Beach: Trinity Apartments, en la isla Washington. Herramientas en una caja de la azotea y una lancha en el muelle|${GSU}
Cementerio de mascotas vivo|Grayson: sigue al gato negro hasta el cementerio, junto a la SR-73. Da un tatuaje y dinero|${GSU}
Ritual del almacén|Capri: almacén junto al lago Tortoise, al norte. Hay que tumbar a un peatón en el pentagrama. Guarda antes: baja el perfil criminal|${GSU}
Tallar el Viejo Goliat|Ambrosía: compra un cuchillo y graba «J+L» en el árbol gigante. Sube la relación|${GSU}
Almacén de los robots|Decor District: Vice Noveltease, de noche. Pelea para salir; hay un cromo junto a la salida|${GSU}
Meteoritos|Cráteres con humo en colinas y campamentos. Recoge la piedra y véndela en una casa de empeños|${GSU}
Tenebrae Lux|Cayo Lento: juego de puzles de la consola de Jason. El código cambia en cada partida|${GSU}`)],
['Coches de cine gratis',mk('scr',`
Christine|Leonard Norte: garaje pequeño de una granja, junto a una excavadora|${GSU}
Coche de los cazafantasmas|Capri: Fortuna Street, en la entrada de una casa. Está abierto|${GSU}
Coche de la gira de dinosaurios|Millport: césped de una casa. Matrícula RAWWRR|${GSU}
Toros dorado|Islas de Rialto: mansión de la isla Casanova, garaje o patio trasero. Matrícula CASHTLKS|${GSU}`)],
['Solo para ver',mk('scr',`
Guiños de la casa de Jason|Cayo Lento: el yate de Michael, la memoria de Niko y la revista de Fabien LaRouche. Solo en el capítulo 1|${GSU}|!
Payaso del ascensor|Ocean Beach: hotel Haymarket, después de medianoche. Ascensor de la derecha, el de los globos rojos|${GSU}
Casa de San Andreas|Belville: garaje de la casa que salía en una foto del GTA de 2004|${GSU}
Nido de huevos de Pascua|Bluegrass: en lo más alto de la torre de radio. Lanza un huevo a la carretera|${GSU}
Parada de la piña|Bluegrass: Cicada Avenue. Siéntate dentro|${GSU}
Túnel pintado|Decor District: al sudeste de la tienda Fufu. Estréllate contra el muro|${GSU}
Las tortugas de la alcantarilla|Millport: planta de aguas del norte, de noche. Cuatro tortugas y una rata, entre cajas de pizza|${GSU}
La casa fumigada|Capri: casa cubierta por una carpa. Asómate dentro y mira la furgoneta. En Ambrosía hay una pizza en un tejado|${GSU}
Scarlet Sun|Grayson: puesto de la vidente, de día. Vuelve solo cuando te escriba, unos días después|${GSU}
La Llorona|Grayson: carretera al norte de la tienda de Bret. Conduce solo entre la 1:00 y las 4:00|${GSU}
El coche en llamas|Cualquier carretera, de noche. Te llama una mujer y el coche se incendia|${GSU}
Escultura del Kraken|Cayo Gloriana: en el fondo del mar, al sudeste. Hay más junto a la isla Dalton|${GSU}
Leviatán|Cayo Lince: en el fondo del mar, al oeste|${GSU}
Isla SOS|Cayo Lince: islote del sur. Escucha el móvil que hay en la arena|${GSU}
Señal de Carcer City|Cayos Descalzos: entre los árboles, detrás del piano|${GSU}
La sirena del streamer|Cayos Descalzos: islote al noroeste de Cayo Lento. Haz fotos y rocíalo con agua: mejora la concentración|${GSU}
Charla sobre el Chiliad|Cayo Lento: dos clientes hablan fuera del bar en la misión con Donnie y Brian|${GSU}
Cómics RX-Men|Cayo Lento: gasolinera del norte|${GSU}
Santuario Deep Roots|Hamlet: cementerio del norte, con los nombres de seres queridos del equipo que hizo el juego|${GSU}
Rana y oso|Emerald Springs: rana en un envase, en un porche. En otro edificio hay un oso encerrado: abre y aléjate|${GSU}
Búnker de Frampton|Islas Frampton: código 3612. Ve después de «La cisterna final»: dentro está el cuerpo del personaje que entró en la cámara|${GSU}
Caseta de Stone Hills|Monte Kalaga: al pie de la torre de vigilancia. Código 69185, escrito en una nota de la cabina de arriba. Dentro hay un cuaderno sobre el hombre planeador. No da premio|${GSU}`)],['Más secretos con premio',mk('scr',`
Domestobot|Salton: trastero del fondo de Levelheaded Machining, en NO 17th Street, al norte de la autopista. Apúntale sin arma y hazle una peineta: abre un hueco con dinero y un reloj Crowex|https://gtaside.com/tips/gta6/easter-eggs/domestobot/
Escondite de los NoLeJales|Ocean Beach: almacén al este de la isla Starfish. Escanea 10 de sus 15 marcas con WAiNK, en el suelo de Vice Beach y alrededores, y entra con el código 8554013. Dentro está la pista del Thrax de Andrew Node|https://www.gtaboom.com/gta-6-no-flusher-locations-andrew-nodes-thrax-1a99
Laboratorio del cangrejo gigante|Grassrivers: puesto de investigación del valle del Pelican. Da la luz, lee el diario del ordenador y aparta la vista de la pantalla|${MGT}
La asesina de Waning Sands|Waning Sands: urbanización de Mamey Circle, de noche y con un solo personaje. Desde el capítulo 3, tras conocer a los Heder. Da la Memorial Sanchez|https://www.gtaboom.com/gta-6-waning-sands-serial-killer-easter-egg-397e
Fármaco experimental|Grassrivers: estación de radar Mill Station, al norte de Watson Bay. Carrito metálico junto a una camilla. Mejora la salud para siempre, solo a quien lo toma|https://metaforge.app/gta-6/gta-6-experimental-drug-max-health
Hoguera de Bonanza|Bonanza: ve en solitario y siéntate un rato en una silla. Según un jugador, mejora todo y abre el garaje de más arriba|https://github.com/fbritoferreira/gta6
Bases submarinas de Burg|Son cinco, bajo boyas amarillas. La 1, en Cayos Riquezas, tiene una caja fuerte con un meteorito: 80085|https://github.com/fbritoferreira/gta6
Letras de Peewees|Belville: las letras tapadas de los carteles forman BELVILLE. Recoge el premio en el Peewees de allí|https://github.com/fbritoferreira/gta6
Francotiradores del ovni|Washington Beach: último piso del aparcamiento de Aichi Condominiums, de noche. Deja tres fusiles de precisión|${MGT}
Tanques en fila|Cayos Riquezas: base aérea Mile Zero. Hay varios sin vigilancia y con las llaves puestas|${MGT}
Semisumergible abandonado|Watson Bay: en la orilla. Abre la escotilla y llévate el contrabando|${MGT}
Fuente de la juventud|Capri: cenador de un parque. Beber rellena la salud, la resistencia y la concentración|${MGT}`)],['Más guiños y curiosidades',mk('scr',`
Mandos de la presa|Monte Kalaga: presa Dawson. Entra por el tejado. La consola sube o baja el agua del embalse y del río en dos días|https://github.com/fbritoferreira/gta6
Juguetes de coches clásicos|Cayo Lento: trastienda de Key Lento Surf and Souvenir. Miniaturas de GTA III, Vice City y San Andreas|https://github.com/fbritoferreira/gta6
Carretera musical|Millport: I-297 hacia el oeste, al sur del pueblo. Pisa las bandas junto a la mediana a unos 113 km/h, sin radio: suena el buscapersonas de GTA III|https://www.u7buy.com/blog/gta-6-musical-road/
Barco hermano del Platypus|Millport: gemelo del barco con el que Niko llega a Liberty City en GTA IV|https://github.com/fbritoferreira/gta6
Cita en la noria|Isla Waxman: sube con los dos, siéntalos juntos y espera sin pulsar nada. Tienen una charla única|https://github.com/fbritoferreira/gta6
Muro de la muerte|Cayo Gloriana: dentro de un tanque hay una Sanchez y rampas para dar vueltas por la pared|https://github.com/fbritoferreira/gta6
Pozo de los deseos|Cañón de Manifest: mirador de los enamorados. Echa una moneda con cada uno|https://github.com/fbritoferreira/gta6
El regreso del Dr. Merle|Bayside: baño del NINE1NINE, después de «La cisterna final»|https://github.com/fbritoferreira/gta6
Dolores, la serpiente de Jason|Cayo Lento: terrario de la casa de Jason. Después del capítulo 1, debajo de la escalera exterior|${MGT}
Mural de la chica de la piruleta|Cayo Lento: lateral de la caravana de Donnie|${MGT}
Voces en el maizal|Belville: campo de maíz del norte, de noche|${MGT}
La Dama Blanca|Carreteras del este de Lummox, poco antes de amanecer y conduciendo solo. Es una aparición|${MGT}
Arthur Morgan sobre un chihuahua|Waning Sands: minigolf Frontier Adventure Golf. Es una figura pequeña|${MGT}
Gato con gorrito|Little Cuba: habitación 14 de El Lado Soleado. Fuerza la cerradura y mira en el baño|${MGT}
Cuadro de Ayauhtéotl|Islas de Rialto: garaje del edificio más al norte. Está en el caballete|${MGT}
Mansión de Vercetti|Isla Starfish: villa de color crema. Solo se puede entrar en el jardín|${MGT}
Mansión de Rick Ross|Isla Starfish: el jardín está abierto; la casa, cerrada|${MGT}
El hombre planeador|Monte Kalaga: lee los tres cuadernos de las torres Switchback, Stone Hills y Kalaga. La cuarta, la de Moreau, está quemada. Es un misterio sin resolver|${MGT}
Piano con música de otros GTA|Islas de Rialto: garaje cerrado de una casa. Revienta la puerta y toca el piano. Hay otros dos teclados con sintonías en Capri y uno en Balsero|${MGT}
Cameo del hijo de Michael|Solo en «Cabezas de cartel»: decides si entra en el club|${MGT}|!
Cameo de Little Sam|Solo en «Intimando con Boobie»|${MGT}|!
Cameo de Niko Bellic|Sale en dos escenas de «Demasiadas libertades»|${MGT}|!
Telenovela de Megamundo|En cualquier tele, canal Megamundo|${MGT}
Cueva de Stranger Things|Cañón de Manifest: grieta en la roca roja, junto al túnel del tren|${KPW}
Aldea de gnomos|Grayson: bosque del suroeste, al este del Pay 'n' Spray|${KPW}
Caseta de perro de Braithwaite Manor|Capri: jardín trasero de una casa. Guiño a Red Dead Redemption 2|${KPW}
Jason y Lucía de mayores|Port Gellhorn: cerca de la gasolinera Eager Beaver, en la calle principal. Sale al azar|${KPW}
Mensaje oculto en la radio|En la emisora CircoLoco Records, con «Rhythm of the Night»|${KPW}`)]],SCR=SCG.flatMap(a=>a[1]);
const GSC='https://gtascoop.com/guides/gta-6-random-encounters/',G6G='https://gta6guides.cc/guides/gta-6-random-events/',GCW='https://gta6communitywiki.com/secrets/random-events';
const ENG=[['Mejoran al personaje o dan ventajas',mk('enc',`
Cazador herido|Hamlet: caminos de tierra del sur, hacia Grassrivers. Lleva al herido al hospital en un coche de cuatro puertas. Da el Laird 350 de cazador y mejora la concentración|${GSC}
Gary el caimán|Cayo Lento: venta de garaje de la señora Sharleen, tras «Island Dreams». Guarda y acarícialo. Mejora la concentración|${GSC}
Concurso de tiro a iguanas|Port Gellhorn: bosque junto a las obras del este, de noche. Sigue los disparos y gana. 250 $ y mejora la concentración|${GSC}
Jumbo el caimán|Port Gellhorn: gasolinera Alpha, junto al Motel Starlet. Dale un perrito caliente. Sube la concentración|${GSC}
Policía atado a una silla|Watson Bay: hangar. Libéralo de los policías corruptos. Sube la concentración|${GSC}
Repartidora de Sahara|Little Cuba: carretera cerca de la tienda de Yasmani, desde el capítulo 3. Haz tres entregas. Unos 440 $, concentración y una gorra|${GSC}`)],
['Dinero',mk('enc',`
Furgón blindado atacado|Vice City. Unos pistoleros atacan un transporte de dinero. Acaba con ellos y coge la bolsa. Unos 10.800 $|${G6G}
Ladrones con un cajero|Bayside: gasolinera RON. También en otros cajeros de la ciudad. Asústalos y revienta el cajero desde lejos. De 6.500 a 10.000 $|${GSC}
Accidente y demanda|Balsero: choque con una furgoneta de reparto. También en otras calles. El hombre quemado te pide que declares: acepta o chantajéalo. Desde 10.000 $; la cifra cambia según la guía|${GSC}
Confundido con el aparcacoches|Washington Beach: entrada del Hotel Y, a mitad del capítulo 4. Te dan las llaves de un Furia: véndelo a Randy por más de 25.000 $ o guárdalo. Es el Dragon Gate Furia|${GSC}|!
Redada en Mirimar Drive|Crosstown: esquina de Mirimar con NE 4th, desde el capítulo 3. Coge el dinero del maletero y, cuando se vaya la policía, mira la rejilla del piso. De 3.500 a 6.600 $|${GSC}
Camión del oso polar|Vice City: autopista hacia el zoo, con manifestantes. Puedes soltar al oso. Una guía dice que su foto se vende por miles de dólares; otras, que no da nada|${GSC}
Jackson y su ropa interior antibalas|Vice City: galería de tiro Griffin, tras tres oros en un desafío. Llévalo a la reunión y dispárale en la prueba. 10.000 $|${GSC}
Mujer en bata y un cuerpo|Kelly Sur: bajo la valla de la US-70, desde el capítulo 2. Ayúdala a librarse del cuerpo. 3.000 o 10.000 $. Sale poco y una sola vez|${GSC}|!
Luchador de la playa|Vice Beach: hierba junto al paseo, de día y a pie. Con Jason, gana la apuesta de estrangulamiento. 1.000 $. Con Lucía, un cliente del gimnasio paga 500 $|${GSC}
Patrulla que lleva a un laboratorio|Crosstown: sigue al coche de policía aparcado hasta un trastero de Rockridge. Tras «Ven, gatito, gatito». Limpia el sitio y avisa a Tyrone. 2.000 $|${GSC}
El desconocido inmortal|Cayo Lento: torre de radio cerca de la casa de Jason. Aguanta hasta que caiga. Una guía dice que lleva 2.000 $; otra, que no muere. Guarda antes|${GSC}
Streamer de la moto de agua|Bahía de Peacock: en el agua. Llévalo al puente y roba el barco de su rival en directo. Hasta 1.100 $|${GSC}
Barco que explota|Watson Bay: humo negro en el mar. También frente a Cayo Lento. Coge los tres o cuatro paquetes desde tu barco: hay tiburones. Unos 400 $ cada uno|${GSC}
Avión estrellado con cocaína|Grassrivers: sigue el humo. También en Port Gellhorn y Cayos Descalzos. Llega antes que la policía. Unos 1.000 $ en droga y una pistola de bengalas|${GSC}
Ladrones que se estrellan|Cualquier autopista o cruce. Coge la bolsa del coche volcado antes de que llegue la policía. Unos 1.800 $|${GSC}
Atraco de otra banda|Bancos, joyerías y furgones. Quítales las bolsas o ayúdalos a huir. De 1.000 a 15.000 $. Sale poco|${GSC}
Coche averiado|Cualquier arcén. Ayuda al conductor o abre el maletero: puede llevar droga por unos 1.280 $|${GSC}
Furgoneta de licor|Vice Beach: de 21:00 a 22:00. Róbala con la carga. Más de 1.000 $|${GSC}
Janet, la mujer de Alan|Cayo Lento: junto a Grouper Lane o la autopista. Lleva a Alan a La Medusa y luego a la fiesta de Dolphin Drive. Pídele que pague: 300 $ y unos 200 $ en droga|${GSC}
Madre e hija atracadoras|Cayo Lento: licorería, de madrugada. Quédate con su furgoneta. Unos 1.500 $|${GSC}
Trueque de bandas|Cayo Lento: de noche. Ataca durante el intercambio. Unos 1.500 $|${GSC}
Alijo con bengalas|Cayo Lento: de noche, coches y un hidrodeslizador alrededor de un alijo. Unos 1.800 $ en droga y armas|${G6G}
Furgoneta con lo robado|Cayo Lento: dos hombres cargando. Quédate con la furgoneta. Unos 1.200 $|${GSC}
Casa sobre pilotes|Cayo Corsario: al nordeste, en barco, tras un tiroteo. Busca la tabla suelta con concentración. Dinero y cocaína|${GSC}
El jugador que no te oye|Cayo Lento: casa al noroeste de Manatee's Rest. Lleva gafas de realidad virtual: abre la caja fuerte junto a su cama. Unos 1.100 $, un reloj y un coche|${GSC}
Decomiso de droga|Port Gellhorn: la policía incauta un alijo. Llévate la bolsa y véndela. Unos 1.200 $|${G6G}
Redada en un laboratorio|Ambrosía: también en garajes de Watson Bay y del oeste de Lummox. Espera fuera del cordón y registra cuando se vayan. De 500 a 600 $|${G6G}
Traficantes colocados|Ambrosía: habitación de hotel. Unos 900 $ y su alijo|${G6G}
Rally de quads|Port Gellhorn: salta por encima del concesionario. 500 $|${GSC}
Harper y su perro|Emerald Springs: una chica en el asiento de atrás, en la gasolinera. Llévala a Port Gellhorn, entra por la valla y agáchate. 320 $ y botín del almacén|${GSC}
Pescador con bomba|Mar cerca de Washington Beach, tras «Pesca un pez grande». Lánzala y bucea. A los guardacostas, miénteles o sobórnalos. Una guía dice que paga unos 7.500 $ más tarde|${GSC}
Pasajero en tu coche|Vice Beach: parque Harborside, con Jason. Se sube un sicario: ve antes a la tienda de Yasmani y pelea solo al llegar con su banda. Dinero y mercancía|${GSC}
Hombre que roba un coche patrulla|Cayo Lento: deja su coche con cocaína en el maletero|${G6G}`)],
['Armas, relojes, coches y ropa',mk('enc',`
Viejo marinero del arpón|Cayo Lento: fuera del Rusty Anchor, de 2:00 a 4:00. Dile que no hasta que baje a 5 $, síguelo y coge el arpón cuando lo suelte. Da el arpón Bullhead y una gorra|${GSC}
Abogado del contenedor|Bayside: detrás de los pisos junto a Uncle Jack's Liquor. Luego en Ocean Beach. Dale pastillas con Zombix; en otro encuentro da la Dumpster K17 MCD|${GSC}
Gene, el hombre desnudo|Ocean Beach: borde de la carretera, de noche. Desde el capítulo 3, con Lucía. Encubre su historia: da un reloj de los 34|${GSC}|!
Perro que ladra en la playa|Cayo Gloriana: playa, por la mañana y en solitario. Síguelo hasta su escondite. Un reloj de lujo o unas gafas|${GSC}
Mafioso de Liberty City|Cayo Lento: arcén, con un Emperor averiado. Registra el maletero. Dinero y un W-10|${GSC}
Dos motoristas contra uno|Waning Sands: sálvalo y mira en su camioneta. Una Moreland 850|${GSC}
Hombre atado en un granero|Ambrosía: libéralo de los dos guardias. Hay una escopeta en su camioneta|${G6G}
Camioneta junto a un coche en llamas|Grayson: choque de dos coches. También en Port Gellhorn. Abre la caja de la camioneta negra. Cocaína, dinero y una Type 9|${G6G}
Avioneta de los moteros|Monte Kalaga: pista del norte, de noche. Otras guías la ponen en Kelly. En la furgoneta está el Midlife Crisis VF5|${GSC}
Pelea con la grúa|Little Cuba: NE 3rd Street, hacia las 13:00. Amenaza al dueño y llévate el Tempesta: sirve para la lista de Randy|${GSC}
Traficante herido|Port Gellhorn: defiéndelo de la banda. Te da su coche|${GSC}
Huevo al agente inmobiliario|Hamlet: torre de radio entre Bluegrass y Hamlet, en el capítulo 3. Lanza el huevo y busca su Comet en el motel de Salton, hacia mediodía. Es el Gentrifier Comet|${GSC}|!
Carrera improvisada|Vice City: autopistas, al lado de un coche tuneado. Si ganas, puedes quedarte un Elegy del 90|${GSC}
Recién casados|Port Gellhorn: casa móvil de Ignatius Road, al oeste. Visítalos tres veces, con días entre medias. Da el Busted Cheater Rebel|${GSC}
La venganza de Caleb|Frogswater: tractor hacia el Motel Starlet, con Lucía en el capítulo 2. Rocía los objetivos rosas y huye cuando llegue el marido. Una gorra|${GSC}|!
Las manzanas de Beefslap|Frogswater: calles al norte del club Thrillbilly, desde el capítulo 2. Llévalo al club y juega. Un vale para la tienda de todoterrenos|${GSC}
La bebida morada|Crosstown: Big House Storage, tras «Pillados» y en solitario. Bebe y despiertas cayendo con paracaídas. Un mono de regalo|${GSC}
Andrew y la Tierra hueca|Gellhorn: puesto al sur del Motel Starlet. Camisetas|${GSC}`)],
['Abren una misión o un sitio',mk('enc',`
Sal, el tiroteado|Port Gellhorn: cerca de Complete Tools. Sigue los disparos, llévalo, cómprale un arma y ve a la bolera Kingpin a por Booker. Déjalo en casa y te da su Chino|${GCW}
Mujer del sofá|Vice City: también en Capri, Watson Bay y Waning Sands. Si la ayudas, despiertas en la isla Hyde y empieza el huevo de Pascua de SAW. 20.000 a 30.000 $ y el FF-50|${GCW}
Recluta de los M7|Hamlet: cerca de la armería Big Shots. La banda le pega. Descubres el desguace Nova Auto|${GCW}
Paliza de los Final Chapter|Ambrosía: hacia las 22:00. Mata a los dos moteros. Da una pista del taller Hog Stars|${GSC}
Tortura en el aeródromo|Kelly Norte: elimina a los Final Chapter. Descubres una de sus operaciones|${GSC}
Protesta en el Oceanario|Cayo Catalán: da tus datos a los manifestantes. Empieza «Hermanas del mar», de Dodos Rising|${GSC}
Octavilla de Kirk|Hamlet: bar Skeeter's. También en Cayo Lento. Léela y llama a Kirk: empieza su cadena|${GSC}
Carrera de camiones|Ambrosía: acepta el reto. Abre más carreras|${G6G}`)],
['Cuidado: te roban o te atacan',mk('enc',`
Los saltadores del puente|Frogswater: puente, en el capítulo 2. Si saltas con ellos, te roban el coche. Sube la relación|${GSC}
Ladrones de coches|Hamlet: también en Port Gellhorn y Vice Beach. Te lo quitan en un semáforo. Arranca o defiéndete|${G6G}
Atracadores de cajeros|Cayo Lento: también en Port Gellhorn. Te esperan al sacar dinero. Mira alrededor antes|${G6G}
Ladrones de maletero|Cualquier sitio. Entran en tu coche mientras estás dentro de un edificio. No dejes bolsas en el maletero|${G6G}
Emboscada de los Kolt|Gellhorn: autopista, en el capítulo 2, tras «Donde las Dunk, las toman»|${G6G}
Persecución de los Kingfishers|Cayo Lento: carretera del aeropuerto. Sale más tras el atraco con Donnie|${G6G}
Mujer del martillo|Hamlet: balcón del primer piso de un bloque. Si te acercas, te empuja|${GSC}
Extraño del cajero|Cualquier cajero. Pide 500 $. Puedes negarte|${GSC}`)],
['Solo para ver',mk('enc',`
Furgoneta atascada|Cayo Lento: sur de Cayo Cimarrón, en Bushwack Road. Empújala por unos 200 $ o abre las puertas: a veces lleva un tigre|${GSC}
Turista y oso en la mina|Moreau: mina MacAlister, al oeste. Ahuyenta al oso. Unos 110 $|${GSC}
Desconocido dormido en tu coche|Ocean Beach: aparcamientos. Aléjate del coche y vuelve. Tráele un taco y te da algo de droga|${GSC}
Abuela que roba a un turista|Cayo Lento: muelle de Island Dreams. Tírala de la scooter y devuelve la cartera. No da dinero|${GSC}
Atraco en Dale's Shopwell|Port Gellhorn: ayuda al cajero y limpia las cámaras. Luego puedes vaciar la tienda|${GSC}
Cajero que no respira|Port Gellhorn: tienda de conveniencia. Busca su cigarrillo electrónico en el almacén. Te deja la caja|${GSC}
Atracador con un plátano|Watson Bay: también en Emerald Springs. Intenta robar una tienda con un plátano|${G6G}
Voces en la alcantarilla|La Perle: rejillas de la calle. También en Vice Beach. Es un seguidor del Dr. Merle|${GSC}
Influencer y la pitón|Grassrivers: pantano al sur del río Pelican, en barco. Si matas a la serpiente, baja el perfil criminal|${GSC}
Bigfoot falso|Emerald Springs: mira por el telescopio|${GSC}
Bud, el de los extraterrestres|Monte Kalaga: de noche. Llévalo hasta el satélite. También sale en Port Gellhorn|${GSC}
Bruja del pantano|Grassrivers: carretera junto al lago Cottonmouth, de noche. Sigue los aullidos. Te pide volver días después|${GSC}
Mujer fantasma|Ambrosía: de noche, en Rockledge Road. El coche se para y te ataca|${G6G}
Puente encantado|Ambrosía: tras medianoche. Niebla y llantos|${G6G}
Adivina de Cayo Lento|Cayo Lento: consejos de 1 a 1.000 $|${G6G}
Rita, la que lee la mano|Grayson: solo de noche. 50 $|${GSC}
Hombre de la pantera|Port Gellhorn: también en Ambrosía. Te reta a una carrera a pie|${G6G}
Zeke y Pimple|Ambrosía: también en Port Gellhorn. Dispara a las dianas que sujetan|${G6G}
Influencer colgado|Centro: paso elevado al sur de Panos Plaza. Ayúdalo a subir|${GSC}
Drag queen en un control|Vice City: el control acaba en número musical|${GSC}`)]],ENC=ENG.flatMap(a=>a[1]);
/* encuentros que ya tenían ficha en Huevos de Pascua */
const ENY=[...SCR.filter(i=>/^(El rescate de la vaca|Tony, el loro|Perro en moto|The Undaunted|Chase|Celda de la|Ballena|Laberinto de setas|Payaso|Scarlet Sun|La Llorona|El coche en llamas|La sirena del)/.test(i.n)),...EGG.filter(i=>/^(Abducción|Doom|SAW)/.test(i.n))];
const SWS='https://sweatschool.app/gta-6/collectibles/unique-vehicles/',ALC='https://alcasthq.com/gta-6-standout-vehicles/',RZW='https://ranzware.com/all-lummox-county-standout-vehicles-in-gta-6',HAT='https://heistatlas.com/en/guide/cars/standout/',GPB='https://gtaplaybook.com/gta6/answers/standout-vehicles/',PPX2='https://www.powerpyx.com/gta-6-all-terrain-standout-vehicle-locations/';
