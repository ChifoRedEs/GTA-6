/* Desafíos, trucos y códigos */
const DES=[['Combate',`Velocidad mortal|3 muertes en menos de 30 s
Combate cuerpo a cuerpo|5 seguidas con armas cuerpo a cuerpo, sin morir
Combate con explosivos|3 enemigos con un solo explosivo
Tiros a la cabeza|4 en un solo uso de concentración
Tiroteo desde vehículos|5 en menos de 1 min sin bajarte
Francotirador y sigilo|7 enemigos desprevenidos sin que te detecten
Ataques incendiarios|5 enemigos con fuego en menos de 15 s
Tiros a la cabeza con revólver|6 sin recargar ni cambiar de arma
Disparos a distancia|3 en menos de 10 s a 91,5 m con francotirador
Explosivos potentes|8 enemigos en menos de 20 s sin recibir daño`],
['Crimen',`Robo|5 peatones
Atracos|3 tiendas en un día
Robo de coches|3 vehículos a un Pay 'n' Spray en un día
Ola de robos|500 $ a peatones en un día
Robo de coche de policía|Aguantar 5 min buscado en un vehículo policial
Robo de arma de policía|Del maletero de 5 vehículos distintos
Ola de atracos|2 tiendas en cada uno de los 5 condados en menos de 20 min
Remolque policial|Remolcar uno ocupado durante 1,6 km sin parar
Ola de robos de coches|10 fabricantes distintos en menos de 30 min
Profesional del robo de coches|100.000 $ vendiendo robados en un día`],
['Exploración',`Ubicaciones de WAiNK|Escanear 4
Rascacielos|Subir a los 5 más altos de Vice-Dale
Cromos coleccionables|3 en cada uno de los 5 condados
Enciclopedia|Descubrir 100 animales, vehículos y armas
Descubrimientos submarinos|Explorar 25
Paseo en tren|1,6 km en cada condado en un día
Tesoros submarinos|Encontrar 85
Pecios de agujero negro|Encontrar los 11
Viaje por carretera|Todas las localidades en un día, bajando solo a repostar
Vuelos por helipuertos|41 en menos de 10 min, a 30,5 m o menos`],
['Aptitud física',`Miembro del gimnasio|Apuntarte a uno
Viajes a pie|8 km en un día
Ciclista profesional|24 km en un día
Profesional de la natación|4,9 km en un día
Entrenamiento equilibrado|Una serie en cada tipo de máquina en un día
Rutina de fuerza|Nivel 4 con los dos durante 5 días seguidos
Rutina de cardio|Nivel 4 con los dos durante 5 días seguidos
Carrera en Waning Sands|A pie desde el muelle de The Tip en menos de 13 min
Natación en Tequesta|Del Retiro de Tequesta a la isla Starfish en menos de 15 min
Ciclismo en Southwind|De la casa Williams (Grayson) a Chicky's Tiki en menos de 22 min`],
['Tiendas',`Modificador de vehículos|5 modificaciones en un taller
Haciendo la compra|250 $ en minisúper o licorerías en un día
Armas a tutiplén|3 armas cortas y 3 largas
Cuidado personal|Más de 1.000 $ en peluquerías y salones
Con armas y mucho estilo|Mejoras estéticas en 5 cortas y 5 largas
Como un pincel|Más de 5.000 $ en ropa
Vehículo personalizado|Más de 20.000 $ en una visita al taller
Con armas hasta los dientes|Más de 50.000 $ en Ammu-Nation
Modificaciones a lo loco|Más de 125.000 $ en talleres
Buen colchón|Ingresar 1.500.000 $ en BuckMe`],
['Deportes',`Principiante en baloncesto|3 canastas distintas en un día
Principiante en golf|18 hoyos en menos de 30 min con 3 bajo par
Racha de baloncesto|10 seguidas en menos de 2 min
Racha de billar|Ganar en 3 sitios distintos en un día
Gira de baloncesto|Una canasta en cada condado
Profesional del golf|Los dos campos en un día, con par o mejor
Tres embocadas|Tocar 3 bandas antes de embocar
Profesional del baloncesto|Encestar en las 100 canastas
Rompiendo la bola 8|Embocar la negra en la rotura
Doble hoyo en uno|Dos seguidos en una partida`],
['Supervivencia',`Muertes de caimanes|3 salvajes
Pez grande|9,1 kg o más
Tiro preciso|Medalla en las dos galerías en un día
Captura del día|3 peces con cada tipo de señuelo en un día
Amante de la zoología|Estudiar 20 especies
Amante de la pesca|4 especies en menos de 6 min
Profesional del tiro preciso|Oro en el desafío de as en 3 eventos seguidos
Racha de caza|Jabalí, cascabel y pantera en menos de 15 min sin daño
Profesional de la pesca|Una pieza de cada especie
Leyenda de la caza|Los 8 animales únicos`],
['Vehículos',`Descubrimiento de vehículo|Examinar 6 distintos
Caballito|0,4 km seguidos
Racha de victorias|Ganar con un muscle car, un deportivo y un superdeportivo
A todo trapo|3,2 km a más de 161 km/h
Salto de puente levadizo|Más de 31 m, 3 veces sin bajarte
Velocidad máxima|282 km/h en coche, furgoneta o moto
Aterrizaje en tren|Con un avión, sobre un tren en marcha
Salto del Oceanarium|Desde 0,8 km de altura al tanque de orcas o delfines
Victoria en el rally|Thrillbilly, Gellhorn y Boone seguidas en un día
Salto del tren|Moto, 23 m y caer en un tren en marcha, 2 veces en 20 min`]].map(([t,x])=>[t,mk('des-'+slug(t),x)]);
const TRU=[['Dinero, salud y mundo',`250.000 $|URDLULDR|Completar la historia
Blindaje corporal|DULUUUUUDD|100 entrenamientos
Concentración ilimitada|DUUDUDUDUR|Completar la historia
Subir el nivel de alerta del mapa|LDRDUDU|Perder 25 veces una búsqueda de 3 estrellas
Subir el nivel de búsqueda|LDRDURU|Perder 50 veces una búsqueda de 3 estrellas
Sin daño por caídas|DUUUUUUUD|Sobrevivir a 20 caídas de 12 m o más
Paracaídas|RULURULUR|50 saltos desde 90 m o más
Borrachera|ULRUULRULR|Gastar 2.500 $ en alcohol
Cambiar el clima|DRUDRUR|Descubrir todo el mapa
Adelantar la hora|DRUDRUU|10 relojes de lujo
Parar la hora|DRUDRUL|20 relojes de lujo`],
['Armas',`Munición al máximo|DURDLLUUDL|25 medallas de bronce de tiro
Munición infinita|DURDLLUDDD|25 medallas de plata de tiro
Sin recargar|DURDLLUDDU|25 medallas de oro de tiro
Todas las armas explosivas|RULURULUL|Lanzar 100 granadas
Munición incendiaria|DURDLDURDD|Quemar a 100 enemigos
Escopeta explosiva|DURDLDURDL|Dar a 100 enemigos con explosivos
Lanzacohetes H-AT|RULURULUU|Explotar 100 vehículos
Botellas explosivas|DULLRDDUL|Lanzar 100 molotovs
Más fuerza de ataque|DULLRDDUD|Completar la historia
Pelotas explosivas|DULLRDDUR|20 enemigos con explosivos`],
['Vehículos',`Reparar el vehículo|RDDRDRRD|Quedar primero en 10 carreras de los tres circuitos
Nitro sin límite|RDDRDRRL|50 acrobacias
Más potencia al chocar|DULLRDLUD|25 muertes con un vehículo
Maibatsu Boomazoom|LURDLLUL|5 desafíos de tiendas
Truffade Thrax|LURDLRUU|Todos los desafíos de tiendas
Maibatsu Sanchez|LURDLLRU|5 desafíos de crimen
Western Zombie Bobber|LURDLLUD|Todos los desafíos de crimen
Speeder 700 GT|LURDLDUU|5 desafíos de combate
Bravado Banshee|LURDLRUL|Todos los desafíos de combate
BMX Tuff|LURDLLUR|5 desafíos de forma física
Vapid Dominator del 65|LURDLRLR|Todos los desafíos de forma física
Helicóptero Sea Sparrow|LURDLUUR|5 desafíos de exploración
Nagasaki Carbon RS|LURDLLUU|Todos los desafíos de exploración
Avión Mallard|LURDLUUU|5 desafíos de vehículos
Progen Emerus|LURDLRUR|Todos los desafíos de vehículos
Taxi Stanier|LURDLRRL|5 desafíos deportivos
Brimstone Golfer|LURDLRUD|Todos los desafíos deportivos
Hidrodeslizador|LURDLDUR|5 desafíos de supervivencia
Tanque Rhino|LURDLRLU|Todos los desafíos de supervivencia
Caza P-996 Lazer|LURDLUUD|Los 80 desafíos
Flamenco hinchable|LURDLDUD|Romper 50 flamencos
Ambulancia|LURDLRRR|Descubrirla en Progreso
Camión MTL Pumper|LURDLRRU|Descubrirlo en Progreso
Excavadora HVY Bulldozer|LURDLRRD|Descubrirla en Progreso`],
['Filtros',`Hora dorada|DDURRULLUU|4 horas de la mano con tu pareja
Azúcar glas|DDURRULLUR|Escanear toda la basura espacial con WAiNK
Cámara estenopeica|DDURRULLUD|25 operaciones ilegales en pareja
Selva de neón|DDURRULLUL|Descubrir los 16 coches Girlypop
Antaño|DDURRULLRU|Descubrir el tanque Ridgway
Cataclismo|DDURRULLRR|Descubrir el Vamos de Martha
Cinta de vídeo|DDURRULLRD|50 actividades en pareja
Espejo oscuro|DDURRULLRL|Ganar 500.000 $ vendiendo vehículos
Migraña|DDURRULLDU|Aguantar 6 minutos con 6 estrellas
Casa de muñecas|DDURRULLDR|8 horas con tu pareja
Chicle|DDURRULLDD|Los 24 cromos de Vice City Flamingos
Avance rápido|DDURRULLDL|50 meditaciones
Ojo de pez|DDURRULLLU|Pescar 100 peces
Vieja gloria|DDURRULLLR|50 tiendas robadas en pareja
Píxeles|DDURRULLLD|Ganar 250.000 $ vendiendo coleccionables
Infierno|DDURRULLLL|Robar 100 vehículos de policía`]].map(([t,x])=>[t,L(x)]);
const COD=L(`Laboratorio de ácido (cap. 1)|0420
Escondite de los NoLeJales, en Ocean Beach|8554013
Escondite de Brian|7700
Casa de Empeño de Ocean Beach|1680
Joyas Richardson|6815
Cromo dorado de Maleek Rivers, en Ocean Beach|02605
24/7 de Ocean Beach (trastienda)|1739
Joyería Donovan Banks, en Bahía de Peacock|0104
Persiana de «Primeras impresiones»|2404
Parque de caravanas Sunrise|6769
Bolera Kingpin|0300
Almacén de Black Eagle, en Balsero (puerta)|789987
Almacén de Black Eagle (caja fuerte)|031462
Puesto de investigación del valle del Pelican|0212
Hangar de Pete (caja fuerte)|3718
Hotel Marbelle, en Crosstown (caja fuerte)|955214
Cabaña Evergreen, en Tallaloko|7304
Garaje de Nancy, en Moreau|6156
Búnker de Frampton|3612
Caseta de Stone Hills, en el monte Kalaga|69185
Dr. Merle, en Frank's Waffles|00-00-02
Puesto del valle del Pelican (ordenador)|CLEAVES
Puesto del valle del Pelican (caja fuerte)|0072
Base submarina de Burg 1, en Cayos Riquezas|80085
Saber Shipping, en Balsero|1122
Club Mount Hailes, en Waning Sands|1818
Fleeca de Cayo Lento (caja fuerte)|1747
Casa abandonada de Emerald Springs, por el tejado|23554
Decor Plaza, en Decor District|9010
Piso de Rockridge (caja fuerte grande)|5454
Pecio de la bahía de Leónida (caja fuerte)|0521
Pawn City, en Salton (puede cambiar)|3562
Kowalski, en Waning Sands (puede cambiar)|9665 o 8041
Casa de Crosstown (cambia)|3340, 3398 o 0026
Piso de la isla Washington (cambia)|8880, 4329 o 0401
Carter Mining, caja del cobertizo (cambia)|0278 o 5594
Empeños Avery, en Port Gellhorn (cambia)|5107, 2276 o 5120
Yate volcado de Belpoint (caja fuerte)|731997
Motel La Cáscara|6969
Brooks Boatworks|6823
Laboratorio de Farm Fix|2121
Escondite de moteros|1982
Almacenaje y logística Chatfield|5800
Almacén de Leónida Carrier|9256
Importación de puros (puerta)|1426
Cobertizo de Carter Mining|9525
Desguace Nova Auto|7777
Almacén de Palmer Fishing|1886
Piso franco de Watson Bay|1819
Búnker de la isla Sharktooth (puerta)|010317
Búnker presidencial (caja fuerte)|2975
Centro clandestino de la IAA|085355
Flashback de la IAA|090607
Ordenador del flashback de la IAA|Presidente - Russo - 0612
Garaje de Cayo Lento|092319
Garaje de 1010, en Salton|1010
Licorería Uncle Jack's, en Bayside|7869
Portátil de Vanessa|Muffins - Reina - 15
Garaje de Vanessa (Del Rio Boulevard)|92665
Caravana al suroeste del lago Cottonmouth|44017
Casa Guardia, en Little Cuba|1965
Laboratorio de Balsero (garaje)|1999
Caja fuerte del Delights, en «Delicias vespertinas»|2008
Garaje del Vamos para Moses, en Lummox|2727
Yonkis de Ambrosía (caja fuerte)|4242
Taller Janjak|4444
Garaje de Red Apple Orchard|360782
Garaje de Anthony's Auto Repair, en Frogswater|120113
Comercio ilegal de zapatillas (segunda caja)|4124
Depósito de Saber Shipping|8046
Instalaciones de Saber Shipping|1122
Depósito de vehículos de Crosstown|5270`);
