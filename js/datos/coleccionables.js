/* Submarino, revistas, cromos, WAiNK, murales, libros, tatuajes, relojes… */
const BUR='descubrimientos-submarinos';
const SUB=mk('sub',`
Nuestra Señora del Ocio|Cayo Corsario: mar abierto al sudeste del cayo. Se marca en «Island Dreams»
Caza hundido|Cayo Lento: al norte, al sur de Cayo Corsario
Velero naufragado 01|Cayo Lento: al este del norte de la isla o al sudeste de Cayo Corsario: hay uno en cada sitio
Velero naufragado 02|Cayo Lento: al este del norte de la isla o al sudeste de Cayo Corsario: hay uno en cada sitio
Yate hundido|Cayo Lento: frente a la punta norte
Helicóptero hundido|Cayo Lento: cerca de la costa, al este del norte de la isla
Carguero naufragado|Cayo Lento: al este del centro, junto al helicóptero hundido. Es de los más profundos, unos 65 m
Barco pesquero sumergido|Cayo Lento: mar abierto al este del centro, un poco al noroeste del naufragio antiguo
Naufragio antiguo|Cayo Lento: mar abierto al este del centro
Avión de pasajeros hundido|Cayo Lento: muy lejos, al este del centro de la isla
Instalación de Burg 5|Cayo Lento: al este, justo al norte del submarino naufragado
Submarino naufragado|Cayo Lento: mar abierto, bastante al este del sur de la isla
Urca de Santa Sierra|Cayo Lento: mar abierto al este del sur de la isla. Cuando Kenton la marque
Pesquero hundido|Cayo Lento: frente a la costa sudeste
Nuestra Señora de la Noche|Cayo Lento: al sudeste de la punta sur. Cuando Kenton la marque
Urca de Cinco Torres|Cayo Lento: junto a la costa sudeste, cerca de unos islotes verdes. Cuando Kenton la marque
Nuestra Señora Lujuriosa|Cayo Lento: costa sudeste, por los mismos islotes que Cinco Torres. Cuando Kenton la marque
Nuestra Señora de la Ética Laxa|Cayo Lento: al suroeste de la punta sur, al este de Cayo Abismo. Cuando Kenton la marque
Hotel subacuático|Cayo Lento: frente a la costa noroeste, cerca de Plunge Masters
Jet privado derribado|Cayo Abismo: mar abierto al sudeste del cayo
Granja de corales|Cayo Abismo: mar abierto al sudeste de la punta este
Galeón naufragado|Cayo Abismo: mar abierto al sur, lejos
Instalaciones de Burg 1|Cayos Riquezas: mar abierto al oeste, bajo una plataforma amarilla. Tiene una caja fuerte
Instalaciones de Burg 4|Bahía de Leónida: mar abierto, al norte de los Cayos Riquezas
Arrecife del tranvía|Bahía de Leónida: al norte de Maroon Key, al oeste de Cayo Lento
Esqueleto de Cayo Lince 01|Cayo Lince: hay uno frente a Watson Bay, al oeste, y otro junto a la costa al sur del aeropuerto Henry J. Edwards
Esqueleto de Cayo Lince 02|Cayo Lince: hay uno frente a Watson Bay, al oeste, y otro junto a la costa al sur del aeropuerto Henry J. Edwards
Huesos acuáticos|Cayo Lince: mar abierto al suroeste del cayo, a unos 20 m de profundidad
Esqueleto del estrecho de Capri|Belpoint: punta sudeste de la isla, al oeste de Capri
Círculo de selfis|Gellhorn: Condado de Kelly: justo al sudeste de las islas Crude
Instalaciones de Burg 3|Bancos de arena: Condado de Kelly: mar abierto al noroeste, al oeste de Port Gellhorn
Escultura de Kraken|Isla Dalton: mar abierto al este de la isla y de Cayo Gloriana
Instalaciones de Burg 2|Isla Little Hardin: mar abierto al este de la punta sur`);
SUB.forEach(i=>i.z=i.d.split(':')[0]);
const REV=mk('rev',`
Diseño letal|Casa de Jason: mesa de cristal del salón||!
Orca: Una bestia diferente|Casa de Jason: mesa de madera del salón||!
Cenizas de gloria|Casa de Jason: cómoda junto a la cama||!
Morder el anzuelo, n.º 54|Casa de Jason: cobertizo de abajo||!
Body Copy, n.º 79|Casa de Jason: porche trasero||!
Dr. Placebo #1|Cayo Lento: 24/7 de la gasolinera norte
Trigger Happy, n.º 99|Cayo Lento: casa particular de Sunset Drive
Hasta el fondo en la profundidad del espacio|Cayo Lento: patio entre Sunbelt Highway y Surfside Drive
Disparos lejanos|Southwind: terraza trasera del bar del sureste
Luces, cámara, acción afirmativa|Cayo Catalán: mansión vigilada junto a Ocean Sound Road
¡Bombazo!, n.º 2342|Hamlet: apartamento al oeste de Formosa Avenue, en el baño
Ley y litigios en Leónida|Hamlet: apartamento alto del bloque central de Formosa Avenue
Una pandilla muy especial #1|Hamlet: 24/7 del extremo este
Ayúdame a ayudarte a ayudarme|Gellhorn: recepción del Motel Starlet||!
Los niños de Wizard Wang|Gellhorn: café del Motel Starlet||!
Los Pojohnson #1|Gellhorn: Alpha junto al Motel Starlet
Cuarto aluminio, n.º 329|Gellhorn: Alpha junto al Motel Starlet
11:59, n.º 137|Port Gellhorn: Eager Beaver Express, al sur
PÊCHE, n.º 69|Pantano de Buckskin: antigua tienda al este de la gasolinera
Perspectiva masculina, n.º 36|Cañón de Manifest: granero de Farmer Scrumpy, subiendo por el tractor
La pasión a. C.|Bayside: baño del apartamento de VC Heights||!
Dos capullos en el matorral|Bayside: salón del apartamento de VC Heights||!
High Rollerz, n.º 37|Crosstown: planta alta del Jack of Hearts, tras el capítulo 3
Ratface #1|Salton: gasolinera Ron del norte
Tracción dura, n.º 193|Southside: gasolinera Xero
Dotado, n.º 27|Waning Sands: casa al oeste de Mamey Circle
El vaquero y su anhelo por morir joven|Moreau: motel de Rockledge Road`);
const MED=`Arena suave|Belpoint: banco de arena entre la isla y la costa oeste de Capri
Rocas|Cañón de Manifest: donde la vía del tren cruza la carretera
Pantano|Pantano de Buckskin: muelle de madera junto a la torre de vigilancia, en el centro
Piedras erosionadas|Emerald Springs: orilla del río, en Camp Moonflower
Costa|Waning Sands: rocas de la playa del este, al norte de Vinewood Beach
Noria|Moreau: rueda de agua de la antigua fábrica de papel, al sur, junto al río
Risco pronunciado|Monte Kalaga: junto a una torre con vistas a la mina, al noroeste de la presa Dawson
Cascada|Monte Kalaga: frente a la cascada del río, al noroeste de Tallaloko
Ascensión|Monte Kalaga: círculo de piedras de la cima. La última: sale al acabar las demás, con los dos juntos`;
const MEX=mk('q1',`Medita en casa con Lucía|Casa de Jason, Cayo Lento. Es extra: no suma a los 18 puntos. Si te la saltas, tras el capítulo 2 sale «Learn to Meditate Together» y hay que hacerla para abrir el resto|meditaciones`).map(i=>({...i,id:'p1-medita-en-casa-con-lucia',miss:true}));
const MJ=mk('medj',MED),ML=mk('medl',MED);[...MJ,...ML].forEach(i=>{i.z=i.d.split(':')[0]});
const BOT=mk('bot',`
Mensaje 1|Isla partida al norte de The Wonder Whale, junto a un barco azul destrozado
Mensaje 2|Isla alargada del extremo oeste, punta sur, junto a un cubo rosa
Mensaje 3|Isla al noroeste de The Cheeky Mutineer, punta sur, junto a un balón de voleibol
Mensaje 4|Isla al oeste del puente de Lento, junto a una pala azul
Mensaje 5|Isla con forma de pez al este del puente de Lento, junto a un frisbee rosa
Mensaje 6|Isla mediana donde rompen las olas, junto a una chancla amarilla`);
// contadores: [nombre,max,detalle,url]
const cn=(p,t)=>L(t).map(([n,max,d,u])=>({id:p+'-'+slug(n),n,max:+max,d,u:u?V+u:''}));
const KEN=cn('ken',`
Nuestra Señora del Ocio|10|Al este de Cayo Lento, en «Island Dreams». 10 doblones, a 200 $ cada uno
Nuestra Señora de la Ética Laxa|5|Pecio de Cayo Lento. Caja de rapé, doblón estropeado, cuchara ceremonial, cáliz de oro y colgante dorado
Nuestra Señora de la Noche|7|Pecio de Cayo Lento. Candelero, pipa de dragón, santo de marfil, guantelete, gema morada, estatuilla de serpiente y doblón sucio
Urca de Cinco Torres|6|Cuando Kenton la marque. Máscara, plato, guante dorado, grial con jade, doblón oxidado y collar sagrado
Nuestra Señora Lujuriosa|6|Cuando Kenton la marque. Cuenco, cuchillo, llama de oro, estatuilla de oro, jarra con jade y doblón brillante
Urca de Santa Sierra|6|Cuando Kenton la marque. Catalejo, compás, reloj de bolsillo, campana, petaca de plata y doblón deslucido
Estrecho de Belpoint|5|Cuando Kenton la marque. Pulsera, lingote, plato, pez dorado y grial del amante
Punto de buceo en Cayo Lince|6|Cuando Kenton la marque. Astrolabio, silbato, pirata de cerámica, reloj de sol, reloj de arena y hebilla pirata`);
const CRO=cn('cro',`
Vice City Flamingos|24||vice-city-flamingos
Vice City Narcos|24||vice-city-narcos
Vice City Manatees|24||vice-city-manatees
Vice City Club de Fútbol|30||vice-city-club-de-futbol
Liberty City Swingers|24||liberty-city-swingers
Liberty City Penetrators|24||liberty-city-penetrators
Liberty City Wrath|24||liberty-city-wrath
Los Santos Corkers|24||los-santos-corkers
Los Santos Panic|24||los-santos-panic
Los Santos Pounders|24||los-santos-pounders
Lucha libre clandestina|12||lucha-libre-clandestina
America's Next Top Hooker|24||americas-next-top-hooker
Bailarines del Delights|18||bailarines-del-delights
Bailarinas del Jack of Hearts|36||bailarinas-del-jack-of-hearts
Bailarinas del NINE1NINE|36||bailarinas-del-nine1nine
Leyendas de Ratface|36||leyendas-de-ratface
Right Wing: el héroe de América|36||right-wing-el-heroe-de-america
Universo ED Comics|36||universo-ed-comics`);
/* cromos por colección: n.º|nombre|sitio|! si se pierde; los números que faltan aún no tienen ubicación publicada */
const CT=`#vice-city-flamingos
1|Sammy Woodsworth|Port Gellhorn: garaje de Glenwood Avenue, balda baja
2|Jude Flores|Cayo Lento: norte de Sunset Drive, en el suelo junto a un bate
3|Charlie Spears|Little Cuba: nevera de la casa azul, tras la tienda de souvenirs
4|Bill Norton|Southside: balcón superior del edificio E-Z Kwik
5|Thunder Lee|Belville: banquillos del campo de béisbol, Grace Avenue
6|Julian Hall|Balsero: cuarto de descanso de la gasolinera, sobre el microondas
7|Ángel Cienfuegos (plateado)|Belville: armario del garaje de la casa con una bandera verde de Cellerica
8|Ángel Cienfuegos (rosa)|Cayo Abismo: barandilla de una cabaña del oeste
9|Ángel Cienfuegos (azul)|Pantano de Buckskin: gasolinera Xero, sobre el microondas del personal
10|Elías Delgado (plateado)|Watson Bay: garaje con alarma en Beaumont Avenue
11|Elías Delgado (rosa)|Ocean Beach: callejón de detrás de un bloque amarillo, bajo un sofá
12|Elías Delgado (azul)|Emerald Springs: puesto de observación al norte del río
13|Harold Toye (plateado)|Grayson: suelo ante la casa de madera con bandera
14|Harold Toye (rosa)|Waning Sands: garaje de la casa fucsia, al norte de la isla Flamingo
15|Harold Toye (azul)|Bahía de Peacock: callejón tras Immigration Services, bajo una silla
16|Julián Cruz (bronce)|Port Gellhorn: caravana junto a Gellhorn Avenue
17|Julián Cruz (plateado)|Watson Bay: balcón trasero de Carla's Pantry, por el andamio
18|Julián Cruz (dorado)|Little Cuba: teatro Spire, al sur de la tienda de Yasmani. Oficina pequeña del lado norte del pasillo largo
19|Mateo Caballero (bronce)|Frogswater: jaula de bateo de Dino Golf
20|Mateo Caballero (plateado)|La Perle: dormitorio de una casa, justo al norte del Ammu-Nation de Zenon's Pawn Shop
21|Mateo Caballero (dorado)|Watson Bay: nido en lo alto del depósito de agua, Beaumont Avenue
22|Ulysses Whitlock (bronce)|Capri: almacén tras la tienda Nola
23|Ulysses Whitlock (plateado)|Tequesta: azotea con helipuerto, al este del gimnasio Grand Majestic. Sube en ascensor; está al final de la escalera de caracol
24|Ulysses Whitlock (dorado)|Ambrosía: torre de radio de Magnolia Road
#vice-city-narcos
1|Bryson Powers|Gellhorn: lavandería del motel Starlet|!
2|Carl Kasey|Cayo Lento: junto a la cancha de baloncesto, entre dos mochilas
3|Branko Roncevic|Southside: balcón superior del edificio E-Z Kwik, caja amarilla
4|Andre Stevenson|Waning Sands: centro comercial Evergreen, estatua ante Baller World
5|Antoine Bello|Salton: pistas bajo la autopista de Bayside Drive
6|Christoph Schulz|Centro: tienda Eris, segunda planta. Oficina tras la puerta de los probadores
7|Kyle Lewicki (plateado)|Port Gellhorn: banco de la cancha de Washburn Avenue
8|Kyle Lewicki (turquesa)|Bayside: pasillo del gimnasio Dynamix Fitness
9|Kyle Lewicki (naranja)|Capri: balcón trasero, detrás de Hair by Clair
10|Beck R. Heffer (plateado)|Hamlet: tejado de la barbería Kurt's
11|Beck R. Heffer (turquesa)|Centro: estación de tren, subiendo la escalera, en una fila de asientos
12|Beck R. Heffer (naranja)|Port Gellhorn: despacho del edificio Powell's
13|Otis Adams (plateado)|Centro: taquilla 13, cuarto de mantenimiento junto a CBA Independiente
14|Otis Adams (turquesa)|Aeropuerto de Vice City: terminal central, sobre una silla negra pegada a la pared
15|Otis Adams (naranja)|Washington Beach: segundo piso del edificio rosa de Bonita Court
16|Dylan Ezequiel Mack Jr. (bronce)|Centro: Sahara Arena, al pie de la escultura gigante de una canasta
17|Dylan Ezequiel Mack Jr. (plateado)|Capri: casa fumigada de Azalea Street, mueble de la tele
18|Dylan Ezequiel Mack Jr. (dorado)|Washington Beach: azotea del Amphirite, Shorebeach Road
19|Nicky McVee (bronce)|Bahía de Peacock: azotea del hotel The Ortega Rooms
20|Nicky McVee (plateado)|Watson Bay: nevera de una casa con alarma, al este de Globe Oil
21|Nicky McVee (dorado)|Ocean Beach: pista en una azotea, al oeste de Harborside Avenue
22|Leroy Rook (bronce)|Watson Bay: caja fuerte de Royal Bay Marina, con código aleatorio
23|Leroy Rook (plateado)|Vice-Dale Sur: caja fuerte de Apollo Aggregates
24|Leroy Rook (dorado)|Belville: caja fuerte en un dormitorio de Harmony Drive
#vice-city-manatees
1|Jacob Schneeman|Rockridge: azotea del aparcamiento que hay cerca del estadio, esquina suroeste
2|Manniken Stills|Vice-Dale Oeste: caseta de recepción de la obra, corcho de la cocina
3|Reggie Pierce|Rockridge: pasarela entre el estadio y la estación de tren, bajo un banco
4|Ali Zeidan|La Perle: pared del salón de una casa cerrada, junto a un reloj y un calendario. Hay que forzar la entrada
5|Gouwan Marcus|Capri: azotea del edificio redondo, al norte de la pista de atletismo
6|Delord Nathan Alford|Belville: Wash House, entrando por el tejado
7|Tusi Taufua (plateado)|Tallaloko: Overkeel Boatyard & Marina, tablón de corcho
8|Tusi Taufua (verde)|Grayson: garaje tras una casa junto a la SR-45
9|Tusi Taufua (rosa)|Tequesta: edificio del gimnasio Grand Majestic. Cocina de la misma planta, en el lado opuesto
10|John Morgan (plateado)|Waning Sands: terraza lateral en Mamey Circle
11|John Morgan (verde)|Islas de Rialto: garaje en Casanova, tras el coche
12|John Morgan (rosa)|Islas de Rialto: al lado del verde
13|Anthony Ross (plateado)|Crosstown: apartamento 108, planta intermedia del bloque, sobre la nevera
14|Anthony Ross (verde)|Grassrivers: casa flotante al oeste del valle del Pelican
15|Anthony Ross (rosa)|Islas de Rialto: garaje al suroeste de Neptune Circle
16|Georgie Macklerath (bronce)|Cayo Corsario: estructura grande de madera de la bahía. Cubierta de arriba, lado noroeste, bajo unas sillas
17|Georgie Macklerath (plateado)|Cayo Lento: nevera de una casa con alarma, Surfside Drive
18|Georgie Macklerath (dorado)|Ambrosía: garaje de la curiosidad de WAiNK 03
19|Dominic Brizzolato (bronce)|Ocean Beach: caja fuerte de la trastienda del 24/7. Código 1739; si no va, amenaza al dependiente. Puedes entrar por detrás
20|Dominic Brizzolato (plateado)|Mariana Norte: caseta de obreros al este del río Nehrling
21|Dominic Brizzolato (dorado)|Cayo Catalán: dentro de un tanque del Oceanario
22|Maleek Rivers (bronce)|Ambrosía: patio trasero de una casa en Reservoir Street
23|Maleek Rivers (plateado)|Ambrosía: torre de comunicaciones tras The Sweetie Pie Café
24|Maleek Rivers (dorado)|Ocean Beach: caja fuerte de un garaje con palés, el más al sur, junto a la playa. Aparta los palés con la carretilla o con un coche y abre la puerta. La caja está sobre un archivador. Código 02605
#vice-city-club-de-futbol
1|Gerry Northgate|Ocean Beach: escritorio de la caseta verde del socorrista
2|Lupin Juárez|Cayo Lento: casa de Egret Lane, bajo la tele
3|Ayokunumi Kasimu|Port Gellhorn: grada del campo de fútbol, Gellhorn Avenue
4|Oskar Wolff (plateado)|Washington Beach: escaleras de un patio, isla Oldboy
5|Oskar Wolff (turquesa)|Belville: jardín de Caravel Court, junto a una portería
6|Oskar Wolff (rosa)|Capri: nave industrial del norte, oficina de arriba
7|Anne Florence (plateado)|Cayo Gloriana: caseta del vigilante de playa, al este
8|Anne Florence (turquesa)|Centro: banco del vestuario de mujeres del gimnasio Zenith. Solo entra Lucía
9|Anne Florence (rosa)|Centro: mostrador del quiosco de alquiler
10|Ellie Burke (plateado)|Ambrosía: dormitorio de una casa en Maple Lane
11|Ellie Burke (turquesa)|Little Cuba: nevera del único apartamento de la segunda planta que se puede abrir
12|Ellie Burke (rosa)|Belville: porche junto a Tactical Outlet Guns
13|Renata Vásquez (plateado)|Vice-Dale Sur: lápida de Randy Strall, cementerio Deep Roots
14|Renata Vásquez (turquesa)|Mariana Norte: cobertizo frente a Souvenirs Lost Mines
15|Renata Vásquez (rosa)|Decor District: azotea con hierba. Sube por la escalera del lado norte
16|Ian Harris (plateado)|Ocean Beach: estantería de la caseta de madera del socorrista
17|Ian Harris (dorado)|Leaf Links: garaje de una casa de lujo, puerta lateral
18|Ian Harris (rosa)|Vice Beach: Adella Whittaker Condominium, planta 5 en ascensor. Escritorio del apartamento del este
19|Emma Croydon (plateado)|Waning Sands: garaje al este de Mamey Circle
20|Emma Croydon (dorado)|Centro: azotea del edificio Badger, al pie de la esfera gigante
21|Emma Croydon (rosa)|Ocean Beach: parte trasera del Venus Gym, en un banco
22|Leon Correo (plateado)|Bahía de Peacock: pasillo tras el edificio de piedra de Emory Avenue
23|Leon Correo (dorado)|Capri: salón de arriba de una casa en Ravella Drive
24|Leon Correo (rosa)|Washington Beach: apartamento de Waterfront Suites
25|Sue Prettyman|Southside: casa azul de SO 13th Street, junto a una portería
26|Escudo (bronce)|Tequesta: campo de fútbol en un lateral alto del edificio The Place. Llega en helicóptero o en paracaídas
27|Escudo (plateado)|Monte Kalaga: en lo alto de una torre de madera abierta. Sube por la escalera de mano
28|Escudo (dorado)|Tallaloko: casa, balda de abajo del mueble que hay a la izquierda de la tele
29|Escudo (turquesa)|La Perle: dormitorio de la casa blanca, en una estantería
30|Escudo (rosa)|Balsero: casa entre NO 26th Street y NO 25th Place, mesita de noche
#liberty-city-swingers
1|Juan Carlos García|Centro: marquesina de bus en North Vice Avenue
2|Garth Buxton|Watson Bay: porche de la casa blanca y roja, cerca de Globe Oil
3|Ricardo Zamudio|Balsero: entrada del mercado, junto al escritorio y la radio
4|Seo-Jun Kim|Ocean Beach: gradas del campo de béisbol, esquina noroeste del parque, en lo más alto
5|Christian Delgado|Cayos Descalzos: sobre unas taquillas verdes, junto al baño de hombres
6|Steven Kendricks|Mariana Norte: pasarela alta de una fábrica, al noreste de Big Pine
7|Mario Rugama (plateado)|Millport: mesa de fuera de la gasolinera
8|Mario Rugama (rojo)|Washington Beach: azotea frente al gimnasio Ajax
9|Mario Rugama (azul)|Belville: garaje bloqueado con maletas
10|Duke King (plateado)|Mariana Norte: caseta de la cantera Breakwater
11|Duke King (rojo)|Ambrosía: garaje de la casa de las banderas
12|Duke King (azul)|Hamlet: tejado de Pollo Diablo, caja con ventiladores
13|Christian Freeman (plateado)|Port Gellhorn: saliente bajo el neón Drive In
14|Christian Freeman (rojo)|Centro: planta más alta del metro, en un asiento
15|Christian Freeman (azul)|Watson Bay: patio trasero en Longship Drive
16|Blake Balls (bronce)|Tallaloko: porche de la casa con muchos perros
17|Blake Balls (plateado)|Capri: garaje en Clovis Way
18|Blake Balls (dorado)|Ambrosía: cómoda de la casa con propaganda, Maple Lane
19|Lalo Velasco (bronce)|Ambrosía: junto a la tele, casa al sur del bar de Spruce Lane
20|Lalo Velasco (plateado)|Ocean Beach: Atlantis Hotel. Entra por la puerta negra del callejón. Pasillo exterior de la primera planta, en la esquina del murete
21|Lalo Velasco (dorado)|Capri: garaje de Ravella Drive, tras un deportivo
22|Ichiro Yamada (bronce)|Islas de Rialto: garaje al suroeste de Neptune Circle
23|Ichiro Yamada (plateado)|Misión «A cara de perro» (cap. 5), sobre una mesa|!
24|Ichiro Yamada (dorado)|Waning Sands: garaje al noreste de Mamey Circle
#liberty-city-penetrators
1|Asher Rodríguez|Tequesta: aparcamiento de la azotea del banco Fleeca
2|Wenyen Deng|Watson Bay: tras el cajero del bar Rusty Hook
3|D'Angelou Miles|Capri: garaje en Clovis Way, caja amarilla
4|Lamont Berry|Little Cuba: casa cerrada, sobre la nevera. Hay que forzar la entrada
5|Dimitri Petrov|Belville: banco de la cancha de baloncesto del norte
6|Taylor Blanc|Southside: oficina trasera de la gasolinera Xero
7|Alexander Avain (plateado)|Crosstown: apartamento de la tercera planta, al oeste del Jack of Hearts, justo encima de un laboratorio de los de Tyrone
8|Alexander Avain (azul)|Hamlet: sala de personal del LTD, sobre el microondas
9|Alexander Avain (naranja)|Ocean Beach: segunda planta de un bloque, bajo el sofá que hay frente a la habitación 16
10|Remy Herbert (plateado)|Little Cuba: segunda planta del bloque que hay al este de Fast Cash, en el apartamento abierto
11|Remy Herbert (azul)|Capri: garaje cerrado en Clovis Way
12|Remy Herbert (naranja)|Cayo Lento: cancha entre Nautilus Lane y Surfside Drive
13|Rion Yapa (plateado)|Crosstown: garaje lleno de cajas de zapatillas, bajo la autopista, al oeste de Down Town Pawn
14|Rion Yapa (azul)|Washington Beach: detrás del centro médico St. Vitus
15|Rion Yapa (naranja)|Waning Sands: aparcamiento al este del puente Flamingo Parkway
16|Lev Volkov (bronce)|La Perle: segunda planta de un bloque, tercer apartamento. Fuerza la puerta
17|Lev Volkov (plateado)|Capri: garaje al oeste de Vela Rota Drive
18|Lev Volkov (dorado)|Leaf Links: cancha del patio de la mansión
19|Demario Richardson (bronce)|Salton: garaje de más a la derecha, en un estante. Fuerza la puerta
20|Demario Richardson (plateado)|Ocean Beach: azotea de Alpha Sports
21|Demario Richardson (dorado)|Port Gellhorn: almacén de Joyería Buck's
22|Noah Marcus (bronce)|Islas de Rialto: garaje en la isla Vespucci, sobre la mesa de billar
23|Noah Marcus (plateado)|Tequesta: carpa de Tequesta Retreat, sobre una mesa
24|Noah Marcus (dorado)|Cayos Riquezas: torre de vigilancia al oeste de Mile Zero
#liberty-city-wrath
1|Atonga Alaalatoa|Belville: gradas del campo de rugby
2|Alvin Orlowski|La Perle: apartamento 16 del bloque amarillo
3|Dartanyon Pearson|Cayo Lento: casa con alarma en Sunset Drive, mueble de la tele
4|Armando Ibarra Jr.|Cayo Gloriana: caseta del vigilante de playa, al sur
5|Bruce Goosen|Puerto de Vice City: edificio de bomberos, pasillo de personal
6|Tayson Briggs|Salton: balcón trasero del edificio cian, SO 7th Avenue
7|Christian Yee (plateado)|Capri: gradas de la pista de atletismo
8|Christian Yee (rojo)|Hamlet: trastienda del 24/7 del este, con alarma
9|Christian Yee (azul)|Ocean Beach: callejón entre edificios, bajo la segunda escalera
10|Anthony Poke II (plateado)|Washington Beach: caseta naranja al este de Jia Luxury Condos
11|Anthony Poke II (rojo)|Washington Beach: gimnasio Ajax, piso superior
12|Anthony Poke II (azul)|Bahía de Peacock: escaleras de una casa frente a Emory Avenue
13|James Bowery (plateado)|Ocean Beach: arriba de varios tramos de escalera, junto a la puerta de cristal
14|James Bowery (rojo)|Southside: banco junto al estanque de patos
15|James Bowery (azul)|Waning Sands: jacuzzi tapado al sur de Mamey Circle
16|B'Ryan Barnett (bronce)|Crosstown: azotea, junto a una silla
17|B'Ryan Barnett (plateado)|Cayo Lince: furgoneta de comida en Loggerhead Road
18|B'Ryan Barnett (dorado)|Rockridge: encima del cartel de Alpha Sports
19|Robbie Stine (bronce)|Cayo Catalán: garaje cerca de Ocean Sound Road
20|Robbie Stine (plateado)|Monte Kalaga: oficina de Stone Hills Sawmill
21|Robbie Stine (dorado)|Crosstown: casa del perro, caja fuerte del dormitorio del fondo. El código cambia en cada partida: está en una nota, junto a la puerta de la cocina. También valen explosivos
22|Thien Trinh (bronce)|Grayson: lápida con balón, frente a la iglesia
23|Thien Trinh (plateado)|Gellhorn: granja al norte de la cárcel estatal
24|Thien Trinh (dorado)|Watson Bay: alto del faro de Bitehouse
#los-santos-corkers
1|Aoi Watanabe|Islas Frampton: al noroeste de The Steel Drop, caja amarilla
2|Víctor Maravilla|Gellhorn: nevera de la cafetería del motel Starlet|!
3|Si-woo Choo|Mariana Norte: vagón amarillo al norte de la Xero de Grassrivers
4|Miguel Ayala|Moreau: cabaña del centro de visitantes, al sur del río
5|Xavier Gómez|Hamlet: nevera del Car Wash de Vine Street
6|Jesús de Fuente|Hamlet: balcón superior del bloque ocre, Galerina Street
7|Terrence Jackson (plateado)|Condado de Lummox, zona este: contenedor de la finca de los enanos de jardín
8|Terrence Jackson (rojo)|Belville: piscina de una casa aislada, SR-120
9|Terrence Jackson (azul)|Mariana Norte: andén de Amloco, al este de Big Pine
10|Jonah Clemmons (plateado)|Watson Bay: escritorio de una casa al este de Kingston Road
11|Jonah Clemmons (rojo)|Salton: patio cubierto con mesas de ajedrez, SO 4th Street
12|Jonah Clemmons (azul)|Southside: tejado de Sloppy Joe's, Gator Plaza
13|Samuel Buono (plateado)|Grassrivers: torre de radio junto a la gasolinera
14|Samuel Buono (rojo)|Tequesta: andén de Tequesta Norte, sobre un banco
15|Samuel Buono (azul)|Watson Bay: balcón de la casa de madera, Seabell Avenue
16|Franklin Turner (bronce)|Belville: garaje con bandera de Cellerica, Grace Avenue
17|Franklin Turner (plateado)|Waning Sands: garaje junto a Catalan Boulevard
18|Franklin Turner (dorado)|Capri: pasillo de arriba en Coconut Cove Court
19|Carlos Larios (bronce)|Ocean Beach: bajo un voladizo, junto a una nevera portátil
20|Carlos Larios (plateado)|Balsero: oficina de correos, junto a la puerta oeste
21|Carlos Larios (dorado)|Rockridge: suelo de una azotea, junto a unas sillas
22|Anthony Herndon (bronce)|Frogswater: garaje al oeste de la pista Thrillbilly
23|Anthony Herndon (plateado)|Aeropuerto de Vice City: escritorio de la sala de detrás de Objetos perdidos. Al entrar te busca la policía
24|Anthony Herndon (dorado)|Tequesta: motel Sunrise, Bayside Dr. Garaje trastero del sur, por la persiana: caja fuerte pequeña de la balda de abajo. No hace falta código, se fuerza
#los-santos-panic
1|Carl Camp|Ambrosía: gradas de Willow Avenue
2|Lloyd Robinson|Tequesta: planta de arriba de la sala de control del puente
3|Marquise Bernard|Cayo Lento: barril ante la tienda de Kenton
4|Santiago López|Cayo Lento: casa rodante de Peach Palm Drive
5|Oluwa Mohammed|Rockridge: apartamento de una planta intermedia, escritorio del cuarto de atrás
6|Jackson Belton|Little Cuba: barandilla de la planta más alta de un bloque
7|Nikkander Orlov (plateado)|Watson Bay: cobertizo junto al río Pelican
8|Nikkander Orlov (amarillo)|Southside: porche de la casa salmón, SO 12th Street
9|Nikkander Orlov (morado)|Waning Sands: garaje en Mamey Circle
10|Jakob Markic (plateado)|Little Cuba: sobre las lavadoras de fuera
11|Jakob Markic (amarillo)|Tallaloko: canasta de la casa con perros
12|Jakob Markic (morado)|Tequesta: planta de arriba de la estación, en un banco
13|Damarion Carter (plateado)|Washington Beach: terraza del edificio Avast
14|Damarion Carter (amarillo)|Waning Sands: valla publicitaria junto a la gasolinera
15|Damarion Carter (morado)|Ocean Beach: barandilla de la segunda planta, frente al ascensor
16|Chibuike Bello (bronce)|Ambrosía: nevera de la casucha con pancartas, Meadowlark Road
17|Chibuike Bello (plateado)|Little Cuba: tejado de Payday Loans, junto a una silla de jardín
18|Chibuike Bello (dorado)|Waning Sands: garaje en Flamingo Parkway, junto a Watkins
19|Terrance Ericks (bronce)|La Perle: estante de un garaje
20|Terrance Ericks (plateado)|Decor District: corcho de la sala de personal
21|Terrance Ericks (dorado)|Salton: azotea del edificio Aguilar
22|Quinton Allen (bronce)|Tallaloko: caravana al oeste de The Steel Drop
23|Quinton Allen (plateado)|Ambrosía: caja fuerte de la 115, motel Big Day
24|Quinton Allen (dorado)|Emerald Springs: caja fuerte de la casa abandonada, por el tejado. Código 23554, según un jugador
#los-santos-pounders
1|Granian Beach|Watson Bay: habitación de una casa en Kingston Road
2|Zander Paton|Waning Sands: caseta al final del paseo, al norte
3|Lionel Taber|Cayo Lento: baño de la casa de fiesta de Dolphin Drive, desde el capítulo 3
4|Tyson Brooks|Waning Sands: garaje al sur de la I-297
5|Benjamin Quintana|Ambrosía: alféizar junto al campo de rugby
6|Bingo Johnson|Port Gellhorn: nevera de una caravana al oeste
7|Sione Apa (plateado)|Rockridge: apartamento 23, última planta. Escritorio de la habitación del fondo
8|Sione Apa (rojo)|Tequesta: gimnasio de Vice Seven Condominiums
9|Sione Apa (amarillo)|Grayson: pasarela de un edificio junto a la SR-45
10|Dravy Mease (plateado)|Washington Beach: balcón trasero en Cubera Lane
11|Dravy Mease (rojo)|Hamlet: barandilla del aparcamiento de Skeeter's
12|Dravy Mease (amarillo)|Ocean Beach: zona de ejercicio Muscle Sands, dentro del contenedor, colgado de las taquillas
13|Maximus Goldbart (plateado)|Southwind: porche al final de Cangrejo Street
14|Maximus Goldbart (rojo)|Salton: patio de Juliet Terrance, mesa de ajedrez
15|Maximus Goldbart (amarillo)|Waning Sands: garaje junto a Flamingo Parkway
16|Rider Butler (bronce)|Balsero: salón de una caravana
17|Rider Butler (plateado)|Millport: estación de tren, en el suelo, junto a un banco
18|Rider Butler (dorado)|Ocean Beach: zona de una piscina, sobre un banco
19|Laki Maivia (bronce)|Grassrivers: caravana al suroeste del lago Cottonmouth, caja fuerte 44017
20|Laki Maivia (plateado)|Ocean Beach: azotea con luces moradas, junto al equipo de gimnasio. Sube por la escalera de la última planta
21|Laki Maivia (dorado)|Islas de Rialto: piso superior de una casa en Casanova
22|Randolph Topolski (bronce)|Vice-Dale Sur: cobertizo de Farmers Walk
23|Randolph Topolski (plateado)|Cañón de Manifest: altillo de Farmer Scrumpy, por el tractor
24|Randolph Topolski (dorado)|Tequesta: azotea del Fenestra Plaza
#lucha-libre-clandestina
1|Chico Bonez|Hamlet: gradas junto al ring, Grisette Avenue
2|Judas Sterling|Cayo Gloriana: tejado del estadio Aqua
3|Axel Hughes|Ambrosía: sofá tras la caravana verde, Elm Street
4|Cherry O'Glade|Mariana Norte: vagón amarillo junto a Seabell Avenue
5|Katie K|Rockridge: edificio Harper Simmons. Ascensor de la derecha hasta la azotea; en el borde, junto a unas sillas de plástico
6|Chrissy DeAngelo|Monte Kalaga: porche de la cabaña The Boulder Cabin, junto a la puerta y una mochila
7|Luke X|Lummox Suroeste: caravana junto a la SR-73
8|Shovel|Punta Wild Hog: caravana al final de la pista
9|Blood Smith|Cañón de Manifest: casa del árbol, al noreste del rancho
10|L. Heavy|Watson Bay: grúa del muelle noroeste
11|J.D. Wild|Grassrivers: casucha cerca del Motel Manatee
12|Danny McLean|Watson Bay: patio del edificio granate, junto a un saco
#bailarines-del-delights
1|Vicki|Southside: tejado de una casa en SO 11th Street, subiendo desde un coche
2|Nicole|Hamlet: apartamento alto de Formosa Avenue, mesita de noche
3|Harley|Port Gellhorn: Delights Cabaret, asiento junto a la pared este
4|Thelma|Cayo Lento: sala superior de la torre de Badger
5|Amber|Isla Draper: al sur, lado norte del edificio de los puestos de guardia, en una cabina de teléfono amarilla
6|Kandi|Little Cuba: baño del apartamento sobre la farmacia, NO 4th Avenue
7|Crystal|Centro: balcón trasero de New Quay Plaza
8|Tracy|Salton: cuarto junto a la azotea, Westbrook Drive
9|Nevaeh|Bonanza: edificio medio caído por el acantilado, al sur del pueblo
10|Perla|Cayo Lento: tejado del edificio circular de Dolphin Drive
11|Cleo|Cayo Lento: balcón exterior de la torre de Badger, caja amarilla
12|Daisy|La Perle: gasolinera Xero, corcho de la sala de personal
13|Lucky|La Perle: caravana con un cenador azul, Caldonia Blvd con NO 9th Avenue. Cómoda del dormitorio
14|Cyrus|Centro: torre de comunicaciones del Driscoll Tower
15|Agente XXX|Port Gellhorn: baño junto a la barra del club, cuando reabre tras el capítulo 2
16|Mario|Southside: tejado junto al puente ferroviario, al noroeste
17|Lance|Ocean Beach: caseta del socorrista, en el escritorio, junto al portátil
18|Chip|Watson Bay: baño de una casa en Kingston Road
#americas-next-top-hooker
1|Kalvyn|Crosstown: azotea de Big House Storage, en una cabina de teléfono junto a la puerta de la escalera
2|Chastity|Salton: contenedor con muñecas, aparcamiento de Lusting Sensations
3|Crystal|Port Gellhorn: dormitorio en Ignatius Road. Requiere varias visitas en días distintos
4|Diego|Tequesta: torre de control junto al puente de South Vice Avenue
5|Skyla|Tequesta: junto a la recepción del motel Velvet Palm
6|Bambi|Vice Beach: callejón de detrás del restaurante Ciao Mangione!, sobre unos escalones, junto a una silla
7|Boris (bronce)|Washington Beach: cuarto trasero de la gasolinera Xero, sobre un colchón
8|Boris (plateado)|Millport: dentro de un tanque industrial grande y vacío
9|Boris (dorado)|Mariana Norte: muelle industrial cerca de SO 3rd Avenue
10|Kalisha (bronce)|Monte Kalaga: camping al sureste del embalse, sobre un saco
11|Kalisha (plateado)|Bonanza: final del muelle de piedra del suroeste
12|Kalisha (dorado)|Capri: torre de agua cerca de la pista de atletismo
13|Drake (bronce)|Cañón de Manifest: baño de hombres de Three Needles
14|Drake (plateado)|Islita al este de Cayo Lento, junto a una silla
15|Drake (dorado)|Moreau: mina MacAlister, edificio en ruinas, sobre un banco de trabajo
16|Beverly (bronce)|Belville: en lo más alto de la torre de comunicaciones de los campos quemados, junto a una silla caída
17|Beverly (plateado)|Vice-Dale Sur: garaje de una casita al noreste de Bluegrass
18|Beverly (dorado)|Cayos Riquezas: islita norte, junto a una silla
19|Angel (bronce)|Bancos de arena: islita norte, caseta del muelle
20|Angel (plateado)|Grassrivers: edificios en cúpula al este de Big Pine
21|Angel (dorado)|Islas de Rialto: azotea de una mansión en la isla Catalana
22|Sapphire (bronce)|Ambrosía: sótano de una casa de campo, junto a la cama
23|Sapphire (plateado)|Moreau: maletero de un coche rojo aplastado por un desprendimiento
24|Sapphire (dorado)|Grassrivers: torre al norte de Watson Bay. Hace falta un vehículo alto
#bailarinas-del-jack-of-hearts
1|Kadisha (rojo)|Mariana Norte: vagón al sur de la cantera Breakwater
2|Kadisha (morado)|Gellhorn: edificio abandonado de Butternut Road
3|Kadisha (rosa)|Salton: casa bajo la autopista, sobre un colchón. Rompe la puerta
4|Kelly (rojo)|Port Gellhorn: caravana junto a Gellhorn Avenue, cómoda
5|Kelly (morado)|Tequesta: contenedor rojo frente al motel Velvet Palm
6|Kelly (rosa)|Belville: baño trasero de la Xero del sur
7|Christel (rojo)|La Perle: azotea de un bloque naranja grande, junto a las tumbonas. Sube por la escalera exterior
8|Christel (morado)|Ocean Beach: azotea de Sixth & Harper. Ascensor hasta la planta 4 del aparcamiento y luego la escalera
9|Christel (rosa)|Salton: baño trasero de la gasolinera Ron
10|Brianna Blue (rojo)|Grassrivers: almacén del poblado al oeste de Gullet
11|Brianna Blue (morado)|Capri: cuarto de personal de la Xero del sureste
12|Brianna Blue (rosa)|Moreau: Cabaña de los forajidos, por el sótano
13|Malena (rojo)|Belville: casa de los maniquíes, mesa de maquillaje
14|Malena (morado)|Emerald Springs: escalera de caracol de la torre de Hickory Road
15|Malena (rosa)|Monte Kalaga: torre de observación cerca de la presa Dawson
16|Jemila (rojo)|Rockridge: azotea de Lisette's Food Store. Sube por la escalera de atrás y trepa la valla
17|Jemila (morado)|Ocean Beach: Fairbanks Pharmacy, trastienda de arriba. Entra por la escalera exterior
18|Jemila (rosa)|Bahía de Peacock: azotea del bloque amarillo, frente a Luxury Condominiums
19|Zaria «RI RI» Luckett (bronce)|Balsero: encima de una valla publicitaria, subiendo dos escaleras de mano
20|Zaria «RI RI» Luckett (plateado)|Port Gellhorn: vagón abandonado junto a la US-9
21|Zaria «RI RI» Luckett (dorado)|Isla Little Hardin: playa del sur, junto a una silla
22|Monali$a (bronce)|Kelly Sur: baño de hombres del parque Boundary
23|Monali$a (plateado)|Islas Featherstone: lo alto del Meerwunder
24|Monali$a (dorado)|Cayo Abismo: islita del sureste, junto a una barca
25|Lexi Campbell (bronce)|Leonard Norte: búnker cerca de una casa del árbol, en el límite del condado, sobre un colchón
26|Lexi Campbell (plateado)|Pantano de Buckskin: antigua tienda para adultos, despacho
27|Lexi Campbell (dorado)|Port Gellhorn: caja fuerte de un edificio de Gellhorn Avenue
28|Vanessa (bronce)|Leonard Norte: letrina exterior, en un estante
29|Vanessa (plateado)|Salton: azotea de Juliet Terrance
30|Vanessa (dorado)|Bayside: caja fuerte de Uncle Jack's, Velo Fino Drive. Código 7869
31|Priscilla Pace (bronce)|Monte Kalaga: porche de la casa rosa, al norte de la presa Dawson
32|Priscilla Pace (plateado)|Cayos Pámpano: caseta al norte de la isla mayor
33|Priscilla Pace (dorado)|Capri: torre al norte del lago Tortoise
34|Jada Watts (bronce)|Port Gellhorn: casa con alarma en Bastion Street
35|Jada Watts (plateado)|Cayo Lince: playa del sur, frente a una tele
36|Jada Watts (dorado)|Gellhorn: torre de radio al sur del motel Starlet
#bailarinas-del-nine1nine
1|Aimie (rosa)|Cayo Lento: baño de hombres de The Rusty Anchor
2|Aimie (morado)|Capri: balcón de la casa multicolor, cerca de Vela Rota Drive
3|Aimie (rojo)|Pantano de Buckskin: caseta del centro
4|Braelynn (rosa)|Gellhorn: valla de Xero en el circuito, detrás de la X
5|Braelynn (morado)|Millport: piso de arriba de un edificio abandonado, junto a un colchón
6|Braelynn (rojo)|Kelly Norte: Observatorio Hoffman, por detrás
7|Chrissie (rosa)|Port Gellhorn: casa destartalada de Baywood Road
8|Chrissie (morado)|Cañón de Manifest: cueva junto a la vía del tren
9|Chrissie (rojo)|Moreau: dentro de la mina MacAlister, en una toalla de playa junto a un charco
10|Lavinia (rosa)|Millport: destilería clandestina junto a un supermercado abandonado. Sube por la escalera de atrás y entra por el tejado
11|Lavinia (morado)|Moreau: vagón rojo. Dispara a las bombonas para entrar
12|Lavinia (rojo)|Isla Draper: oficina de la refinería Xero
13|Lenora (rosa)|Rockridge: último piso de un bloque de tres plantas, sobre una mesa
14|Lenora (morado)|Tequesta: escalera junto a la entrada del aparcamiento de Food & Pharmacy
15|Lenora (rojo)|Tequesta: sofá amarillo frente a los apartamentos Saint Malo I, en Tequesta Retreat
16|Georgia (rosa)|La Perle: casa en ruinas frente a Zenon's Pawn Shop, sobre un colchón
17|Georgia (morado)|Cayo Lento: almacén junto al Pay 'n' Spray
18|Georgia (rojo)|Millport: terraza de una caravana
19|Jesenia (bronce)|Balsero: encima de un depósito de agua grande, junto a una silla de plástico
20|Jesenia (plateado)|Cayos Pámpano: fiesta en el agua, mesa con sombrilla rosa
21|Jesenia (dorado)|Islas de Rialto: casa de Neptune Circle, piso superior
22|Clarissa (bronce)|Little Cuba: azotea de un bloque de forma rara, junto a las tumbonas. Sube en ascensor
23|Clarissa (plateado)|Capri: garaje de una calle sin salida
24|Clarissa (dorado)|Mariana Norte: torre de Leonida Industrial Services, junto a una silla roja. Escalera de mano larga
25|Meghan (bronce)|Crosstown: planta de arriba de Vice City Pawn, en un estante del almacén. Tiene alarma
26|Meghan (plateado)|Waning Sands: playa al oeste del puente, junto a un colchón
27|Meghan (dorado)|Kelly Sur: valla de King Gator, junto a una gasolinera
28|Serena (bronce)|Monte Kalaga: embalse, junto a un granero rojo, delante de un sofá azul
29|Serena (plateado)|Grayson: sillón de la playa del suroeste
30|Serena (dorado)|Bahía de Peacock: garaje de la mansión de Palladia Lane
31|Louise (bronce)|Salton: tejado de un edificio abandonado, por la escalera y otra de mano
32|Louise (plateado)|Belville: baño de hombres junto a Caravel Court
33|Louise (dorado)|Balsero: azotea del casino Merlin's Palace, junto a un rifle de francotirador
34|Julia (bronce)|Punta Wild Hog: casucha junto a la torre de la pista
35|Julia (plateado)|Bahía de Peacock: azotea de Bounty Plaza
36|Julia (dorado)|Ocean Beach: patio de Ocean Beach Apartments, junto a unas revistas. Sube por la escalera del callejón y baja al patio
#leyendas-de-ratface
1|Ratface (morado)|Tallaloko: patio trasero de una casa al este del lago
2|Ratface (granate)|Capri: caseta de perro en Coconut Cove Court
3|Ratface (azul)|Grassrivers: recinto de la pitón, parque Marshland
4|Estafa (morado)|Crosstown: pasarela de una valla publicitaria, detrás de Cell Phone Zone
5|Estafa (granate)|Capri: torre en el campo de maíz del este
6|Estafa (azul)|Cayo Gloriana: muelle tras el estadio Aqua
7|iFred (morado)|Balsero: caravana, en un estante a los pies de la cama
8|iFred (granate)|Watson Bay: castillo infantil en Kingston Road
9|iFred (azul)|Centro: Vice Dock, tejado de un edificio pequeño junto a la noria. Escalera por detrás
10|Iluminatiti (morado)|Belville: garaje de Grace Avenue, tablón de corcho
11|Iluminatiti (granate)|Stockyard: azotea junto a Dr Froogal, apoyado en una pared. Sube por la escalera del callejón
12|Iluminatiti (azul)|Hamlet: nevera de un apartamento al oeste de Formosa Avenue
13|Capitán Kreus (morado)|La Perle: escalón de la puerta trasera de la casa de la mesa de ping-pong
14|Capitán Kreus (granate)|Cayo Corsario: baño de mujeres del área de descanso
15|Capitán Kreus (azul)|La Perle: azotea de un garaje en ruinas, sobre un murete
16|Swallow (morado)|Port Gellhorn: caravana al oeste, estante de discos
17|Swallow (granate)|Salton: andén del noroeste, junto al ascensor
18|Swallow (azul)|Salton: mesa de pícnic junto a Juliet Terrance
19|Ratmóvil (morado)|Pantano de Buckskin: torre de madera del centro
20|Ratmóvil (granate)|Tallaloko: zona de desagüe al este del lago, en el suelo del piso de arriba
21|Ratmóvil (azul)|Capri: LTD del norte, sobre el microondas
22|Todd Lang (morado)|Parque Richard Barebone: torre de la playa sur
23|Todd Lang (granate)|Waning Sands: piscina cubierta al noroeste de Evergreen
24|Todd Lang (azul)|Tequesta: trastienda de la Xero de Bayside Drive
25|Woker (morado)|La Perle: Ruth & Tamar's Market, almacén de atrás, en los palés de debajo de una estantería
26|Woker (granate)|Watson Bay: archivador del minisúper Randy
27|Woker (azul)|Cayo Lento: banco blanco de The Wonder Shop
28|La muerte de Swallow (morado)|Crosstown: tercera planta de un edificio justo al norte de la autopista, sobre una cómoda
29|La muerte de Swallow (granate)|Southside: casa verde junto a SO 9th Avenue
30|La muerte de Swallow (azul)|Cayo Lento: salón de una casa de Surfside Drive
31|El dúo desastroso (morado)|Mariana Norte: porche de la cabaña 2, al norte del río
32|El dúo desastroso (granate)|Kelly Sur: playa al sur de la pista de Gellhorn, ante un sofá
33|El dúo desastroso (azul)|Ambrosía: cúpula de la casa con nave espacial
34|Traición en la edad de plata (morado)|Watson Bay: baúl blanco de una casa en Baypoint Road
35|Traición en la edad de plata (granate)|Cayo Lince: baño de mujeres junto a la playa
36|Traición en la edad de plata (azul)|Ocean Beach: cuarto de personal del LTD de Seaview Boulevard
#right-wing-el-heroe-de-america
1|Incendiario (rojo)|Grayson: piso de arriba de Williams Guest House, en una estantería
2|Incendiario (blanco)|Watson Bay: camping al norte del río Pelican, tablón
3|Incendiario (azul)|Cayo Catalán: pasarela de la playa, al norte del Oceanario
4|Right Wing (rojo)|Bayside: vestíbulo de VC Heights
5|Right Wing (blanco)|Monte Kalaga: tablón al noroeste de la presa Dawson
6|Right Wing (azul)|Gellhorn: torre de piedra al oeste de la cárcel
7|Presidente Blunt (rojo)|Port Gellhorn: valla publicitaria al oeste de Pearl House
8|Presidente Blunt (blanco)|Capri: patio en Rusty Town, al norte del LTD
9|Presidente Blunt (azul)|Port Gellhorn: nevera de una caravana
10|Tío abuelo Sam (rojo)|Washington Beach: baño de la gasolinera Ron, isla Oldboy
11|Tío abuelo Sam (blanco)|Ambrosía: entrada del bar Anakala Sam's
12|Tío abuelo Sam (azul)|Leonard Norte: garaje al norte del lago Leónida, en la mesa que hay junto a un coche rojo
13|La mujer culta (rojo)|Stockyard: azotea junto a Chido!, sobre un murete, al lado de una silla de jardín. Sube por la escalera del callejón
14|La mujer culta (blanco)|Cayo Lento: casa rodante en Scuttlebutt Drive
15|La mujer culta (azul)|Crosstown: Globe Oil Food Center, escritorio de la oficina de personal
16|Elle (rojo)|Balsero: valla publicitaria junto a Fresh Mexican Food, al lado de una silla
17|Elle (blanco)|Bahía de Peacock: nevera del apartamento 006, SO 5th Avenue
18|Elle (azul)|Little Cuba: Ron Stop 'n' Snack, puerta de la nevera de la sala de personal
19|Presidenta Quinn (rojo)|Hamlet: chimenea de la casa abandonada, Vine Street
20|Presidenta Quinn (blanco)|Monte Kalaga: oficina de un recinto vallado al suroeste
21|Presidenta Quinn (azul)|Tallaloko: en lo alto de una valla publicitaria, al norte, junto a la escalera
22|Inmigrantasma (rojo)|Cayo Abismo: baño de mujeres de Douglas Drive
23|Inmigrantasma (blanco)|La Perle: casa con alarma del centro del barrio, puerta de la nevera
24|Inmigrantasma (azul)|Ambrosía: torre de agua junto a Willow Avenue
25|Camión de Right Wing (rojo)|Frogswater: torre al sur del taller de Thrillbilly
26|Camión de Right Wing (blanco)|Vice-Dale Sur: sofá ante una casa al norte de Bluegrass
27|Camión de Right Wing (azul)|Ambrosía: bajo las gradas de la pista de carreras
28|Derecha contra izquierda (rojo)|Port Gellhorn: coche de choque junto a la noria
29|Derecha contra izquierda (blanco)|Millport: baño de Rushwood Logging, al sur del lago Tallaloko
30|Derecha contra izquierda (azul)|Watson Bay: barril del porche de Beachie's Bar
31|Deseo ardiente (rojo)|Capri: azotea de Temmer, bajo las letras rotas
32|Deseo ardiente (blanco)|Waning Sands: garaje de la casa en venta, Mamey Circle
33|Deseo ardiente (azul)|Ambrosía: cuarto de personal de la Xero, US-35
34|Rojo, blanco y bum (rojo)|Emerald Springs: baño de hombres tras la gasolinera
35|Rojo, blanco y bum (blanco)|Port Gellhorn: caravana al norte de Washburn Avenue, lavadora
36|Rojo, blanco y bum (azul)|Balsero: azotea al norte de Delgado & Sons
#universo-ed-comics
1|Cápsula (azul)|Tequesta: mesa de ajedrez tras el motel Velvet Palm
2|Cápsula (rosa)|Ambrosía: baño de una caravana en Meadowlark Road
3|Cápsula (naranja)|Belville: aparcamiento junto a Catalan Boulevard
4|Cirujano general (azul)|Vice-Dale Oeste: sala de servicio tras un 24/7
5|Cirujano general (rosa)|Port Gellhorn: nevera de una caravana tras Eager Beaver Express
6|Cirujano general (naranja)|Hamlet: oficina del minisúper de Jupiter Road
7|Diagnóstica (azul)|Crosstown: caravana bajo la autopista, en la barra de la cocina
8|Diagnóstica (rosa)|Vice-Dale Sur: valla publicitaria de la I-97
9|Diagnóstica (naranja)|Cayos Descalzos: nido del centro de visitantes. Lleva paracaídas
10|Efecto secundario (azul)|Port Gellhorn: caravana al sur de Baywood Road, armario
11|Efecto secundario (rosa)|Tallaloko: mostrador de Finn's Diner, al este del lago
12|Efecto secundario (naranja)|Rockridge: baño de personal de la gasolinera Xero, en el suelo
13|Vacunador (azul)|Hamlet: valla publicitaria tras la armería Big Shots
14|Vacunador (rosa)|Grassrivers: cobertizo de Souvenirs Lost Mines
15|Vacunador (naranja)|Capri: balcón trasero de Deli Vivi's
16|Dr. Placebo (azul)|La Perle: garaje de la lavandería La Perle Coin Laundry, en una estantería
17|Dr. Placebo (rosa)|Bayside: Ron Stop 'n' Snack, estantería del almacén de personal
18|Dr. Placebo (naranja)|Vice-Dale Oeste: garaje abandonado en una colina, cerca del lago Three Toe, en una estantería
19|MIR (azul)|Pantano de Buckskin: barril al este de Kowaachobe
20|MIR (rosa)|Decor District: edificio abandonado, sobre los andamios. Se ve la escultura de la pistola rosa
21|MIR (naranja)|Centro: azotea del Snakepit. Escalera tras una pared rota, en la esquina noroeste
22|Fornicator (azul)|Pantano de Buckskin: torre del hoyo 17 del campo de golf
23|Fornicator (rosa)|Gellhorn: playa al oeste del circuito, junto a un sofá
24|Fornicator (naranja)|Kelly Sur: papelera de la gasolinera Xero
25|Hueso de la risa (azul)|Balsero: caravana abandonada, cajón de la cocina
26|Hueso de la risa (rosa)|Hamlet: baño trasero de Globe Oil
27|Hueso de la risa (naranja)|Port Gellhorn: torre blanca del norte
28|Feminémesis (bronce)|Cayo Cimarrón: torre de Aerostat Road
29|Feminémesis (plateado)|Aeropuerto de Vice City: dentro de una caravana, sobre una lavadora
30|Feminémesis (dorado)|La Perle: azotea junto al taller Janjak. La escalera está en una guarida de los San4San
31|Ratface (bronce)|La Perle: edificio vacío frente al Pay 'n' Spray, en un sofá
32|Ratface (plateado)|Hamlet: tejado tras el estudio Layin' Ink
33|Ratface (dorado)|Ocean Beach: en lo alto de la torre de detrás de la policía. Ascensor hasta la planta 4 del aparcamiento y luego la escalera
34|Ala derecha (bronce)|Cayo Lento: tejado de la gasolinera 24/7
35|Ala derecha (plateado)|Bahía de Peacock: callejón tras Wells Rosa
36|Ala derecha (dorado)|Aeropuerto de Vice City: apartamento de Park Apartments, sobre una mesa`;
const CS={};for(const b of CT.split('#').slice(1)){const [s,...L0]=b.trim().split('\n'),set=CRO.find(c=>c.u.endsWith('/'+s)),m={};for(const l of L0){const [k,n,d,f]=l.split('|');m[k]=[n,d,f]}
CS[set.id]=Array.from({length:set.max},(_,i)=>{const e=m[i+1];return{id:'c-'+s+'-'+(i+1),n:(i+1)+'. '+(e?e[0]:'Cromo sin documentar'),d:e?e[1]:'Vandal aún no ha publicado dónde está',u:'',miss:!!(e&&e[2])}})}
const croN=c=>CS[c.id]?has(CS[c.id]):Math.min(get(c.id),c.max),croT=()=>CRO.reduce((s,c)=>s+croN(c),0),croF=()=>CRO.filter(c=>croN(c)>=c.max).length;
const WK=[['Puntos de interés','puntos-de-interes-de-waink',mk('wp',`
Viejo Goliat|Ambrosía: noroeste, Magnolia Rd con Sycamore Ave. Es el árbol gigante
Cartel de Vice City|Vice-Dale Oeste: letrero gigante entre el lago Three Toe y el aeropuerto
Gigante de Bonanza|Bonanza: gigante de madera en una colina con bosque, al sur del pueblo
Hogar experimental de Cayo Lince|Cayo Lince: casa de hormigón medio hundida, junto a la orilla
Fábrica de papel de Lawton Co.|Moreau. Aquí salen las gorras de Mario
Huerto de manzanas de Farmer Scrumpy|Cañón de Manifest: granero grande en lo alto de la colina, entre los manzanos
Amigos de la Libertad de IAA|Centro: muro con dedicatoria, en el parque pequeño
Edificio no identificado|Isla Little Hardin, búnker presidencial
Thicc Herbie|Cayo Abismo. Escanea el dirigible de Cayo Cimarrón
Radomo de Cayos Riquezas|Cayos Riquezas: cúpula del radar en la isla más al sur, al oeste de Mile Zero
Feria de Gellhorn|Port Gellhorn: noria de la feria abandonada
Periscopio del centro|Centro: torre mirador del parque. Escanéala desde el suelo, apuntando arriba
Faro de Santa Lucía|Isla Little Hardin: letrero en la base del faro
Sky Ride|Emerald Springs: parte alta de la atracción, junto al río
Torre de observación del Valle de Pelican|Grassrivers: al norte del parque de caravanas Paradise
Cabaña de los forajidos|Moreau: casa medio derruida al final de un camino lateral, en las montañas
Faro de Belpoint|Belpoint: faro de acero de la punta sur
Puesto de observación de Kalaga|Monte Kalaga: roca con grafitis en un saliente, entre ruinas
Mojones de Grayson|Monte Kalaga: montón de piedras en la cima de una colina, donde se cruzan cuatro carreteras
Observatorio Hoffman|Kelly Norte, al sur de la pista de Moonstone Highway
Dock Ring|Centro: noria del muelle largo. Camina por el muelle hasta que quepa entera en pantalla
Iglesia de la congregación Grayson|Grayson: puerta principal del edificio, en el centro del pueblo
Base de radares|Punta Wild Hog: cúpula de la torre de radar, junto a la pista
La gran urbe de la granja Howe Dairy|Emerald Springs: silo pintado de vaca, junto a la CR-62
Torre de I+D de Badger|Cayo Lento: torre gris de hormigón del centro, a una manzana de la casa de Navidad
Estadio Aqua|Cayo Gloriana: edificio alargado del estadio, en la costa
Torre de agua de Tucker's|Emerald Springs: depósito de agua de la granja de cítricos, al norte
Sahara Arena|Centro: letrero grande del lado que da al agua
Estadio Fleeca|Rockridge: letrero de delante del estadio, en el borde oeste
Anfiteatro de Tallaloko|Monte Kalaga, al noreste del embalse
Estadio de Courtland Park|Cayo Catalán: letrero de la entrada, en el centro del cayo`)],
['Curiosidades','curiosidades-de-waink',mk('wc',`
Aerodeslizador estrellado|Bancos de arena, isla más al sur
Pecio del Meerwunder|Islas Featherstone: carguero volcado en el centro del archipiélago
Residencia antiazúcar|Ambrosía: casa sola en mitad de una obra, al oeste
Embarcación espía abandonada|Cayos Pámpano: barco varado en la punta sur de la isla más al sudeste. Se entra por la escotilla del centro
Camp Moonflower|Emerald Springs: cartel del campamento, en Emerald Springs Dr
Tiburones muertos|Isla de la bahía de Wetman: hilera de tiburones en una isla larga y estrecha
Huellas fosilizadas|Moreau: bajo un puente del valle, al suroeste de la mina MacAlister
Fiesta en la playa|Cayos Pámpano: plataforma de madera junto al muelle, en una isla cercana a la de «Señal»
Zona fantástica|Lummox Suroeste: casita roja de hadas en el bosque, entre dos arcos, cerca de Grayson
Sirena expuesta|Cayo Catalán: tanque de la trastienda del almacén, al este del Oceanario. Hay que entrar
Ruinas imperiales españolas|Monte Kalaga: torre en ruinas del oeste. Entra en la base si no sale el aviso
Sustancia misteriosa|Tallaloko: barro verde bajo la escalera de una alcantarilla, al sudeste
Casa de Halloween|Capri: casa con adornos de Halloween, en el centro
Casa de Navidad|Cayo Lento: casa llena de adornos navideños, en el centro
Dino Golf|Frogswater: letrero del campo abandonado, al sur
Casa de los anticisterna|Isla de la bahía de Wetman: casa principal de la isla con forma de Y
Casa abandonada|Emerald Springs: casa cubierta de hojas, al borde del pantano, al suroeste
Mirador de los enamorados|Monte Kalaga: arco de madera al borde de un acantilado, al suroeste
Cementerio de mascotas|Grayson: lápidas pequeñas junto a la SR-73, al sur
Piano de la isla desierta|Cayos Descalzos, extremo oeste de la bahía de Gambit
Coches de arena promocionales|Ocean Beach: coches de arena a tamaño real, en la playa
Topiario de Belville|Belville: seto con forma de serpiente, en un jardín de Harmony Dr, al sur
Esqueleto de Cayo Abismo|Cayo Abismo: animal varado en la costa sur
Esqueleto de la bahía de Wetman|Isla de la bahía de Wetman: costa sur de una de las islas del centro
Esqueleto de Cayo Ganso|Cayo Ganso: costa norte, al nordeste de Mile Zero
Motor C0-B8|Moreau, al oeste de la mina MacAlister
Restos del C0-B8|Islas Featherstone: cráter en el centro de una isla pequeña
Fuselaje del C0-B8|Islas Featherstone: cráter junto a la costa oeste de la isla grande del este
Gran entrada|Isla Dalton: placa al pie de la escultura grande
Señal|Cayos Pámpano: poste indicador antiguo, en el centro de la isla más grande
Casa con una nave espacial|Ambrosía: nave en el tejado, Maple Ln con Cedar St
Estanque colorido|Sur del lago Cottonmouth, Longneck Trail
Corral para FANI|Watson Bay: granero con forma de ovni, detrás de una casa del norte de Kingston Rd
Cenote Selkie|Emerald Springs: baja la escalera iluminada y escanea desde el muelle
Plunge Masters Deep Sea Chalet|Cayo Lento: mural del lateral del centro de buceo, al sur`)],
['Esculturas','esculturas-de-waink',mk('we',`
Nieve de Leónida|Centro: parque donde se cruzan Mariner's Hwy y Catalan Blvd
Dame todo tu petróleo|Decor District: pistola gigante que apunta a un mural del suelo, al sur
Gominolas de FLAM|Bayside: ositos que flotan en el agua, frente a Panos Plaza
Estatua del Centro de visitantes de Grassrivers|Cayos Descalzos: estatua de animal en Old Fort Rd, frente al centro de visitantes
Tiranosaurio del desguace|Monte Kalaga, al sur del río Moreau
Placa de Fatal Incursion|Cayo Lento: junto al agua, en la punta suroeste, cerca de Cayo Cimarrón
Escultura de Triangler|Cayo Corsario: marlín en el agua, al sur
En carro al Valhalla|Lummox Suroeste, junto a Rockledge Road
Monumento a Leónida|Gellhorn: pilar en lo alto de un acantilado con bosque, sobre Port Gellhorn
Madre Rushwood|Millport: estatua de madera en Tallaloko Lake Rd, a la entrada del patio de carga
Señuelo grande|Ocean Beach: parque de la punta sur
Jardín de Catalan Boulevard|Bayside: mano gigante con un pajarito, junto al agua
Coloso|Bahía de Peacock: estatua de bronce que parece de roca, en Marina Vista Cir
Monumento de Blanco|Isla Salton, islas de Rialto
Tótem del pantano|Pantano de Buckskin: tótem de madera, detrás de la placa del pantano
Fuente de píxeles|Tequesta: fuente de bloques, Catalan Blvd con South Vice Ave
Mascota de Thrillbilly|Frogswater: muñeco de neumáticos junto a la pista, al oeste
El Gran Pavo de Capri|Capri: estatua del parque junto al agua, al este
El ascenso de Neptuno|Washington Beach, bajo el puente de Flamingo Parkway
Escultura del Museo de Arte de Vice|Washington Beach: emoji delante del museo, al sur
The Wonder Whale|Cayo Lento, Lemon Street
Estatua de Princess Robot Bubblegum|Washington Beach: tres estatuas frente al Hotel Y
Monumento a la supremacía de Leónida|Cañón de Manifest: monolito con caballos, cerca de la SR-73, al oeste`)],
['Vallas de Peewees','vallas-publicitarias-de-peewees',mk('wv',`
Valla de Lummox|US-628, entre Grayson y el monte Kalaga||!
Valla de Mariana|US-82, norte de Grassrivers, entre Hamlet y Capri||!
Valla de Vice-Dale|Entre la US-10 y la US-35, al oeste de la Ron de Balsero||!
Valla de Leonard|SR-27, noroeste de Waning Sands, junto al golf Mount Hailes||!`)],
['Marcas de los Anticisterna','marcas-de-los-anticisterna',mk('wa',`
Señal 1|Washington Beach: Mariposa Avenue, junto a un poste de luz
Señal 2|Washington Beach: frente a Wash Haus, Northside Avenue
Señal 3|Washington Beach: cerca del restaurante del hotel High Tide
Señal 4|Washington Beach: Oleander Boulevard, frente al hotel Sapphire
Señal 5|Washington Beach: aparcamiento de Barlow Street, ante los baños azules
Señal 6|Ocean Beach: D Street, frente a Fuji Kitchen
Señal 7|Ocean Beach: Cabega Street, frente a Tootsie Katz
Señal 8|Ocean Beach: rotonda al oeste de Barlow Street
Señal 9|Ocean Beach: curva de Portside Lane
Señal 10|Ocean Beach: Grape Street, junto a Rococo Rich
Señal 11|Ocean Beach: alcantarilla de Huevo Street con Almirante Causeway
Señal 12|Ocean Beach: este de Huevo Street, frente a The Banana Hole
Señal 13|Ocean Beach: Shore Drive con Seaview Boulevard
Señal 14|Ocean Beach: alcantarilla de Koko Boulevard, junto a Luxx Artemis Heights
Señal 15|Ocean Beach: extremo sur de Shore Drive, junto a las torres Positano`)]];
const WKN={'marcas-de-los-anticisterna':'Solo se pueden escanear 10 de las 15, en el orden que quieras.','vallas-publicitarias-de-peewees':'Salen al leer en Snapmatic la publicación de Mr. Enigma (lata magenta). A Vandal le apareció tras «Paletos sobre ruedas», en el capítulo 2. Con las cuatro escaneadas, habla con el encargado de la tienda Peewees de Belville: te da una gorra y una camiseta para los dos. No dejes las cuatro: según mis cuentas, sin ninguna te quedas en 99 de las 100 que pide el 100 %.'};
WK.forEach(w=>w[2].forEach(i=>{i.z=i.d.split(':')[0]}));
const waiN=()=>WK.reduce((s,w)=>s+has(w[2]),0);
const MUR=mk('mur',`
Arquitectura lagunar|Rockridge: azotea de Northbrook Drive con Santiago Avenue, esquina noroeste||!
Teatro de cumplimiento|Centro: tejado de Piker Financial Center, desde el punto de salto base||!
Servicio de extracción|Centro: helipuerto de New Quay Plaza, esquina noroeste||!
Dolores privatizados, ganancias socializadas|Ocean Beach: fachada del aparcamiento, desde Barlow Street||!
Has firmado los términos y condiciones|Crosstown: NE 2nd Avenue. Espera a que pase el vagón de colores||!`);
const AHO=cn('aho',`
Colchones|10|Bayside, Little Cuba, La Perle, Salton, Balsero, Tequesta y Southside
Neumáticos|8|Centro, Crosstown, Tequesta, Rockridge y La Perle
Ruedas|9|Centro, Little Cuba, Crosstown, Rockridge y La Perle
Neveras|9|Centro, Tequesta, Salton, Peacock, Crosstown y La Perle
Sillones|7|Bayside, Little Cuba y Rockridge
Televisores|8|Centro, La Perle, Tequesta y Decor District
Contenedores|15|Bayside, Centro, Little Cuba, La Perle, Tequesta, Stockyard y Decor District
Conos|13|Centro, Salton, Tequesta, Southside, Rockridge, Crosstown, La Perle y Decor District
Cubos|11|La Perle, Salton, Tequesta, Peacock y Decor District
Palés|13|Centro, Crosstown, Salton, Peacock y Southside
Sillas|9|Centro, Tequesta, Peacock, Crosstown, La Perle y Decor District`);
const FLA=cn('fla',`
Cayos Riquezas|1|Edificio junto al radomo, al oeste de Mile Zero
Cayos Pámpano|1|Norte de la isla mayor, junto a una casucha
Cayo Ganso|2|Dentro de una casucha y entre las rocas
Cayo Abismo|1|Playa del suroeste
Cayo Lento|5|The Wonder Whale, Surfside Drive, Sunset Drive y Sunbelt Highway
Cayo Corsario|1|Estanque junto a Ocean Sound Road
Grassrivers|4|Lago Cottonmouth, ciénaga Gullet y Sweetbay Road
Watson Bay|6|Callejones, jardines y porches
Belpoint|10|Faro, muelle, yate volcado y costa oeste
Capri|6|Cerca de Vela Rota Drive y Fortuna Street
Port Gellhorn|10|Alrededor del autocine y de The Akery Inn
Isla Draper|1|Basurero de la bahía, bajo una nevera
Ambrosía|6|Calles, estación de tren y granja
Pantano de Buckskin|2|Charca con un sillón y colchones
Vice-Dale|39|Hamlet, Southside, Peacock, Tequesta y más. Vandal detalla 11 por ahora
Waning Sands|6|Barrio embarrado, Mamey Circle y Flamingo Parkway
Isla Little Hardin|2|Playa del faro
Parque Richard Barebone|2|Bote de madera y arena
Belville|2|Grace Avenue y Harmony Drive
Leonard Norte|1|Junto al lago Leónida
Islas Featherstone|8|Barco encallado y playas del norte
Bonanza|2|Junto al muelle y en un islote
Grayson|1|Porche junto a la SR-45
Monte Kalaga|1|Cueva tras una cascada
Moreau|3|Vagones abandonados e isla Hyde
Islas Saint Attaway|2|Cueva junto a la playa`);
const OTR=[];

