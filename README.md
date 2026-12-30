# Mi guía de GTA 6

Guía personal, no oficial, para completar GTA 6 al 100 %. Funciona sin conexión una vez instalada y guarda el progreso en cada dispositivo.

**Versión actual: 2.3.1** (30/12/2026)

## Historial de versiones

### 2.3.1 · 30/12/2026
Archivos: `README.md`, `index.html`, `sw.js`, `css/componentes.css`, `js/app/mapa.js`, `js/app/navegacion.js` y `js/app/sin-conexion.js`. Hace falta tener antes la 2.3.0. No cambian las fotos.

- El texto del pie de página (progreso guardado, fuentes y versión) ya solo sale en Ajustes, debajo de los créditos.

### 2.3.0 · 30/12/2026
Archivos: `README.md`, `index.html`, `sw.js`, `css/copiloto.css`, `js/app/arranque.js`, `js/app/mapa.js`, `js/app/navegacion.js`, `js/app/sin-conexion.js`, `js/datos/fotos-importantes.js`, `js/datos/misiones.js`, `js/datos/pasos.js`, `js/nucleo/progreso.js`, `js/nucleo/spoilers.js`, `js/vistas/cajas.js`, `js/vistas/copiloto.js`, `js/vistas/cromos.js`, `js/vistas/fichas.js`, `js/vistas/piezas.js` y `js/vistas/secciones.js`. Son nuevos `js/datos/textos-ruta.js`, `js/vistas/ruta.js` y la carpeta `img/ruta` con 110 fotos. Hace falta tener antes la 2.2.0. En total son 1680 fotos.

**Ruta por cajas**
- Ruta ya no es un menú: es una portada con el capítulo en marcha, los otros cuatro, «Todo lo que se pierde» y «Cambio de capítulo».
- Cada capítulo tiene sus cajas: Historia, Secundarias, Hazlo antes de seguir, Cambio de capítulo, Si te atascas y Fallos conocidos. Arriba sale la misión que toca.
- Las misiones son tarjetas numeradas. Al tocarlas se abre una ventana con foto, zona, pasos y el botón para marcarla, y se pasa a la siguiente sin cerrar.
- «Todo lo que se pierde» lleva a la lista de cada capítulo, en lugar de repetirla.

**Textos sin repetir**
- En las 93 misiones principales, cada dato se dice una vez. Si lo cuenta un paso, ese paso lleva una etiqueta: Código, Arma, Dinero o «se pierde».
- Las secundarias tienen un resumen corto que no adelanta los pasos.
- Se han unido 16 tareas que estaban dos veces, como la chaqueta de Andy o la carrera contra Yago. Lo que ya estaba marcado pasa a la que queda.

**Fotos**
- 110 fotos nuevas para secundarias y tareas. Ninguna se repite dentro de Ruta.
- Las fotos que cuentan algo de la historia salen borrosas hasta marcar la misión o activar «Mostrar spoilers». El resto se ve siempre.
- Sin foto: el cromo de «Despliegue ofensivo», el de Ichiro Yamada, y el efectivo y el reloj de «A cara de perro».

### 2.2.0 · 30/12/2026
Archivos: `README.md`, `index.html`, `sw.js`, `css/copiloto.css`, `js/app/arranque.js`, `js/app/mapa.js`, `js/app/navegacion.js`, `js/app/sin-conexion.js`, `js/vistas/cajas.js`, `js/vistas/cromos.js`, `js/vistas/secciones.js`, `js/vistas/vender.js`, `js/vistas/zonas.js`. Es nuevo `js/vistas/cajas.js`. Hace falta tener antes la 2.1.0. No cambian las fotos.

**Páginas por cajas**
- Requisitos del 100 %, Finales, Trofeos, Personajes, Vehículos especiales y garajes, Gasolineras, talleres y tiendas, Por zonas, Atracos, Actividades, Desafíos, Huevos de Pascua, Encuentros, Consejos, Trucos y códigos, Fallos y Todo lo que se pierde ya no usan listas de desplegables.
- Cada apartado es una caja con foto y su progreso. Al tocarla se abre su propia página, con el botón «Volver» y los otros apartados al final.
- Los apartados con partes (condados, bandas, tipos de salto) tienen una fila de fotos para elegir la parte.
- Las piezas son tarjetas: con su foto, o con la de su zona si no tienen. El círculo las marca; al tocar la tarjeta sale el resto: pasos, enlaces, zona y mapa.
- Los personajes se ven como retratos. Las 71 zonas tienen foto, y dentro de cada zona también hay cajas por tipo.
- «Lista» recupera la vista de antes, y «Guiarme» crea una ruta con lo que falta. No se ha quitado ningún texto.
- «Cómo atracar un banco» y «Cómo entrar en una cámara acorazada» son ahora dos cajas de Atracos.
- Los enlaces de Requisitos del 100 % y de Vender lo robado llevan al apartado exacto.

### 2.1.0 · 30/12/2026
Archivos: `README.md`, `index.html`, `sw.js`, `css/copiloto.css`, `js/app/mapa.js`, `js/app/navegacion.js`, `js/app/sin-conexion.js`, `js/vistas/cromos.js`, `js/vistas/fichas.js`, `js/vistas/secciones.js`, `js/vistas/servicios.js`, `js/vistas/vender.js`. Es nuevo `js/vistas/vender.js`. Hace falta tener antes la 2.0.1. No cambian las fotos.

**Vender lo robado, rehecha**
- Eliges qué llevas (drogas, joyas, billetes marcados, coches, tesoros y cromos, caza) y sale el mejor comprador para el capítulo por el que vas. Debajo, los demás, por lo que pagan.
- En los coches, la respuesta cambia según el localizador.
- Escribes el valor del botín y calcula, de forma orientativa, lo que pagaría cada uno.
- Cada comprador tiene su foto, su zona, su punto en el mapa y sus condiciones. Dice con qué misión se abre o si ya no compra.
- Los 19 Pay 'n' Spray y las 15 casas de empeño se ordenan por cercanía a tu misión o a la zona que elijas.
- «Tus ventas» suma lo cobrado a los requisitos del 100 %, con «Deshacer».
- «De dónde sale» enlaza con los sitios donde conseguir cada cosa y cuántos llevas.

**Menú «Más»**
- Cuatro secciones en desplegables y con el título más grande: Partida, Equipo, Retos y Ayuda. Las opciones van por importancia, con Ajustes al final.
- «Coches especiales y garajes» pasa a llamarse «Vehículos especiales y garajes».

