/* Servicios, compradores, fallos y personajes */
/* ---------- SERVICIOS, COMPRADORES, FALLOS Y PERSONAJES: consulta, no cuentan para el progreso ---------- */
const SCO=STV.filter(i=>/contenedor (SCOOP|amarillo)/.test(i.d));
const SRV=[['Pay \'n\' Spray','Son 19. Reparan, pintan y, desde el capítulo 3, registran o compran coches robados con localizador normal. Con la policía delante no abren. Pintar quita la alerta del coche, no la tuya.',L(`Cayo Lento|Cayo Lento|Carretera principal, cerca de la torre Badger y al sur de la marina de Brian
Southwind|Southwind|Al este de la base Mile Zero
Watson Bay|Watson Bay|Al sur del depósito de agua
Grassrivers|Grassrivers|Al sur de Capri, por la Ruta 183, cerca de Lost Mines Souvenirs
Hamlet|Hamlet|Peyton's Scrapyard, al sudeste del circuito Boone
Salton|Salton|Al oeste de la I-97, entre Tequesta y Southside
Vice-Dale Oeste|Vice-Dale Oeste|Entre la I-404 y la cantera Breakwater
Centro|Centro|Enlace de la I-397, junto a Alpha Sports
Balsero|Balsero|Hacia Salton, junto a Jackson Firearms
La Perle|La Perle|Al noroeste de Rideout Customs
Stockyard|Stockyard|Al oeste de Stock 305
Isla Waxman|Isla Waxman|Al norte del puerto
Ocean Beach|Ocean Beach|Al noroeste del hotel Ocean View, cerca de Black Spot Tattoo
Washington Beach|Washington Beach|Al sudeste de Trinity Apartments
Waning Sands|Waning Sands|Al sudeste de la comisaría
Port Gellhorn|Port Gellhorn|Al noroeste del Delights
Ambrosía|Ambrosía|Al sudeste de la comisaría
Grayson|Grayson|Orilla de la bahía de San Malo
Millport|Millport|Entre el lago Tallaloko y el puerto`)],
['Talleres','Son 14 y cada uno domina un tipo de vehículo. Salen en el mapa al acercarte. Un coche con localizador hay que registrarlo antes.',L(`Cayo Lento|Coastal Auto Care|Coches retro. Es el primero que abre
Capri|Capri Classic|Coches muscle
Vice-Dale|Two Wheel Fury Motorsport|Motos deportivas
Vice-Dale|Euroform Automotive|Coches de lujo
Vice-Dale|Vice Auto Customs|Tuning
Vice-Dale|Lowballers Customs|Lowriders
La Perle|Rideout Customs|Donks, con llantas enormes. Solo Ultimate Edition
Stockyard|Vice Vinyl|Vinilos, junto a la base de Raúl
Stockyard|Stockyard Speedshop|Hot rods
Kelly|Whisler Motorsport|Coches de carreras
Port Gellhorn|Dirt Merchants|Motos de tierra, al sur
Port Gellhorn|Wasteland Off-Road|Todoterrenos
Lummox|Ledford Motorcycle Workshop|Choppers y motos clásicas
Leonard|One-Eyed Willie's Auto Shop|Todoterrenos y pintura a mano. Solo Ultimate Edition`)],
['Gasolineras','Son 57. En muchas hay tienda y cajero.',L(`Cayo Lento|247|Al norte, cerca de The Inked Mermaid
Southwind|Xero|Cerca de Barrage Gun Supply
Watson Bay|Globe Oil|Entre Guns Aplenty! y Timeless Peculiars
Capri|LTD|Al norte del lago Tortoise
Capri|Xero|Ruta 183, cerca de Capri Classic
Grassrivers|Xero, norte|Al sur de las obras de la Ruta 82
Grassrivers|Xero, sur|Al sur de Capri, cerca de Lost Mines Souvenirs
Vice-Dale Oeste|247|Al oeste de Schlott Construction
Decor District|Arrow|Al norte de Stockyard
Hamlet|Arrow|Al este, cerca de Big Shots
Hamlet|Globe Oil|Al este del circuito Boone
Hamlet|LTD|Cerca de Hamlet Traders
Hamlet|Xero|Al sur de la cárcel
La Perle|Arrow|Al norte de la I-97
La Perle|Xero|Enlace al oeste de Decor District
La Perle|Vargo's|Al este de la I-97, cerca de Rideout Customs
Aeropuerto de Vice City|Arrow|Al este, cerca del hotel Banner
Rockridge|Emilio's Auto Center|Hacia Crosstown, cerca de Dorado Pawn Shop
Rockridge|Xero|Cerca de Fleeca Field
Crosstown|Globe Oil|Cerca de Pawn & Gun
Crosstown|Xero|Cerca de Vice City Pawn
Ocean Beach|LTD|Hacia el interior, cerca de ShoreFront
Balsero|RON, norte|Al oeste de Fleeca Field
Balsero|RON, oeste|Cerca del rastro Tisha-Wocka
Bayside|RON|Entre Decor District y Stockyard
Little Cuba|RON|Cerca de Salon Pérez
Salton|RON|Al norte de las pistas del aeropuerto
Salton|Xero|Cerca de Martez Empeños
Southside|RON|Al norte del barrio
Southside|Xero|Al sur del barrio
Washington Beach|RON|Isla Oldby
Washington Beach|Xero|Cerca del golf Leaf Links
Tequesta|Xero|Al norte, entre la I-397 y la I-97
Emerald Springs|247|Cerca de Tucker's Citrus Farms
Emerald Springs|Emerald Springs Country Store|Al sur
Gellhorn|Alpha|Zona del motel Starlet
Port Gellhorn|Arrow|Cerca de Pawn & Gun y la I-404
Port Gellhorn|Eager Beaver|Al sur, en la I-404
Ambrosía|Jackson's Tire Co.|Al sur del circuito
Ambrosía|Vortex & Percy's General Store|Cerca del rodeo
Ambrosía|Xero|Enfrente del Pay 'n' Spray
Punta Wild Hog|Oyster Point Gas Stop|Al oeste de la I-404, cerca del aeródromo
Pantano de Buckskin|Xero, lado del rastro|Al norte de la I-404
Pantano de Buckskin|Xero, enfrente|Al otro lado de la carretera
Kelly Sur|Xero|Cruce cerca de The Hog House
Belville|247|Al sudoeste, cerca del garaje Persistence Road
Belville|Alpha|Al este de Cellerica
Belville|Arrow|Enfrente de la Alpha
Belville|Xero|Al sur, cerca del Druthers State Bank
Waning Sands|Arrow|Al norte del centro comercial Evergreen
Waning Sands|Xero|Al sur, cerca del mismo centro
Millport|247|Enfrente de la Xero
Millport|Xero|Al oeste del Pay 'n' Spray
Monte Kalaga|247|Al oeste, cerca de la papelera Lawton
Bonanza|Buck Creek Country Store|Entre Bonanza y Moreau
Grayson|Globe Oil|Bahía de San Malo, cerca del Pay 'n' Spray
Lummox|Redshaw's Gasoline|Cerca de Rusty Willis Jr. Hunting Supplies`)],
['Peluquerías','Son 18. Todas cortan y tiñen. Un corte normal ronda los 65 $ y las trenzas pasan de 190 $.',L(`Cayo Lento|Barnacle Beauties|Pelo y maquillaje. La de «Pasa por la peluquería»
Watson Bay|Lori Scott Hair & Beauty|Pelo
Capri|Hair By Clair|Pelo y uñas
Hamlet|Kurt's Barber Shop|Pelo
Hamlet|Sara's Unisex Salon|Pelo y uñas. Solo Ultimate Edition
Bahía de Peacock|AU Courant|Pelo
Little Cuba|Salon Pérez|Pelo
Balsero|Bellissima Hair Salon|Pelo
Rockridge|Salon Belle|Pelo y uñas
Rockridge|Fabiola's Unisex Salon|Pelo y uñas
Crosstown|Crosstown Cutz|Pelo
Stockyard|Clip & Fade|Pelo
Decor District|Onyx Salon|Pelo y uñas
Washington Beach|Oomph!|Pelo y uñas
Ocean Beach|Gabriel Wexler|Pelo y uñas
Belville|A Better You|Pelo y uñas
Port Gellhorn|Pearl House Hair Salon|Pelo y maquillaje
Ambrosía|Captain Starlings Barber Shop|Pelo`)],
['Tiendas de ropa','El juego tiene 67. Aquí están las 34 con barrio publicado.',L(`Cayo Lento|Nifty Threads Island Wear|Segunda mano
Cayo Lento|Billie's Key Lento Gift Shop|Baño y recuerdos
Cayo Lento|Key Lento Kahuna|Baño y recuerdos
Cayo Lento|The Wonder Whale|Baño y recuerdos
Capri|Nola|Lujo
Capri|Ferruccio Tucci|Lujo
Hamlet|Hamlet Thrift|Segunda mano
Southside|Slinger|Calle
Bahía de Peacock|Slinger|Calle
Bahía de Peacock|Nola|Lujo
Tequesta|Slinger|Calle
Centro|Slinger|Calle
Centro|Suburban|Calle
Centro|Alpha Sports|Deporte
Centro|Endzone|Deporte
Decor District|Slinger|Calle
Decor District|This / That|Calle
Decor District|Nola|Lujo
Decor District|Ferruccio Tucci|Lujo
La Perle|Drip Drops|Calle. Tapa una operación ilegal
Crosstown|Urban Legendz|Calle
Ocean Beach|Slinger|Calle
Ocean Beach|This / That|Calle
Ocean Beach|Mid|Calle
Ocean Beach|Alpha Sports|Deporte
Ocean Beach|Endzone|Deporte
Ocean Beach|Nola|Lujo
Ocean Beach|Ferruccio Tucci|Lujo
Ocean Beach|De'Luge Swimwear|Baño
Waning Sands|This / That|Calle
Waning Sands|Mid|Calle
Waning Sands|Alpha Sports|Deporte
Waning Sands|Ferruccio Tucci|Lujo
Port Gellhorn|Bargain World|Segunda mano`)]].map(([t,p,a])=>({t,p,a:a.map(([z,n,d])=>({z,n,d,s:ZS.find(x=>x.n===z)}))}));
const VEN=L(`Tyrone|La Perle|Desde el capítulo 3|Alto|Medio|Medio
Yasmani|Little Cuba|Desde el capítulo 3, tras «Intimando con Boobie»|Medio|Alto|Alto
Dunk|Port Gellhorn|Tras «Donde las Dunk, las toman». Desaparece un tiempo y luego vuelve|Bajo|Bajo|Muy bajo
Donnie|Cayo Lento|Capítulo 1. Se va con «Terreno pantanoso»|Bajo|Muy bajo|Muy bajo
Brian|Cayo Lento|Tras «Costes de laboratorio». Solo en el capítulo 1|Muy bajo|Muy bajo|Muy bajo`);
/* capítulo | misión | qué pasa | estado | qué hacer */
const FAL=L(`1|Atención no deseada|La puerta del garaje no se abre tras coger el dinero|Sin arreglar. Solo lo cuenta un jugador|Reintenta desde el punto de control. Si sigue, cierra el juego del todo y prueba con otro sombrero y otras gafas
3|Turistas desaparecidos|Jason se queda en gris y no puedes cambiar a él|Arreglado el 30 de noviembre|Guarda a mano antes de la última reunión en el almacén. Si te pasa, actualiza y cierra el juego del todo
3|De dudosa procedencia|Lucía se queda esposada si la detienen al separaros en moto|Sin arreglar|Guarda antes de empezar. No dejes que la detengan
3|El golpe del cártel|Si mueres, las bolsas de explosivos no están en la furgoneta|Arreglado el 8 de diciembre|Actualiza el juego
4|Plan de Raúl|Raúl no llama nunca a Lucía, con un 72 % de la historia|No consta como arreglado|Guarda antes en otra ranura. Termina los trabajos de Yasmani y lo que quede en la lista de historia, y paga a Abe los 75.000 $. Vacía los avisos del móvil de Lucía, sal sola del hotel Y y deja pasar uno o dos días
4|Robo del camión de catering (Fully Catered)|Sale dos veces o se cierra al acabarla|Arreglado el 8 de diciembre|Actualiza el juego
4|Fotos de la pizarra (Power Play)|No deja fotografiar los objetos ni girar la pizarra|Arreglado el 8 de diciembre|Actualiza el juego
0|Ultimate Edition en Xbox|Desaparecen la ropa, las armas y los coches de esa edición|Sin confirmar por Rockstar|Quita la reanudación rápida del juego y ciérralo del todo. No recompres nada todavía
0|Guardado automático|Tras un cierre, algunos pierden misiones ya hechas|Mejorado en tres parches|Guarda a mano a menudo y usa entre 3 y 5 ranuras
0|Paloma congelada|Disparar a una paloma quieta cerca de una torre de radio cierra el juego|Sin confirmar|No le dispares`);
const PER=[['Protagonistas',L(`Jason Duval|Exmilitar que trabaja para Brian en los Cayos
Lucía Caminos|Sale de la cárcel en el prólogo. Pareja de Jason`)],
['Los Cayos',L(`Brian Heder|Contrabandista veterano, casero y jefe de Jason. Compra lo robado en el capítulo 1
Lori Heder|Mujer de Brian. Sale al final de «¡Oye, Arnold!»
Cal Hampton|Amigo de Jason. Escucha la radio de los guardacostas. Pesca con él
Donnie Carter|Piloto de hidroavión. Compra lo robado hasta «Terreno pantanoso»
Kenton Rees|Buscador de tesoros. Abre las inmersiones
Shirley Baker|Vecina de Jason. Pide dos encargos que se pierden
Mandy|Inquilina de Brian
Andy|Amiga de Lucía. Llama en «Recoge la ropa de Lucía»
Kat Rosselli|Compañera de celda de Lucía. Aparece en el Rusty Anchor
Mattia Tauro|Novio de Kat. Vuelve en el capítulo 5
Arnold|Rival de Brian en «¡Oye, Arnold!»
Stefanie Gates|Orientadora de Lucía en la cárcel
Aldo Méndez|Capitán de policía corrupto. Decide parte del final`)],
['Port Gellhorn y el norte',L(`Linda|Encargada del motel Starlet
Vicki|Trabaja en el Delights. Sale en «Viaje de chicas»
Frankie Delight|Dueño del Delights
Dunk Porter|Vende pastillas y compra lo robado
Moses Watkins|Mecánico. Compra coches sin localizador
Wyman|Mecánico del motel. Restaura clásicos con la Ultimate Edition
Billy|Jefe de los Thrillbillies. Da secundarias de motos
Bret Vogel|Amigo de Jason del ejército. Da los trabajos de caza
Kyle McKittrick|Granjero. Empieza con el cartel del motel Starlet`)],
['Vice City',L(`Dre'Quan Priest|Dueño del sello Only Raw Records
Boobie Ike|Empresario con clubes e inmuebles. Presenta a Yasmani
Bae-Luxe|Mitad del dúo Real Dimez
Roxy Rashad|La otra mitad de Real Dimez
DWNPLY|Rapero enfrentado a Real Dimez
Tyrone Russo|Jefe de banda en La Perle. Es quien mejor paga las drogas
Yasmani Cabrera|Vende vapeadores en Little Cuba. Da trabajos de joyerías, cajeros y bancos
Randy Kozlov|Compra coches caros con localizador avanzado
Benedict Halifax|Marchante de arte de Capri
Yago Jiménez|Corredor. Da las carreras callejeras
Papa Audacity|Especialista que vende criptomonedas. Da las acrobacias
Pete, el piloto|Conspiranoico. Da entregas aéreas
Mia Caminos|Madre de Lucía
Lorena Caminos|Tía de Lucía. Solo por teléfono y en escenas
Vanessa|Dejó sus cosas en el apartamento de Bayside`)],
['El equipo de Raúl',L(`Raúl Bautista|Atracador de bancos y jefe del equipo
Karim|Pirata informático
Andrea|Lleva las comunicaciones
Felipe|Conductor
Valentina|Banquera
Nicole Park|Experta en cajas fuertes de un banco`)],
['Capítulos 4 y 5',L(`Abe González|Abogado, en Lucretia Law Group. Te cobra caro
Kordell Grant|Jefe de una banda rival, en el gimnasio Ajax
Cisco Delgado|Del equipo de Kordell
Nate Bozer|Del equipo de Kordell
Raina Koleva|Del equipo de Kordell
Andrés de León|Dueño de Megamundo
Petra Navarro|Directiva de Megamundo
César Navarro|Del consejo de Megamundo
Rafa de León|Hijo de Petra. Sale en «Aventuras de canguro»
Giorgio Gallo|Mafioso. Aparece en «Empezar de cero»
Vinny Capsik|Entrenador del ático de Giorgio
Dardan|Sale en el capítulo 5, en el barco`)],
['Desconocidos',L(`Kirk|Busca al bigfoot del pantano
Dr. Merle|Conspiranoico de los retretes
Freddie|Vive en un búnker al norte de Leonard
Cecilia Richardson|Líder de la secta Cellerica
Eddie Acosta|Da fiestas en su casa. Capítulo 4
Scarlet Sun|Vidente de Grayson`)]];
const cons=(a,p)=>`<ul class="l">${a.map(([n,d,x,q],k)=>`<li${p!=null?` id="ir-${p}-${q??k}"`:''}><div class="x"><b>${esc(n)}</b><small>${esc(d)}</small></div>${x||''}</li>`).join('')}</ul>`,
zl=x=>x.s?`<a href="#zona-${x.s.id}">Zona</a>`:'';
const falU=f=>{const [c,m,q,e,h]=f;return `<li id="ir-${FAL.indexOf(f)}"><div class="x"><b>${esc(m)}</b><small>${esc(q)}. <b>${esc(e)}.</b></small><small>${esc(h)}.</small></div></li>`};
/* condado de un servicio: el de su zona o, si solo se sabe el condado, ese */
const scon=x=>x.s?.c||'Condado de '+x.z;
VI.servicios=['Gasolineras y talleres',()=>`<h2>Gasolineras, talleres y tiendas</h2><p>Es solo para consultar: no cuenta para el 100 %. En cada zona tienes también los suyos.</p>${SRV.map((s,j)=>`<details><summary>${s.t}<span>${s.a.length}</span></summary><p>${s.p}</p>${ZON.map(([c])=>{const a=s.a.map((x,k)=>[x,k]).filter(([x])=>scon(x)===c);return a.length?gru(c,a.length,cons(a.map(([x,k])=>[x.n===x.z?x.z:x.z+': '+x.n,x.d,zl(x),k]),j)):''}).join('')}</details>`).join('')}<p class="src">Fuentes: ${link('https://gta6locations.com/gta-6-pay-n-spray-locations/','GTA6Locations')}, ${link('https://www.theclick.gg/gta-6-gas-station-locations/','TheClick')}, ${link('https://gta.guide/gta-6/guides/tuning-and-pay-n-spray','gta.guide')} y ${link('https://stealthygaming.com/gta-6-barber-locations/','StealthyGaming')}</p>`];
VI.vender=['Vender lo robado',()=>`<h2>Vender lo robado</h2><p><b>Drogas, a Tyrone. Joyas y billetes marcados, a Yasmani.</b> Antes del capítulo 3 nadie paga bien: vende allí solo lo que necesites.</p>${VEN.map(([n,z,c,a,b,m],j)=>gru(n,z,`<ul class="l"><li><div class="x"><b>Drogas</b></div>${a}</li><li><div class="x"><b>Joyas</b></div>${b}</li><li><div class="x"><b>Billetes marcados</b></div>${m}</li></ul>`,c+'.','ir-'+j)).join('')}${gru('Coches',3,cons([['Moses, en Port Gellhorn','Desde el capítulo 2. Solo coches sin localizador: escanéalos antes con WAiNK'],["Cualquier Pay 'n' Spray",'Desde el capítulo 3. Coches con localizador normal'],['Randy, en Balsero','Tras «Clonando llaves, haciéndome de oro». Coches caros con localizador avanzado']]))}${gru('Cómo se vende',5,cons([['Deja la bolsa en el contenedor del comprador','Sale en el mapa con un icono verde. Al pasar por encima ves cuánto paga'],['Al principio cobras por el buzón','El dinero llega al de casa de Jason. Más adelante, por transferencia'],['Desde que conoces a Yasmani','Puedes dejar el botín en un garaje tuyo y elegir comprador'],['Con tu pareja','Mete la bolsa en el maletero y pídele que la venda. No siempre sale la opción'],['Billetes marcados','Lleva el inhibidor de tinta o perderán valor']]))}<p class="src">Fuente: ${link('https://www.powerpyx.com/gta-6-all-fence-locations-how-to-fence-stolen-goods/','PowerPyx')}</p>`];
VI.fallos=['Fallos del juego',()=>`<h2>Fallos que pueden parar la partida</h2><p>Revisado el 24 de diciembre de 2026. Actualiza el juego antes de empezar y guarda a mano en varias ranuras.</p>${[['1','Capítulo 1'],['3','Capítulo 3'],['4','Capítulo 4'],['0','En cualquier momento']].map(([k,n])=>{const a=FAL.filter(f=>f[0]===k);return gru(n,a.length,`<ul class="l">${a.map(falU).join('')}</ul>`)}).join('')}${gru('Si una misión no avanza',4,cons([['Cierra el juego del todo','No vale el modo reposo ni la reanudación rápida'],['Carga el último punto de control','Y no te saltes los diálogos'],['Mira el móvil y la lista de historia','Puede quedar algo pendiente sin marca en el mapa'],['Guarda la partida atascada en otra ranura','Carga una anterior solo como último recurso']]))}<p class="src">Fuentes: ${link('https://gtaculture.com/guides/gta-6-mission-stuck-fixes','GTA Culture')} y ${link('https://gta6info.com/wiki/Known_Issues','GTA 6 Wiki')}</p>`];
VI.personajes=['Personajes',()=>`<h2>Personajes</h2><p>Quién es quién. Hay algún detalle de la historia.</p>${PER.map(([n,a],j)=>gru(n,a.length,cons(a,j))).join('')}<p class="src">Fuente: ${link('https://sixshore.com/gta-6/guides/cast/','SixShore')}</p>`];
