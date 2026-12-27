/* Vehículos, armas y animales */
const VEH=[
['Coupés',mk('veh',`
8F Drafter|Obey
Akane|Declasse. Cañón de Manifest y Hamlet
APOC|Übermacht
'93 Arcturus|Dundreary
'85 Blista|Dinka
Cypher|Übermacht. Gellhorn y Southside
'90 Elegy|Annis. Starfish Island y La Perle
FR36|Fathom
'85 Futo|Karin. Cayo Lento y lago Leónida
'32 Hustler|Vapid. Isla Catalán y lago Leónida
'90 Lasso|Willard. Peacock Estates y Watson Bay
Paragon|Ascot
'97 Penumbra FF|Maibatsu
Penumbra|Maibatsu. Circuito de Gellhorn y bahía Gambit
'82 Ruiner|Imponte. Bahía Draper y Cayo Lento
Schutzen|Benefactor. Islas Catalán y Vespucci
Vectre|Emperor
Windsor Drop|Buckingham`)],
['Muscle',mk('veh',`
'55 Bobcat 500|Declasse. Ríos Nehrling y Pelican
'65 Buccaneer|Albany. Decor District y La Perle
'65 Chino|Dundreary
'64 Coquette|Invetero. Capri y Waning Sands
'59 Devanity|Albany. Bahía Gambit y río Leith
'72 Deviant|Schyster
'65 Dominator|Vapid. Cañón de Manifest y Southwind
Dominator ASP|Vapid. Bahía Draper
Dominator|Vapid
Dominator GT|Vapid
Ganado|Vapid. La camioneta de Jason
'69 Gauntlet Custom|Bravado. Cayo Lento y Crosstown
Gauntlet Hellfire|Bravado
'50 Hermes|Albany
'77 Manana|Albany. Stockyard y Gellhorn
'77 Phoenix|Imponte. Lo robas en «Atención no deseada»
'72 Picador|Declasse
'56 Slamvan|Vapid. Frogswater y río Leith
'68 Stallion|Classique. Capri y Southwind
'55 Stanier|Vapid
'67 Transgressor|Sirius
'72 Tulip|Declasse
'78 Tulip M-100|Declasse
'74 Vamos|Declasse. Capri
Vigero ZX Convertible|Declasse
'67 Yosemite|Declasse`)],
['Todoterreno puro',mk('veh',`
'77 Bandito|BF
Blast|Mer-Can
'67 Dominator Buggy|Vapid
'73 Injection|BF
Marshall|Vapid
Outlaw|Mer-Can
Swamp Blaster|Bravado. Río Pelican
Wastelander|HVY. Valle y río Pelican`)],
['Camionetas',mk('veh',`
Bison 1800|Bravado
Bison 3800|Bravado
'95 Bison 900|Bravado. Gellhorn y Grayson
Bison|Bravado
'84 Bobcat XL|Declasse
Caracara 4x4|Vapid. Waning Sands y Moreau
Contender|Karin. Boone Speedway y Cayo Gloriana
Montagne Pickup|Vapid
'86 Rancher|Declasse
'84 Rebel|Karin. Punta Wild Hog y Cañón de Manifest
'70 Reclaimer|Vapid. Frogswater y Cayo Cimarrón
Reclaimer|Vapid
Riata|Vapid
Sandking XL|Vapid
Sandking XT|Vapid. Frogswater y bahía Draper
'81 Walton|Declasse. Punta Wild Hog y Rockridge
Yosemite 1500|Declasse`)],
['Sedanes',mk('veh',`
Animus|Obey
Asterope GZ|Karin
Bogan|Bravado
'07 Buffalo|Bravado
'19 Buffalo|Bravado
Chavos XS|Dinka
'85 Emperor|Albany. Punta Wild Hog y Southside
'98 Feroci|Karin
Greta|BF
'92 Grouse|Willard
'20 Impaler|Declasse
'80 Impaler|Declasse. Little Cuba y Millport
'95 Impaler SZ|Declasse
Intruder|Karin
Jugular|Ocelot
Lowline|Vapid
'71 Parkland|Declasse
PMP 700|Schyster
Primo|Albany. Bahía Draper y pantano de Buckskin
Raiden|Coil
Schafter S|Benefactor
'98 Stanier|Vapid
Stanier G2|Vapid. Bahía Draper y río Emerald
Sugoi|Dinka
'61 Sungrazer|Sirius. Watson Bay y lago Leónida
Tailgater S|Obey
Transient|Willard
V-STR|Albany
'85 Woodland|Schyster`)],
['Deportivos',mk('veh',`
Banshee|Bravado
Carbonizzare|Grotti
'88 Comet|Pfister
Comet S2|Pfister. Decor District y río Leith
Coquette|Invetero
Coquette D10|Invetero
Growler|Pfister. Southside y Ocean Beach
Kit Car|Reynolds. Capri e isla Casanova
'64 Mamba GT|Declasse
Neon|Pfister. Capri y Ocean Beach
Schafter V12|Benefactor
'85 Sentinel|Übermacht. Capri y Southside
Sultan|Emperor`)],
['Superdeportivos',mk('veh',`
Cheetah|Grotti
Emerus|Progen
Furia|Piccia. Starfish Island y Peacock Estates
'96 Infernus|Pegassi
Itali RSX|Grotti
Tempesta|Pegassi
Thrax|Truffade
Vitello|Pegassi. Capri y Starfish Island
Zorrusso|Granforma. Capri y Tequesta`)],
['SUV',mk('veh',`
Aleutian|Vapid
Allander|Karin
Astron|Pfister. Decor District e isla Atlantic
Baller|Gallivanter
Baller ST-D|Gallivanter
Cavalcade XL|Albany
'82 Crawler|Canis
Dorado|Bravado
Dubsta|Benefactor
Granger 3600LX|Declasse
Granger|Declasse
Gresley XT|Bravado
'95 Hellion|Annis
Jubilee|Buckingham. Bayside e islas de Rialto
Kamacho|Canis
Landstalker XL|Dundreary
Mesa|Canis. Cayo Lento y Decor District
Montagne|Vapid
Montagne XL|Vapid
Rebla GTS|Übermacht
'70 Riata|Vapid
Toros|Pegassi. Frogswater y Belville
XLS|Benefactor`)],
['Furgonetas',mk('veh',`
Boxville|Brute. Río Leith y Cayo Lento
'98 Burrito|Declasse
'78 Journey|Osprey
'83 Moocher|Willard
Rumpo|Vapid. Bahía Draper y Peacock Estates
Shifter|Vapid. Little Cuba y Punta Wild Hog
Shuttle|Vapid
Sojourn|Bravado
Speedo|Vapid
Spritz|Benefactor. Río Leith y Cayo Catalán
'95 Trotter|Willard
Vivanite|Karin
'74 Youga|Bravado
'79 Youga XL|Bravado. Cayo Cimarrón y Ocean Beach`)],
['Motos, bicis y quads',mk('veh',`
Aerobike|Grayson y Bahía de Peacock
Alvino V1|Principe
Aphid|Bravado
Avarus|LCC
BMX|Tuff
Boomazoom|Maibatsu
Carbon RS|Nagasaki
Cliffhanger|Western. Cayo Abismo y Hamlet
Cruiser|Walter
Crusher|
Double-T|Dinka
Enduro|Dinka
Erode|Del Perro
Esskey|
Fan-E|Shift-E
FCR 1000|Übermacht
Lectro|Principe
LomBike|
Manchez|Maibatsu
Nightblade|Western. Cayo Catalán y lago Leónida
Nimbe|Nagasaki
Ragno|Taci. Río Leith y Rockridge
Sanchez|Maibatsu. Cantera Breakwater y Bonanza
Scorcher|Del Perro. Lago Tallaloko y bahía Gambit
SFB 1000|Nagasaki. Punta Wild Hog y circuito de Gellhorn
Sovereign 107|Western
Street Blazer|Nagasaki. Lago Leónida e islas Saint Attaway
Verus|Dinka
Zombie Bobber|Western`)],
['Barcos y motos de agua',mk('veh',`
500|
700 GT|
Airboat 09|Airgator. Gullet Marsh y bahía de Wetman
Azure|Seashark
Bombora|
Calder|
Clarion|
Como|
Cretacean|
Dibnah|
Flatdeck|
Fortune|
Hemming|
Hydroblast|Seashark. Islas Saint Attaway y valle de Pelican
Kayak|Crest. Bahía Gambit y pantano de Buckskin
L20S|Lure
L35P|Lure
Marquis|Calder
Nepa|
Pontoon|
Rhode|
Sea Enchantress|
Sedna|Seashark. Islas Saint Attaway y río Nehrling
Shasa|
Squalo|Shitzu
Tao|Nagasaki
Torlan|
Yakuruna|`)],
['Aviones y helicópteros',mk('veh',`
015A|Bottcher
020|
300-H|Lapwing
Crake|Isla Washington y Tequesta
Dodo|Mammoth. Río Moreau y lago Leónida
Duster|Bottcher
Mallard|Lapwing. Waning Sands y Cayo Lince
Mammatus|Lapwing. Cayos Descalzos y Belville
Maverick|Bahía de Wetman e isla Penmarch
Nimbus|Lapwing
Sea Sparrow|
Shamal|Buckingham
Streamer 216-C|Lapwing
SuperVolito|Central T.H. y Little Cuba
Swift|Ocean Beach
Volatus|Buckingham. Lago Tallaloko y Bahía de Peacock`)],
['Camiones',mk('veh',`
'97 Benson|Interstate
Biff|Cartright
D7700|Declasse
Guardian TX2|Vapid
Hauler|Cartright
Iota|Maibatsu
MB2-10|Jobuilt
Mule|Maibatsu
Packer|MTL
'81 Phantom Custom|Jobuilt
Rubble|Jobuilt`)],
['Servicio',mk('veh',`
Airtug|HVY
'82 Caddy|Maibatsu
Caddy|Maibatsu
'32 Golfer|Vapid
Lifta|HVY
Ripley|Brute
Taco Van|Brute
TH42 Telehandler|HVY. Punta Wild Hog y río Nehrling
'80 Yankee|Interstate`)],
['Emergencias',mk('veh',`
Ambulance 90s|Declasse
Ambulance|Interstate
Brigade|Hauners
Garda|
Police Riot|Brute
Pumper|MTL
'99 Stockade|Interstate`)],
['Militares',mk('veh',`
APC|Hauners
Buzzard|
Cargobob|
P-996 LAZER|Hauners
'92 Patriot|Mammoth
Rhino Tank|Hauners
Ridgway|Hauners
Valkyrie|`)],
['Obra y campo',mk('veh',`
B3000 Excavator|Brute
Bulldozer|HVY
CR5013|MTL
Dump|MTL. Frogswater y río Nehrling
'99 Fieldmaster|Jack Sheepe
Furrow TC 2350|Stanley`)],
['Transporte',mk('veh',`
Airport Bus|Whiffler
Bus|Whiffler
Dashound|Whiffler
Rental Bus|Declasse
Seacab|
Taxi|`)]];
const STD=[
['Pistolas y revólveres',mk('std',`
Girardi ES9|700 $. Es la de Jason al empezar
Klose K17|975 $. Es la de Lucía
Hawk & Little Morgan|Solo con la Ultimate Edition, desde el capítulo 2
Scorpio Nipper .38|550 $
Duke 1922|1.050 $
Duke Arms Mustang .357|1.800 $
Hawk & Little .38|1.075 $
Fairview Kalinga .50|3.100 $
Girardi ES18|1.550 $
Klose K17 MCD|1.700 $
Schlamm DRX|2.100 $
Wortham WCR1|600 $
Scorpio Akulus|3.000 $`)],
['Subfusiles',mk('std',`
ADB PD-90|3.350 $
BZI Vatra|1.200 $
Deever Tech DSG|1.350 $
Schlamm DW-9|1.750 $
Vom Feuer VF5|2.325 $
Vom Feuer VF5C|2.600 $
Wortham W-10|825 $
Zhang Wu Type 9|1.100 $`)],
['Escopetas',mk('std',`
Fortune & Son Moreland 850|700 $. Más barata, 350 $, en «Equípate»
Fortune & Son Gorse 425|850 $
Girardi AZ1200|2.300 $
Girardi Super400|2.825 $
Girardi Verro|2.700 $
Goodwin Comshot 12|3.825 $
Kozlov KVGA-12|3.650 $
Mason & Keen Longshot|1.425 $
Mason & Keen Shortstraw|1.625 $
Shrewsbury Drifter|1.150 $
Shrewsbury Hobo|1.325 $`)],
['Fusiles',mk('std',`
Hawk & Little Mediator|900 $. Más barato, 450 $, en «Equípate»
Wortham W-14|1.400 $. Lo sueltan enemigos en la primera misión con tiros
Duke Arms 556|1.450 $
ADB FRA|2.900 $
Hillinger Heathen|2.450 $
Kozlov Hind|1.700 $
Kozlov KZ-59|1.250 $
Vom Feuer VF-G1|3.700 $
Hillinger M306|2.375 $
Hillinger M306 TMR|2.550 $. Tras todos los oros en las galerías de tiro`)],
['Ametralladoras',mk('std',`
ADB M350|10.000 $. Solo en tiendas ampliadas
Goodwin LMG 6|Solo en tiendas ampliadas, tras la historia`)],
['Francotirador',mk('std',`
Fortune & Son Laird 350|950 $
Wortham W-22|1.100 $. En tiendas con sección de caza
Shrewsbury SM-69|1.850 $. Hay uno gratis en Cayo Lento, capítulo 1
Shrewsbury SMS-01|2.150 $. Tras la novena cacería de Bret
Fairview FF-SR|2.950 $
Fairview FF-50|3.975 $`)],
['Lanzadores',mk('std',`
Hillinger Boomer|12.000 $. Solo en tiendas ampliadas
Deever Tech GLR40|15.500 $. Hay uno gratis en un garaje del motel Sunrise, en Tequesta
Hauners H-AT|16.000 $. Solo en tiendas ampliadas`)],
['Cuerpo a cuerpo',mk('std',`
Puño americano|95 $
Cuchillo de caza|125 $
Porra|160 $
Cuchillo de monte|230 $
Cuchillo de bolsillo|275 $
Cuchillo de combate|285 $
Navaja automática|290 $
Cuchillo de buceo|300 $
Cuchillo de supervivencia|315 $`)],
['Explosivos',mk('std',`
Molotov|75 $
Granada de fragmentación|140 $
Bomba adhesiva|185 $
Granada cegadora|Precio sin publicar`)]];
const FAU=[
['Caza',mk('fau',`
Caimán americano|Grassrivers, Buckskin y lago Leónida
Caimán americano albino|Raro. Grassrivers y lago Leónida, entre los normales
Caimán de anteojos|Buckskin y Grassrivers
Caimán de anteojos albino|Raro. Bajo el puente de la US-82, al oeste de Hamlet
Oso negro americano|Grassrivers y este de Buckskin
Cocodrilo americano|Buckskin y costa de Grassrivers
Zorro rojo americano|Zonas rurales de Kelly y oeste de Millport
Zorro negro|Raro. Colina al este de la comisaría de Port Gellhorn
Iguana azul axántica|Rara. Costa y ciudad, donde haya iguanas verdes
Tortuga de caja|Cayo Lince e isla Draper
Ganso canadiense|Lago Leónida y este de la isla Draper
Sapo de caña|Grassrivers y Buckskin
Serpiente del maíz|Zonas rurales de Kelly y Lummox
Serpiente de coral oriental|Cayo Ganso y aeródromo de Port Gellhorn
Conejo de cola de algodón oriental|Casi cualquier zona rural de Kelly y Lummox
Cascabel diamantina|Oeste de Grassrivers y lago del monte Kalaga
Ardilla del este|Casi cualquier sitio
Mofeta moteada oriental|Belpoint, Kelly y Lummox
Zarigüeya de Gloriana|Belpoint y norte de Waning Sands
Zorro dorado|Raro. Kelly Sur, al nordeste del bar Hog House
Zorro gris|Cayo Lince y sudoeste de Emerald Springs
Iguana verde|Costa de Mariana, Buckskin y Millport
Tortuga de caja de la costa del golfo|Rara. Cayo Lince, cerca del aeródromo
Lince negro de Leónida|Raro. Centro de Cayo Lince
Lince rojo de Leónida|Cayo Lince e islas Saint Attaway
Pantera negra de Leónida|Rara. Isla al noroeste del parque de caravanas Sunrise
Pantera de Leónida|Islas al norte y oeste del valle de Pelican
Boca de algodón de Leónida|Grassrivers, Buckskin y lago Leónida
Serpiente real de Leónida|Costa de Cayo Lince y norte de Waning Sands
Pavo silvestre de Leónida|Zonas rurales de Kelly y Lummox
Pavo silvestre albino|Raro. Bonanza y nordeste de Grayson
Conejo de los pantanos|Cayo Lento y noroeste de Buckskin
Pato moteado|Grassrivers, Buckskin y lago Leónida
Pato moteado mosaico|Raro. Entre los patos moteados
Varano del Nilo|Grassrivers y Buckskin. Poco común
Armadillo de nueve bandas|Cantera Breakwater, Kelly y Lummox
Nutria de río norteamericana|Valle de Pelican y norte del lago Leónida
Nutria de río albina|Rara. Oeste del puente norte del río Kelly
Mapache boreal|Casi cualquier sitio
Mapache boreal albino|Raro. Río Saputka, junto al cruce de la granja Walker
Coyote boreal|Zonas rurales de Kelly y Lummox
Coyote boreal negro|Raro. Norte de Watson Bay y cerca de Port Gellhorn
Coyote boreal plateado|Raro. Marismas entre Watson Bay y Hamlet
Coipo|Buckskin y este del parque Sunrise
Ciervo de cola blanca|Casi cualquier zona rural
Ciervo de cola blanca picazo|Raro. Norte del aeródromo de Grassrivers
Rata almizclera de cola redonda|Grassrivers, Buckskin y lago Leónida
Tortuga mordedora|Grassrivers y Buckskin
Tortuga de caparazón blando|Watson Bay, Buckskin y lago Leónida
Conejo de cola de algodón moteado|Raro. Entre los conejos normales
Jabalí|Zonas rurales de tierra firme
Jabalí moteado|Raro. Orilla del lago Leónida
Iguana superroja|Muy rara. Donde haya iguanas
Caimán de pantano único|Pantano de Buckskin, tras la pista de Bret
Oso negro único|Arboleda rocosa al sur de Hamlet, tras la pista
Jabalí único|Punta Wild Hog, tras la pista
Coyote único|Campos al norte de Belville, tras la pista
Cocodrilo único|Isla entre la bahía de Wetman y el lago Cottonmouth, tras la pista
Ciervo macho único|Costa al nordeste de Grayson, tras la pista
Zorro blanco único|Cerca de la granja Howe Dairy, tras la pista
Pantera única|Belpoint, al oeste de Capri, tras la pista`)],
['Pesca',mk('fau',`
Anguila americana|Agua dulce. Emerald Springs
Paguara|Agua salada. Muelle junto a La Medusa, en Cayo Lento
Carite atlántico|Agua salada. Costa de Cayo Lento
Tarpón atlántico|Agua salada. Pecio al este de Cayo Lento Norte
Machuelo|Agua salada
Corvina negra|Agua salada
Mero negro|Agua salada. Islas al sur de Cayo Lento
Pez sol|Agua dulce
Ronco amarillo|Agua salada. Islas al sur de Cayo Lento
Pez de caramelo|Agua dulce
Bagre de canal|Agua dulce
Cobia|Agua salada. Islas al sur de Cayo Lento
Róbalo blanco|Agua salada. Muelle de la playa sur de Cayo Lento
Barracuda gigante|Agua salada. Pecio al este de Cayo Lento Norte
Pez limón|Agua salada. Cerca de la casa de Jason
Morena congrio|Agua salada. Islas al sur de Cayo Lento
Pez perro|Agua salada. Entre Cayo Lento y Grassrivers
Erimyzon sucetta|Agua dulce. Emerald Springs y lago Leónida
Perca americana|Agua dulce. Emerald Springs, Buckskin y lago Leónida
Catán de Leónida|Agua dulce
Pluma|Agua salada. Costa junto a la casa de Jason
Dorado|Agua salada
Huachinango|Agua salada. Cayo Lince
Pámpano|Agua salada. Sur de Cayo Lento
Pez león|Agua salada. Islas al sur de Cayo Lento
Chopa de vientre colorado|Agua dulce. Emerald Springs
Lucio americano de aleta roja|Agua dulce
Serrano de roca|Agua salada. Capri
Pez de sal|Agua dulce
Morena moteada|Agua salada. Pecio al este de Cayo Lento Norte
Pez loro|Agua salada. Sur de Cayo Lento
Lubina rayada atlántica|Agua salada. Cayo Lince
Mero tigre|Agua salada. Sur de Cayo Lento
Atún de aleta amarilla|Agua salada
Rabirrubia|Agua salada. Sur de Cayo Lento`)],
['Mamíferos',mk('fau',`
Cabra alpina|Norte de Emerald Springs
Caballo cuarto de milla|Asentamiento al este de Emerald Springs
Tigre de Bengala|Parque de caravanas Sunrise, en Grassrivers
Murciélago moreno|Thrillbilly Mud Club y monte Kalaga
Delfín mular|Costa junto a la casa de Jason
Rata parda|Casi cualquier sitio
Chimpancé|Parque Sunrise, en Grassrivers, y Southside
Oveja de la costa del golfo|The Chomp Stop, al este de Buckskin
Vaca holstein|Noroeste de Emerald Springs
Ratón doméstico|Cayo Lento, Watson Bay y Ambrosía
Ballena jorobada|Mar abierto
Manatí de Leónida|Agua junto a La Medusa, en Cayo Lento, y Emerald Springs
Orca|Mar abierto
Cerdo yorkshire americano|The Chomp Stop y Watson Bay
Macaco Rhesus|Recintos de animales y misiones
Delfín común|Mar abierto
Cachalote|Mar abierto
Capuchino cariblanco|Southside`)],
['Perros y gatos',mk('fau',`
Gato americano de pelo corto|Tiendas de Cayo Lento y almacén June, en Port Gellhorn
Gato balinés|Tiendas de Cayo Lento
Gato bengalí|Ciudades y pueblos
Gato atigrado marmolado|Ciudades y pueblos
Gato bombay|Estación de tren de Capri
Longhair de Bullworth|Ciudades y pueblos
Gato calicó|Motel de Port Gellhorn
Longhair chocolate|Ciudades y pueblos
Longhair crema|Ciudades y pueblos
Longhair naranja|Garaje de Moses, en Port Gellhorn
Gato atigrado naranja|Motel de Port Gellhorn
Gato atigrado gris|Ciudades y pueblos
Gato persa|Port Gellhorn
Gato ragdoll|Ciudades y pueblos
Gato atigrado pelirrojo|Port Gellhorn
Gato azul ruso|Ciudades y pueblos
Gato atigrado clásico|Port Gellhorn
Pitbull terrier americano|Port Gellhorn y playa de Cayo Lento
Foxhound americano|Port Gellhorn y este del Rusty Anchor
Pastor australiano|Ciudades y pueblos
Malinois belga|Vice City
Border collie|Port Gellhorn y Cayo Ganso
Bóxer|Vice City
Catahoula|Port Gellhorn
Chihuahua|Motel La Cascara, en Port Gellhorn
Dóberman pinscher|Parque Sunrise, en Grassrivers
Bulldog francés|Muelle de Brian, en Cayo Lento
Pastor alemán|Motel La Cascara y Cayo Ganso
Perro de Gloriana|Port Gellhorn y Cayo Ganso
Labrador retriever|Playa de Cayo Lento
Bichón maltés|Bahía de Peacock, Vice Beach y Capri
Rottweiler|Port Gellhorn y Watson Bay
Caniche|Waning Sands, Washington Beach y Decor District
Yorkshire terrier|Cayo Ganso y caravana de Dunk`)],
['Reptiles y anfibios',mk('fau',`
Rana toro americana|Buckskin y lago Leónida
Tortuga terrestre de Leónida|Belpoint y norte de Waning Sands
Rana arborícola verde|Grassrivers
Tortuga verde|Islas al sur de Cayo Lento
Rana leopardo meridional|Grassrivers, Buckskin y lago Leónida
Sapo meridional|Este de Watson Bay, Buckskin y lago Leónida`)],
['Aves',mk('fau',`
Anhinga americana|Grassrivers y Buckskin
Lechuza común americana|Huerto de Farmer Scrumpy
Cuervo americano|Casi cualquier zona urbana
Flamenco del Caribe|Lago del oeste de Cayo Lento
Jilguero americano|Monte Kalaga y Kelly rural
Pato de Pekín|Huerto de Farmer Scrumpy
Petirrojo americano|Monte Kalaga y Kelly rural
Ibis blanco americano|Isla Draper y Cayo Lento
Pelícano blanco americano|Buckskin y Cayo Lento
Águila calva|Jaula tras la licorería de Cayo Lento, junto al Pay 'n' Spray
Carbonero cabecinegro|Monte Kalaga y noroeste de Emerald Springs
Buitre negro americano|Zona de caza de Gellhorn y monte Kalaga
Arrendajo azul|Cerca de la casa de Jason
Guacamayo azul y amarillo|Centro de visitantes de Grassrivers
Pagaza piquirroja|Costa junto a la casa de Jason
Colimbo común|Río Kelly y Grassrivers
Caracara quebrantahuesos|Playa de Watson Bay
Gallina cubalaya|Suelta por todo Cayo Lento
Cormorán orejudo|Costa de Cayo Lento
Pelícano pardo|Casi cualquier costa
Búho americano|Watson Bay, de noche, y circuito de Gellhorn
Morito común|Ríos Saputka y Kelly
Águila real|Cumbre del monte Kalaga
Garza azulada|Buckskin y Cayo Lento
Garceta grande|Buckskin y Cayo Ganso
Gaviota argéntea|Casi cualquier costa
Camachuelo mexicano|Port Gellhorn y todo Lummox
Gorrión común|Casi cualquier zona urbana
Pavo real azul|Centro de visitantes de Grassrivers
Chorlitejo culirrojo|Lago al oeste del aeródromo de Grassrivers
Gaviota reidora americana|Casi cualquier costa
Gallina livornesa|Parque Sunrise, en Grassrivers
Fragata real|Valle de Pelican
Cotorra argentina|Jaula tras la licorería de Cayo Lento
Turpial|Todo Lummox y Cayo Lento
Cardenal norteño|Todo Lummox y Kelly rural
Alcatraz atlántico|Todo Lummox y Cayo Ganso
Sinsonte norteño|Todo Cayo Lento
Turpial castaño|Huerto de Farmer Scrumpy
Halcón peregrino|Port Gellhorn y Cayo Lento
Calamoncillo americano|Sur de Buckskin y Grassrivers
Carpintero de Carolina|Cerca de la casa de Jason
Carpintero de cresta roja|Oeste de Millport
Loro tamaulipeco|Jaula tras la licorería de Cayo Lento
Busardo hombrorrojo|Puente al norte de Watson Bay
Busardo colirrojo|Grassrivers y valle de Farmer Scrumpy
Paloma bravía|Watson Bay y casi cualquier ciudad
Espátula rosada|Grassrivers y Buckskin
Correlimos tridáctilo|Playa sur de Cayo Lento
Guacamayo rojo|Jaula tras la licorería de Cayo Lento
Chara de los matorrales|Belpoint
Turpial pechimanchado|Cumbre del monte Kalaga
Andarríos maculado|Cayo Ganso y sur de Buckskin
Garceta tricolor|Grassrivers
Cisne trompetero|Lago al sur de la estación de Capri
Aura gallipavo|Isla al oeste del valle de Pelican
Águila pescadora|Costa junto a la casa de Jason
Grulla americana|Grassrivers y Buckskin
Tántalo americano|Grassrivers y Buckskin
Cacatúa de cresta amarilla|Vice City y Cayo Catalán`)],
['Acuáticos',mk('fau',`
Atún rojo atlántico|Mar abierto
Mero guasa|Islas al sur de Cayo Lento
Pez vela del Atlántico|Mar abierto
Raya látigo de espina|Agua al sur de Cayo Lento
Tiburón de puntas negras|Islas al sur de Cayo Lento
Cangrejo azul terrestre|Playas de Cayo Lento
Tiburón toro|Mar
Manta gigante|Sudeste de la isla del puerto de Cayo Lento
Tiburón martillo gigante|Islas al sur de Cayo Lento
Carpa koi|Huerto de Farmer Scrumpy
Cangrejo moro|Costa de Belpoint
Medusa común|Primera misión de buceo
Pez espada|Mar abierto
Tiburón nodriza|Mar
Carabela portuguesa|Mar
Raya jaspeada|Islas al sur de Cayo Lento
Tiburón tigre|Primera misión de buceo
Damisela de cola amarilla|Islas al sur de Cayo Lento`)],
['Otros',mk('fau',`
Gato patriota|Casa al este de Lummox
Chihuahua vaquero|Entrada de Frontier Adventure Golf, en Waning Sands
Pitón de Birmania|Rara. Zona de caza de Gellhorn y sur de Grayson
Bulldog alienígena|Casa con una nave espacial, en Ambrosía
Labrador pintarrajeado|Casa de fiestas al sudeste de Cayo Lento
Caniche diva|Peluquería Onyx, en Decor District
Dodo|Parque de Emerald Springs, en la secundaria del dodo
Caniche arcoíris|Vice Beach, con un hombre de traje rosa
Gertrudis|Patio de Coconut Cove Drive, en Mariana
Karkinos|Isla de la bahía de Wetman, tras el puesto de Grassrivers
Mapache vestido|Encuentro al azar en Cayo Lento, con una mujer
Cerda con vestido rosa|Encuentro al azar en Port Gellhorn
Gómez|Gato negro cerca de la tienda de cebos de Grayson
Gata con gorrito|Bloque de pisos de Little Cuba
Cocodrilo mutante|Estanque al sur del lago Cottonmouth
Pelícano mutante|Balsas de la central T.H.
Gaviota mutante|Sobre las balsas de la central T.H.
Pato moteado mutante|Lago contaminado, junto al valle de Pelican
Oso polar|Encuentro al azar: camión cerca del aeropuerto
Caniche festivo|Casa de Navidad, en Cayo Lento
Caniche policía|Sin sitio fijo publicado
Maltés con melena|Vice Beach
Mapache de las barras y estrellas|Ambrosía`)]];