### 2.0.1 · 30/12/2026
Archivos: `README.md`, `index.html`, `sw.js`, `css/copiloto.css`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/capas.js`, `js/vistas/cromos.js`, `js/vistas/fichas.js`. Hace falta tener antes la 2.0.0. No cambian las fotos.

**Añadido**
- Truco para reconocer los flamencos con cocaína: pico blanco con la punta negra. Los de pico amarillo o naranja son de adorno. Sale en la página de Flamencos, en cada ficha y en el mapa.

### 2.0.0 · 29/12/2026
Archivos: `README.md`, `index.html`, `sw.js`, `css/copiloto.css`, `js/app/arranque.js`, `js/app/mapa.js`, `js/app/navegacion.js`, `js/app/sin-conexion.js`, `js/datos/capitulos.js`, `js/datos/fotos-vehiculos.js`, `js/vistas/copiloto.js`, `js/vistas/cromos.js`, `js/vistas/piezas.js`, `js/vistas/puntos.js`, `js/vistas/secciones.js`. Son nuevos `css/copiloto.css`, `js/datos/capitulos.js`, `js/vistas/copiloto.js` y `js/vistas/cromos.js`. Hace falta tener antes la 1.58.0. No cambian las fotos: siguen siendo 1570. El progreso guardado se conserva.

**Diseño nuevo: Copiloto**
- La pantalla de inicio se llama «Ahora». Enseña la misión que toca, con sus datos y sus pasos.
- «¿Cuánto rato tienes?»: según elijas un rato, una hora o más, propone lo que está a punto de perderse, la historia y piezas cercanas a la misión pendiente. La zona se puede cambiar a mano.
- Menú de cinco botones: Ahora, Ruta, Mapa, Colección y Más. En el móvil está abajo; en pantallas anchas, arriba.
- Misma paleta, con cuatro tonos nuevos: menta (hecho o se conserva), coral (opcional o vuelve luego), lila (spoiler o solo ahora) y cielo (sitio cercano).

**Añadido**
- Cambio de capítulo: un informe por capítulo con lo que se pierde, lo que se conserva, lo que vuelve y lo que solo se consigue ahora. Dice cómo reconocer el momento, qué misiones van seguidas y cuándo guardar, con una casilla para la ranura aparte.
- Todo lo que se pierde: una sola página, por capítulos, más los objetos con fecha límite.
- «Voy por otro capítulo»: marca de golpe las misiones principales anteriores.
- Marcar la misión como hecha desde Ahora, con «Deshacer».
- Ruta guiada en el mapa, parada a parada: «Conseguido», «Al final» y «Quitar ruta». Se guarda aunque cierres la guía.
- El mapa separa tiendas, comida y transporte en 26 capas: gasolineras, cajeros, ropa, bares, cafeterías, autobuses y demás.
- Foto de cada misión en la Ruta cuando ya está hecha o con los spoilers a la vista.

**Cambiado**
- Los coleccionables se ven como cromos. Al tocar uno sale su foto, su sitio, sus pasos y sus enlaces. No se ha quitado ningún texto, y el botón «Lista» recupera la vista anterior.
- Vehículos, armas y animales usan también los cromos y están dentro de Colección.
- Los flamencos se agrupan por condado.
- «Trazar ruta» admite hasta 100 puntos en lugar de 40.
- Las secciones que estaban en el inicio están ahora en Colección y en Más. Las direcciones antiguas siguen funcionando.

### 1.58.0 · 29/12/2026
Archivos: `README.md`, `index.html`, `sw.js`, `css/componentes.css`, `js/app/arranque.js`, `js/app/imagenes.js`, `js/app/mapa.js`, `js/app/navegacion.js`, `js/app/sin-conexion.js`, `js/datos/fotos-vehiculos.js`, `js/datos/misiones.js`, `js/vistas/fichas.js`, `js/vistas/piezas.js`, `js/vistas/secciones.js`, `js/vistas/servicios.js` y dos nuevos, `js/app/visor.js` y `js/nucleo/spoilers.js`. Hace falta tener antes la 1.57.0. No cambian las fotos: siguen siendo 1570.

**Añadido**
- Al tocar una foto se abre en grande, en una ventana que ocupa el 96 % del ancho. Se puede acercar con dos dedos, con dos toques o con los botones, arrastrar y girar. También en los retratos de los personajes.
- Spoilers ocultos en la Ruta y en las fichas de misión: la foto, el paso a paso, lo que se pierde en cada capítulo y los datos que cuentan la historia. Cada uno tiene su botón para verlo, y «Mostrar spoilers» los enseña todos (en la Ruta y en Ajustes). Lo ya marcado como hecho se ve siempre.
- Créditos en Ajustes.

**Cambiado**
- Explorar: «Mapa interactivo» pasa a llamarse «Mapas», y los mapas en imagen están ahora en un desplegable de esa página.
- El mapa se abre sin puntos la primera vez y recuerda la categoría abierta y los puntos elegidos.
- El título del mapa queda centrado en altura.
- El texto del mapa explica solo cómo usarlo.
- Las imágenes de mapas también ocupan casi toda la pantalla.

### 1.57.0 · 29/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/mapa.js`, `js/app/sin-conexion.js`, los cinco archivos `js/datos/fotos-*.js` y 64 fotos en las carpetas de `img`. Hace falta tener antes la 1.56.0. En total son 1570 fotos.

**Cambiado**
- 64 fotos retocadas a mano con el editor de fotos: más luz, más nitidez y mejor encuadre. Llevan nombre nuevo (terminan en `-2` o `-3`) para que el móvil no siga enseñando la antigua.
- Al actualizar, la app borra del móvil las fotos antiguas que ya no usa, para no ocupar sitio.

**Revisado**
- Las 1570 fotos, una por una: cada una está en su ficha, en su carpeta y con su nombre. No hay ninguna repetida, perdida ni sin usar.

### 1.56.0 · 29/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/fotos-armas.js`, `js/datos/fotos-coleccionables.js`, `js/datos/fotos-importantes.js` y 25 fotos en las carpetas de `img`. Hace falta tener antes la 1.55.0. En total son 1570 fotos.

**Añadido**
- Las 25 fotos que faltaban: el Bate de Los Santos Corkers, los relojes Haute Grandeur azul (Millport) y rojo (Vice Beach), la misión «Ocaso», los retratos de Vanessa y Eddie Acosta, los huevos de Pascua Abducción alienígena, El bigfoot y Terminator, y 16 zonas.
- Ya tienen foto todas las fichas de vehículos, armas, misiones principales, personajes, huevos de Pascua, animales, zonas con contenido, revistas, relojes, WAiNK, murales, tatuajes y obras de Ahol. Los cromos no llevan foto.
- Todas se guardan también para verlas sin conexión.

### 1.55.0 · 29/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/fotos-animales.js` (nuevo) y 255 fotos en la carpeta `img/animales`. Hace falta tener antes la 1.54.0. En total son 1545 fotos.

**Añadido**
- Foto propia en las fichas de los 255 animales del registro: 61 de caza, 35 de pesca, 18 mamíferos, 34 perros y gatos, 6 reptiles y anfibios, 60 aves, 18 acuáticos y 23 especiales.
- Todas se guardan también para verlas sin conexión.

### 1.54.0 · 27/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/fotos-coleccionables.js` (nuevo) y 301 fotos en la carpeta nueva `img/coleccionables`. Hace falta tener antes la 1.53.0. En total son 1290 fotos.

**Añadido**
- Foto del sitio exacto en las fichas de 301 coleccionables: 27 revistas, 32 relojes, 108 ubicaciones de WAiNK, 5 murales, 17 tatuajes y las 112 obras de Ahol.
- Todas se guardan también para verlas sin conexión.

**Faltan por encontrar:** los relojes Haute Grandeur rojo (Vice Beach) y Haute Grandeur azul (Millport).

### 1.53.0 · 27/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `css/componentes.css`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/fotos-importantes.js` (nuevo), `js/datos/fotos-vehiculos.js`, `js/vistas/servicios.js`, `js/vistas/zonas.js` y 232 fotos en cinco carpetas nuevas: `img/misiones`, `img/personajes`, `img/zonas`, `img/huevos` e `img/animales`. Hace falta tener antes la 1.52.0. En total son 989 fotos.

**Añadido**
- Foto propia en las fichas de 92 misiones principales, 13 huevos de Pascua y los 11 animales únicos.
- Retrato de 61 personajes en su lista.
- Foto de 55 zonas al principio de cada una.
- Todas se guardan también para verlas sin conexión.

**Faltan por encontrar:**
- Personajes: Vanessa y Eddie Acosta.
- Zonas: Cayo Corsario, Mariana Norte, Bahía de Leónida, Frogswater, Pantano de Buckskin, Cañón de Manifest, Kelly Norte, Kelly Sur, Salton, Vice-Dale Sur, Vice-Dale Oeste, Parque Richard Barebone, Leonard Norte, Moreau, Bonanza y Lummox Suroeste.
- Misión: «Ocaso».
- Huevos de Pascua: la abducción alienígena, el bigfoot y Terminator.

### 1.52.0 · 27/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/fotos-armas.js` (nuevo) y 196 fotos en la carpeta nueva `img/armas`. Hace falta tener antes la 1.51.0. En total son 757 fotos.

**Añadido**
- Foto propia en las fichas de las armas: 66 normales y 130 únicas. En las únicas sale debajo la del modelo de serie.
- Las fotos de las armas también se guardan para verlas sin conexión.

**Falta la foto de una:** el bate de Los Santos Corkers.

