/* Carreras, tiro, drones y demás actividades */
/* requisito: nombre, meta, total, automático, url, paso, sección */
const CAR=cn('car',`
Hit 'n' Run VC|9|Vice City, con coches tuneados. Se pierden si avanzas sin Yago
Animalotes|8|Todoterreno: Big Pine, Millport, Grayson y Redshaw's
Pista internacional de Gellhorn|11|Al sur de Port Gellhorn
Pista rápida de Boone|2|Hamlet, con buggies
Pista de Ambrosía|2|Demolición
Club del barro Thrillbilly|8|Frogswater, tras «Paletos sobre ruedas»`);
const DCA=mk('dca',`
Pista de Ambrosía|Oro: menos de 15 s
BMX acrobático en Hamlet|Oro: 3.000 puntos
Pista rápida de Boone|Oro: menos de 21 s
Pista Gellhorn|Oro: una vuelta en menos de 3 min 15 s
Gellhorn Dragway|Oro: menos de 12 s
Prueba ciclista en Kalaga|Oro: menos de 1 min 5 s
Club del barro: tiempo en el aire|Oro: 1.600 puntos
Club del barro: aceleración|Oro: menos de 8 s
Club del barro: escalada en colina|Oro: menos de 20 s
Club del barro: pista de tierra|Oro: una vuelta en menos de 2 min 45 s
Club del barro: pista ovalada|Oro: una vuelta en menos de 20 s
Club del barro: carrera pantanosa|Oro: llegar primero
Motocross acrobático en Waning Sands|Oro: 3.000 puntos`);
const TIR=cn('tir',`
Galería Rodgers|24|Port Gellhorn. 6 pruebas con 4 dificultades. Apunta a la cabeza: los fallos restan multiplicador
Galería Griffin|18|Balsero. 6 circuitos con 3 dificultades. Prima la velocidad: mejor con Lucía`);
const ARC=mk('arc',`
Street Trash 3: Dezombifier|Consola de casa, desde «Feng Shui». No está en el capítulo 2
Tenebrae Lux|Consola de casa
Time Jackers: Rewind|Consola de casa
Bang For Your Buck|Recreativas por todo el mapa, como en The Rusty Anchor`);
const BIL=mk('bil',`
The Rusty Anchor|Cayo Lento. No siempre está: vuelve más tarde
Skeeter's|Hamlet
Zotico's|Balsero, mercadillo Tisha-Wocka
Kowaachobee Café & Bar|Pantano de Buckskin
Delights Cabaret|Port Gellhorn. Cierra un tiempo tras el capítulo 2
The Thirsty Wolf|Belville
Taberna de Jacob|Millport`);
const GOL=mk('gol',`
King Gator Adventure Golf|Sur del pantano de Buckskin
Frontier Adventure Golf|Sur de Waning Sands
Dino Golf|Frogswater, gratis`);
const CAN=cn('can',`
Condado de Mariana|18|Cayo Lento 9, Capri 4, Watson Bay 3 y Southwind 2. La primera, en el patio de Jason
Condado de Kelly|14|Port Gellhorn 6, Ambrosía 6, Kelly Norte 1 y la cárcel 1
Condado de Vice-Dale|49|Vandal sitúa 17: Salton 7, Hamlet 5, Peacock 4 y Southside 1. Cuatro están en la cárcel de Hamlet
Condado de Leonard|14|Waning Sands 7 y Belville 7
Condado de Lummox|5|Kalaga 2, Tallaloko 2 y Millport 1`);
const DRO=cn('dro',`
Ambrosía|3|Captain 2:03, Allied Crystal 2:02, Waste Transfer 1:55
Balsero|3|Navitrak 1:29, Apollo Aggregates 1:27, Tisha-Wocka 1:08
Pantano de Buckskin|3|Kowaachobee 1:24, Swampy Sal's 1:40, Camp Moonflower 1:48
Capri|3|Estación 1:50, Ravella Drive 1:51, lago Capri 2:01
Isla Dalton|3|Avarice Petroleum 1:53, The Jamaica 1:16, torres Ivory 1:42
Centro|3|Museo 1:47, Shoreline 2:01, Wildland Zoo 1:30
Isla Draper|3|Terminal 1:49, refinería este 1:44, refinería oeste 1:51
Hamlet|3|Deep Roots 1:31, central sur 1:26, central norte 2:04
Millport|3|Millport 1:31, Rushwood 2:08, Tallaloko 2:05
Moreau|3|Pozo minero 1:03, arroyo Adler 1:21, mina MacAlister 0:59
Cañón de Manifest|3|Cañón 1:28, Red Apple 1:12, Port Gellhorn 1:39
Vice Beach|3|Leaf Links 1:30, Vice Regal 1:41, St. Vitus 2:00
Waning Sands|3|Hot Skidz 1:39, Thundergolf 1:57, Evergreen 1:52
Watson Bay|3|Pista RC 1:27, Watson Bay 1:34, zoológico Marshland 1:17`);
const ACR=cn('acr',`
Saltos en Mariana|17
Saltos en Kelly|29
Saltos en Vice-Dale|55
Saltos en Leonard|13
Saltos en Lummox|16
Vuelos bajo puentes en Vice-Dale|67
Vuelos bajo puentes en Kelly|51
Vuelos bajo puentes en Mariana|35
Vuelos bajo puentes en Leonard|32
Vuelos bajo puentes en Lummox|17
Vuelos a cuchillo|40|Todos en Vice City
Saltos base|25|Vice-Dale 22, monte Kalaga 2 y Cañón de Manifest 1`);
