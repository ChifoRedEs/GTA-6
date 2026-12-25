/* Flamencos, arte de Ahol y canastas */
/* ---------- uno a uno: flamencos, arte de Ahol y canastas ---------- */
const SB={};
const uno=(cs,p,t,g)=>{L(t).forEach(([k,z,d])=>{const c=cs.find(c=>c.n===g(k,z));(SB[c.id]=SB[c.id]||[]).push({id:p+'-i-'+slug(k),n:/^[A-Z]?\d/.test(k)?k.replace(/^[A-Z]/,'')+'. '+z:k+', '+z,d,u:'',z})});cs.forEach(c=>SB[c.id].length!==c.max&&console.error('faltan',c.n,SB[c.id].length))};
const vI=i=>Math.max(SB[i.id]?has(SB[i.id]):0,Math.min(get(i.id),i.max));
uno(FLA,'fla',`
1|Cayos Riquezas|Isla al oeste de Mile Zero: dentro del edificio que hay al este del radar
2|Cayos Pámpano|Delante de una cabaña, en el mismo sitio que el escaneo de WAiNK de la fiesta de la playa
3|Cayo Ganso|Suroeste de la base militar: cabaña pequeña junto al puente roto
4|Cayo Ganso|En la playa, al sur de esa misma cabaña
5|Cayo Abismo|Orilla al sur de la carretera, mezclado con muchos flamencos normales
6|Cayo Lento|Al sur de The Wonder Whale, delante de la casa decorada con animales
7|Cayo Lento|Al noroeste de The Wonder Whale, en las rocas de la orilla
8|Cayo Lento|Al oeste de Nifty Threads: jardín de la casa con bebedero para pájaros
9|Cayo Lento|Justo al sur de la tienda Kahuna, delante de una casa
10|Cayo Lento|Al este de The Rusty Anchor, tumbado junto a la carretera
11|Cayo Corsario|Punta sur: zona pantanosa, entre flamencos de verdad
12|Grassrivers|Suroeste del lago Cottonmouth, al oeste de unos edificios quemados
13|Grassrivers|Norte de la ciénaga Gullet, tumbado en el agua
14|Grassrivers|Norte de la ciénaga Gullet, de pie dentro de una caja
15|Watson Bay|Borde este: esquina suroeste de un motel rodeado de basura
16|Watson Bay|Al sudeste de la gasolinera Globe Oil: en un hoyo, detrás de una casa tapiada
17|Watson Bay|Al oeste del Pay 'n' Spray, en un porche pequeño entre dos edificios
18|Watson Bay|Al norte de Jim's Mini Mart, delante de una casa con banderas en el balcón
19|Watson Bay|Lado norte: esquina este de una casa medio en ruinas
20|Watson Bay|Lado norte: porche de una casita blanca, al norte de la carretera
21|Grassrivers|Al noroeste de Animal Crackers: cueva entre los dos estanques de la carrera Big Pine
22|Capri|Al norte del taller Capri Classic: jardín de la casa decorada de Halloween
23|Capri|Al suroeste de la peluquería Hair by Clair, en el césped del hotel
24|Capri|Al oeste de Volcano Coffee Co.: jardín lleno de flamencos normales
25|Capri|Al oeste de la gasolinera LTD, delante de una fila de tiendas cerradas
26|Capri|Al oeste de la gasolinera LTD, bajo la esquina nordeste del puente
27|Capri|Al oeste de la gasolinera LTD: lado oeste de la casa pintada de colores
28|Belpoint|Muelle de la punta sudeste
29|Belpoint|Sudeste, donde queman flamencos: delante de la casa blanca grande
30|Belpoint|En la misma zona: esquina de la casita blanca del suroeste
31|Belpoint|En lo alto del faro, junto al escaneo de WAiNK
32|Belpoint|Bahía al noroeste de las casas, junto a un barco volcado
33|Belpoint|Playa oeste, junto a la hoguera y los contenedores
34|Belpoint|Playa oeste, dentro del contenedor abierto
35|Belpoint|Playa oeste, sobre el contenedor amarillo que está medio en el agua
36|Belpoint|Punta norte, junto al muelle de la casa del agua
37|Belpoint|Punta norte, en el mismo muelle que el 36: busca los dos
38|Vice-Dale Sur|Oeste de la central T.H. Power: punta norte del pantano, cerca de dos islas. Hay caimanes
39|Hamlet|Al oeste de Hamlet Thrift: casa verde, al oeste de la comisaría
40|Hamlet|Al oeste de Ramon's Groceries: esquina sudeste de la casa en L que está más al este
41|Hamlet|Oeste del pueblo: patio lleno de basura en la salida de la carrera de BMX
42|Bluegrass|Al oeste del Ammu-Nation de Phil: en un contenedor, cerca de unos cenadores blancos
43|Bahía de Peacock|Al norte de Peacock Estates: jardín de la iglesia de piedra, junto al estanque
44|Southside|Al noroeste de Joyería Empeños, delante de una casa del lado este
45|Southside|Al norte de Reggie's: solar vacío, junto a la basura
46|Southside|Justo al norte del centro comunitario Kamar Devon, delante de una casa
47|Bahía de Peacock|Al sudeste de Los Bollos, delante de una casa. Enfrente está el escaneo «Colossus»
48|Cayo Catalán|Acuario: lado norte del estanque largo de los flamencos, junto a un carrito verde
49|Cayo Catalán|En el mismo estanque que el 48 y junto al mismo carrito: busca los dos
50|Cayo Gloriana|Playa al sur de la depuradora, cerca de otros flamencos caídos
51|Tequesta|Al este del Fleeca: sobre una roca, en el agua que hay delante del edificio cuadrado
52|Salton|Al oeste de Marbles, delante de la casa amarilla
53|Salton|Al este de Vice City Firearms: detrás del edificio en ángulo, tras una puerta de garaje
54|Vice-Dale Oeste|Al oeste del 247, en la esquina de los aseos verdes
55|Vice-Dale Oeste|Al nordeste del Pay 'n' Spray: esquina nordeste de la obra
56|Little Cuba|Al suroeste de la tienda de recuerdos: jardín de una casa beis
57|Centro|Al sur de Top Fun, al este de las carpas naranjas
58|Balsero|Mercadillo, al sur del puesto de comida cubana: entre plantas, junto a la caja eléctrica de la valla sur
59|Balsero|Mercadillo, al oeste de Crown Jewels: en un pasillo, junto a otro flamenco
60|Balsero|Mercadillo, al oeste de Crown Jewels: estantería del pasillo que lleva al muro exterior
61|Balsero|Al sur del bar Zotico's, junto a una barrera de hormigón de la carretera
62|Rockridge|Al oeste de Salon Belle, a la orilla del río
63|Rockridge|Dentro de Empeños Dorado: apoyado en la pared del pasillo trasero
64|Bayside|Hotel Sumerian: quinta planta en ascensor, junto al ajedrez gigante del lado sur
65|Crosstown|Solar vacío detrás de Cross My Heart Tattoos
66|Crosstown|Al sudeste del Jack of Hearts: solar vacío con un cartel de venta
67|La Perle|Al sudeste de Aunt Zola's: jardín de una casa con adornos
68|La Perle|Al noroeste del piso de Tyrone: planta baja del edificio en forma de C
69|Balsero|Al oeste de Drip Drops: pasarela de madera bajo el puente entre Balsero y La Perle
70|La Perle|Al nordeste de Zak's Liquor: patio de un almacén, junto al muro norte
71|Decor District|Al suroeste de Nola: azotea con hierba. Sube por la escalera del este de la tienda
72|Ocean Beach|Al este de la gasolinera LTD: esquina suroeste del bloque estrecho
73|Ocean Beach|Al oeste de Callus: en un balcón. Sube por la escalera del lado este
74|Ocean Beach|Al sur de WHS, delante de una casa que da al parque
75|Islas de Rialto|Punta sur de la isla Vespucci: rocas del borde de la obra. Hay obreros
76|Isla Washington|Al sudeste del Pay 'n' Spray: tras un arbusto, delante de un edificio alargado
77|Pantano de Buckskin|Al nordeste de Kowaachobee Cafe: campamento destrozado, al norte de la carretera
78|Pantano de Buckskin|En el mismo pantano, junto a un árbol caído
79|Isla Draper|Islote de los vertederos, al suroeste: arriba, bajo una nevera volcada
80|Port Gellhorn|Al noroeste de Dirt Merchants, delante de la casa rosa
81|Port Gellhorn|Al norte del taller de Moses, en la esquina de la casa verde
82|Port Gellhorn|Al nordeste del Delights: delante de la recepción del motel Avery Inn, junto a la cabina
83|Port Gellhorn|Al oeste de la caravana de Dunk, delante de la caravana morada
84|Port Gellhorn|Casas más al oeste del pueblo: piscina delante de la casa llena de globos
85|Port Gellhorn|Caravanas al este del motel La Cáscara: casita blanca más cercana al puente del tren
86|Port Gellhorn|Autocine abandonado, al norte de Cash Flow: dentro del edificio largo del borde este
87|Port Gellhorn|Al suroeste de Wasteland Off-Road: jardín de una casa azul
88|Port Gellhorn|Al norte de Wasteland Off-Road: tejado de una casa amarilla, junto a un sofá
89|Port Gellhorn|Extremo nordeste del pueblo: trozo de barro en mitad del río
90|Ambrosía|Extremo sur, pasada la estación de trenes: losa bajo el puente, borde oeste
91|Ambrosía|Al este de Top Fun: esquina de la casa azul que hay al norte de la granja
92|Ambrosía|Al oeste del bar The Thirsty Wolf: dentro del edificio de las banderas y los puestos
93|Ambrosía|Al sudeste de la barbería Captain Starling's: esquina de la casa junto a la bandera de Buddy Krever
94|Ambrosía|Al sur de Biff's Gun Supply: jardín frente al edificio donde se juntan los moteros
95|Ambrosía|Al suroeste de Biff's Gun Supply: adosado verde, en el lado este de la curva
96|Belville|Al sur de Druthers State Bank: patio trasero de una casa, junto a otro flamenco
97|Belville|Al norte de Empowered Electronics: césped de la casa grande en la que se puede entrar
98|Waning Sands|Extremo sur: barro del río, justo al sur del barrio grande
99|Waning Sands|Sur del barrio grande: patio trasero de la casa con piscina cubierta, al suroeste del estanque
100|Waning Sands|En el mismo patio que el 99: busca los dos
101|Waning Sands|Al sudeste de Alpha Sports: hilera de casas de arriba a la derecha, hacia el centro, lado este
102|Waning Sands|Extremo sudeste, casa rosa: entra por la puerta lateral del garaje. Pared del fondo
103|Waning Sands|En la misma casa rosa, detrás: dentro de los arbustos de flores rosas
104|Leonard Norte|Lago Leónida: islote cerca de la orilla norte, junto a un barco volcado
105|Parque Richard Barebone|Orilla este: sobre una roca, un poco al norte del barco naufragado
106|Parque Richard Barebone|Orilla este: en el suelo, dentro del barco naufragado
107|Isla Little Hardin|Al sur del faro del norte: hueco entre las rocas, junto al agua
108|Isla Little Hardin|En otro hueco igual, un poco más al norte que el 107
109|Monte Kalaga|Noroeste, en la salida de la ruta ciclista: salta desde el puente del sur, nada a la cueva y mira la esquina nordeste
110|Grayson|Al nordeste de Ledford Motorcycle Workshop, delante de la casa
111|Moreau|Al nordeste de la gasolinera 247: zona de chatarra de la orilla norte, sobre una roca
112|Moreau|En la misma zona de chatarra, al otro lado de los vagones, cerca de una hoguera
113|Moreau|Al este de Buck Creek Country Store: orilla al este de la guardería
114|Islas Saint Attaway|Isla sur, lado oeste: cueva llena de flamencos, nada más entrar. Con concentración se ven los buenos
115|Islas Saint Attaway|En la misma cueva, más al fondo. Puede estar debajo de otros
116|Bonanza|Noroeste del pueblo: rocas junto al muelle
117|Bonanza|Suroeste: islote del límite sur, punta oeste, algo apartado de los demás
118|Islas Featherstone|Barco encallado, lado este: junto a un brazo metálico largo
119|Islas Featherstone|Barco encallado: sobre un contenedor, un poco al oeste del 118
120|Islas Featherstone|Barco encallado: entre dos contenedores juntos, casi en el agua
121|Islas Featherstone|Barco encallado: en la playa, al oeste de los contenedores
122|Islas Featherstone|En la misma playa que el 121, cerca: busca los dos
123|Islas Featherstone|Isla siguiente, al noroeste del barco: playa llena de flamencos
124|Islas Featherstone|En esa misma isla: playa de la bahía, al norte del 123
125|Islas Featherstone|Extremo nordeste de la isla grande: de pie en el agua, junto a otros`,(k,z)=>FLA.some(c=>c.n===z)?z:'Vice-Dale');
const AHC={'Colchón':'Colchones','Neumáticos':'Neumáticos','Rueda':'Ruedas','Nevera':'Neveras','Sillón':'Sillones','Televisor':'Televisores','Contenedor':'Contenedores','Cono':'Conos','Cubos':'Cubos','Palé':'Palés','Silla':'Sillas'};
uno(AHO,'aho',`
Colchón 72|Tequesta|SO 4th St: apoyado en la escalera exterior de un bloque
Colchón 168|Bayside|Catalan Blvd con NE 4th Ave: muro roto de un aparcamiento vacío
Colchón 433|Salton|SO 6th Ave: edificio rojo, beis y amarillo del sur del barrio
Colchón 318|La Perle|Mirimar Dr: zona de basura de Imperial Plaza
Colchón 292|Little Cuba|NO 5th St: callejón, detrás de una valla
Colchón 74|Ocean Beach|Fig St: callejón de detrás de Cirque de Cuisine
Colchón 62|Ocean Beach|Shore Ct: callejón entre dos edificios, junto a un murete
Colchón 181|La Perle|NO 11th Pl con Del Rio Blvd: contra un contenedor rojo grande
Colchón 133|Southside|SO 3rd Ave: zona de basura junto a la puerta de Violet Villas
Colchón 252|Salton|Bajo el puente de la SR-25, junto a Expresso Cafe & Liquor
Neumáticos 186|Rockridge|NO 9th St: callejón de detrás de J&M Multi Services
Neumáticos 262|Crosstown|North Vice Ave: aparcamiento junto a una obra, en un bolardo
Neumáticos 311|Centro|NO 4th Ct: pilar bajo la rampa de Mariner's Hwy
Neumáticos 460|La Perle|NO 9th Ave: lateral de Auto Repair & Collision, junto a un contenedor
Neumáticos 51|La Perle|NO 11th St: bajo el cartel de Jeff's Discount Center
Neumáticos 140|Vice City|Bayside Dr con El Joven Blvd: solar junto a la gasolinera Arrow
Neumáticos 44|Tequesta|Harbor Sound Dr: obra, donde se juntan dos barreras de hormigón
Neumáticos 188|Vice Beach|Portside Ln: aparcamiento de Beach Rose, entre dos contenedores
Rueda 498|Little Cuba|Papaya Ln: puerta de garaje lateral de Euroform Automotive
Rueda 429|Rockridge|NO 10th Ave: murete entre el bar deportivo y la gasolinera Xero
Rueda 78|Crosstown|NE 5th Ave: callejón de Going Spare Imports, cerca de la subestación
Rueda 114|Crosstown|NO 2nd Ave: acera de Pedro's Paint & Body Shop
Rueda 216|Rockridge|NO 8th St: poste de teléfono en el solar de VCA Motorsports
Rueda 71|La Perle|Coral Ave con Del Rio Blvd: junto a la gasolinera Xero
Rueda 468|Little Cuba|Northbrook Dr: muro hundido junto a una obra, entre dos talleres
Rueda 296|La Perle|Del Rio Blvd: callejón entre Simon's Tires y Victor's Autocare
Rueda 379|Centro|NE 1st St: callejón de Clinkers Family Jewels
Nevera 442|Crosstown|NE 10th St con Mirimar Dr: solar vacío, al pie de una valla publicitaria
Nevera 136|La Perle|Del Rio Blvd: puerta trasera de Tropical Thrift Store
Nevera 207|Salton|Callejón paralelo a Westbrook Dr, junto a un cubo de basura
Nevera 53|Ocean Beach|Callejón del Trinity Theater, junto a un cubo de basura
Nevera 25|Ocean Beach|Atlantic Ave: patio de carga de Hoochie Mama's
Nevera 187|Bahía de Peacock|SO 7th St: callejón de detrás de Cafe Peacock, junto a una caja eléctrica
Nevera 199|Bahía de Peacock|South Vice Ave: esquina de un muro, frente a unos apartamentos
Nevera 49|Balsero|NO 17th St: bajo un poste de teléfono, junto a Logan's Machine Shop
Nevera 319|Centro|NO 6th St: junto a la escalera que va al garaje, cerca de The Vault
Sillón 489|Bayside|Nelo Fino Dr: valla junto a una zona de basura
Sillón 295|Bayside|Catalan Blvd: patio de Cospace, junto a un cubo de basura
Sillón 215|Little Cuba|Solar vacío con un árbol, hacia la 3rd Ave y la 4th Ave
Sillón 205|Ocean Beach|Final de Harborside Ave: zona de basura entre dos edificios
Sillón 11|Ocean Beach|Indigo St: aparcamiento del callejón de detrás de New Shores
Sillón 251|Ocean Beach|D St: callejón entre un bloque rosa y Blue Hamlet
Sillón 487|Rockridge|Santiago Ave: esquina izquierda de los Apartamentos Venture
Televisor 355|Bayside|Rialto Causeway con Mirimar Dr: esquina de un edificio abandonado
Televisor 317|La Perle|Del Rio Blvd: montón de televisores frente a Best Priced Electrical
Televisor 367|Decor District|Crockett Ter: entrada de un edificio turquesa y negro
Televisor 240|Ocean Beach|Barlow St: zona de basura entre dos negocios
Televisor 458|Ocean Beach|Thompson Ct: callejón del edificio Hobbs Milford
Televisor 422|Tequesta|SO 5th St: puerta lateral de Pleonex
Televisor 121|Washington Beach|Oleander Blvd: basura de detrás de Caliber Watches
Televisor 170|Washington Beach|Portside Ln: callejón entre Ring of Fire Chili y un bloque azul
Contenedor 241|Washington Beach|Oleander Blvd: callejón entre Perfect Arch y el banco, junto a una escalera
Contenedor 453|Centro|North Vice Ave: puerta de Sloppy Seconds, tienda abandonada
Contenedor 451|Centro|North Vice Ave: entrada de un callejón, junto al cartel de Opulens
Contenedor 415|Little Cuba|NO 3rd Ave: banco bajo el alero de un edificio blanco con bandera
Contenedor 338|Stockyard|Esquina de la parada Coral Ave - B
Contenedor 410|Decor District|NE 20th St: sobre una caja eléctrica, frente a la óptica
Contenedor 23|Ocean Beach|Shore Dr: sobre el muro del seto de Positano Towers
Contenedor 313|Ocean Beach|Thompson Ct: caja eléctrica de Celosa Hair & Nail
Contenedor 290|Ocean Beach|Indigo St: muro del aparcamiento de Vice-Dale Health Clinic
Contenedor 474|Washington Beach|Barlow St: en la arena de la playa, junto a un cubo azul grande
Contenedor 259|Ocean Beach|Callejón entre Grape St y Fig St: puerta de garaje, detrás de Palm Leaf Cafe
Contenedor 97|La Perle|NO 13th St: sobre un contenedor cerrado, junto a la fábrica Grey Matter
Contenedor 211|Washington Beach|Paseo de detrás del súper Basix, junto al puente de SO 4th St
Contenedor 54|Tequesta|Barentine Dr: caja eléctrica bajo la escalera noroeste de la estación
Contenedor 73|Bayside|Mirimar Dr: bajo la escalera de unos apartamentos verdes, cerca de la parada C
Cono 246|Crosstown|NE 14th St con NE 5th Ave: poste junto al muro de la fábrica Mastodon
Cono 29|Centro|South Vice Ave: pila de tuberías, cerca de los apartamentos bam1
Cono 435|Decor District|Catalan Blvd: entrada norte de la obra Opulence
Cono 492|Centro|NO 4th St: muro sin acabar, en la acera de una obra
Cono 344|Ocean Beach|Thompson Ave: obra junto a Climax Condominiums
Cono 162|Ocean Beach|Thompson Ct: entrada trasera de Accum Tower
Cono 200|Centro|NE 5th St con NE 1st Ave: pilar de las vías elevadas
Cono 183|La Perle|NE 4th St: muro de ladrillo de la fábrica Grey Matter
Cono 399|Rockridge|NO 5th St: aparcamiento de detrás de Bailey's Bail Bonds
Cono 163|Salton|SO 6th Ave: pie del pilar de las vías
Cono 395|Southside|SO 10th Ave con SO 11th St: valla dentro de una obra
Cono 293|Isla Starfish|South Vice Ave con Harbor Sound Dr: farola frente a la obra de Ryder Construction
Cono 12|Centro|NO 4th Ct: poste bajo el puente de la I-97
Cubos 394|Tequesta|Bayside Dr: esquina de la gasolinera Xero, junto a una escalera de tijera
Cubos 212|Decor District|NE 19th St: sobre un contenedor, frente a Têtes à Claques
Cubos 314|La Perle|Saltbank Rd con Del Rio: caja eléctrica de un edificio abandonado
Cubos 271|Ocean Beach|Huevo St: bajo un alero, frente a unos apartamentos blancos y turquesa
Cubos 310|Ocean Beach|Grape St: callejón de detrás de Ava Addair Gallery, junto a una escalera
Cubos 274|Ocean Beach|Atlantic Ct: callejón de detrás de Mart Nouveau, en lo alto de una escalera
Cubos 195|Ocean Beach|Jasmina Blvd: entrada de la planta baja de un edificio sin acabar
Cubos 129|Bahía de Peacock|SO 5th Ave: cuarto de mantenimiento, camino del aparcamiento del teatro
Cubos 171|Salton|SO 8th Ave con SO 4th St: porche de un edificio viejo, bajo una mesa plegable
Cubos 304|Salton|SO 7th Ave: bajo un arbusto, frente a unos apartamentos amarillos
Cubos 437|Washington Beach|Shorebeach Rd: bajo un contenedor verde, junto al edificio Hoopla
Palé 346|Crosstown|NE 1st Ave: lateral de El Gran Salón, junto a la basura
Palé 353|Centro|South Vice Ave: callejón de la entrada de Golden Palms Suites
Palé 307|Centro|Catalan Blvd: lateral del aparcamiento de MVP Park
Palé 50|Southside|SO 3rd Ave: lateral de Cafetería Sofía, al norte de la galería comercial
Palé 234|Ocean Beach|Estadio del parque Hummingbird: contenedor azul de un camino de tierra
Palé 113|Ocean Beach|Harborside Ave con Indigo St: lateral del 247 abandonado
Palé 253|Ocean Beach|Huevo St: aparcamiento de Cruda y Así, detrás de unos apartamentos rosas
Palé 328|Ocean Beach|Barlow St: calle sin salida junto a Aruna Apartments, en un contenedor azul
Palé 134|Ocean Beach|Shore Ct: lado oeste del Dominion Hotel, bajo un poste de teléfono
Palé 432|Bahía de Peacock|SO 5th Ave: lateral del banco Leonida, bajo una escalera
Palé 108|Salton|Westbrook Dr: valla metálica entre la tienda para adultos y Waterway
Palé 154|Southside|SO 9th Ave con El Joven Blvd: muro norte de la gasolinera RON
Palé 434|Ocean Beach|Paseo del parque, junto a la playa: segunda puerta de garaje por la izquierda
Silla 337|Decor District|NE 17th St: puerta lateral del edificio Pizzazz
Silla 436|Crosstown|NE 4th Ave: parte trasera de unos apartamentos beis y rojos, junto a un sofá
Silla 135|Centro|East Royale St: callejón entre New Quay Plaza y Petra Apartments
Silla 169|Centro|NO 6th St: escalera trasera de The Vault
Silla 370|Bahía de Peacock|SO 3rd Ave: puerta lateral de Banquet Bay Marina, en lo alto de una escalera corta
Silla 98|La Perle|NO 11th St: entrada lateral con verja de una galería comercial pequeña
Silla 286|Tequesta|Bayside Dr: pared de Mine Sweeper
Silla 99|Washington Beach|SO 4th St: bajo una escalera verde, junto a Fast Eddie's Pizza
Silla 145|Ocean Beach|Shorefront Ave: paso entre edificios, muro de Josefina Perfect Image`,k=>AHC[k.split(' ')[0]]);
const CAO={M:'Condado de Mariana',V:'Condado de Vice-Dale',K:'Condado de Kelly',R:'Condado de Leonard',X:'Condado de Lummox'};
uno(CAN,'can',`
M1|Cayo Lento|Casa de Jason, en Peach Palm Dr: al pie de la escalera. El balón, en la grava, junto al garaje
M2|Cayo Lento|Patio de detrás de The Red Lotus. El balón, entre un contenedor y una carretilla
M3|Cayo Lento|Pista junto a la playa, zona este. El balón, en el borde sudeste
M4|Cayo Lento|Casa gris de Dolphin Dr. El balón, bajo el remolque de la moto de agua
M5|Cayo Lento|Costa oeste, esquina de Sunset Dr: sobre el garaje. El balón, debajo
M6|Cayo Lento|Dolphin Dr, casa marrón con un pez grande. El balón, dentro del garaje, junto a una caja de cerveza
M7|Cayo Lento|Apartamentos de Ocean Sound Rd. El balón, en la planta baja, en la entrada de la esquina
M8|Cayo Lento|Media pista detrás del hotel, junto a la piscina. El balón, en el suelo
M9|Cayo Lento|Casa junto al agua, al norte. El balón, bajo el pilar, junto al cobertizo
M10|Capri|Pista de atletismo, aparcamiento noroeste. El balón, al final de la pista, junto a unas sillas
M11|Capri|Casa amarilla de Clovis Way. El balón, junto a la casa, bajo el bajante
M12|Capri|Villa de la península noroeste. El balón, en la esquina de la acera
M13|Capri|Coconut Cove Ct, casa de playa. El balón, entre la canasta y el garaje
M14|Watson Bay|Casa azul con un barco, lado norte. El balón, bajo el porche
M15|Watson Bay|Casa beis de Seabell Ave. El balón, en la entrada de hormigón
M16|Watson Bay|Cabaña del río Pelican. El balón, junto a una caja de madera y tres papeleras
M17|Southwind|Casa de playa azul de Cangrejo St. El balón, entre la mesa y el porche
M18|Southwind|Casa de playa amarilla de Langosta St. El balón, junto al camino vallado
K1|Ambrosía|Dúplex verde de Magnolia Rd. El balón, en el césped, entre los dos caminos
K2|Ambrosía|Reservoir St, casa con la canasta frente al garaje. El balón, en el patio trasero
K3|Ambrosía|Casa junto al río, en Reservoir St. El balón, en el garaje, entre una bici y un coche
K4|Ambrosía|Centro de ocio, pista al aire libre: lado nordeste
K5|Ambrosía|Centro de ocio, en el otro lado de la pista. El balón, en el centro
K6|Ambrosía|Casa de Maple Ln. El balón, en la tierra, bajo una ventana
K7|Port Gellhorn|Casa azul y amarilla de Orchard Ave. El balón, junto a unos arbustos rojos
K8|Port Gellhorn|Caravana de Tanglewood Ln. El balón, detrás de la canasta
K9|Port Gellhorn|Gellhorn Ave con Washburn Ave: hay cuatro en dos pistas. El balón, en la pista norte. Primera
K10|Port Gellhorn|Gellhorn Ave con Washburn Ave: segunda de las cuatro
K11|Port Gellhorn|Gellhorn Ave con Washburn Ave: tercera de las cuatro
K12|Port Gellhorn|Gellhorn Ave con Washburn Ave: cuarta de las cuatro
K13|Kelly Norte|Aeródromo Avery Allen & Co., junto a la puerta grande. El balón, junto a la entrada
K14|Condado de Kelly|Patio de la prisión estatal de Leónida. Entra en paracaídas. El balón, en la pista
V1|Salton|Chatarrería Slator, en un pilar del garaje abierto. Es una guarida con enemigos. El balón, junto a la puerta este
V2|Salton|Casa azul de SO 17th St. El balón, en el porche, junto a las macetas
V3|Salton|Casa amarilla y de piedra de Westbrook Dr. El balón, en el patio trasero
V4|Salton|Bajo el puente de la I-97, pista norte: primera canasta. El balón, junto a un banco verde
V5|Salton|Bajo el puente de la I-97, pista norte: segunda canasta
V6|Salton|Bajo el puente de la I-97, pista sur: primera canasta. El balón, junto a un banco verde
V7|Salton|Bajo el puente de la I-97, pista sur: segunda canasta
V8|Centro|Bloque de apartamentos en forma de U. El balón, en la entrada del patio
V9|Centro|Patio entre la tienda Eris y el Sahara Arena. El balón, en un soporte de la entrada
V10|Cayo Catalán|Villa del oeste de la isla. El balón, en la esquina del seto
V11|Cayo Catalán|Edificio de mantenimiento del acuario. El balón, bajo un aire acondicionado
V12|Balsero|Casa azul de NO 24th Pl. El balón, bajo el garaje, junto a unas bombonas
V13|Balsero|Azotea del club Bare With Me: sube por la escalera del aparcamiento. El balón, en el centro
V14|Washington Beach|Parque de Shorebeach Rd, frente a los aseos. El balón, bajo un árbol
V15|Washington Beach|Pista en una azotea grande, primera canasta: mejor en helicóptero. El balón, junto a las gradas
V16|Washington Beach|En la misma azotea, extremo oeste: segunda canasta
V17|Vice Beach|Mansión de Delamore Dr, frente a Leaf Links. El balón, delante del poste
V18|Vice Beach|Leaf Links: pista en el jardín de una mansión, primera canasta. El balón, debajo
V19|Vice Beach|Leaf Links: la otra canasta de esa misma pista
V20|Puerto de Vice City|Parque de bomberos 35. El balón, en el césped, bajo la señal
V21|Puerto de Vice City|Pista de la esquina de la calle: primera canasta. El balón, en el borde
V22|Puerto de Vice City|En la misma pista: segunda canasta
V23|Bahía de Peacock|Parque de bomberos 8. El balón, junto a dos bolsas de deporte
V24|Bahía de Peacock|Peacock Estates, mansión de Tubbs Pl. El balón, bajo una lámpara
V25|Bahía de Peacock|Peacock Estates, mansión sur de Palladia Ln. El balón, bajo una ventana
V26|Bahía de Peacock|Peacock Estates, mansión de la isla sur: pista trasera. El balón, junto a una silla
V27|Little Cuba|Bajo el puente de la I-404, detrás de PeeWees: primera canasta. El balón, junto a un banco, al oeste
V28|Little Cuba|Bajo el puente de la I-404, detrás de PeeWees: segunda canasta
V29|Little Cuba|Casa verde junto al río, en Northbrook Dr. El balón, bajo la grúa del patio trasero
V30|Little Cuba|Aparcamiento de un bloque, junto al puente de la SR-25. El balón, en la acera
V31|Rockridge|Bajo el puente de la I-404: primera canasta. El balón, al oeste, junto a un banco
V32|Rockridge|Bajo el puente de la I-404: segunda canasta
V33|Rockridge|Patio entre edificios de Samba Pl. El balón, frente a la puerta de enfrente
V34|Islas de Rialto|Isla Vespucci, villa del nordeste. El balón, en el murete, junto al estanque
V35|Islas de Rialto|Isla Vespucci, villa de Neptune Cir. El balón, junto a la casa
V36|Cayo Gloriana|Club de remo, lado sur. El balón, bajo un árbol, cerca del contenedor
V37|Southside|Centro comunitario abandonado. El balón, al pie del muro con alambre
V38|Isla Starfish|Villa beis del sur. El balón, bajo un arbusto de flores rojas
V39|Isla Starfish|Mansión del norte. El balón, entre macetas, junto al garaje
V40|Isla Starfish|Mansión junto al agua: pista de delante. El balón, entre los setos
V41|Hamlet|Prisión, patio del ala B. Entra en paracaídas o helicóptero. El balón, bajo la canasta
V42|Hamlet|Prisión, patio del ala A. El balón, entre dos gradas
V43|Hamlet|Prisión, patio de las cocinas: primera canasta. El balón, en la pista
V44|Hamlet|Prisión, patio de las cocinas: segunda canasta
V45|Hamlet|Patio de detrás del gimnasio de boxeo Bantam. El balón, contra la valla
V46|Ocean Beach|Parque Hummingbird, bajo un árbol grande. El balón, en la zona de hormigón
V47|Ocean Beach|Azotea de un aparcamiento: hay tres. Sube por la escalera lateral. Primera
V48|Ocean Beach|En la misma azotea: segunda. El balón, debajo
V49|Ocean Beach|En la misma azotea: la del oeste. El balón, debajo
R1|Waning Sands|Final de Fairview Dr. El balón, en el césped de detrás, entre las dos casas
R2|Waning Sands|Centro comercial, junto a Baller World. El balón, debajo, junto a la puerta
R3|Waning Sands|Casa blanca de Fairview Dr. El balón, debajo
R4|Waning Sands|Casa blanca con arcos de Mamey Cir. El balón, bajo el arco del porche
R5|Waning Sands|Casa blanca del norte de Mamey Cir. El balón, contra la casa de al lado
R6|Waning Sands|Villa amarilla de Leith River. El balón, debajo, en la entrada de ladrillo
R7|Belville|Parque con lago, al norte: pista oeste, primera canasta. El balón, frente a una grada
R8|Belville|Parque con lago, al norte: pista oeste, segunda canasta
R9|Belville|Parque con lago, al norte: pista este, primera canasta. El balón, frente a una grada
R10|Belville|Parque con lago, al norte: pista este, segunda canasta
R11|Belville|Casa azul y blanca de Harmony Dr. El balón, en la esquina del porche
R12|Belville|Casa azul claro de Grace Ave. El balón, en las rocas de la acera, bajo un arbusto
R13|Belville|Mansión del norte. El balón, bajo dos árboles, junto al garaje
R14|Condado de Leonard|Pista rosa frente a una villa con portón, por Vinewood Beach. El balón, en la esquina, junto a unas sillas
X1|Millport|Casa verde de Chestnut Dr, cerca de la I-297. El balón, debajo
X2|Condado de Lummox|Astillero Overkeel, al este: pared del edificio blanco. El balón, bajo la mesa de picnic izquierda
X3|Tallaloko|Casa junto al lago, con muchos perros. El balón, entre bolsas de basura, junto a la piscina cubierta
X4|Monte Kalaga|Pared del aserradero del norte. El balón, en la puerta de arriba de la escalera
X5|Monte Kalaga|Cobertizo rojo de las colinas del norte, a la izquierda al entrar. El balón, entre dos ventiladores`,k=>CAO[k[0]]);
const acrN=c=>Math.max(has(ACS[c.id]),Math.min(get(c.id),c.max)),acrT=()=>ACR.reduce((s,c)=>s+acrN(c),0);