### 1.51.0 · 27/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/fotos-vehiculos.js` y una foto en `img/vehiculos`: `uni-la-fortuna-de-la-parca.webp`. Hace falta tener antes la 1.50.0. En total son 561 fotos.

**Añadido**
- Foto propia de La Fortuna de la Parca. Ya no falta la foto de ningún vehículo.

### 1.50.0 · 27/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/fotos-vehiculos.js` y 4 fotos en `img/vehiculos`: `67-transgressor-3.webp`, `72-deviant-3.webp`, `stv-lacewing-maverick.webp` y `uni-impaler-de-felipe.webp`. Hace falta tener antes la 1.49.0. En total son 560 fotos.

**Añadido**
- Foto propia del Lacewing Maverick y del Impaler de Felipe.

**Cambiado**
- '72 Deviant y '67 Transgressor ya enseñan el coche de serie y no uno personalizado.

**Falta la foto propia de uno:** La Fortuna de la Parca.

**Se pueden borrar** de `img/vehiculos` (ya no se usan): `67-transgressor-2.webp` y `72-deviant-2.webp`.

### 1.49.0 · 27/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/fotos-vehiculos.js`, `js/vistas/fichas.js` y 298 fotos nuevas en `img/vehiculos`. En total son 558 fotos.

**Añadido**
- Foto propia para los vehículos de diseño propio: 241 especiales, 35 únicos y los 5 clásicos de Wyman. Debajo sale la del modelo de serie, para compararlas.
- Si la app se abre antes de subir todas las fotos, guarda sola las que falten la próxima vez que se abra.

**Cambiado**
- 17 fotos de modelos de serie por otras mejores: '73 Injection, 300-H, '82 Caddy, Buzzard, Caddy, Carbon RS, Chavos XS, Cretacean, Fortune, Lifta, Mammatus, Maverick, Paragon, Rhode, Schafter S, Schafter V12 y Seacab.

**Corregido**
- El modelo de serie de 60 vehículos: unos no lo enseñaban y otros enseñaban el de otra generación (Youga, Comet, Penumbra, Bison, Tulip y Yosemite).

**Falta la foto propia de tres:** Lacewing Maverick, La Fortuna de la Parca e Impaler de Felipe.

### 1.48.0 · 27/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/fotos-vehiculos.js` y 61 fotos nuevas en `img/vehiculos` (las acabadas en `-2`). Hace falta tener antes la 1.47.0.

**Cambiado**
- 61 fotos de vehículos oscuras, borrosas o cortadas, cambiadas por otras mejores.
- Revisadas las 277: todas son de GTA 6. No puede haber ninguna de GTA 5 ni de otras entregas.

**Se pueden borrar** de `img/vehiculos` (ya no se usan): `07-buffalo.webp`, `55-stanier.webp`, `59-devanity.webp`, `61-sungrazer.webp`, `71-parkland.webp`, `72-picador.webp`, `74-vamos.webp`, `82-ruiner.webp`, `85-blista.webp`, `85-sentinel.webp`, `86-rancher.webp`, `88-comet.webp`, `90-elegy.webp`, `97-penumbra-ff.webp`, `aerobike.webp`, `alvino-v1.webp`, `aphid.webp`, `avarus.webp`, `b3000-excavator.webp`, `baller.webp`, `bmx.webp`, `boomazoom.webp`, `cliffhanger.webp`, `comet-s2.webp`, `como.webp`, `coquette.webp`, `cr5013.webp`, `cruiser.webp`, `dominator-asp.webp`, `double-t.webp`, `enduro.webp`, `erode.webp`, `esskey.webp`, `fan-e.webp`, `gauntlet-hellfire.webp`, `greta.webp`, `intruder.webp`, `jugular.webp`, `lombike.webp`, `manchez.webp`, `marquis.webp`, `maverick.webp`, `mesa.webp`, `montagne.webp`, `nightblade.webp`, `nimbe.webp`, `ragno.webp`, `reclaimer.webp`, `rhode.webp`, `sanchez.webp`, `scorcher.webp`, `sfb-1000.webp`, `sojourn.webp`, `sovereign-107.webp`, `squalo.webp`, `street-blazer.webp`, `taco-van.webp`, `thrax.webp`, `v-str.webp`, `verus.webp`, `zombie-bobber.webp`.

### 1.47.0 · 27/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/fotos-vehiculos.js`, `js/datos/descripciones.js` y 50 fotos nuevas en `img/vehiculos`. Hace falta tener antes la 1.46.0. Se pueden borrar de `img/vehiculos`: `72-deviant.webp`, `67-transgressor.webp` y `85-woodland.webp`.

**Añadido**
- Quinta tanda de fotos de vehículos: 11 camiones, 9 de servicio, 7 de emergencias, 8 militares, 6 de obra y campo y 6 de transporte. Los 277 vehículos de serie ya tienen foto.

**Cambiado**
- Fotos mejores de '72 Deviant, '67 Transgressor y '85 Woodland.

**Corregido**
- Ridgway es un blindado con cañón, no un camión de transporte.
- CR5013 es una grúa sobre cadenas.
- Parecido real de la ambulancia Interstate y del taxi.

### 1.46.0 · 27/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/fotos-vehiculos.js`, `js/datos/descripciones.js`, `js/datos/enciclopedia.js` y 73 fotos nuevas en `img/vehiculos`. Hace falta tener antes la 1.45.0.

**Añadido**
- Cuarta tanda de fotos de vehículos: las 29 motos, bicis y quads, los 28 barcos y motos de agua y los 16 aviones y helicópteros. Ya hay 230.

**Corregido**
- El velero Marquis es de la marca Calder, no Dinka.
- Textos de las fichas de Supervolito y Swift, que mezclaban la marca con la zona donde se han visto.

### 1.45.0 · 27/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/fotos-vehiculos.js` y 62 fotos nuevas en `img/vehiculos`. Hace falta tener antes la 1.44.0.

**Añadido**
- Tercera tanda de fotos de vehículos: los 8 todoterreno, las 17 camionetas, los 23 SUV y las 14 furgonetas. Ya hay 157, con lo que todos los coches de serie tienen la suya.

### 1.44.0 · 27/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/fotos-vehiculos.js` y 64 fotos nuevas en `img/vehiculos`. Hace falta tener antes la 1.43.0.

**Añadido**
- Segunda tanda de fotos de vehículos: los 26 muscle, los 9 superdeportivos y los 29 sedanes. Ya hay 95.
- Aviso en la ficha cuando la foto es de una versión personalizada: '72 Deviant y '67 Transgressor.

### 1.43.0 · 27/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `css/componentes.css`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/vistas/fichas.js` y nuevos: `js/datos/fotos-vehiculos.js` y la carpeta `img/vehiculos` con 31 fotos. Hace falta tener antes la 1.42.0.

**Añadido**
- Primera tanda de fotos de vehículos: los 18 cupés y los 13 deportivos tienen la suya en su ficha.
- Las variantes de esos modelos enseñan la foto en el apartado «Modelo de serie».
- Las fotos se guardan con la app y se ven sin conexión. En cada actualización solo se bajan las nuevas.

### 1.42.0 · 25/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `css/componentes.css`, `js/app/arranque.js`, `js/app/mapa.js`, `js/app/navegacion.js`, `js/app/sin-conexion.js`, `js/nucleo/progreso.js`, `js/vistas/fichas.js` y `js/vistas/secciones.js`. Hace falta tener antes la 1.41.1.

**Cambiado**
- «Mis notas» pasa a ser «Ajustes», con dos opciones: copia de seguridad en un archivo JSON y empezar de cero.
- El nombre del archivo lleva la fecha del día.

**Corregido**
- Al cargar una copia, el progreso queda igual que en ella. Antes solo se recuperaba lo más reciente, y tras empezar de cero no volvía nada. Ahora enseña la fecha y las marcas, y pide confirmación.

**Quitado**
- La página «Estado de las fichas», el cuadro de notas y la opción de copiar y pegar el progreso.

