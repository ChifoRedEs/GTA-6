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
Lee las 5 publicaciones de la casa de Jason|Salón, dormitorio, cobertizo y porche. Están en Coleccionables|revistas-libros-y-comics
Comprueba que llevas el revólver de Donnie|Del maletero, en «Don Desaparecido»|variantes
Medita en casa con Lucía|Cuando ella lo proponga. Es de este capítulo; no cuenta entre los 18 puntos ni para el trofeo|meditaciones
`),
mid:mk('q1',`
Puros de Mandy|En su casa, en «Fontanería», después de que Jason la rechace. Dan una pequeña mejora|${VX1}
Gafas de sol para Lucía|En la fiesta del yate de Mattia, habla con una pareja|${VX1}
Gafas de aviador de Donnie|En su caravana, sobre el retrete|${VX1}
`),
s:mk('s1',`
Arregla la casa de Jason|Reparaciones para la vuelta de Lucía|https://sandboxcodex.com/gta-6/lucia-homecoming-checklist|!
Haz la compra|Recado de «De vuelta a casa». Sube la relación|de-vuelta-a-casa|!
Compra flores para Lucía|Recado de «De vuelta a casa». Sube la relación|de-vuelta-a-casa|!
Compra un collar para Lucía|Recado de «De vuelta a casa». Sube la relación|de-vuelta-a-casa|!
Pasa por la peluquería|Recado de «De vuelta a casa». Sube la relación|de-vuelta-a-casa|!
Recoge la ropa de Lucía|Recado de «De vuelta a casa». Sube la relación|de-vuelta-a-casa|!
Consigue el ron de Shirley|Primer encargo de Shirley. Mejora la barra de concentración|atencion-no-deseada#consigue-el-ron-de-shirley|!
Roba la scooter|Segundo encargo de Shirley|atencion-no-deseada#roba-la-scooter|!
Encuentra las drogas perdidas|Los fardos del aviso de Cal|con-los-pies-en-la-tierra
Ingresa dinero en BuckMe|Para no perder el efectivo|con-los-pies-en-la-tierra
Fin de jornada|Un rato con Lucía después del trabajo|libertad-por-un-dia
Las drogas perdidas de Donnie|Búsqueda submarina|terreno-pantanoso
Monomofetonomía básica|Primer encargo de Kirk, tras el Sr. Matorral|kirk
Busca tres efigies|Segundo encargo de Kirk|kirk
La cisterna final|Encargo del Dr. Merle|misiones-del-dr-merle
Tesoros para Kenton|Búsqueda submarina en ocho pecios|misiones-de-kenton
Visita a Kenton en su tienda|Una escena corta entre inmersiones|https://www.powerpyx.com/gta-6-check-in-with-kenton-walkthrough/
Disputas marítimas|Cierra los encargos de Kenton. Da un barco|misiones-de-kenton
Pon a prueba las defensas de Freddie|Asalto a su terreno|misiones-de-freddie
Toca la campana|Una copa con Cal. Da una camiseta y una gorra|https://thegameswiki.com/gta6/wiki/optional-missions|!
Pesca un pez grande|Encargo de Cal|misiones-de-cal`)},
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
`),
mid:mk('q2',`
Jugando a las enfermeras|Actividad con Jason en el motel. Caduca al avanzar la historia|que-hay-en-la-bolsa
Busca en Snapmatic la publicación de Mr. Enigma|Sale tras «Paletos sobre ruedas». Abre las vallas de Peewees, que cuentan para el 100 %|vallas-publicitarias-de-peewees`),
s:mk('s2',`
Hazte con un arma|Pistola nueva para Lucía|viaje-de-chicas|!
Aplicación aérea|Primer encargo de Kyle|persiguiendo-ambulancias
Materiales peligrosos|Segundo encargo de Kyle|preparate-para-vice-city
Paletos sobre ruedas|Primer encargo de Billy|preparate-para-vice-city
Atraca empeños Avery|Primer atraco a una casa de empeños|preparate-para-vice-city
Atraca la bolera Kingpin|Tiroteo con arma y reloj únicos de premio|preparate-para-vice-city
Acelera, ataca y atraca|Segundo encargo de Billy|preparate-para-vice-city
Recupera el coche de Lucía|Opcional y con poco premio|preparate-para-vice-city|!
Monomofetonomía avanzada|Kirk vuelve a por el Sr. Matorral|kirk
Vehículo de diario|Primer encargo de Moses, un día después de conocerlo|misiones-de-moses
Roba vehículos para Moses|Seis coches. Con los dos primeros se abre la app de garajes|misiones-de-moses
Recoge el regalo de Moses|Un coche único|misiones-de-moses
Soplos sobre atracos de Dunk|No cuentan como misiones|misiones-de-dunk
¿Colega...?|Cierra los encargos de Kyle|misiones-de-kyle
Turistas desaparecidos|Una investigación que empieza en un cartel|misiones-de-alvan
Persona desaparecida|Continúa «Turistas desaparecidos»|misiones-de-alvan
Cazado por veteranos|Primera misión de Bret Vogel|misiones-de-bret-vogel`)},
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
Lee los 2 libros del apartamento|Baño y salón|revistas-libros-y-comics
Mira las publicaciones de Snapmatic|Abre las de 1010 (GROTTI) y Mr. Enigma. Si no, desaparecen los murales y las vallas de Peewees|murales-de-1010
Cierra «De dudosa procedencia»|Llama a Halifax|de-dudosa-procedencia
Comprueba las dos pistolas únicas|La de Gil y la de Monty|variantes
Recoge el Vapid Stanier y Shore Court|Solo con contenido de edición especial. Está frente al hotel Ocean View|desbloquear-garajes
Completa el ahorro familiar|Al 100 % da un 20 % de descuento en garajes. Con 500.000 $ recibes otros 100.000 $ en el capítulo 4|${J3}
Consigue la pistola ganzúa|Abre cerraduras sin que salte la alarma. La da Yasmani por los atracos a joyerías|trabajos-de-joyerias-de-yasmani
Practica la cámara con Nicole|En el escondite de Raúl, tras «Palabra de seguridad». Hasta que salga limpia varias veces seguidas|palabra-de-seguridad
Haz un guardado manual y no lo sobrescribas|Te permite repetir el golpe si no sale perfecto|el-golpe-del-cartel`),
mid:mk('q3',`
Salva las tres cajas de armas|En «Propiedad de la empresa». Guarda antes y repite si pierdes alguna: sin las tres no puedes hacer el golpe perfecto|propiedad-de-la-empresa
Coge la bolsa roja|En «Fardo a fardo», al final de la mesa de la primera sala. Sin ella no cobras|${J3}`),
s:mk('s3',`
Explorad Capri juntos|Día libre con Jason y Lucía|de-dudosa-procedencia
Consigue un coche|Sale en la lista de misiones, sin marca en el mapa|https://www.powerpyx.com/gta-6-get-your-wheels-walkthrough/
Hit 'n' Run VC|Hasta 3.000 $ si ganas. Abre las 9 carreras urbanas|misiones-de-yago|!
Rutina de gimnasio|Mejora salud y resistencia|de-dudosa-procedencia
Envía dinero a Lorena|Pagos a la familia de Lucía|sabiduria-materna
Trabajos de cajeros de Yasmani|Tras las joyerías y «Comprobación de crédito»|especialista-en-seguridad|!
Préstamos rápidos de Yasmani|Unos 12.000 $ por caja|https://gtaplaybook.com/gta6/answers/yasmani/
Roba el Blammer dorado|Encargo de Yasmani: un collar escondido|https://www.wikigtavi.com/side-missions/steal-the-gold-blammer|!
Entre motores|Primer encargo de Yago|misiones-de-yago|!
Compite contra Yago|Segundo encargo de Yago. El primer puesto paga 3.800 $. Vandal la da por totalmente perdible|misiones-de-yago|!
Entre hermanos|Cierra los encargos de Yago|misiones-de-yago|!
Limpia la arena de gato|Encargo de Tyrone. Hay 20 laboratorios y bastan 15|misiones-de-tyrone
Spin On This|Final de los laboratorios de Tyrone|misiones-de-tyrone|!
Recoge el regalo de Tyrone|Un arma única|misiones-de-tyrone
Soplos sobre atracos de Tyrone|Sitios con droga que vaciar|https://www.gtabase.com/gta-6/strangers/tyrones-robbery-tips
El acróbata desconocido|Primer encargo de Papa AudaCity|misiones-de-papa-audacity|!
Prueba de neumáticos|Papa AudaCity. Un tiempo después de la primera|misiones-de-papa-audacity|!
Deja tu trabajo, vende tu casa|Papa AudaCity. Da un coche único|misiones-de-papa-audacity|!
Acrobacias de AudaCity|Papa AudaCity. Saltos en moto|misiones-de-papa-audacity|!
Acrobacias de AudaCity: AIVC|Papa AudaCity. En el aeropuerto|misiones-de-papa-audacity|!
Acrobacias de AudaCity: Centro|Papa AudaCity. Un salto desde lo alto|misiones-de-papa-audacity|!
Ballena a la vista|Papa AudaCity, esta vez por el aire|misiones-de-papa-audacity|!
AudaCity|Cierra los encargos de Papa AudaCity|misiones-de-papa-audacity|!
Roba el Coquette D10|Encargo de Randy|misiones-de-randy
Lista de deseos de Randy|Coches robados por encargo|lista-de-deseos-de-randy
La última milla: Pasar el testigo|Primer vuelo para Pete|misiones-de-pete-el-piloto
La última milla: El clásico copiloto|Segundo vuelo para Pete|misiones-de-pete-el-piloto
La última milla: Cambio y corto|Tercer vuelo para Pete|misiones-de-pete-el-piloto
Entregas de Pete|Vuelos sueltos para Pete|misiones-de-pete-el-piloto
Ratas de centro comercial|Tercer encargo de Billy|misiones-de-billy
El Impaler|Cuarto encargo de Billy. Avisa a través de Wyman|misiones-de-billy
Héroes de la ciudad|Cierra los encargos de Billy|misiones-de-billy
Avanzando por la Cellericadena|Primer encargo de Andy|misiones-de-andy
Paga la cuota de Cellerica|Segundo paso con Andy|misiones-de-andy
¡Cuqui!|Tercer paso con Andy|misiones-de-andy
Lee la letra pequeña|Cuarto encargo de Cellerica|misiones-de-andy
Calladita y lo pasas|Cierra la cadena de Cellerica|misiones-de-andy
Chimpancé a la fuga|Primera de Dodos Rising|misiones-de-dodos-rising|!
Hermanas del mar|Segunda de Dodos Rising|misiones-de-dodos-rising|!
Llamas gemelas|Tercera de Dodos Rising|misiones-de-dodos-rising|!
¡Arriba, Dodo!|Cuarta y última de Dodos Rising|misiones-de-dodos-rising|!
Recupera las pertenencias de Vanessa|Misión secreta. Da un coche y un garaje|misiones-de-vanessa|!`)},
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
Aprovecha el tiempo libre|¡Dale Mamba!, el Thrax, Día de entrega, el Tempesta y la caza de Bret Vogel|robo-en-el-aivc`),
mid:mk('q4',`
LMG 6 de Francisco|Ametralladora única. En «Robo en el AIVC», si lo abates|robo-en-el-aivc
Pistola de DWNPLY|K17 única. En «Cabezas de cartel», al acabar la pelea|cabezas-de-cartel
Los dos 556 de Raúl|Fusiles únicos. En el armario de armas de su yate, en «Ocaso»|ocaso
Cromo de «Despliegue ofensivo»|Última planta, junto a la puerta de la escalera. No consta que puedas volver|despliegue-ofensivo`),
s:mk('s4',`
Día de piscina|Un baño en el hotel Y|otra-vida
Acepta la invitación de Eddie Acosta|Abre su fiesta, más adelante|otra-vida|!
¡De cita!|Un paseo opcional|pesos-pesados
¡Mal conductor!|Ajuste de cuentas con Felipe|pesos-pesados
Recoge el regalo de Felipe|Un coche único|pesos-pesados|!
Recoge el regalo de Dre'Quan|Una moto única: la SFB 1000 de KD|https://thegameswiki.com/gta6/wiki/optional-missions
Asiste a la fiesta de Eddie Acosta|Fiesta en una azotea|pruebas-dantescas
Esta es una llamada gratuita de...|Encargo de Shayna|robo-en-el-aivc|!
Ahí es donde está el dinero...|Primer atraco de Yasmani a una cámara acorazada|robo-en-el-aivc
Bancos pequeños de Yasmani|Unos 20.000 $ por caja|https://gtaplaybook.com/gta6/answers/yasmani/|!
Sigue el furgón de seguridad|Unos 100.000 $ por cámara|https://gtaplaybook.com/gta6/answers/yasmani/
¡Dale Mamba!|Penúltimo coche de Randy|misiones-de-randy
Thrax de la mansión|Último coche de Randy|misiones-de-randy
Día de entrega|Cierra los encargos de Randy|misiones-de-randy
Recoge el Tempesta|Premio de Randy|misiones-de-randy`),wait:'Según varias guías, en este capítulo solo hay tres personajes nuevos: Eddie Acosta, Shayna y Pete el piloto. Las de Pete están en el capítulo 3, donde las pone Vandal; otras guías dicen que salen aquí, tras el día de piscina.'},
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
'm1-con-los-pies-en-la-tierra':['Secundaria|Los fardos de los que habla Cal se recogen en «Encuentra las drogas perdidas»','Consejo|Sigue la baliza sonora. Si no está el hidroavión, usa la lancha del embarcadero'],
'm1-construyendo-una-vida':[],
'm1-libertad-por-un-dia':['!Ropa|Gafas de sol para Lucía: habla con una pareja en el yate','Explora|Entra en todas las habitaciones del pasillo con Lucía','Relación|Al terminar no sigas con Brian. Espera la llamada de Lucía y recógela antes de las 16:00'],
'm1-terreno-pantanoso':['Perfil|Sin matar a nadie consigues «No letal»','Secundaria|Después se abre «Las drogas perdidas de Donnie»'],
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
'm3-el-golpe-del-cartel':['!Dinero|Golpe perfecto: no muere nadie y cobras 150.000 $','Decisión|Si no sacas todo, muere Nicole, cobras entre 100.000 y 130.000 $ y en el capítulo 4 se abre «¡Mal conductor!», que puede darte un Impaler único','Consejo|Tienes 11 minutos. En la cámara no toques los pernos ni el cable','Consejo|Dispara a la mano de quien saque un arma'],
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
/* datos de una misión que no cuentan ya sus pasos (textos-ruta.js) */
const fk=i=>{if(!i.k?.length)return i.mis?`<small>${i.k?'Nada que recoger, según Vandal':'Datos por revisar'}</small>`:'';return kvis(i).map(({p,a,b,n})=>{if(nOcu(i)&&SPO[i.id].includes(''+n))return p?`<span class="f p"><em>${a} (se pierde):</em>detalle oculto</span>`:'';return `<span class="f${p?' p':''}"><em>${a}${p?' (se pierde)':''}:</em>${esc(b)}</span>`}).join('')};
/* secundarias que además conviene acabar antes de cerrar el capítulo */
[['s1-encuentra-las-drogas-perdidas','s1-las-drogas-perdidas-de-donnie'],[],['s3-limpia-la-arena-de-gato'],['s4-ahi-es-donde-esta-el-dinero'],[]].forEach((a,k)=>CAPS[k].pre.push(...a.map(i=>CAPS[k].s.find(x=>x.id===i))));