const INT=mk('int',`
Baile de graduación letal|Cayo Lento: buzón tortuga en Dolphin Drive, al norte de la tienda de Kenton
En lo alto de las tierras|Southside: SO 3rd Avenue, frente a Soul Casera Reggie's
La ruina del hechicero|Watson Bay: esquina de Beaumont Avenue con Longship Drive
Badlands Revenge|Capri: buzón ataúd ante la Casa de Halloween, junto a Fortuna Street
La humanidad contra el espacio|Ambrosía: Reservoir Street, al suroeste de la pista de carreras
Buenas noches, preciosa, buenas noches|Islas de Rialto: buzón faro en Neptune Circle, isla Vespucci
Petroyonqui del desierto|Waning Sands: buzón seta al norte de Mamey Circle`);
const JAS=mk('jas',`
Perilla cuadrada|Cayo Lento: caravana al este de The Rusty Anchor, sobre la cama
Moño alto con trenzas rojas|Cayo Lento: tejado del edificio circular de Dolphin Drive
Patillas chuleta|Watson Bay: recepción del motel Plaza Island
Bigote de herradura|Watson Bay: casa de Kingston Road, sobre una silla
Mullet platino con undercut|Port Gellhorn: balcón superior de una casa, junto a dos tumbonas
Punta ondulado rubio claro|Cayo Catalán: terraza de una mansión, junto a la piscina
Buzz cut verde y rojo|Southside: callejón entre los tejados de Gator Plaza
Bigote hipster|Tequesta: terraza del rascacielos Eternity
Buzz cut leopardo arcoíris|Bayside: mesa de ajedrez en un patio con lonas verdes
Buzz cut rosa|Balsero: casa entre NO 26th Street y NO 25th Place
Leñador|Balsero: caravana de NO 22nd Place, al sur del taller de Randy
Van Dyke|Decor District: pasarela sobre el parking del centro comercial
Cortina rubio-castaño|Ocean Beach: terraza de la piscina del hotel Emerald`);
const LUC=mk('luc',`
Estrella del pop|Cayo Abismo: playa de Cascade Drive, junto a una puerta cerrada
Colorete puesta de sol|Cayo Lento: casa de Sunset Drive, al este de Nifty Threads, sobre la cama
Recogido alto y pinza mymy|Capri: segundo piso de una casa en Coconut Cove Court
Ondas playeras lila-marrón|Gellhorn: piscina del motel Starlet, junto a una silla azul
Ahumado azul|Port Gellhorn: piscina de un motel al norte, cerca de la I-404
Encarnado gótico|Hamlet: almacén del Sequoia Theater
Buzz cut con telaraña|Hamlet: casa junto al ring de lucha libre
Brillo pop años 80|Balsero: oficina de Worn Out Warehouse
Doble recogido alto rosa|La Perle: apartamento 5 de un bloque amarillo
Ojos de tigre|Stockyard: almacén de fachada pintada en NE 15th Street, planta alta
Recogido floral y flequillo cortina|Decor District: garaje cerrado de NE 17th Street
Recogido en punta con flequillo cortina|Ocean Beach: azotea del hotel Annabelle
Ojos de gato naranja-púrpura neón|Ocean Beach: ático de Luxx Artemis Heights, junto a la barbacoa
Corte pixie|Washington Beach: azotea del hotel Albany
Ojos de gato rosas con diamantes|Belville: casa de los maniquíes, entre Prosperity Street y Grace Avenue`);
const TAT=mk('tat',`
The Freedom Raft|Cayos Pámpano: plataforma de madera al norte
Home Street Home|Gellhorn: al oeste del motel Starlet, sobre banquetas
The Bridge to Enlightenment|Gellhorn: bajo el puente con grafitis, al noreste del Starlet
Bola va, dinosaurio|Frogswater: patio trasero de Dino Golf
Calavera de Circles of Hell|Port Gellhorn: parque de caravanas del norte
Desliz hasta el fin|Bancos de arena: islita más al sur
Hombres de Marte y mujeres de Venus|Ambrosía: jardín de la casa con nave espacial
La torre / La sacerdotisa|Kelly Norte: Observatorio Hoffman, por detrás
Humanatí y sirena seductora|Cayo Catalán: almacén al este del Oceanario
Cinturón de lucha libre clandestina|Hamlet: sofá bajo la pancarta de B.A.M., en Grisette Avenue
Escultura del monstruo de Vice City|Washington Bay: bajo el puente de Flamingo Parkway
Even death can't part us|Monte Kalaga: camping al sureste del embalse
Punto grafiteado|Monte Kalaga: torre de observación al oeste de la cima
Gnomo de bosque de fantasía|Lummox Suroeste: techo de una caravana al sur de Grayson
Ciervo zombi|Grayson: Alquileres Benson. Abre de noche, tras ver al gato negro fantasma
Mercancía varada|Islas Featherstone: contenedor azul junto al barco encallado
Vaquero y vaquera errantes|Bonanza: iglesia abandonada. Lleva explosivos para las tablas`);
const LIS=mk('lis',`
The Vault|Cartel rosa del club The Vault, a la izquierda de la taquilla. Se entra por el aparcamiento
The Sniper of La Perle: folleto 1|Aunt Zola's Soul Food, tablero de corcho
The Sniper of La Perle: folleto 2|TWA Ponya Tattoo, en Del Rio Boulevard, mesita junto a la puerta
The Sniper of La Perle: folleto 3|Drip Drops, en Del Rio Boulevard, sobre el mostrador
The Sniper of La Perle: folleto 4|Jack of Hearts, segunda planta, cabinas de grabación. Desde el capítulo 3`);
const HAW='https://heistatlas.com/en/guide/weapons/legendary/',GFG='https://gta6fg.com/loot/weapons/';
const MF='https://metaforge.app/gta-6/gta-6-unique-weapons-locations',GG='https://games.gg/grand-theft-auto-vi/guides/luxury-watch-locations-grand-theft-auto-6-known-finds/';
const REL=mk('rel',`
Cayo Lento: Ark Royal Quantum|Caja fuerte en Dolphin Drive. Depende de quién viva allí; visto en el capítulo 3. La misma casa puede salir en Capri o en Ambrosía
Cayo Lento: Laurent Alcázar|Casa de fiesta en Dolphin Drive. Cerrada al principio; abierta en el capítulo 3
Watson Bay: Ark Royal Quantum|Escritorio, en el robo de La Polilla Negra
Cayo Lince: Octane «Elite»|Segunda planta, en el robo de Ockola Way
Belpoint: Ark Royal Ashore|Caja fuerte de un yate volcado, al sur de la isla: 731997
Capri: Ark Royal Ashore Chrono|Dormitorio de una casa en Ravella Drive
Capri: Laurent Argonaut|Cama de un dormitorio en Clovis Way
Capri: Ark Royal Ashore|Mesita de noche en Coconut Cove Court
Capri: Ambassador|Cómoda de un dormitorio en Coconut Cove Court
Port Gellhorn: Octane «Orca»|Mesa de la bolera Kingpin
Southside: Ark Royal Ashore|Encimera, en el robo de los PTT Youngin$
Southside: Laurent Argonaut|Centro Comunitario, en el mismo robo
Cayo Catalán: Laurent Argonaut|Balcón trasero en Ocean Sound Road
Washington Beach: Ark Royal Ashore Chrono|Campamento entre arbustos de una playa: Washington Beach, islas Dalton y Washington, Cayo Catalán o sur de Waning Sands. Ve por la mañana, con un solo personaje, y sigue al perro que ladra
Little Cuba: Haute Grandeur|Caja fuerte de un apartamento sobre una farmacia
Little Cuba: Ambassador|Segundo piso, en el robo de los Guardia Brothers
Rockridge: Laurent Argonaut|Caja fuerte de Augie's Accounting
Balsero: Submerge|Almacén de Levelheaded Co., con Domestibot
Balsero: Ark Royal Ashore|Despacho del edificio Saber Shipping
Balsero: Octane «Midas»|Oficina del almacén de Leónida Carrier
Islas de Rialto: Octane «Kaleidoscope»|Dormitorio de arriba en la isla Casanova
Ocean Beach: Submerge «Ratface»|Ático de Luxx Artemis Heights
Waning Sands: Ark Royal Ashore|Dormitorio principal en Mamey Circle
Leaf Links: Ark Royal Quantum azul|Jason. Vice Beach: armario del garaje de la mansión de Delamore Drive|${GG}
Islas de Rialto: Ark Royal Ashore Chrono rosa|Lucía. Villa del sur de Neptune Circle, mesa del dormitorio de arriba|${GG}
Islas de Rialto: Ambassador dorado|Lucía. Villa del norte de Neptune Circle, mueble de la tele del dormitorio de arriba|${GG}
Ocean Beach: Haute Grandeur verde|Jason. Azotea del edificio Condatis, en el sofá|${GG}
Vice Beach: Haute Grandeur rojo|Lucía. Encargo de Gene: elige encubrirlo. Si le cuentas la verdad a su mujer, no te lo dan|${GG}|!
Puerto de Vice City: Ambassador turquesa|Lucía. Cuarto de almacén de la terminal E|${GG}
Crosstown: Ambassador «Breakfast»|Lucía. Hotel Marbelle, caja fuerte de la planta baja: 955214. El código se ve en la azotea, tras la escena embrujada|${GG}
Aeropuerto de Vice City: Octane «Plutus»|Lucía. Park Apartments, al este: ático, segundo apartamento por la derecha|${GG}
Aeropuerto de Vice City: Ark Royal Ashore negro|Jason. Sala de detrás de Objetos perdidos. Al entrar te busca la policía|${GG}
Tallaloko: Ambassador «Sprunk»|Jason. Cabaña marrón al oeste del lago, mesita de arriba|${GG}
Millport: Haute Grandeur azul|Jason. Contenedor amarillo SCOOP en lo alto de la pila, al noroeste del puerto. Hace falta la radial del capítulo 3; llega en helicóptero|${GG}`);