### 1.41.1 · 25/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `css/componentes.css`, `js/app/arranque.js`, `js/app/mapa.js`, `js/app/navegacion.js`, `js/app/sin-conexion.js`, `js/nucleo/progreso.js`, `js/vistas/fichas.js` y `js/vistas/secciones.js`. Hace falta tener antes la 1.41.0.

Auditoría general de la app.

**Corregido**
- Con la guía abierta en dos ventanas, una podía borrar lo marcado en la otra. Ahora se juntan.
- Si el dispositivo no deja guardar el progreso, sale un aviso. Antes no se decía.
- Vehículos: 18 coches salen en dos grupos y, al pulsar el nombre en el segundo, se marcaba el del primero. Ahora se marcan los dos.
- Si los datos guardados están dañados, la app empieza de cero en lugar de dejar de guardar.
- Una dirección mal escrita podía dejar la pantalla sin cambiar. Ahora lleva a Inicio.
- Dos textos que ya no eran ciertos: los encargos de Bret y los nombres de las acrobacias.
- En pantallas muy estrechas, «Actividades» se salía de su casilla en el mapa.

### 1.41.0 · 25/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/arranque.js`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/puntos-mapa.js`, `js/vistas/secciones.js`, `js/vistas/servicios.js` y dos nuevos, `js/datos/capas.js` y `js/vistas/puntos.js`. Hace falta tener antes la 1.40.1.

**Añadido**
- Los 11.158 puntos del mapa tienen «Ver ficha». 4.041 llevan a una ficha de la guía y los otros 7.117 a una propia, con qué es, detalles, zona más cercana, casilla para marcar y qué hay cerca.
- Todo sitio al que se llega con «Ver en el mapa» tiene el camino de vuelta a su ficha.
- 217 puntos más quedan relacionados con su ficha: modelos de vehículo, armas, carreras, galerías de tiro, animales y tesoros.

**Quitado**
- Fallos que ya están arreglados: «Turistas desaparecidos», «El golpe del cártel», «Fully Catered» y «Power Play». Desde ahora, los que corrija un parche se borran.

**Corregido**
- Nombres de carreras y otros sitios del mapa que seguían en inglés.

### 1.40.1 · 25/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `js/app/arranque.js`, `js/app/mapa.js`, `js/app/sin-conexion.js` y `js/vistas/servicios.js`. Hace falta tener antes la 1.40.0.

**Cambiado**
- Gasolineras, talleres y tiendas: cada desplegable se divide en otros por condado, como en Coches y barcos especiales. Desde el buscador se abren los dos solos.

### 1.40.0 · 25/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `css/componentes.css`, `js/app/imagenes.js`, `js/app/mapa.js`, `js/app/sin-conexion.js`, `js/datos/desafios-y-codigos.js`, `js/vistas/fichas.js`, `js/vistas/piezas.js`, `js/vistas/secciones.js` y `js/vistas/servicios.js`. Hace falta tener antes la 1.39.0.

**Cambiado**
- Doce páginas pasan a grupos desplegables, cerrados al entrar: Personajes, Requisitos, Finales, Fallos, Mapas, Encuentros, Huevos de Pascua, Armas, Vehículos, Vender, Trucos y Consejos.
- Requisitos se divide en seis grupos y los códigos en cinco. Los que cambian en cada partida van aparte.
- Al abrir algo desde el buscador, su grupo se despliega solo.

**Quitado**
- Un código repetido de Saber Shipping.

### 1.39.0 · 25/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `css/componentes.css`, `js/app/arranque.js`, `js/app/imagenes.js`, `js/app/mapa.js`, `js/app/navegacion.js` y `js/app/sin-conexion.js`. Hace falta tener antes la 1.38.0.

**Cambiado** (todo en el mapa interactivo)
- La lista larga de capas pasa a cinco casillas debajo del mapa: Colección, Actividades, Robos, Secretos y Lugares. Cada una despliega sus elementos, separados en «Para el 100 %» y «Extra», con sus propios botones «Todas» y «Ninguna».
- Entre el mapa y las casillas van «Solo lo que falta», «Trazar ruta» y el nuevo desplegable «Filtro»: Todas, Ninguna, Solo el 100 % y cuántos puntos se ven.
- La barra de arriba busca dentro del mapa en esta página. En las demás sigue siendo el buscador general.
- El botón de guardar el mapa baja al final de la página. Una vez guardado, deja un texto y un botón «Borrar».

**Quitado**
- El segundo buscador del mapa y el botón «Solo» de cada capa. Para ver una sola: «Ninguna» en el filtro y pulsar la que quieras.

### 1.38.0 · 25/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `css/componentes.css`, `js/app/arranque.js`, `js/app/mapa.js`, `js/app/navegacion.js`, `js/app/sin-conexion.js`, `js/datos/enciclopedia.js`, `js/vistas/fichas.js`, `js/vistas/servicios.js` y uno nuevo, `js/datos/descripciones.js`. Hace falta tener antes la 1.37.0.

**Corregido**
- Buscador: «Abrir» lleva al personaje buscado y lo marca, no al principio de la página. Lo mismo con talleres, tiendas, compradores y fallos del juego.
- La excavadora B3000 es de la marca Brute.

**Añadido**
- Todas las fichas tienen una explicación. Hay 840 textos propios: vehículos, armas, animales, tiendas, desafíos y trofeos.
- Vehículos: a qué coche real se parecen y, en casi todos, sus datos de serie (velocidad, aceleración, tracción, cerradura, localizador y precio de registro).
- Armas: para qué sirve cada una, su daño y qué armerías la venden.
- Variantes únicas: enlace a su modelo de serie, cuando se sabe cuál es.
- «Más detalles»: la nota del mapa interactivo sale ahora también en la ficha.
- «Misión relacionada»: enlace a la misión que se nombra en la ficha.

### 1.37.0 · 25/12/2026
Archivos: la app completa, porque casi todo cambia de sitio

**Cambiado**
- Los archivos están ordenados en carpetas: `css/`, `js/`, `img/`, `fuentes/` y `docs/`. Lo que antes iba todo dentro de `index.html` se ha separado en hojas de estilo, datos, pantallas y funcionamiento.
- `sw.js` y `manifest.webmanifest` siguen en la raíz: si `sw.js` va en una carpeta, la app deja de funcionar sin conexión.
- El contenido y el progreso guardado no cambian.

**Borrar del repositorio**
- `mapa-datos.js`, `LICENCIAS-FUENTES.txt`, `icons/`, `fondo-mapa/` y, si subiste la 1.36.1, los `fondo-0.webp` a `fondo-6.webp` de la raíz.

### 1.36.2 · 25/12/2026
Archivos: `index.html`, `mapa-datos.js`, `sw.js`, `README.md`, `LICENCIAS-FUENTES.txt` y la carpeta `fondo-mapa/` con sus siete imágenes

**Cambiado**
- Las imágenes del fondo del mapa pasan de la raíz a la carpeta `fondo-mapa/`. Si subiste la 1.36.1, borra de la raíz los archivos `fondo-0.webp` a `fondo-6.webp`: ya no se usan.

### 1.36.1 · 25/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `mapa-datos.js` (el mismo de la 1.36.0), `LICENCIAS-FUENTES.txt` y siete nuevos, `fondo-0.webp` a `fondo-6.webp` (van junto a `index.html`)

**Añadido**
- El fondo del mapa interactivo va dentro de la app. Se ve sin conexión desde el principio, sin guardar nada antes, y también en el artefacto.

**Cambiado**
- Con internet, al acercarte mucho se añade más detalle encima. Si esa parte falla, debajo sigue el mapa de la app.
- El botón de guardar sirve ahora solo para ese detalle de cerca.

### 1.36.0 · 25/12/2026
Archivos: `index.html`, `mapa-datos.js`, `sw.js`, `README.md`

Revisión de toda la guía contra los 11.158 puntos del mapa interactivo.

