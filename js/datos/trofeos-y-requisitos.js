/* Trofeos y requisitos del 100 % */
const grN=g=>g.reduce((s,x)=>s+has(x[1]),0),grD=g=>g.map(([t,a])=>det(t,()=>has(a),a.length,ck(a))).join('');
const GOLPES=[OPS,BAN,BAG,BOV,PRS,SMG];
const UNI=mk('uni',`
Emerus Purple Drank|Almacenaje y logística Chatfield
Emerus Rubí Real|Mansión de Vespucci
Sultan de Moses|Port Gellhorn: garaje al sur del taller de Moses. Te lo regala al entregarle los seis coches
Elegy de Yago|Al completar las misiones de Yago (cap. 3)||!
Sánchez Bandolero|En «Acelera, ataca y atraca». Guárdala en un garaje al terminar o la pierdes
Dominator Buggy de Wyman|Solo Ultimate Edition
Windsor Bourbon|Estudio Sound4Sound
Toros Efecto Carbón|Narcopiso de La Perle
Manana Teniente|Desguace Nova Auto
Buccaneer Herbáceo|Plantación de hierba de los M7
Phoenix Masacre|Slator Towing Inc
Gauntlet Soga del Diablo|Devil's Rope Gauntlet. Ambrosía: taller Hog Stars, en Acacia St. Sube por la escalera del suroeste y entra por la claraboya. Hay perros. Abierto y sin localizador
Dominator Piromanía|Motel La Cáscara
Sandking Cultivo|Plantación de hierba industrial
Kamacho de La Polilla Negra|Black Moth Kamacho. Watson Bay: garaje bajo el piso franco. Hay guardias. Abierto y sin localizador
Kamacho Traficante de Armas|Almacén de Leónida Carrier
Caracara Contrabandista|Brooks Boatworks
Caracara Justicia y Verdad|Almacén June
Hustler de tracción dura|DriveShaft Hustler. Turquesa con llamas negras. Cayo Lento, sureste: jardín de Tommy O'Callahan, en Dolphin Dr, al este de Jeb's Snack Bar. Alarma y localizador normal. Si no está, guarda y carga o vuelve de día
Hustler de Halifax|Morado con llamas turquesa. Te lo llevas de su trastero al acabar «De dudosa procedencia» (cap. 3)||!
Avarus Monarca|Escondite de moteros
Zombie Bobber Fuego|Laboratorio de Farm Fix
Dubsta de Freddie|Misiones de Freddie
Windsor Abuelita Sexy|Delante de una villa del norte de Capri. A veces se lo lleva el dueño: guarda y carga
Chavos DIY|Aparcamiento del bloque de Tyrone, La Perle
Sandking de AudaCity|Misiones de Papa AudaCity
Youga Circles of Hell|Huevo de Pascua de Doom
Zombie Bobber Malibú|Portal Vice City Retro
Coquette Telaraña|Huevo de Pascua de Spider-Man
Manana Cereza|Huevo de Pascua de Tony Montana
Vamos de Martha|Huevo de Pascua de Bonnie & Clyde. Cobertizo de Bonanza, al noroeste. Si no está, guarda y carga
Growler de Vanessa|Rosa. La Perle: garaje de Del Rio Boulevard, código 92665 (cap. 3). El garaje también es tuyo||!
SFB 1000 de KD|Regalo de Dre'Quan en La Perle, tras «Dispara a la cámara»
La Fortuna de la Parca|Barco. Regalo de Kenton tras «Disputas marítimas»
Impaler de Felipe|En «¡Mal conductor!», si lo perdonas (cap. 4)||!
Grotti Cheetah de 1010|Salton: garaje Southside Storage, código 1010. Antes, fotografía los 5 murales
Dinka Ahol Blista|Al escanear las 112 obras de Ahol`);
const WYM=mk('wym',`
Transgressor (1967)|3 piezas en Port Gellhorn
Riata (1970)|3 piezas: Cayo Lento, Southwind y Cayos Descalzos
Mamba GT (1964)|4 piezas: Gellhorn, Ambrosía, Frogswater y Moreau
Coche de Kit Reynolds|5 piezas: Watson Bay, Capri, Punta Wild Hog, Rialto y Salton. Una pide la herramienta de corte del capítulo 3
Deviant (1972)|Lo ofrece Wyman tras restaurar los otros cuatro`);
const TRO=[['Historia',mk('tro',`
Just Like Paradise|Completa «Día de pesca»
Paradise Lost|Termina el capítulo 1
T**s Ass Drug Money|Termina el capítulo 2
Vice City, Baby!|Termina el capítulo 3
Top of the World, Ma|Termina el capítulo 4
You Gotta Know When to Get Off|Completa la misión final. Es de oro
Trust|En la historia. 3DJuegos la llama «Carrera Matutina»
Break the Bank|El golpe del cártel
Family Matters|Cosas de críos
DWNFALL|En la historia. 3DJuegos la llama «Artistas principales»
Hi-Jacked|Robo en el AIVC
Snow Storm|Operación Bestia Gloriosa`)],
['Secundarias',mk('tro',`
Extraños y locos|Completa 8 cadenas de extraños y locos
El camino hacia la rehabilitación|Todas las misiones de Andy
Esto no fue un accidente de barco|«Disputas marítimas», final de Kenton
El jinete solitario|«Héroes de la ciudad», con Billy
Oferta y demanda|Todas las misiones de Randy
¡Dale una vuelta a esto!|Todas las misiones de Tyrone
Juego limpio|Caza un animal único para Bret`)],
['Atracos',mk('tro',`
Maximum Withdrawal|Asalta 5 cámaras acorazadas y escapa
Ladrón sigiloso|Roba una joyería sin que te detecten
A Classic Blitz Play|Asalta un furgón blindado y escapa
Control de plagas|Asalta una operación ilegal de cada banda
Terapia de compras|En pareja, 3 tiendas seguidas sin perder el nivel de búsqueda
Hot Together|En pareja, escapa de 4 estrellas
Dime on the Dollar|Blanquea 250.000 $ en billetes marcados`)],
['Coleccionables y actividades',mk('tro',`
The Shootist|Los 42 oros de las galerías de tiro
Cunning Stunts|250 de las 397 acrobacias
Don't Touch My Deck|3 colecciones de cromos
You WAiNKer!|100 puntos de WAiNK
Positive Mental Attitude|Los 18 puntos de meditación. 3DJuegos lo marca como perdible||!
A Long Road|Llega al 100 %. Es de oro
One Last Thing|50 de los 80 desafíos
Top Fun|Gana una carrera de drones en cada uno de los 14 sitios
Earn Cash, Not Kudos|Gana 20 carreras distintas
Master of None|Prueba los 9 tipos de actividad
Whip It Good|Descubre 100 vehículos
The Goodtime State|Explora todo Leónida
Baited My Tackle|El pez loro para Cal. 3DJuegos lo marca como perdible; hazlo en el capítulo 1||!
Gunslinger|5 enemigos con un solo uso de concentración
Stick Fiddler|Completa un juego de recreativa
Treat Yo Self|Gasta 100.000 $ entre todas las tiendas
Little Boxes|Compra los 8 garajes en venta: 200.000 $, o 160.000 $ con el descuento del ahorro familiar. Los gratuitos no cuentan
On the Spot|Registra 10 vehículos en Scooter Bros`)],
['Ocultos',mk('tro',`
Catch Me if You Can|Roba un avión grande de pasajeros conectado a la terminal, en el aeropuerto de Vice City, y aléjate volando. Sirve el de las puertas E3 y E4
Capital Offense|Clona la llave del Banshee azul de un concesionario del sur de Vice City y sal rompiendo el escaparate
Let's Go Bowling|Roba los tres objetos clave de la bolera Kingpin, en Port Gellhorn, y despista a la policía
Ten Pin|En moto o bici, da una patada a 10 peatones en 60 segundos
In the Beginning...|Tómate un Apple Martini en el bar de una azotea de hotel, en Ocean Beach
The Truth Is Out There|Huevo de Pascua de la abducción: desde el capítulo 2, pasadas las 2:00, ayuda a la mujer de Kelly
Challenging Tank|Roba un tanque en la base de Mile Zero y sácalo de allí. Si no salta, dispara el cañón
Personal Best|Sube al máximo la fuerza de Jason y la de Lucía
Actions Speak Louder|Haz 500 acciones que cambien el perfil criminal. Sale solo jugando
Bad Luck, I Guess|Con Lucía, vuelve al local de préstamos de Little Cuba, vacía las cajas y huye a pie`)]];
const TRF=TRO.flatMap(t=>t[1]);
const old=(id,f)=>()=>Math.max(f(),get('req-'+id));
/* qué suma en Tareas opcionales: nombre, lista, dónde se marca */
const TOP=[['Misiones secundarias',SEC,'ruta'],['Coches para Randy',RAN,'vehiculos'],['Laboratorios de Tyrone',LAB,'atracos'],['Meditaciones',[...MJ,...ML],'coleccion']];
const REQ=[
['Historia principal',MIS.length,MIS.length,()=>has(MIS),'','','ruta'],
['Tareas opcionales',100,TOP.reduce((s,x)=>s+x[1].length,0),old('tareas-opcionales',()=>TOP.reduce((s,x)=>s+has(x[1]),0)),'','','cien'],
['Operaciones de bandas',39,40,old('operaciones-de-bandas',()=>has(OPS)),'','','atracos'],
['Golpes a bancos',22,22,old('golpes-a-bancos',()=>has(BAN)+has(BAG)),'','','atracos'],
['Bóvedas de banco',8,8,old('bovedas-de-banco',()=>has(BOV)),'','','atracos'],
['Locales de préstamos rápidos',7,7,old('locales-de-prestamos-rapidos',()=>has(PRS)),'','','atracos'],
["Smash 'N' Grabs",34,35,old('smash-n-grabs',()=>has(SMG)),'','','atracos'],
['Atracos a mano armada',50,91,old('atracos-a-mano-armada',()=>has(TIE)),'','','atracos'],
['Narcóticos vendidos ($)',100000,100000,0,'',10000],
['Joyas vendidas ($)',100000,100000,0,'',10000],
['Billetes marcados vendidos ($)',250000,250000,0,'',10000],
['Vehículos vendidos ($)',200000,200000,0,'',10000],
['Sets de Kenton',5,7,()=>full(KEN.slice(1)),'','','coleccion'],
['Colecciones de cromos',15,18,croF,'','','coleccion'],
['Ubicaciones de WAiNK',100,108,waiN,'','','coleccion'],
['Descubrimientos submarinos',33,33,()=>has(SUB),'','','coleccion'],
['Revistas, libros e intercambios',30,34,()=>has(REV)+has(INT),'','','coleccion'],
['Meditaciones',15,18,()=>has(MJ)+has(ML),'','','coleccion'],
['Flamencos con cocaína',100,125,()=>sum(FLA),'','','coleccion'],
['Listas de reproducción únicas',2,2,()=>(on(LIS[0].id)?1:0)+(LIS.slice(1).every(i=>on(i.id))?1:0),'','','coleccion'],
['Estilos descubiertos',70,79,()=>sum(EST)+has(JAS)+has(REL)+has(LUC)+has(TAT),'','','coleccion'],
['Desafíos',70,80,()=>has(DESA),'','','desafios'],
['Carreras únicas',30,40,old('carreras-unicas',()=>sum(CAR)),'','','actividades'],
['Oros en desafíos de carreras',10,13,old('oros-en-desafios-de-carreras',()=>has(DCA)),'','','actividades'],
['Oros en galerías de tiro',42,42,old('oros-en-galerias-de-tiro',()=>sum(TIR)),'','','actividades'],
['Videojuegos arcade',4,4,old('videojuegos-arcade',()=>has(ARC)),'','','actividades'],
['Rivales de billar',5,7,old('rivales-de-billar',()=>has(BIL)),'','','actividades'],
['Locales de minigolf',2,3,old('locales-de-minigolf',()=>has(GOL)),'','','actividades'],
['Canastas de baloncesto',90,100,old('canastas-de-baloncesto',()=>sum(CAN)),'','','actividades'],
['Contrarrelojes con dron',42,42,old('contrarrelojes-con-dron',()=>sum(DRO)),'','','actividades'],
['Acrobacias',300,397,old('acrobacias',()=>acrT()),'','','actividades'],
['Target Decks de Bret',15,15,old('target-decks-de-bret',()=>has(BRE)),V+'misiones-de-bret-vogel','','secretos'],
['Vehículos escaneados',200,277,old('vehiculos-escaneados',()=>grN(VEH)),'','','enciclopedia'],
['Armas conseguidas',50,66,old('armas-escaneadas',()=>grN(STD)),'','','enciclopedia'],
['Animales estudiados',100,255,old('animales-escaneados',()=>grN(FAU)),'','','enciclopedia']
].map(([n,goal,tot,auto,u,step,to])=>({id:'req-'+slug(n),n,goal,max:tot,auto,u,step:step||1,to}));
const val=r=>r.auto?r.auto():get(r.id);
const pct=()=>{const p=REQ.reduce((s,r)=>s+Math.min(val(r)/r.goal,1),0)/REQ.length*100;return p>=100?100:Math.floor(p*10)/10};
const nf=n=>n.toLocaleString('es-ES');
