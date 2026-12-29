/* Capítulos, misiones, avisos y datos de cada misión */
/* ---------- DATOS ---------- */
const VX1=X+'mision-final-capitulo-1-gta-6-todo-que-puedes-perder-antes-punto-no-retorno',VX2=X+'todo-que-puedes-perder-antes-terminar-capitulo-2-gta-6',J3=J+'todo-que-puedes-perder-capitulo-3-gta-6';
const CAPS=[
{n:1,t:'Como en el paraíso',m:mk('m1',`
Prólogo||prologo
Día de pesca||dia-de-pesca
Equípate||equipate
Es solo un rasguño||es-solo-un-rasguno
Costes de laboratorio||costes-de-laboratorio
Fontanería||fontaneria
Atención no deseada|Aquí salen los encargos de Shirley: hazlos en el momento|atencion-no-deseada
¡Oye, Arnold!||oye-arnold
Island Dreams|Abre la búsqueda de tesoros submarinos con Kenton|island-dreams
Feng Shui||feng-shui
De vuelta a casa||de-vuelta-a-casa
Entrega de Donnie||entrega-de-donnie
BuckMe||buckme
Con los pies en la tierra||con-los-pies-en-la-tierra
Cielos despejados||cielos-despejados
Construyendo una vida||construyendo-una-vida
Libertad por un día||libertad-por-un-dia
Terreno pantanoso||terreno-pantanoso
Don Desaparecido|Abre el maletero del coche de Donnie: hay un revólver único que no vuelve a salir|don-desaparecido
Recalibración||recalibracion
Trampa para turistas||trampa-para-turistas
Hogar, dulce hogar||hogar-dulce-hogar
Hora del alta||hora-del-alta`),stop:'Trampa para turistas',
lose:'Pierdes el efectivo, la cuenta corriente, la ropa, el ganado y la casa de Cayo Lento. Conservas las armas, los tatuajes y el ahorro familiar.',
pre:mk('p1',`
Gasta o mueve el dinero|El ahorro familiar admite hasta 5.000 $ en este capítulo|que-pierdes-al-final-del-capitulo-1
Termina los encargos de Shirley|Son las secundarias que se pierden de verdad|atencion-no-deseada
Lee las 5 publicaciones de la casa de Jason|Salón, dormitorio, cobertizo y porche. Están en Coleccionables|revistas-libros-y-comics
Comprueba que llevas el revólver de Donnie|Del maletero, en «Don Desaparecido»|variantes
Medita en casa con Lucía|Cuando ella lo proponga. Es de este capítulo; no cuenta entre los 18 puntos ni para el trofeo|meditaciones
Vende las drogas perdidas|Las del lago Cottonmouth y las de Donnie, en Cayo Corsario|con-los-pies-en-la-tierra`),
mid:mk('q1',`
Puros de Mandy|En su casa, en «Fontanería», después de que Jason la rechace. Dan una pequeña mejora|${VX1}
Collar grabado de Tomás|Encárgalo antes de que llegue Lucía|${VX1}
Camiseta y gorra del Rusty Anchor|Cuando Brian te llame para ir a su puerto deportivo, desvíate al bar donde está Cal y toca la campana|${VX1}
Gafas de sol para Lucía|En la fiesta del yate de Mattia, habla con una pareja|${VX1}
Gafas de aviador de Donnie|En su caravana, sobre el retrete|${VX1}
Chaqueta de Andy para Lucía|Llega a su coche sin que te vean ni una vez|${VX1}`),
s:mk('s1',`
Arregla la casa de Jason|Antes de que llegue Lucía. Pared del dormitorio, escalones, tejado y barandilla|https://sandboxcodex.com/gta-6/lucia-homecoming-checklist|!
Haz la compra|Recado de «De vuelta a casa». Unos 50 $. Sube la relación|de-vuelta-a-casa|!
Compra flores para Lucía|Recado de «De vuelta a casa». De 5 a 25 $. Sube la relación|de-vuelta-a-casa|!
Compra un collar para Lucía|Recado de «De vuelta a casa». 475 $. Sube la relación|de-vuelta-a-casa|!
Pasa por la peluquería|Recado de «De vuelta a casa». De 30 a 60 $. Sube la relación|de-vuelta-a-casa|!
Recoge la ropa de Lucía|Recado de «De vuelta a casa». Llama Andy. Sube la relación|de-vuelta-a-casa|!
Consigue el ron de Shirley|Encargo de Shirley. Aparece con «Atención no deseada» y mejora la barra de concentración|atencion-no-deseada#consigue-el-ron-de-shirley|!
Roba la scooter|Encargo de Shirley. Aparece con «Atención no deseada»|atencion-no-deseada#roba-la-scooter|!
Encuentra las drogas perdidas||con-los-pies-en-la-tierra
Ingresa dinero en BuckMe||con-los-pies-en-la-tierra
Fin de jornada||libertad-por-un-dia
Las drogas perdidas de Donnie||terreno-pantanoso
Monomofetonomía básica|Kirk. Lee el panfleto del bar Skeeter's, en Hamlet, y llámalo de noche con un solo personaje. 500 $|kirk
Busca tres efigies|Kirk. Te escribe un rato después|kirk
La cisterna final|Dr. Merle. Escanea el póster «No Flush» en los baños del parque de caravanas de Watson Bay y responde VERDAD. Mejora la resistencia para siempre|misiones-del-dr-merle
Tesoros para Kenton|Kenton. Ocho zonas de buceo|misiones-de-kenton
Visita a Kenton en su tienda|Tras las primeras zonas de buceo. Es una escena y abre más zonas|https://www.powerpyx.com/gta-6-check-in-with-kenton-walkthrough/
Disputas marítimas|Final de Kenton, solo con Jason. Tras vender los tesoros de las seis primeras zonas. Da un barco|misiones-de-kenton
Pon a prueba las defensas de Freddie|Búnker al noroeste de Leonard: empuja el contenedor naranja con el bulldozer. 5.000 $, un pijama y un Dubsta|misiones-de-freddie
Toca la campana|Cal te escribe tras «Libertad por un día», de camino al puerto de Brian. Da la camiseta y la gorra del Rusty Anchor|https://thegameswiki.com/gta6/wiki/optional-missions|!
Pesca un pez grande|Cal. Da un trofeo. Con Jason, un pez loro de 2 libras o más, y hazle una foto. Mejora la concentración. En el capítulo 2 no está, pero vuelve|misiones-de-cal`)},
{n:2,t:'El paraíso perdido',m:mk('m2',`
¿Qué hay en la bolsa?||que-hay-en-la-bolsa
Viaje de chicas||viaje-de-chicas
Moses||moses
Persiguiendo ambulancias||persiguiendo-ambulancias
Donde las Dunk, las toman||donde-las-dunk-las-toman
Desayuno turbulento||desayuno-turbulento
Pausa para el café||pausa-para-el-cafe
Prepárate para Vice City|Trae varios atracos opcionales|preparate-para-vice-city
Delicias vespertinas||delicias-vespertinas
Hora de salida|Empieza al tocar la puerta del baño del motel|hora-de-salida`),stop:'Hora de salida',
lose:'Pierdes el Motel Starlet y todo lo que hay dentro. El dinero y tu coche se quedan contigo.',
pre:mk('p2',`
Coge los 3 cromos del motel|Bryson Powers: lavandería, entre dos habitaciones. Víctor Maravilla: nevera de la cafetería. Vicki: baño de la habitación 10; este también está en Southside|que-pierdes-al-final-del-capitulo-2
Lee los 2 libros del motel|Uno en recepción y otro en el café|revistas-libros-y-comics
Recupera el collar de Lucía|Paga 900 $ a Linda en recepción|que-pierdes-al-final-del-capitulo-2
Ingresa 95.000 $ en el ahorro familiar|Es el tope de este capítulo. En otra página, Vandal redondea a 100.000 $|que-pierdes-al-final-del-capitulo-2
Recoge el Dominator y el garaje Paradise|Solo con la Ultimate Edition|desbloquear-garajes
Ayuda a Wyman con su furgoneta|Está junto al motel. Es un minijuego|${VX2}
Vuelve al club de Vicki y juega al billar|Después de «Delicias vespertinas». Abre una secundaria más adelante|${VX2}
Mira el baile exclusivo de Vicki|Solo está entre dos misiones; Vidaextra no dice cuáles|${VX2}
Haz «Hazte con un arma»|Lucía consigue una pistola nueva|${VX2}
Recupera el coche confiscado|Parece estar en el depósito de Gellhorn. Vandal cree que no compensa por el riesgo|${VX2}`),
mid:mk('q2',`
Jugando a las enfermeras|Actividad con Jason en el motel. Caduca al avanzar la historia|que-hay-en-la-bolsa
Busca en Snapmatic la publicación de Mr. Enigma|Sale tras «Paletos sobre ruedas». Abre las vallas de Peewees, que cuentan para el 100 %|vallas-publicitarias-de-peewees`),
s:mk('s2',`
Hazte con un arma||viaje-de-chicas|!
Aplicación aérea||persiguiendo-ambulancias
Materiales peligrosos||preparate-para-vice-city
Paletos sobre ruedas||preparate-para-vice-city
Atraca empeños Avery||preparate-para-vice-city
Atraca la bolera Kingpin|Dentro hay una escopeta única|preparate-para-vice-city
Acelera, ataca y atraca||preparate-para-vice-city
Recupera el coche de Lucía||preparate-para-vice-city|!
Monomofetonomía avanzada|Kirk. De noche, en el lago Cottonmouth. 5.000 $ si disparas al Sr. Matorral; el Laird 350 único te lo llevas igual|kirk
Vehículo de diario|Moses, un día después de conocerlo. Un Canis Crawler al norte de Port Gellhorn. Abre un garaje|misiones-de-moses
Roba vehículos para Moses|Son seis: Yosemite 500, Futo, Hellion, Bandito, Vamos y Nightblade. Con dos se abre la app de garajes y con todos te da su Sultan|misiones-de-moses
Recoge el regalo de Moses|Moses, tras entregarle los seis coches. Es su Sultan|misiones-de-moses
Soplos sobre atracos de Dunk|No son misiones, sino sitios con droga en Kelly. Icono de pastilla|misiones-de-dunk
¿Colega...?|Kyle. Unos 8.000 $ en botín, una escopeta y una moto únicas|misiones-de-kyle
Turistas desaparecidos|Lee el cartel junto al 24/7 de Port Gellhorn. Lago en forma de U al noroeste, desguace junto al Pay 'n' Spray y caravanas del límite norte. Avisa de cada uno a la línea de denuncias|misiones-de-alvan
Persona desaparecida|Al acabar la anterior, en la sala de trofeos. Ve con un solo personaje: con los dos se ve menos|misiones-de-alvan
Cazado por veteranos|Bret Vogel escribe a Jason. Cabaña en Lummox. Da el SM-69 único|misiones-de-bret-vogel`)},
{n:3,t:'Bienvenidos a Vice City',m:mk('m3',`
Bienvenidos a Vice City||bienvenidos-a-vice-city
A elección del repartidor||a-eleccion-del-repartidor
De dudosa procedencia|Complétala con Halifax antes de acabar el capítulo|de-dudosa-procedencia
Sabiduría materna||sabiduria-materna
Ven, gatito, gatito||ven-gatito-gatito
Intimando con Boobie||intimando-con-boobie
Trabajos de joyerías de Yasmani||trabajos-de-joyerias-de-yasmani
De cena con los Heder||de-cena-con-los-heder
Servicio de vehículos||servicio-de-vehiculos
Primeras impresiones||primeras-impresiones
Artista principal||artista-principal
Tráfico en Crosstown||trafico-en-crosstown
Comprobación de crédito||comprobacion-de-credito
Correr o morir||correr-o-morir
Pillados||pillados
Sinfrontera National Bank||sinfrontera-national-bank
Especialista en seguridad||especialista-en-seguridad
Clonando llaves, haciéndome de oro|Da el Zorusso, primer coche de la lista de Randy|clonando-llaves-haciendome-de-oro
Propiedad de la empresa||propiedad-de-la-empresa
Palabra de seguridad|La caja fuerte de prácticas guarda una pistola única que no vuelve a salir|palabra-de-seguridad
Cooties||cooties
El eslabón perdido|Al dejar inconsciente a Monty, coge su pistola: no vuelve a salir|el-eslabon-perdido
Costes explosivos||costes-explosivos
Fardo a fardo||fardo-a-fardo
La vivienda en Leónida sur||la-vivienda-en-leonida-sur
El golpe del cártel||el-golpe-del-cartel`),stop:'El golpe del cártel',
lose:'Es el capítulo con más cosas que se pierden. Te quedas sin el apartamento de Bayside, pero conservas dinero y vehículos.',
pre:mk('p3',`
Consigue el coche de Spider-Man|Vandal se contradice sobre si se bloquea después. Por si acaso, hazlo ya|coche-de-spiderman
Usa el portátil del apartamento|Contraseña: Muffins + Reina + 15|contrasena-del-portatil-del-apartamento
Abre el garaje de Del Rio Boulevard|En La Perle, código 92665|desbloquear-garajes
Lee los 2 libros del apartamento|Baño y salón|revistas-libros-y-comics
Mira las publicaciones de Snapmatic|Abre las de 1010 (GROTTI) y Mr. Enigma. Si no, desaparecen los murales y las vallas de Peewees|murales-de-1010
Cierra «De dudosa procedencia»|Llama a Halifax|de-dudosa-procedencia
Comprueba las dos pistolas únicas|La de Gil y la de Monty|variantes
Recoge el Vapid Stanier y Shore Court|Solo con contenido de edición especial. Está frente al hotel Ocean View|desbloquear-garajes
Recoge el deportivo rosa|Está dentro del garaje de Del Rio Boulevard|${J3}
Gana la carrera contra Yago|El primer puesto paga 3.800 $|${J3}
Completa el ahorro familiar|Al 100 % da un 20 % de descuento en garajes. Con 500.000 $ recibes otros 100.000 $ en el capítulo 4|${J3}
Consigue la pistola ganzúa|Abre cerraduras sin que salte la alarma. La da Yasmani por los atracos a joyerías|trabajos-de-joyerias-de-yasmani
Termina 15 laboratorios y «Spin On This»|Las de Tyrone. Vandal dice que «Spin On This» solo está en este capítulo|misiones-de-tyrone
Avanza las misiones de Yago y Papa AudaCity|Las dos cadenas se pierden, según Vandal. Con las de Yago se van 9 carreras|misiones-de-yago
Completa las 4 misiones de Dodos Rising|Vandal pide hacerlas en el capítulo 3: si no, tardan mucho en volver|misiones-de-dodos-rising
Practica la cámara con Nicole|En el escondite de Raúl, tras «Palabra de seguridad». Hasta que salga limpia varias veces seguidas|palabra-de-seguridad
Haz un guardado manual y no lo sobrescribas|Te permite repetir el golpe si no sale perfecto|el-golpe-del-cartel`),
mid:mk('q3',`
Salva las tres cajas de armas|En «Propiedad de la empresa». Guarda antes y repite si pierdes alguna: sin las tres no puedes hacer el golpe perfecto|propiedad-de-la-empresa
Coge la bolsa roja|En «Fardo a fardo», al final de la mesa de la primera sala. Sin ella no cobras|${J3}`),
s:mk('s3',`
Explorad Capri juntos||de-dudosa-procedencia
Consigue un coche|Tras «A elección del repartidor». Sale en la lista de misiones, sin marca en el mapa|https://www.powerpyx.com/gta-6-get-your-wheels-walkthrough/
Hit 'n' Run VC|Mensaje de Dre'Quan. Hasta 3.000 $ si ganas. Abre las 9 carreras urbanas|misiones-de-yago|!
Rutina de gimnasio||de-dudosa-procedencia
Envía dinero a Lorena||sabiduria-materna
Trabajos de cajeros de Yasmani|Yasmani. Tras las joyerías y «Comprobación de crédito». Solo dura un día de juego|especialista-en-seguridad|!
Préstamos rápidos de Yasmani|Pagas 1.000 $ por el soplo. Unos 12.000 $ por caja|https://gtaplaybook.com/gta6/answers/yasmani/
Roba el Blammer dorado|Yasmani. Un collar en una de cuatro tiendas de Rockridge. 15.000 $|https://www.wikigtavi.com/side-missions/steal-the-gold-blammer|!
Entre motores|Yago escribe a Jason. Ve a mediodía: por la hora puede estar bloqueada. 500 $|misiones-de-yago|!
Compite contra Yago|Habla con Santiago y elige «Carrera en la autopista». Vandal la da por totalmente perdible|misiones-de-yago|!
Entre hermanos|Solo con Jason. Quédate el Annis Elegy de Yago al final|misiones-de-yago|!
Limpia la arena de gato|Hay 20 laboratorios y bastan 15. Tienes la lista en Atracos|misiones-de-tyrone
Spin On This|Tyrone llama tras los 15 laboratorios. Motel en Lummox, solo con Jason. 10.000 $|misiones-de-tyrone|!
Recoge el regalo de Tyrone|Tras «Spin On This». Su W-10 único, en la pared de su apartamento|misiones-de-tyrone
Soplos sobre atracos de Tyrone|Tras recoger su regalo. Dos sitios con droga: Little Cuba y los apartamentos Ocala Court|https://www.gtabase.com/gta-6/strangers/tyrones-robbery-tips
El acróbata desconocido|Aviso en el tablón del apartamento de Bayside. Sigue toda la cadena con el mismo personaje|misiones-de-papa-audacity|!
Prueba de neumáticos|Mensaje un tiempo después. Circuitos de moto en La Perle|misiones-de-papa-audacity|!
Deja tu trabajo, vende tu casa|Sur de Vice City, en la azotea. Da un Vapid Sandking único|misiones-de-papa-audacity|!
Acrobacias de AudaCity|Cinco saltos marcados en el mapa|misiones-de-papa-audacity|!
Acrobacias de AudaCity: AIVC|Habla con el ingeniero junto al cartel de Vice City|misiones-de-papa-audacity|!
Acrobacias de AudaCity: Centro|En paracaídas. Basta con caer en la zona|misiones-de-papa-audacity|!
Ballena a la vista|Aeródromo de Sundown, con un solo personaje|misiones-de-papa-audacity|!
AudaCity|Vende las criptomonedas desde el móvil durante la misión, sobre los 20.000 $. Luego llama a Papa|misiones-de-papa-audacity|!
Roba el Coquette D10|Isla Waxman: entra por el noroeste y sigue el muelle. Repáralo en la gasolinera antes de entregarlo|misiones-de-randy
Lista de deseos de Randy|Randy. Coches en la sección Vehículos|lista-de-deseos-de-randy
La última milla: Pasar el testigo|Pete llama a Jason. Vuela bajo. 12.000 $ y el KZ-59 de Pete, en su despacho|misiones-de-pete-el-piloto
La última milla: El clásico copiloto|Aeródromo de Wild Hog. Hasta 20.000 $, con extra si llegas antes de medianoche|misiones-de-pete-el-piloto
La última milla: Cambio y corto|Aeródromo de Sundown, con tiempo límite. 20.000 $|misiones-de-pete-el-piloto
Entregas de Pete|Dos encargos con plazo: Southpoint y Avery Allen & Co. 20.000 $ cada uno|misiones-de-pete-el-piloto
Ratas de centro comercial|Billy te escribe. Joyería en Ocean Beach, con un solo personaje. 12.000 $|misiones-de-billy
El Impaler|Billy avisa a través de Wyman. Depósito de Ambrosía: entra por el oeste y sal disparando al candado|misiones-de-billy
Héroes de la ciudad|Club del barro. 10.000 $. Lo que pasa en ella no se puede evitar|misiones-de-billy
Avanzando por la Cellericadena|Andy cita a Lucía. Tres entregas en coche. Da una gorra|misiones-de-andy
Paga la cuota de Cellerica|Cuesta 5.000 $ por BuckMe|misiones-de-andy
¡Cuqui!|En el campus de Cellerica|misiones-de-andy
Lee la letra pequeña|Recupera una furgoneta con dos vigilantes. 1.800 $|misiones-de-andy
Calladita y lo pasas|Cecilia manda el marcador. Cierra la cadena. 10.000 $|misiones-de-andy
Chimpancé a la fuga|Acércate a los manifestantes al noroeste de Hamlet, con un solo personaje|misiones-de-dodos-rising|!
Hermanas del mar|En el Oceanario: habla con los manifestantes y nombra a Noah|misiones-de-dodos-rising|!
Llamas gemelas|Protesta antifracking: habla con Tyler, con el mismo personaje de antes|misiones-de-dodos-rising|!
¡Arriba, Dodo!|Emerald Springs. Lleva máscara. 5.000 $|misiones-de-dodos-rising|!
Recupera las pertenencias de Vanessa|Misión secreta: empieza en el portátil del apartamento. Da un Growler y un garaje, código 92665|misiones-de-vanessa|!`)},
{n:4,t:'Vice City, nena',m:mk('m4',`
Ocean Beach||ocean-beach
Otra vida||otra-vida
Coches de empresa||coches-de-empresa
Asesoramiento jurídico||asesoramiento-juridico
Pesos pesados||pesos-pesados
Juerga de cristal|Después, liquida el pago a Abe|juerga-de-cristal
Dispara a la cámara|Al completarla consigues dos subfusiles únicos|dispara-a-la-camara
Se va notando|Hay una decisión sobre los esteroides|se-va-notando
Sangre, sudor y ciclos||sangre-sudor-y-ciclos
Inyección de capital||inyeccion-de-capital
Solo amateurs||solo-amateurs
Exceso de equipaje||exceso-de-equipaje
La hora de la verdad||la-hora-de-la-verdad
Trabajo sucio||trabajo-sucio
Aventuras de canguro||aventuras-de-canguro
Pruebas dantescas||pruebas-dantescas
Cosas de críos||cosas-de-crios
Despliegue ofensivo||despliegue-ofensivo
Método de entrega||metodo-de-entrega
Monitoreo||monitoreo
Espíritu de equipo||espiritu-de-equipo
A pedir de boca||a-pedir-de-boca
Cabezas de cartel||cabezas-de-cartel
Robo en el AIVC||robo-en-el-aivc
Ocaso||ocaso
Empezar de cero||empezar-de-cero`),stop:'Ocaso',stopt:'No te acerques a la recepción del hotel cuando llame Santino: al coger la nota cruzas el punto de no retorno. Antes:',
lose:'Pierdes el piso franco. Según Vandal, nada más, pero hay varias cosas que solo salen en su misión.',
pre:mk('p4',`
Haz un guardado manual|En una ranura aparte, antes de coger la nota|robo-en-el-aivc
Decide qué haces con la llamada de Shayna|Ayudarla mueve unos 10.000 $ en mercancía|robo-en-el-aivc
Haz el furgón blindado de Yasmani|Sale en una cafetería cercana|robo-en-el-aivc
Aprovecha el tiempo libre|¡Dale Mamba!, el Thrax, Día de entrega, el Tempesta y la caza de Bret Vogel|robo-en-el-aivc`),
mid:mk('q4',`
Acepta la invitación de Eddie Acosta|En «Otra vida», al ir a por bebidas. Sin ella no hay fiesta más adelante|otra-vida
LMG 6 de Francisco|Ametralladora única. En «Robo en el AIVC», si lo abates|robo-en-el-aivc
Pistola de DWNPLY|K17 única. En «Cabezas de cartel», al acabar la pelea|cabezas-de-cartel
Los dos 556 de Raúl|Fusiles únicos. En el armario de armas de su yate, en «Ocaso»|ocaso
Cromo de «Despliegue ofensivo»|Última planta, junto a la puerta de la escalera. No consta que puedas volver|despliegue-ofensivo`),
s:mk('s4',`
Día de piscina|Parte de «Otra vida»|otra-vida
Acepta la invitación de Eddie Acosta|En «Otra vida». Sin ella no hay fiesta|otra-vida|!
¡De cita!|Paseo de Jason y Lucía, sin recompensa|pesos-pesados
¡Mal conductor!|Solo si Nicole no se salvó al final del capítulo 3|pesos-pesados
Recoge el regalo de Felipe|Solo si lo perdonas en «¡Mal conductor!». Su Impaler del 80|pesos-pesados|!
Recoge el regalo de Dre'Quan|Tras «Dispara a la cámara». La moto SFB 1000 de KD|https://thegameswiki.com/gta6/wiki/optional-missions
Asiste a la fiesta de Eddie Acosta|Solo si aceptaste su invitación|pruebas-dantescas
Esta es una llamada gratuita de...|Shayna. Solo con Lucía|robo-en-el-aivc|!
Ahí es donde está el dinero...|Yasmani|robo-en-el-aivc
Bancos pequeños de Yasmani|Desde el capítulo 4. Pagas 3.000 $ por el soplo. Unos 20.000 $ por caja|https://gtaplaybook.com/gta6/answers/yasmani/|!
Sigue el furgón de seguridad|Yasmani. Pagas 10.000 $ por el soplo. Unos 100.000 $ por cámara|https://gtaplaybook.com/gta6/answers/yasmani/
¡Dale Mamba!|Mansión de Leaf Links: trepa por el seto suroeste y entra por el tejado|misiones-de-randy
Thrax de la mansión|Club de la isla Dalton. Llega en ferry desde la isla Waxman|misiones-de-randy
Día de entrega|Al completar la lista de Randy. 40.000 $|misiones-de-randy
Recoge el Tempesta|Regalo de Randy tras «Día de entrega», con un garaje|misiones-de-randy`),wait:'Según varias guías, en este capítulo solo hay tres personajes nuevos: Eddie Acosta, Shayna y Pete el piloto. Las de Pete están en el capítulo 3, donde las pone Vandal; otras guías dicen que salen aquí, tras el día de piscina.'},
{n:5,t:'El final',m:mk('m5',`
Pájaro en mano||pajaro-en-mano
Demasiadas libertades||demasiadas-libertades
A cara de perro||a-cara-de-perro
Yo nací en VC||yo-naci-en-vc
Operación Bestia Gloriosa||operacion-bestia-gloriosa
Abe el honesto|Opcional: recoge tu Grotti Cheetah|abe-el-honesto
Custodia preventiva||custodia-preventiva
El final del camino|Guarda antes en una ranura aparte. Al acabar se abre el menú de progreso al 100 %|el-final-del-camino`),stop:'Custodia preventiva',stopt:'Es el último momento libre antes del final. Lo que decidas aquí marca cuál ves:',
lose:'Al terminar, la relación entre Jason y Lucía se queda en el nivel que tenga. Tras los créditos vuelves a justo antes de «Custodia preventiva».',
pre:mk('p5',`
Haz un guardado manual y no lo toques|Antes de pagar a Abe. Sirve para ver otros finales|abe-el-honesto
Sube la relación al máximo|«Al rojo vivo» o «Locos de amor»|relacion-de-jason-y-lucia
Ten 2.000.000 $ en el ahorro familiar|Cambia la secuencia final|finales
Comprueba el perfil criminal|Profesional o Reincidente para el mejor final|perfil-criminal`),
mid:mk('q5',`
Cromo de Ichiro Yamada|En «A cara de perro», sobre una mesa. No consta que puedas volver|a-cara-de-perro
Efectivo y reloj|En la misma sala, a la izquierda de la mesa|a-cara-de-perro`),s:[]}];