**Añadido**
- 870 fichas más quedan unidas a su punto del mapa (cromos, flamencos, canastas, relojes, armas únicas, revistas, tiendas, laboratorios, bancos, drones, secretos…). En total son 2.212: al marcar en un sitio se marca en el otro.
- «Ver en el mapa» en otras 407 fichas (encuentros, vehículos, armas, animales, cámaras acorazadas…), solo para consultar. Si hay varios sitios, un botón pasa al siguiente. Si no se sabe cuál es, pone «sitios posibles».
- 5 laboratorios de Tyrone que faltaban: son 20 y con 15 basta.
- 13 secretos: la asesina de Waning Sands con sus pasos, el fármaco que sube la salud para siempre, la carretera musical y otros.
- 17 códigos y contraseñas.
- Segundo sitio para 11 coches de la lista de Randy.

**Corregido**
- Piano con música de otros GTA: ya tiene sitio, en las islas de Rialto.
- Búnker de Frampton y caseta de Stone Hills: ya se sabe para qué sirven.
- Ballena varada: está en la costa de Gellhorn, al norte de Capri.
- Doom y el búnker presidencial también mejoran al personaje para siempre.
- Reloj del jugador de realidad virtual y reloj del perro: todos los sitios donde pueden salir.

### 1.35.1 · 25/12/2026
Archivos: `index.html`, `mapa-datos.js`, `sw.js`, `README.md`

**Corregido**
- Hustler de tracción dura y Hustler de Halifax eran dos coches distintos y salían como uno. Ahora cada uno tiene su ficha.

**Añadido**
- Coches raros revisados con la lista de «los 20 más raros»: sitio más exacto, clonador de llaves, localizador y horario en 14 fichas.
- 25 vehículos únicos del mapa interactivo quedan unidos a su ficha: al marcar uno se marca el otro.

### 1.35.0 · 24/12/2026
Archivos: `index.html`, `mapa-datos.js`, `sw.js`, `README.md`, `LICENCIAS-FUENTES.txt`

**Cambiado**
- Mapa interactivo: todas las notas de los puntos están en español, y también los nombres que se pueden traducir. Se quedan igual los nombres propios del juego: tiendas, calles, vehículos, carreras, cromos y títulos de revistas.
- Saltos acrobáticos, vuelos bajo puentes, vuelos a cuchillo y saltos base: nombres descriptivos en español, en la guía y en el mapa. Lo ya marcado se conserva.
- Imágenes: ya no llevan el enlace a la misma imagen en su web. Solo sale si la imagen no carga.
- Mapas en imagen: el texto final lleva al mapa interactivo.

**Quitado**
- Subir, quitar, guardar en bloque y descargar en ZIP las imágenes. Las que ya estuvieran guardadas en el dispositivo se siguen usando.

### 1.34.0 · 24/12/2026
Archivos: `index.html`, `mapa-datos.js` (nuevo), `sw.js`, `README.md`

**Añadido**
- Mapa interactivo, en Explorar: 11.158 puntos en 54 capas, buscador, «Solo lo que falta» y rutas.
- 1.317 fichas de la guía están unidas a su punto: al marcar una, se marca la otra. Los demás puntos se marcan solo en el mapa.
- «Ver en el mapa» en las fichas unidas y en cada zona.
- Botón para guardar la imagen del mapa y verla sin conexión.

### 1.33.0 · 24/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Fallos del juego: 10 errores conocidos, su estado y qué hacer. Los no arreglados salen también en su capítulo.
- Vender lo robado: 5 compradores de botín con lo que pagan, 3 vías para coches y cómo se vende.
- Gasolineras, talleres y tiendas: 19 Pay 'n' Spray, 14 talleres, 57 gasolineras, 18 peluquerías y 34 tiendas de ropa. Cada zona muestra los suyos.
- Personajes: quién es quién, con 63 nombres.
- 27 secretos nuevos y el código del escondite de los NoLeJales.
- Vehículos: lista de los 18 contenedores con vehículo gratis. Ya estaban en la app, repartidos por condados.
- El buscador encuentra servicios, personajes, compradores y fallos.

### 1.32.0 · 24/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Mapas: botones para guardar en el dispositivo los 55 mapas y las imágenes de cada ficha. Se pueden parar y seguir después.
- Mapas: «Descargar copia en ZIP», con las imágenes que la app tiene como archivo.

**Corregido**
- El contador de mapas guardados incluye también los que se guardan solos al verlos.
- Si una web responde con un error en vez de la imagen, ese error ya no se queda guardado.

### 1.31.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Las imágenes se guardan dentro de la app, en el dispositivo, y se ven sin conexión.
- Mapas: «Elegir imágenes o ZIP» carga muchas a la vez y las coloca por su nombre de archivo.
- «Poner imagen» y «Quitar» en cada imagen. Vale cualquier foto o captura.

**Quitado**
- El botón «Guardar todos los mapas», que dependía de que la otra web dejara mostrarlos.

### 1.30.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Cambiado**
- Requisitos del 100 %: «Tareas opcionales» ya no es un contador a mano. Suma sola lo que marcas en secundarias, coches para Randy, laboratorios de Tyrone y meditaciones.
- «Qué cuenta», debajo de esa línea, explica qué son y enlaza a cada lista.

### 1.29.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Enlace «Imagen» debajo de «Ficha» y del enlace a la web, en todo lo que tiene mapa o foto. También hay un botón en la ficha.
- Sección «Mapas», en Explorar: 55 mapas por tema, 30 de ellos con Leonida entera.
- Las imágenes se amplían al tocarlas.
- Botón para guardar todos los mapas por tema y verlos sin conexión. Las demás imágenes se guardan al abrirlas.
- Carpeta opcional `mapas/`: si una imagen está ahí con su nombre original, la app usa esa en vez de la de la web.

**Pendiente**
- Bancos, tiendas, coches especiales, acrobacias aéreas y parte de las armas no tienen imagen.

### 1.28.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Zona de los cuatro locales que no la tenían: Gibson Brothers Bank (Capri), Druthers State Bank (Belville), Payline Loans 247 (Hamlet) y Cash Flow (Port Gellhorn).

**Corregido**
- Tiendas: quitada la licorería sin nombre ni sitio, y explicado por qué la lista no coincide con el contador del juego.

### 1.27.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Sección nueva «Encuentros», en Explorar: 93 encuentros con personajes, con sitio, hora, qué hacer y qué dan. Diez llevan pasos. Avisa de los que se pierden.
- La misma sección reúne 16 encuentros que estaban en Huevos de Pascua. Lo marcado vale en los dos sitios.
- Los encuentros salen también en «Por zonas» y en el buscador.
- 14 secundarias con pasos, tras cruzar la lista con otras tres guías. Pasan de 81 a 95:
  - Capítulo 1: arreglar la casa, compra, flores, collar, peluquería, ropa de Lucía, tocar la campana y visita a Kenton.
  - Capítulo 2: regalo de Moses.
  - Capítulo 3: conseguir un coche, regalo de Tyrone y soplos de Tyrone.
  - Capítulo 4: regalos de Felipe y de Dre'Quan.
- La sirena del streamer: cómo mejora la concentración.

### 1.26.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Coches especiales: revisadas las categorías que quedaban. Sitio más exacto, herramienta necesaria o condición en 114.
- Código del garaje de Anthony's Auto Repair (Emancipator Stallion): 120113.
- Vehículos únicos: aviso en la Sánchez Bandolero y sitio del Vamos de Martha y del Windsor Abuelita Sexy.

**Corregido**
- Blue Silk Walton: está en Rockridge, no en Balsero.
- Royal Sanchez: el contenedor está junto a una casa en ruinas, no en el patio de trenes.
- Blazin' Phoenix: el que robas en la misión no cuenta; vale el de Coastal Auto Care.
- Red Apple Orchard Rancher: está en la carretera, no en el garaje.

### 1.25.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Coches especiales: sitio más exacto o condición para que salgan en 98 de los 242. Avisa de cuáles pueden no estar y salen guardando y cargando.
- Código del garaje de Red Apple Orchard: 360782.
- Cellerica Caddy: ya tiene sitio. Era el único que faltaba.

**Corregido**
- Raul's Tempesta: es el regalo de Randy al acabar su lista.
- Vice Vinyl Coquette: pasa de Stockyard a la isla Vespucci, donde lo sitúan más guías.
- Dragon Gate Furia: marcado como perdible.

