/* Operaciones, bancos, joyerías, tiendas y laboratorios */
const O=t=>mk('ope',t);
const OPE=[['Kingfishers',O(`
Parque de caravanas Sunrise|Norte del lago Cottonmouth. Código 6769. Coge: dos cajas fuertes y el revólver Akulus. La de la cabaña se fuerza
Cabañas de pesca|Islas de la bahía de Wetman, en barco. Coge: el W-22. Son muchos: lleva fusil y chaleco
Motel Manatee|Al nordeste de Sunrise, al sur de Hamlet; no sale en el mapa al principio. Coge: el Laird 350 y una caja pequeña, sin código`)],
['Kolt & Associates',O(`
Bolera Kingpin|Sur de Gellhorn. Código 0300. Coge: caja fuerte, Moreland 850 y el Octane «Orca»
Almacén June|Centro de Gellhorn. Coge: la Vatra, el Caracara Justicia y Verdad y la caja fuerte, sin código
Motel La Cáscara|Noroeste de Gellhorn. Código 6969. Coge: caja fuerte, VF5C Peleón y Dominator Piromanía
Brooks Boatworks|Al nordeste de La Cáscara. Código 6823. Coge: dos cajas fuertes, 556 Chatarra y Caracara Contrabandista. La segunda caja se fuerza o se vuela
Narcopiso de los Kolt|Al nordeste de Brooks Boatworks. Coge: el 556 y la caja fuerte, sin código`)],
['M7',O(`
Desguace Nova Auto|Hamlet, al este. Código 7777, pintado en la pared. Coge: caja fuerte, KZ-59 y Manana Teniente. El coche necesita gasolina: usa un bidón
Plantación de hierba de los M7|Este del lago Tallaloko. Coge: dos cajas fuertes, Type 9 y Buccaneer Herbáceo`)],
['La Polilla Negra',O(`
Almacén de Palmer Fishing|Cayo Lince, al oeste de Watson Bay. Código 1886. Coge: caja fuerte, KZ-59 y el Octane «Elite»
Piso franco de Watson Bay|Nordeste de Watson Bay. Código 1819. Coge: caja fuerte, VF-G1, el Ark Royal Quantum y el Kamacho`)],
['Final Chapter',O(`
Laboratorio de Farm Fix|Este de Ambrosía. Código 2121. Se abre con las misiones de Kyle. Coge: caja fuerte, arriba; Verro Puño y Zombie Bobber Fuego
Materiales de construcción Irons|Oeste de Ambrosía, junto a la vía. Coge: la KVGA-12 y la caja fuerte, sin código
Escondite de moteros|Este de Ambrosía, detrás del bar The Thirsty Wolf. Código 1982. Coge: caja fuerte, H&L .38 Ride Free y Avarus Monarca
Taller Hog Stars|Centro de Ambrosía, detrás de Big Joe's Car Wash. Coge: Shortstraw, Gauntlet Soga del Diablo y la caja fuerte, sin código`)],
['San4San',O(`
Narcopiso de La Perle|Norte de La Perle, edificio amarillo. Coge: W-10 Cromo y Toros Efecto Carbón
Taller Janjak|Suroeste de La Perle. Código 4444. Coge: caja fuerte, KZ-59 y Tulip Ginebra Rosa
Apartamentos Parlor|Suroeste de Rockridge. Coge: la Gorse 425 y la caja fuerte, sin código
Comercio ilegal de zapatillas|La Perle, trastienda de Drip Drops. Coge: dos cajas fuertes. Lee la nota de la primera; la segunda está arriba, al otro lado del callejón, tercera puerta por la derecha: 4124
Estudio Sound4Sound|Stockyard, al noroeste. Coge: la K17, el Windsor Bourbon y la caja fuerte, sin código`)],
['PTT Youngin$',O(`
Centro comunitario Kamar Devon|Nordeste de Southside. Coge: la K17 y el Laurent Argonaut
Narcopiso de Southside|Southside, junto al autolavado Xero. Coge: el Ark Royal Ashore
Tienda de mercancía ilegal|Southside, al norte de Kamar Devon. Solo con la Ultimate Edition; no hace falta. Coge: caja fuerte, DSG y Manchez Tropical`)],
['Guardia Brothers',O(`
Depósito de Saber Shipping|Orilla oeste de Little Cuba. Código 8046. Coge: caja fuerte, ES18 Guardia y Chino Bombeta
Instalaciones de Saber Shipping|Balsero, al este, al otro lado del río. Código 1122. Coge: caja fuerte, VF5 y el Ark Royal Ashore
Casa Guardia|Nordeste de Little Cuba. Código 1965. Coge: caja fuerte, FRA, reloj Ambassador y Schafter Luz Nocturna`)],
['Sin banda',O(`
Slator Towing Inc|Salton, SO 8th Avenue. Coge: el Phoenix Masacre y la caja fuerte, sin código
Mansión de Vespucci|Islas de Rialto. Coge: dos cajas fuertes, Heathen y Emerus Rubí Real
Plantación de hierba industrial|Mariana Norte. Coge: Vatra Chronic, Sandking Cultivo y la caja fuerte, sin código
Almacén de Leónida Carrier|Balsero. Código 9256. Coge: caja fuerte, 556 GRX, el Octane «Midas» y el Kamacho Traficante de Armas. Sube por fuera y entra por la escotilla del tejado
Tapadera de hierba|Pearl House, Port Gellhorn. Coge: la caja fuerte de la oficina
Gasolinera tapadera de meta|Emerald Springs, al sur de Ambrosía. Coge: la caja fuerte de la oficina
Almacenaje y logística Chatfield|Isla Waxman. Código 5800. Coge: caja fuerte, ES9 Medio Kilómetro y Emerus Purple Drank
Estación de radar Mill Station|Grassrivers, al norte de Watson Bay. Coge: la Super400 y la caja fuerte, sin código
Tapadera de animales exóticos|Cayo Lento: la licorería del ron de Shirley. Coge: la caja fuerte y el dinero de la rejilla, junto al generador
Cobertizo de Carter Mining|Puerto norte de Bonanza. Código 9525. Coge: la caja fuerte. Está lejísimos: hazlo de paso
Granja Walker|Frogswater, al suroeste de la pista Thrillbilly. Coge: la caja fuerte de la oficina
Importación de puros|La Perle, trastienda de Licorería Palmis. Teclado 1426. Coge: la caja fuerte de la oficina
Laboratorio de Ocean Beach|Centro de Ocean Beach. Coge: la Nipper .38 Zodiac y la caja fuerte, sin código`)]];
const OPS=OPE.flatMap(o=>o[1]);
/* bancos, préstamos, joyerías y tiendas */
const BAN=mk('ban',`
Fleeca de Cayo Lento|Cayo Lento. De 5.000 a 20.000 $
Shorefront de Watson Bay|Watson Bay. De 5.000 a 20.000 $
Gibson Brothers Bank|Capri. De 10.000 a 30.000 $
Lombank de Peacock|Bahía de Peacock. De 5.000 a 20.000 $
Fleeca de Peacock|Bahía de Peacock. De 5.000 a 20.000 $
Shorefront del Centro|Centro. De 5.000 a 15.000 $
Shorefront de Rockridge|Rockridge. De 5.000 a 20.000 $
Lombank de Bayside|Bayside. De 15.000 a 45.000 $
Fleeca de Washington Beach|Washington Beach. De 10.000 a 30.000 $
Lombank de Ocean Beach|Ocean Beach. De 15.000 a 45.000 $
Fleeca de Ocean Beach|Ocean Beach. De 5.000 a 15.000 $
Shorefront de Ocean Beach|Ocean Beach. De 5.000 a 15.000 $
Druthers State Bank|Belville. De 15.000 a 45.000 $
Shorefront de Ambrosía|Ambrosía. De 5.000 a 15.000 $`);
const GRA=`
Fleeca del aeropuerto|Aeropuerto de Vice City. De 100.000 a 150.000 $. Tiene una puerta de servicio al sur
Fleeca de Tequesta|Tequesta. De 65.000 a 110.000 $
Lombank del Centro|Centro. De 135.000 a 205.000 $
Fleeca del Centro|Centro. De 100.000 a 150.000 $
Lombank de Ocean Beach, sucursal 1|Ocean Beach. De 135.000 a 205.000 $
Fleeca de Ocean Beach|Ocean Beach. De 75.000 a 135.000 $
Lombank de Ocean Beach, sucursal 2|Ocean Beach. De 75.000 a 135.000 $
Shorefront de Ocean Beach|Ocean Beach. De 95.000 a 140.000 $`;
const BAG=mk('bag',GRA),BOV=mk('bov',GRA);
const PRS=mk('prs',`
Quick Buck de Hamlet|Hamlet. De 5.000 a 15.000 $
Payline Loans 247|Hamlet. De 5.000 a 15.000 $
Payday Loans de Southside|Southside. De 5.000 a 15.000 $
Payday Loans de Little Cuba|Little Cuba. De 15.000 a 25.000 $, el que más paga. Trofeo oculto: repítelo solo con Lucía tras «Comprobación de crédito» y escapa a pie
Payday Loans de Rockridge|Rockridge. De 5.000 a 15.000 $
Quick Buck de La Perle|La Perle. De 5.000 a 15.000 $
Cash Flow|Port Gellhorn. De 2.000 a 10.000 $`);
const EMP=mk('smg',`
Timeless Peculiars|Watson Bay. De 4.500 a 12.000 $
Hamlet Pawn|Hamlet. De 4.500 a 12.000 $
Joyería Empeños|Southside. De 4.500 a 12.000 $
Ernesto's Pawn|Southside. De 4.500 a 12.000 $
Pawn City|Salton. De 1.000 a 10.000 $
Fast Cash|Little Cuba. De 1.000 a 10.000 $
Dorado Pawn Shop|Rockridge. De 4.500 a 12.000 $
White Sands Jewelry Pawn|Rockridge. De 4.500 a 12.000 $
Down Town Pawn|Crosstown. De 1.000 a 10.000 $
Vice City Pawn|Crosstown. De 4.500 a 12.000 $
Pawn Stash|La Perle. De 4.500 a 12.000 $
Casa de Empeño|Ocean Beach. De 4.500 a 12.000 $. Encargo de Yasmani, código 1680
Buck's Jewelry & Pawn|Port Gellhorn. De 1.000 a 10.000 $
Avery Pawn|Port Gellhorn. De 1.000 a 10.000 $. Abierta desde el capítulo 2. Romper una vitrina da dos estrellas al momento
Florence & Co.|Ambrosía. De 4.500 a 12.000 $`);
const JOY=mk('smg',`
The Siren's Chest|Cayo Lento. De 1.000 a 10.000 $
Victoria Lee Jeweler|Capri. De 9.000 a 20.000 $
Donovan Banks & Co.|Bahía de Peacock. De 14.000 a 25.000 $. Encargo de Yasmani, código 0104
Plush|Tequesta. De 9.000 a 20.000 $
Icegem Diamonds & Watches|Centro. De 14.000 a 25.000 $
Richardson Jewelry & Diamonds|Centro. De 4.500 a 12.000 $. Encargo de Yasmani, código 6815. Buena para el trofeo «Ladrón sigiloso»: entra por detrás con la ganzúa
All That Glitters|Centro. De 9.000 a 20.000 $
Peacock|Centro. De 9.000 a 20.000 $
The Jewelry Place|Balsero. De 1.000 a 10.000 $
Crown Jewels|Balsero. De 1.000 a 10.000 $
Blanc & Giroux|Decor District. De 14.000 a 25.000 $
Roval Jewelry|Decor District. De 14.000 a 25.000 $
Covgari|Decor District. De 14.000 a 25.000 $
Akoya Jewelers|Ocean Beach. De 14.000 a 25.000 $
Marshal's|Washington Beach. De 9.000 a 20.000 $
Rococo Rich|Ocean Beach. De 14.000 a 25.000 $
Legendary Custom Jewelry|Ocean Beach. De 14.000 a 25.000 $
Brilliant Cuts|Belville. De 9.000 a 20.000 $
Skala|Waning Sands. De 14.000 a 25.000 $
Kowalski|Waning Sands. De 14.000 a 25.000 $`);
const SMG=[...EMP,...JOY];
const TIE=L(`
Southwind|Xero Food Mart
Cayo Lento|Leonida Key Lento Mini Mart
Cayo Lento|247
Cayo Lento|Marbles
Cayo Lento|One Stop Liquor
Cayo Lento|Three Sheets Liquor
Watson Bay|Randy's Big Gas Mart
Watson Bay|Poppers Convenience Store
Watson Bay|Jim's Mini Mart
Grassrivers|Xero Food Mart
Grassrivers|Xero Food Mart 2
Capri|Xero Food Mart
Capri|LTD Food Mart
Hamlet|Leonida Truck Stop
Hamlet|Globe Oil Food Center
Hamlet|Righto Cash & Carry
Hamlet|Ramon's Groceries
Hamlet|LTD Food Mart
Hamlet|247
Hamlet|Pollo Diablo
Southside|Xero Food Mart
Southside|Ron Stop'N'Snack
Southside|Chacey's
Southside|Peewees
Southside|Discount Liquors
Bahía de Peacock|Wells Rosa
Vice-Dale Oeste|247
Vice-Dale Oeste|Marbles
Tequesta|Xero Food Mart
Tequesta|Frank's Waffles
Tequesta|Uncle Jack's Liquor
Centro|Quick Picks Mini Mart
Centro|247
Little Cuba|Ron Stop'N'Snack
Salton|Xero Food Mart
Salton|Ron Stop'N'Snack
Salton|Marbles
Salton|Chacey's
Balsero|Delgado & Sons
Balsero|Ron Stop'N'Snack
Balsero|Ron Stop'N'Snack 2
Crosstown|Globe Oil Food Center
Crosstown|Hugo's Quick-Mart
Crosstown|XYZ Market
Crosstown|Xero Food Mart
Crosstown|Dutch Courage
Rockridge|Emilio's Auto Center Food Store
Rockridge|Rico's Convenience Store
Rockridge|Xero Food Mart
Rockridge|Peewees
La Perle|Blessed Food Market
La Perle|Vetiver Minimarket
La Perle|Xero Food Mart
La Perle|Palmis Liquor
La Perle|Zak's Liquor
Bayside|247
Bayside|Ron Stop'N'Snack
Bayside|Uncle Jack's Liquor
Washington Beach|247
Washington Beach|Ron Stop'N'Snack
Vice Beach|A&L Surf Mart
Ocean Beach|247
Ocean Beach|LTD Food Mart
Ocean Beach|!Superprecious! Market
Ocean Beach|Burger Shot
Ocean Beach|Pollo Diablo
Ocean Beach|One Stop Liquor
Ocean Beach|Corked Wine Bank
Ocean Beach|Ocean Beach Liquor
Aeropuerto de Vice City|Pollo Diablo
Belville|Xero Food Mart
Belville|247
Belville|Alpha Convenience Store
Belville|Taco Bomb
Belville|Peewees
Waning Sands|Xero Food Mart
Waning Sands|247
Waning Sands|Taco Bomb
Waning Sands|Pollo Diablo
Pantano de Buckskin|Xero Food Mart
Pantano de Buckskin|Xero Food Mart 2
Kelly Sur|Xero Food Mart
Emerald Springs|Emerald Springs Country Store
Emerald Springs|Tucker's Citrus Farms
Emerald Springs|247
Ambrosía|Xero Food Mart
Ambrosía|Cane Grocery
Ambrosía|Marbles
Ambrosía|Ambrosia Liquors
Kelly Norte|Bunch Farms Country Store
Gellhorn|Alpha Convenience Store
Gellhorn|Taco Bomb
Port Gellhorn|Sarena's Bargain Store
Port Gellhorn|247
Port Gellhorn|Dale's Shopwell
Port Gellhorn|Eager Beaver Express
Port Gellhorn|Hank's Waffles
Port Gellhorn|Uncle Jack's Liquor
Monte Kalaga|Huck's Pump N Go
Monte Kalaga|Redshaw's General Store
Moreau|247
Moreau|Taco Bomb
Millport|247
Millport|Xero Food Mart
Millport|Trotman's Supermarket
Millport|Pollo Diablo`).map(([z,n])=>({id:'tie-'+slug(z+'-'+n),n,d:z,u:''}));
const LAB=mk('lab',`
Laboratorio inicial|La Perle: parque de caravanas. Ve de noche, con máscara y silenciador
Decor District|Decor District: edificio azul oscuro de la esquina suroeste. Entra por el garaje de la esquina sudeste. Interroga al hombre y lee el ticket: dan pistas. Si huye, avisa a sus socios
Balsero 1|Balsero: zona centro-nordeste, cerca del estadio. Garaje con código 1999. Usa el bidón de gasolina y préndelo desde fuera
Balsero 2|Balsero: campamento de caravanas del oeste. Entra por la puerta trasera
Balsero 3|Balsero: al norte de Delgado & Sons, garaje abierto en la esquina sudeste. Hay tres guardias
Rockridge|Rockridge: norte del barrio, garaje al este del edificio azul oscuro de Xero. Fuerza la puerta
Crosstown 1|Crosstown: al oeste de Jack of Hearts, primer piso. Al abrir se incendia: derriba la puerta y huye
Crosstown 2|Crosstown: al sudeste de Jack of Hearts, garaje del lado este del edificio con la fachada pintada. No dispares al abrir: la mujer te da pistas de otros
Crosstown 3|Crosstown: patio trasero del edificio de Cross My Heart Tattoos. Un guardia en la puerta
Crosstown 4|Crosstown: bloque de pisos al norte del anterior. Sale después de los otros. Hay dinero en una rejilla del dormitorio del fondo. Al volarlo, el vecindario te ataca
Crosstown 5|Crosstown: garaje bajo la autopista, al noroeste de la gasolinera. Llama a Tyrone tras el cuarto para que salga
Salton|Salton: bloque de pisos al sudeste del aeropuerto. Entra por la ventana rota y saca antes a los dos hombres
Little Cuba|Little Cuba: al sur de Salón Pérez, edificio central de tres azules. Un hombre y un ticket con pistas. Hay dinero en una rejilla del dormitorio
Tequesta|Tequesta: motel al oeste del gimnasio de Vice Seven, bloque este. Dispara a la rodilla de la mujer antes de que lo vuele todo
Aeropuerto|Aeropuerto de Vice City: caravanas del extremo suroeste. No dispares al hombre de dentro
La Perle 2|La Perle: parque de caravanas frente a Zenon's Pawn Shop. Entra por la verja doble del este: última caravana de la derecha
Rockridge 2|Rockridge: trastero junto al taller Peterson's. Mueve la furgoneta de lavandería: tapa la persiana
Rockridge 3|Rockridge: bloque de pisos, apartamento 5. Sube por la escalera de la derecha del aparcamiento
Rockridge 4|Rockridge: bloque del este. Puerta blanca de la planta baja, en el lateral
Salton 2|Salton: trastero, junto a un aparcamiento grande con dos furgonetas de lavandería. Salta la valla y ve a la verja de la izquierda`);