/* ---------- DATOS POR MISIÓN: tipo|texto ("!" delante = se pierde) ---------- */
const DAT={
'm1-prologo':['Arma|La pistola que tira Lucía no se pierde: es una Nipper .38 única y se recoge más tarde en una azotea de Little Cuba, junto a la casa de empeños'],
'm1-dia-de-pesca':['Dinero|Bolsa en una caravana durante el tiroteo. Es obligatoria: sin ella toca reiniciar','Botín|El enemigo del muelle lleva arma, gafas y gorra','Dinero|Buzón junto a la valla de casa, antes de subir al coche','Perfil|Avanza agachado y dispara a brazos o piernas','Casa|Arregla el tejado y los escalones, pon los paneles y pinta'],
'm1-es-solo-un-rasguno':['Dinero|Paga solo lo obligatorio en el taller de Joey: motor de serie y pintura'],
'm1-costes-de-laboratorio':['Código|Laboratorio: 0420','Código|Escondite de Brian: 7700','Dinero|Caja fuerte de la tienda: elige «Apaciguar» y coge el bate. El dependiente te da la combinación','Perfil|Evita las opciones violentas'],
'm1-oye-arnold':['Decisión|Matar o no a Arnold. Vandal lo deja vivir y la historia sigue','Consejo|No choques con su coche ni intentes pararlo: la misión se atasca. Usa concentración para ver su ruta'],
'm1-feng-shui':['Arcade|Prueba los tres juegos de la consola de casa: cuentan para el 100 %. En el capítulo 2 no están; vuelven en el 3'],
'm1-buckme':['Dinero|Mete el efectivo en el cajero: si mueres, lo que llevas encima se pierde','Consejo|Ahorra con regularidad: Vandal dice que influye en el final','Decisión|Di al encargado que tienes dinero ahorrado'],
'm1-cielos-despejados':['Consejo|Vuela por encima y algo por detrás del avión de Pete','Consejo|Baja el tren de aterrizaje antes de tomar tierra','Perfil|Resuelve la discusión de Donnie sin matar'],
'm1-hogar-dulce-hogar':['Dinero|Sube a por el alijo de Jason','Consejo|Huye en lancha siguiendo la costa hacia el sur. Los puentes del norte están vigilados','Opcional|Llama a Andy desde los contactos de Lucía, escondido en la primera caravana'],
'm1-hora-del-alta':['Consejo|Habitación 203, segunda planta. Sigue la línea rosa del suelo','Consejo|En la huida apunta a las ruedas o al motor'],
'm1-equipate':['Arma|Compra una larga: escopeta Moreland 850 o fusil Mediator. Vandal recomienda el fusil','Dinero|Límite de 1.000 $. No gastes en modificadores','Botín|Registra a los Kingfishers al salir. Pega, no dispares'],
'm1-fontaneria':['Objeto|El desatascador está en el baño','!Objeto|Puros de Mandy, tras el rechazo de Jason. Dan una pequeña mejora','Decisión|No cambia el resultado con Mandy'],
'm1-atencion-no-deseada':['!Secundarias|Ron y scooter de Shirley. El ron mejora la barra de concentración','Dinero|Cuando salga el icono amarillo en la licorería: 1.200 $ en un conducto tras el generador, y caja fuerte por la puerta trasera. Unos 2.500 $ en total'],
'm1-island-dreams':['Dinero|10 doblones, a 200 $ cada uno','Desbloquea|Los tesoros submarinos de Kenton'],
'm1-de-vuelta-a-casa':['!Objeto|Encarga el collar grabado antes de que llegue Lucía'],
'm1-entrega-de-donnie':['Consejo|Localiza el paquete con concentración','Vehículo|Hidrodeslizador detrás de la choza para escapar','Perfil|No mates a nadie'],
'm1-con-los-pies-en-la-tierra':['Dinero|Drogas perdidas en el lago Cottonmouth, al noroeste de casa: de 200 a 600 $ por punto. Véndelas a Brian o a Donnie','Consejo|Sigue la baliza sonora. Si no está el hidroavión, usa la lancha del embarcadero'],
'm1-construyendo-una-vida':[],
'm1-libertad-por-un-dia':['!Ropa|Gafas de sol para Lucía: habla con una pareja en el yate','Explora|Entra en todas las habitaciones del pasillo con Lucía','Relación|Al terminar no sigas con Brian. Espera la llamada de Lucía y recógela antes de las 16:00'],
'm1-terreno-pantanoso':['Perfil|Sin matar a nadie consigues «No letal»','Dinero|Drogas de Donnie en Cayo Corsario: barco hundido, una de las tres taquillas. Ve con el barco de Kenton'],
'm1-don-desaparecido':['!Arma|H&L .38 de Donnie: fuerza el maletero de su coche antes de entrar','!Ropa|Gafas de aviador, sobre el retrete','Consejo|Usa concentración para los objetos: cajón, foto, libreta, armario, nevera y estantería','Dinero|Registra a los que te atacan al salir','Vehículo|Tira el coche al mar: sin explosión ni policía'],
'm1-recalibracion':[],
'm1-trampa-para-turistas':['Dinero|Ingresa antes 5.000 $ en el ahorro familiar y gasta el resto en armas','Perfil|Dispara a piernas o manos. Tu pareja sí puede matar'],
'm2-que-hay-en-la-bolsa':['Dinero|Entregar el collar es obligatorio. Recuperarlo cuesta 900 $','!Actividad|«Jugando a las enfermeras»: visita a Jason tras cada misión para mejorar la relación','!Cromos|Tres en el motel: habitación 10, lavandería y nevera de la cafetería','!Libros|Dos: recepción y café del motel'],
'm2-viaje-de-chicas':['!Arma|Opcional «Hazte con un arma»: pistola nueva para Lucía'],
'm2-moses':['Desbloquea|Con dos coches robados para él se abre la compra de garajes'],
'm2-persiguiendo-ambulancias':['Vehículo|Quad a la derecha tras saltar la barandilla','Objeto|Bidón de gasolina en la parte trasera de la ambulancia','Consejo|No dispares ni embistas a la ambulancia'],
'm2-donde-las-dunk-las-toman':['Dinero|Registra a Bill: lleva más de 1.000 $','Botín|Registra también a los Kolt','Consejo|Hay enemigos en el primer edificio y en el tejado'],
'm2-desayuno-turbulento':['Dinero|Ve primero a las cajas. Si sobra tiempo, atraca a los clientes','Consejo|Golpea antes al que quiera hacerse el héroe'],
'm2-pausa-para-el-cafe':['Desbloquea|Los atracos a casas de empeño','Decisión|El orden da igual: tendrás que ir a todos los sitios'],
'm2-preparate-para-vice-city':['Dinero|Termina al conseguir 15.000 $, aunque los gastes','Código|Caja fuerte de la bolera Kingpin: 0300. Unos 3.000 $','Arma|Moreland 850 única en la bolera','Reloj|Crowex Octane «Orca» en una mesa de la bolera','Consejo|Entra a la bolera por el muro norte, junto a un contenedor amarillo','Dinero|Empeños Avery: amenaza al empleado para sacar el código, que cambia, y llévate la grabación','Dinero|Materiales peligrosos: te cuesta 3.000 $ si negocias','Vehículo|Acelera, ataca y atraca: te quedas la moto'],
'm2-delicias-vespertinas':['!Después|Vuelve al club de Vicki y juega al billar'],
'm2-hora-de-salida':['Aviso|Empieza al tocar la puerta del baño del motel','Dinero|Antes de irte, atraca las guaridas de los Kinfishers, Kolt & Associates y Final Chapter: decenas de miles de dólares, coches que vender y armas únicas','Ultimate|Recoge antes el Dominator, marcado en el mapa. Sin él pierdes las secundarias de coches clásicos de Wyman'],
'm3-bienvenidos-a-vice-city':['!Código|Portátil del apartamento: Muffins + Reina + 15','!Libros|Dos en el apartamento: baño y salón'],
'm3-de-dudosa-procedencia':['!Misión|Complétala con Halifax antes de acabar el capítulo'],
'm3-a-eleccion-del-repartidor':['Decisión|Elige la droga pura: evita un conflicto más adelante'],
'm3-sabiduria-materna':['Dinero|Dale 5.000 $ a Lorena cuando puedas y repite cada vez que lo pida'],
'm3-ven-gatito-gatito':['Objeto|Nota en la mesita del dormitorio de Charles, en Rockridge','Botín|Registra a Charles al final: lleva las drogas. No se le puede salvar','Desbloquea|Tyrone compra bienes robados'],
'm3-intimando-con-boobie':['Desbloquea|Los trabajos de Yasmani, en el estanco','!Secundarias|Mientras esperas a Halifax, haz «Entre motores» y «Compite contra Yago»'],
'm3-trabajos-de-joyerias-de-yasmani':['Código|Casa de Empeño: 1680','Código|Joyas Richardson: 6815','Código|Donovan Banks: 0104','!Objeto|Pistola ganzúa: abre puertas sin ruido ni alarma','Dinero|Donovan Banks: collar en la caja fuerte','Consejo|Destruye las grabaciones y cámbiate de ropa al salir. La Casa de Empeño, mejor de noche'],
'm3-de-cena-con-los-heder':['Dinero|Los otros contenedores SCOOP dan casi 1.000 $ extra','Consejo|El bueno es el único apilado en lo alto, al fondo del muelle','Relación|En el coche, elige mar y montaña'],
'm3-servicio-de-vehiculos':['Vehículo|Hay que robar un Schafter V12','Consejo|Entra por la esquina suroeste, por el contenedor, y abre el portón antes de coger el coche','Efecto|La policía deja de buscarte en Port Gellhorn'],
'm3-primeras-impresiones':['Código|Persiana: 2404','Arma|Raúl te presta una','Objeto|Molotov en el maletero para quemar el coche','Consejo|Ve en RydeMe: luego recoges otro vehículo'],
'm3-artista-principal':['Consejo|Jacki está en la esquina nordeste. Para que se aparte, abre la puerta al perro en la suroeste','Consejo|Con Jason, corta la luz en el transformador de la calle'],
'm3-trafico-en-crosstown':['Consejo|En la huida, abate al piloto del helicóptero en cuanto aparezca'],
'm3-comprobacion-de-credito':['Objeto|Inhibidor de tinta de Karim: sin él, el dinero explota y te marca','Objeto|Bombas adhesivas, antes de salir','Dinero|En el segundo banco ve a la caja fuerte y amenaza al cajero para sacar el código','Desbloquea|El ahorro sube a un máximo de 500.000 $'],
'm3-correr-o-morir':['Dinero|Las zapatillas cuestan 1.580 $, gratis si haces que suelte la bolsa','Decisión|Di que las zapatillas son para tu sobrino','Vehículo|Coche en la plaza VIP 02, al fondo a la izquierda','!Secundarias|Haz antes «Spin On This» y «El acróbata desconocido»'],
'm3-pillados':['Botín|Registra las mochilas de los ladrones','Consejo|Corta las persecuciones con un disparo a la rodilla'],
'm3-sinfrontera-national-bank':['Consejo|Marca con concentración al agente de paisano, los dos guardias, la cámara del techo y el panel entre los ascensores'],
'm3-especialista-en-seguridad':['Reloj|Sobre la cómoda, tras la puerta del fondo a la izquierda','Consejo|Ve siempre detrás de Jason: si te descubren, fallas','Opcional|Los tres cajeros de Yasmani dan de 1.000 a 1.500 $ cada uno en 24 horas. Vandal no lo recomienda'],
'm3-propiedad-de-la-empresa':['!Clave|Haz un guardado manual y salva las tres cajas de armas. De esto depende el golpe final','Consejo|Neutraliza los coches de policía antes de que dañen la carga'],
'm3-cooties':['Arma|Bate de Bae-Luxe'],
'm3-costes-explosivos':['Clave|Necesitas las tres cajas de «Propiedad de la empresa» para poner todas las cargas','Consejo|No robes el helicóptero: lleva localizador','Objeto|Paracaídas en la esquina de la última azotea'],
'm3-la-vivienda-en-leonida-sur':['Consejo|A cámara lenta, dispara a Viper en la mano de la pistola. En otro sitio, repites'],
'm3-el-golpe-del-cartel':['!Dinero|Golpe perfecto: saca los 10 bloques centrales, de un millón cada uno. No muere nadie y cobras 150.000 $','Decisión|Si no sacas todo, muere Nicole, cobras entre 100.000 y 130.000 $ y en el capítulo 4 se abre «¡Mal conductor!», que puede darte un Impaler único','Consejo|Tienes 11 minutos. En la cámara no toques los pernos ni el cable','Consejo|Dispara a la mano de quien saque un arma'],
'm3-clonando-llaves-haciendome-de-oro':['Vehículo|Granforma Zorusso, primero de la lista de Randy'],
'm3-palabra-de-seguridad':['!Arma|Kalinga .50 de Gil, en la caja fuerte de prácticas','Consejo|La práctica se repite en el escondite de Raúl'],
'm3-el-eslabon-perdido':['!Arma|1922 de Monty: cógela al dejarlo inconsciente'],
'm3-fardo-a-fardo':['!Dinero|Bolsa roja al final de la mesa, en la primera sala. Sin ella no cobras','Consejo|La caja fuerte del final no compensa','Vehículo|Camioneta bajo la ventana de salida'],
'm4-otra-vida':['!Secundaria|Al ir a por bebidas, sigue la charla al hombre de las criptomonedas y acepta su invitación','Dinero|El ahorro familiar sube a un máximo de 1.000.000 $'],
'm4-coches-de-empresa':['Vehículo|Dos coches gratis en Status Auto Imports. Vandal sugiere un deportivo y un todoterreno','Consejo|No hace falta ganar la carrera, solo llegar'],
'm4-asesoramiento-juridico':[],
'm4-pesos-pesados':['Objeto|Bolsa bajo la silla de la sala de bronceado, tras bloquear la cabina','Decisión|Solo en «¡Mal conductor!»: disparar a Felipe da 20.000 $; perdonarlo da un Impaler único','Consejo|En el seguimiento nocturno, mantén la distancia'],
'm4-sangre-sudor-y-ciclos':[],
'm4-inyeccion-de-capital':['Mejora|Entrena con Jason en el gimnasio: salud y resistencia','Consejo|No dispares a las ruedas: tienes que robar ese coche'],
'm4-solo-amateurs':[],
'm4-la-hora-de-la-verdad':['Ropa|Un conjunto gratis'],
'm4-trabajo-sucio':['Consejo|Salta el muro y colócate en los contenedores, de cara a la ventana'],
'm4-aventuras-de-canguro':['Consejo|Habla con el vigilante de la garita de Starfish Island antes de pasar','Consejo|En la barra pide Cazafortunas'],
'm4-pruebas-dantescas':['Objeto|Lleva la pistola ganzúa: abre la puerta de la galería','Objeto|Tarjeta del ascensor en un cajón del dormitorio','Secreto|Traje de Ratface en el sótano','Consejo|Saca al tigre del paso con la carne de la nevera de la derecha'],
'm4-cosas-de-crios':['Consejo|Busca a Rafa con los binoculares en la fachada iluminada en azul','Consejo|Entra por la persiana entreabierta del garaje. Hay dos guardias de espaldas','Decisión|Tú eliges qué hacer con el secuestrador'],
'm4-despliegue-ofensivo':['Cromo|Última planta, junto a la puerta de la escalera','Objetivo|Fotografía la pizarra por las dos caras','Perfil|Evita matar guardias'],
'm4-metodo-de-entrega':['Consejo|El ordenador bueno está en el despacho de la esquina sudeste','Consejo|Activa la alarma de la pared, junto al mostrador, para despejar'],
'm4-espiritu-de-equipo':['Consejo|En el almacén, rodea por la izquierda y pregunta por Arlo'],
'm4-a-pedir-de-boca':['Consejo|Entra por la esquina noroeste: el camión está ahí'],
'm4-cabezas-de-cartel':['Dinero|Hasta 50.000 $ si aciertas las decisiones','Decisión|Mesas VIP para Donatello Lambrini, los de la sudadera de Righteous Slaughter y KD. Luego echa a los de la sudadera','Arma|Desbloqueas el puño americano','!Arma|K17 única de DWNPLY, al acabar la pelea'],
'm4-robo-en-el-aivc':['!Arma|LMG 6 de Francisco, única, si lo abates','Arma|Fusil con silenciador del francotirador, en el primer tejado','Consejo|Que ningún guardia vea a un compañero caído. Esconde a Omar en el contenedor de la esquina','Decisión|Solo hay un final posible: quien muere, muere siempre'],
'm4-ocaso':['!Arma|Los dos 556 únicos de Raúl, en el armario de armas del yate','Consejo|La munición es limitada: si se acaba, cambia a Lucía','Consejo|Derriba el helicóptero en cuanto aparezca'],
'm4-empezar-de-cero':['Consejo|Conduce despacio. Si se acerca la policía, aparca en el arcén y agáchate','Consejo|En el estadio Aqua, sube hasta lo más alto de las gradas','Decisión|Lo que hagas al final da igual'],
'm4-exceso-de-equipaje':[],
'm4-monitoreo':['Consejo|La furgoneta de Karim está en la sexta planta del parking','Consejo|Con el dron, sigue el deportivo rojo de Francisco y no entres por la ventana a la vista'],
'm5-demasiadas-libertades':['Mejora|El apartamento tiene gimnasio: úsalo cada día'],
'm5-a-cara-de-perro':['!Cromo|Ichiro Yamada, plateado, sobre una mesa. Noquea al trabajador de al lado','!Dinero|Efectivo y un reloj, a la izquierda de esa mesa','Consejo|Abre con la ganzúa las puertas dobles del fondo. Si te descubren no fallas'],
'm5-yo-naci-en-vc':['Mejora|Llega al hospital en menos de 4 minutos: sube la concentración y da el bonus Profesional','Objeto|Llave en el sofá, donde estaba sentado Dardan','Decisión|Ayudar a Mattia es opcional y no cambia la historia'],
'm5-operacion-bestia-gloriosa':['Consejo|Los helicópteros y el lanzamisiles son lo primero','Consejo|Al acabar, baja en ascensor a la calle para cerrar la misión'],
'm5-custodia-preventiva':['Dinero|Se abre pagando 150.000 $ a Abe','!Decisión|Disparar a Méndez lleva al final bueno; no hacerlo, al malo. Solo eliges si tu perfil es violento: con uno profesional muere siempre','Consejo|No salgas al exterior de la comisaría'],
'm4-ocean-beach':['Garaje|Thompson Court, gratis y con 2 plazas, llega en este capítulo'],
'm4-juerga-de-cristal':['Dinero|Después, liquida el pago a Abe'],
'm4-dispara-a-la-camara':['Arma|W-10 de Roxy y W-10 de Bae-Luxe'],
'm4-se-va-notando':['Decisión|Esteroides: gimnasio más fácil y Lucía más musculada. No afectan a la historia','Dudoso|Las webs no coinciden en si el cambio es permanente ni en si sube la fuerza un nivel más'],
'm5-pajaro-en-mano':['Garaje|NE 15th Street y Pegassi Residences, gratis en este capítulo'],
'm5-abe-el-honesto':['Dinero|Pagas 150.000 $ a Abe, sin prisa. Antes, haz un guardado manual','Vehículo|Grotti Cheetah en Pegassi Residences, solo con la Ultimate Edition'],
'm5-el-final-del-camino':['Final|El mejor, según Vandal: escapar a nado con perfil profesional, relación al máximo y 2.000.000 $ ahorrados','Desbloquea|El progreso al 100 % en Estadísticas']};
for(const c of CAPS)for(const m of c.m){m.mis=1;m.k=DAT[m.id];if(m.k)m.d=''}
const fk=i=>i.k?.length?i.k.map((f,n)=>{const p=f[0]==='!',[a,b]=f.slice(p?1:0).split('|');if(nOcu(i)&&SPO[i.id].includes(''+n))return p?`<span class="f p"><em>${a} (se pierde):</em>detalle oculto</span>`:'';return `<span class="f${p?' p':''}"><em>${a}${p?' (se pierde)':''}:</em>${esc(b)}</span>`}).join(''):i.mis?`<small>${i.k?'Nada que recoger, según Vandal':'Datos por revisar'}</small>`:'';