### 1.24.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Coches especiales: los 43 que faltaban, con su zona y su sitio. Pasan de 199 a 242; el resto está en «Vehículos únicos» y en los de Wyman.
- Armas únicas: cómo conseguir las tres que no tenían sitio (Dumpster K17 MCD, Midlife Crisis VF5 y el bate de Los Santos Corkers).

**Corregido**
- Coches especiales: sitio más exacto en 14, casi todos en el condado de Lummox y alrededores.
- Bareback Cypher: pasa de La Perle a Crosstown, donde lo sitúan más guías.

### 1.23.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`, `LICENCIAS-FUENTES.txt` (nuevo)

**Cambiado**
- Las tipografías Figtree y Righteous van dentro de la app. Se ve igual con y sin internet, y ya no se pide nada a Google.
- `sw.js` ya no guarda las fuentes de Google y borra las que tenía guardadas.

### 1.22.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Yasmani: cuatro secundarias con pasos: préstamos rápidos, robo del Blammer dorado, bancos pequeños y furgón de seguridad. Con el orden para no saltarse ninguna.
- Trucos: de 17 a 61, con código y cómo se abre cada uno.
- Operaciones ilegales: qué hay que coger en cada una de las 40 para que cuente.
- Código de la segunda caja de «Comercio ilegal de zapatillas»: 4124.
- Garajes: plazas de casi todos, zona de los que no la tenían y misión que da los gratuitos.
- 100 %: qué cuenta como «Tareas opcionales» y cuántas llevas marcadas de ese tipo.

**Corregido**
- Garaje Store n' Bolt: cuesta 21.000 $. Los 16.800 $ eran el precio con descuento.
- Garaje Bonita Court: 42.500 $, en Isla Washington. Los 34.000 $ eran el precio con descuento.
- Trofeo «Little Boxes»: solo cuentan los 8 garajes en venta.
- Truco del clima: se abre al descubrir todo el mapa, no al acabar la historia.
- El truco que salía como «Subir el nivel de búsqueda» era otro. Ahora están los dos.
- Trabajos de cajeros y dos de los trabajos nuevos de Yasmani: marcados como perdibles.

**Revisado**
- Estilos de ropa: 13 de Jason, 15 de Lucía y 17 tatuajes. No faltaba ninguno.

### 1.21.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Caza de Bret: partes 7 a 15, con pasos. Ya están las 15 listas, que cuentan para el 100 %.
- Animales únicos: 9 más, con zona, arma y pago. Son 11.
- Trofeos: requisito de los 6 ocultos que faltaban y el trofeo del 100 %. Son 54 más el platino.
- Otros secretos: 45 nuevos en Huevos de Pascua (19 con recompensa, 4 coches de cine y 22 curiosidades). Los más importantes llevan pasos.
- Coches y barcos especiales: 199, por condados.
- Cuatro códigos: cabaña Evergreen, garaje de Nancy, búnker de Frampton y caseta de Stone Hills.
- Zonas: salen también los secretos y los coches especiales.
- El contador «Target Decks de Bret» del 100 % se rellena solo al marcar las listas.

**Corregido**
- Trofeos «Let's Go Bowling» y «Ten Pin»: tenían mal el requisito.
- «Esta es una llamada gratuita de...» (Shayna): marcada como perdible.
- Escopeta CPD Moreland 850: cómo se consigue.

### 1.20.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Armas únicas: 82 más. Pasan de 49 a 131, con un grupo nuevo para las 28 que se compran en tiendas concretas.
- Cromos: los 15 que faltaban. Ya están los 480 con su sitio.
- Relojes de lujo: los 11 que faltaban. Ya están los 34.
- WAiNK: punto exacto en 75 ubicaciones.
- Meditaciones: referencia en los 9 sitios y qué pasa si te saltas la primera.
- Seis códigos: almacén de Black Eagle (puerta y caja), puesto del valle del Pelican, hangar de Pete, hotel Marbelle y yate de Belpoint.
- Avisos de cosas que se pueden perder: la pistola de DWNPLY, los dos 556 de Raúl, el KZ-59 de Pete y el reloj de Gene.

**Corregido**
- Cromo dorado de Anthony Herndon: la caja se fuerza, no lleva código.

### 1.19.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Cromos: sitio de 126 de los 141 que faltaban. Van 465 de 480 con ubicación, en las 18 colecciones.
- Los 15 que siguen sin sitio ya tienen al menos su nombre.
- Código de la caja fuerte del 24/7 de Ocean Beach: 1739.

**Corregido**
- Universo ED Comics: el cromo 16 es el Dr. Placebo azul y el Cirujano general azul es el 4. Estaban mezclados.

### 1.18.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Revisado**
- Capítulo 4: releídas las 6 últimas misiones. Con esto termina la relectura de las misiones de los capítulos 1 a 4.

**Añadido**
- Flamencos: los 125, uno a uno y con su ficha. Antes solo salía cuántos había por zona.
- Arte de Ahol: las 112 obras, con calle y referencia.
- Canastas: las 100, con el sitio de la canasta y, en casi todas, el del balón.
- Descubrimientos submarinos: orientación en el mapa para los 33.
- Código de la caja fuerte del cromo dorado de Maleek Rivers: 02605.
- Por zonas: ahora salen también flamencos de Vice-Dale, arte de Ahol y canastas. Zonas nuevas: isla Starfish e isla Washington.
- Más detalle en «Monitoreo», «Cabezas de cartel», «Robo en el AIVC», «Ocaso» y «A pedir de boca».

### 1.17.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Revisado**
- Capítulo 4: releídas otras 19 misiones, de «Ocean Beach» a «Método de entrega».

**Añadido**
- «Se va notando»: qué cambia si aceptas o rechazas los esteroides.
- «Pruebas dantescas»: cómo rodear al tigre las dos veces y el camino completo por la mansión.
- Más detalle en otras 13 misiones del capítulo 4.

### 1.16.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Revisado**
- Capítulo 3 releído entero (las 16 misiones que quedaban).
- «Empezar de cero», del capítulo 4.

**Corregido**
- «De dudosa procedencia»: Halifax deja el reloj como garantía si NO entregas la estatua. Estaba al revés. Lo recomendado sigue siendo entregarla.

**Añadido**
- «Empezar de cero»: el camino completo, con el puente, el cambio de coche y el almacén.
- «Comprobación de crédito»: cuándo usar la bomba, cuándo cambiar de personaje y cómo huir de cada banco.
- «Fardo a fardo»: el recorrido por el edificio.
- «Trabajos de joyerías de Yasmani»: orden en cada tienda y cuándo cambiarse de ropa.
- Más detalle en otras misiones del capítulo 3.

### 1.15.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Revisado**
- Capítulo 2 releído entero (10 misiones y las secundarias de sus páginas).
- Capítulo 3: releídas 10 de sus 26 misiones.

**Añadido**
- «Palabra de seguridad»: el robo de la mansión, que no estaba. Solo salía la práctica de la caja fuerte.
- «El eslabón perdido»: la misión completa. Solo salían la pistola y el aviso del interrogatorio.
- «De dudosa procedencia»: qué misiones hacer durante la espera y cuándo llamar.
- «Hora de salida»: atracos recomendados antes de irte de Port Gellhorn.
- Más detalle en otras once misiones de los capítulos 2 y 3.

### 1.14.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Revisado**
- Capítulo 1 releído con todo el detalle. Quedan sin releer el prólogo, «Feng Shui», «Construyendo una vida» y «Recalibración», que son muy cortas.

**Añadido**
- «Cielos despejados»: el rescate de Donnie en la nave, que no estaba.
- «Trampa para turistas»: la parte del centro de visitantes.
- «Don Desaparecido»: los seis objetos de la bolsa y dónde están.
- «Atención no deseada»: ruta de entrada, botiquín gratis, gancho de la grúa y cómo dejar de ser reconocido.
- Más detalle en otras seis misiones del capítulo 1.

### 1.13.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Capítulo 5: pasos en las 6 misiones que faltaban. Ya están las 93 misiones de historia.
- Pasos en las 20 secundarias pendientes: Kirk, Dr. Merle, Kenton, Freddie, Cal, Moses, Dunk, Kyle, Alvan, Bret, Tyrone y Randy.
- Misión que no estaba: «Disputas marítimas», el final de Kenton.
- Cacerías de Bret: pasos en las 5 que había y parte 6 nueva.
- Inicio → Finales: requisitos y resultados. Perfil criminal ampliado en Consejos.
- Enlace a la web original debajo de «Ficha». Sin conexión no se muestra.
- Objetos de cada tesoro de Kenton y más detalle en los coches de Randy y en los laboratorios.
- Vehículos únicos: SFB 1000 de KD y La Fortuna de la Parca.

**Corregido**
- Códigos que faltaban en la lista: caja del Delights (2008) y garaje del Vamos para Moses (2727).
- Dinero que faltaba: «Aplicación aérea» 400 $, «Materiales peligrosos» 1.000 $ y «Acelera, ataca y atraca» 2.000 $.

### 1.12.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Capítulo 4: pasos en las 21 misiones de historia que faltaban. Ya están las 26.
- Capítulo 4: pasos en 7 secundarias, entre ellas la fiesta de Eddie Acosta y «¡Mal conductor!».
- «Dispara a la cámara»: la moto que regala Dre'Quan en La Perle.

**Corregido**
- El cromo dorado de Maleek Rivers remitía a Vandal para ver un código. Ahora sale como incompleto hasta tenerlo.

### 1.11.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Capítulo 3: pasos en las 13 misiones de historia que faltaban. Ya están las 26.
- Capítulo 3: pasos en 30 secundarias más: Yago, Papa AudaCity, Pete, Billy, Andy, Dodos Rising, Vanessa, los cajeros de Yasmani y los laboratorios de Tyrone.
- Aviso antes de cerrar el capítulo 3: terminar los laboratorios y «Spin On This».

**Corregido**
- «Spin On This» y las 8 misiones de Papa AudaCity salen ahora como perdibles.
- «Correr o morir»: lo que hay que decir es que las zapatillas, no las llaves, son para tu sobrino.

### 1.10.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Encargos de Shirley (ron y scooter), paso a paso y con su fecha límite.
- Capítulo 2: pasos en las 10 misiones de historia y en 9 secundarias.
- Capítulo 3: pasos en 7 misiones más, hasta «Trabajos de joyerías de Yasmani», y en 4 secundarias.

**Corregido**
- «Materiales peligrosos»: los 3.000 $ son lo que pagas, no lo que ganas.

### 1.9.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Una ficha individual para cada uno de los 2.594 elementos: datos, pasos, cómo se hace, zona, lo relacionado y botones de anterior y siguiente.
- Pasos en las 23 misiones de historia del capítulo 1 y en 4 de sus secundarias.
- Inicio → Estado de las fichas: cuáles están incompletas y qué les falta.

**Cambiado**
- Los enlaces de los elementos abren la ficha de la app, no una web. La web original queda al pie de la ficha, solo como fuente.
- Al volver de una ficha, la lista sigue en el mismo punto, con el mismo grupo abierto o la misma búsqueda.

### 1.8.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Sección nueva: Explorar → Vehículos, armas y animales, con casillas.
  - 277 vehículos en 18 clases, con marca y zonas donde más se han visto.
  - 66 armas normales, con precio o cómo se consiguen.
  - 255 animales, con el sitio donde es más fácil verlos.
- Los tres requisitos del 100 % se rellenan solos con estas listas.

**Corregido**
- La guía decía que armas y animales se escanean. Las armas basta con tenerlas una vez y los animales se estudian con prismáticos.

### 1.7.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Las 397 acrobacias una a una, con su casilla y dónde están: 130 saltos, 202 vuelos bajo puentes, 40 vuelos a cuchillo y 25 saltos base.
- Salen en Retos → Actividades, en la búsqueda y en la vista por zonas.

**Cambiado**
- Los 12 contadores de acrobacias pasan a listas con casillas. Si ya habías sumado alguna a mano, el número se conserva.

### 1.6.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- «Ver pasos» en 12 misiones más:
  - Capítulo 1: «Con los pies en la tierra», «Terreno pantanoso» y «Hora del alta».
  - Capítulo 2: «Hora de salida».
  - Capítulo 3: «Fardo a fardo».
  - Capítulo 4: «Aventuras de canguro», «Monitoreo», «Cabezas de cartel», «Robo en el AIVC» y «Ocaso».
  - Capítulo 5: «Operación Bestia Gloriosa» y «Custodia preventiva».
- Dos pasos más en «Propiedad de la empresa».
- Ruta: apartado «Si te atascas en una misión», con las ayudas del juego.

### 1.5.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Pasos del golpe perfecto, en «Ver pasos», en cinco misiones del capítulo 3: «Propiedad de la empresa», «Palabra de seguridad», «El eslabón perdido», «Costes explosivos» y «El golpe del cártel».
- Aviso de practicar la cámara antes de cerrar el capítulo 3.

**Corregido**
- Botín del golpe: son 10 bloques de un millón, no «más de 9 millones». Añadido lo que cobras: 150.000 $ si es perfecto.

### 1.4.1 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Corregido**
- En la vista por zonas, el laboratorio del aeropuerto salía en Puerto de Vice City. Ahora sale en Aeropuerto de Vice City.

### 1.4.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md`

**Añadido**
- Los 15 laboratorios de Tyrone («Limpia la arena de gato»), con su ubicación, en Retos → Operaciones y atracos y en la vista por zonas.
- Código del laboratorio de Balsero (1999).
- Zona nueva: Aeropuerto de Vice City.

### 1.3.0 · 23/12/2026
Archivos: `index.html`, `sw.js`, `README.md` (nuevo)

**Añadido**
- Atracos uno a uno, con zona y botín: 14 bancos pequeños, 8 bancos grandes, 8 cámaras acorazadas, 7 locales de préstamos, 15 casas de empeño y 20 joyerías.
- Lista de 107 tiendas para los atracos a mano armada.
- Pasos para entrar en una cámara acorazada.
- Código de la joyería Donovan Banks (0104).
- Todos estos atracos, también en la vista por zonas y en el buscador.
- Este README, con el historial de cambios.

**Cambiado**
- La sección Atracos se abre por grupos.
- Los contadores de atracos del 100 % se calculan solos a partir de las listas.

### 1.2.0 · 22/12/2026
Archivos: `index.html`, `sw.js`

**Añadido**
- Vista por zonas (Explorar → Por zonas): 68 zonas agrupadas por condado, con progreso, códigos y todo lo que hay en cada una.

### 1.1.0 · 22/12/2026
Archivos: `index.html`, `sw.js`

**Añadido**
- Menú de cinco casillas con desplegable: Inicio, Ruta, Explorar, Retos y Equipo.
- Barra de búsqueda fija debajo del menú, con resultados mientras se escribe.
- Acceso directo a cada capítulo desde el menú.
- Capítulo y porcentaje en la cabecera.

**Cambiado**
- Imagen de la cabecera a menos de la mitad de alto.

**Quitado**
- Menú horizontal largo y sección Buscar aparte.

### 1.0.0 · 22/12/2026
Archivos: todos

**Primera versión instalable (PWA)**
- Funciona sin conexión y se instala en el móvil.
- Copiar, importar y guardar el progreso en un archivo.
- «Abrir la ruta» lleva directamente a la misión que toca.

**Contenido de partida**
- Ruta de 5 capítulos con 93 misiones, 76 secundarias y opcionales, y avisos de lo que se pierde.
- Coleccionables, armas únicas, huevos de Pascua, desafíos, actividades, operaciones ilegales, vehículos, trucos, códigos, trofeos y consejos.

## Pendiente

**Por hacer**
- Coches especiales: todos tienen sitio, pero unos pocos sin calle exacta, como el Gentrifier Comet o el Beer Nuts Yosemite.

- Encuentros aleatorios: hay 93 más 16 que ya tenían ficha. El juego tiene más de 1.000 y ninguna guía los reúne todos.

**Datos dudosos**
- Encuentros: muchos salen de una o dos webs. Los importes, las horas y los sitios pueden cambiar. No se han comprobado en el juego.
- Encuentros y las 14 secundarias nuevas: los nombres en español son traducción propia. En el juego pueden llamarse de otra forma.
- Recados de «De vuelta a casa»: unas guías dicen que se pierden al llegar Lucía y otras que duran algo más. Marcados como perdibles por precaución.
- Dodos Rising: no está claro si se pierden del todo al acabar el capítulo 3 o vuelven mucho más tarde. Marcadas como perdibles por precaución.
- «Atención no deseada»: la página de Vandal daba error. Los pasos y los encargos de Shirley salen de otras guías.
- Animales: parte de los nombres en español son traducción propia, porque Vandal no los tiene todos.
- Vehículos: las zonas son avistamientos, y de la mayoría no hay ninguna publicada.
- Acrobacias: los nombres están en inglés; falta comprobar cómo salen en el juego en español. Seis saltos base no tienen barrio confirmado y 40 acrobacias no salen en la vista por zonas porque ninguna zona de la guía les corresponde.
- Esteroides de Lucía: unas guías dicen que el cambio es permanente y otras que se pasa en el capítulo 5. Tampoco coinciden en si suben el máximo de fuerza de 4 a 5.
- Flamencos 37, 49, 100 y 122: la guía consultada da la misma indicación que al flamenco anterior. Hay que buscar dos en el mismo sitio.
- Submarinos: «Velero naufragado» 01 y 02 y «Esqueleto de Cayo Lince» 01 y 02 salen sin saber cuál es cuál.
- Canastas: el número es de esta guía, no del juego.
- Cromos: en Leyendas de Ratface, Right Wing y ED Comics, PowerPyx usa otro orden. Se han emparejado por nombre y color.
- 24/7 de Ocean Beach: la mayoría da el código 1739, pero algún jugador ha visto otro.
- Armas únicas: las guías cuentan de 117 a 130, y aquí hay 131. Pueden sobrar o repetirse una o dos. La página de Vandal solo tiene 49.
- Midlife Crisis VF5: una guía dice que primero hay que destruir la avioneta cuando despega.
- Coches especiales en los que las guías no coinciden: Anarchist Dominator, Bareback Cypher, Vice Vinyl Coquette, Pink Licorice Astron, Oxygen Zombie Bobber, Venomous Marshall y el Hustler de tracción dura.
- Cellerica Caddy: solo una guía dice que sale en la misión de Andy. La llama «Peach!» y aquí se ha emparejado con «¡Cuqui!».
- Dragon Gate Furia: una guía dice que solo sale en el capítulo 4 y otras que desde ese capítulo. Marcado como perdible por precaución.
- Los dos 556 de Raúl y la K17 de DWNPLY: marcadas como perdibles por precaución. Ninguna guía dice si salen después.
- Reloj de Halifax: Vandal dice que lo deja si NO entregas la estatua; otra guía, que lo da a cambio de ella. No cuenta entre los 34.
- Meditaciones: Vandal cuenta la de la cima dos veces y no cuenta la del capítulo 1. PowerPyx, al revés. Las dos llegan a 18.
- Armas de las listas 7 a 12 de Bret: salen de la regla general (W-22 para animales pequeños, SM-69 para grandes). El juego te dice cuál usar al estudiar al animal.
- Fuera de las 11 fichas de animales, el desafío del juego habla de 8 animales únicos.
- Coches especiales: los sitios salen casi todos de una sola base de datos.
- Barco fantasma: las guías no coinciden en la hora.
- Pete el piloto: Vandal lo pone en el capítulo 3 y otras guías en el 4.
- Puesto del valle del Pelican: una guía da el código 0212 y otra 0072.
- Golpe del cártel: Vandal dice que si quedan unos 50 segundos al abrir la cámara es que algo ha fallado; otras guías dan 50 o 55 segundos como lo normal. La app sigue a estas últimas.
- Golpe imperfecto: 100.000 $ según GameSpot y VGC, y hasta 130.000 $ según Vandal.
- Laboratorios de Tyrone: 15 según Vandal y 20 en el mapa de gta6map.io.
- Tiendas: el contador del juego llega a 91 y la lista tiene 106. Otras guías dan entre 105 y 109. Ninguna dice cuáles no cuentan.
- Trucos: 44 de los 61 códigos salen de una sola web (tracker.gg). Los otros 17 los dan varias.
- Trucos: algunos requisitos cambian según la guía, como el de 250.000 $ o el de concentración ilimitada.
- Cajeros de Yasmani: 1.000 a 1.500 $ cada uno según Vandal; 30.000 a 40.000 $ en total según otra guía.
- Garaje McClane: una guía dice que solo sale si rechazas el trato de Méndez.
- Mapa: en algunos cromos, vehículos y armas la guía y el mapa dan sitios distintos. El punto lo avisa.
- Mapa: los códigos y sitios que da un solo jugador lo dicen en la nota.
- Mapa: los flamencos, canastas, relojes y tiendas no llevan número en los datos de origen. Cada punto propone las fichas de su zona.
- Ropa: el juego tiene 67 tiendas y solo hay barrio publicado de 34.
- Talleres: de 7 de los 14 solo se sabe el condado.
- Cinco secretos salen de una sola web: la cueva de Stranger Things, la aldea de gnomos, la caseta de Braithwaite, Jason y Lucía de mayores y el mensaje de la radio.
- Plan de Raúl: Beebom dice que el parche del 30 de noviembre lo arregla; otras guías, que no.
- Garaje Scuttlebutt Drive: una guía lo nombra sin dar datos. No está en la lista.

## Cómo actualizar la app

1. Sube a la raíz del repositorio lo que trae el ZIP, con sus carpetas, y sustituye lo que haya.
2. Abre la app con conexión. En Más → Ayuda → Ajustes, debajo de los créditos, debe salir la versión nueva.
3. Si sigue saliendo la anterior, cierra la app y vuelve a abrirla.

El progreso no se pierde al actualizar. Aun así, conviene guardar una copia de vez en cuando en Más → Ayuda → Ajustes.

## Archivos

```
index.html              Página de entrada
manifest.webmanifest    Nombre, colores e iconos al instalarla
sw.js                   Uso sin conexión (tiene que estar en la raíz)
README.md               Este documento
css/                    Estilos: tipografías, base, cabecera y componentes
js/
  nucleo/               Funciones comunes, progreso guardado y spoilers
  datos/                Contenido: misiones, coleccionables, armas, vehículos, puntos del mapa…
  vistas/               Pantallas y fichas
  app/                  Menú, mapa, imágenes, fotos en grande, arranque y uso sin conexión
img/
  fondo-mapa/           Fondo del mapa interactivo
  iconos/               Iconos de la app
  ruta/                 Fotos de las secundarias y tareas de la Ruta
fuentes/                Tipografías Figtree y Righteous
docs/                   Licencias y procedencia de los datos
```

Los puntos del mapa salen de Open GTA 6 Map (CC BY 4.0). Los `.js` se cargan en el orden que marca `index.html`.

## Numeración

- **1.X.0:** contenido o funciones nuevas.
- **1.0.X:** correcciones pequeñas.

## Fuentes

Datos resumidos de Vandal, 3DJuegos, Vidaextra, Red Bull, GameSpot, VGC, KeenGamer, OpenLeonida, MagGTA, TimeSaver, Tracker.gg, PowerPyx, GTA6Guides, GTA6Karte, HeistAtlas, Rockstar Report, VI Field Guide, GTA HUB, GTADB, GTA VI Explorer, AllGTAWorld, TheClick, LibertyCity y Vice Tally. Listas de flamencos, canastas, arte de Ahol y submarinos: PowerPyx, Metaforge, GTA Culture, Neon Lights Media, Games.gg, Conquest Capped, GTAside, Everything Edinburgh, Fextralife, DamnModz, GTA6 Tours, The Games Wiki y GTA Culture. Los enlaces a cada guía están dentro de la app.
