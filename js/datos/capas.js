/* Qué es cada capa del mapa interactivo: capa|explicación. Sale en la ficha de los puntos que no tienen una propia en la guía */
const KDS={};L(`flamingo|Flamenco de plástico con cocaína dentro. Tiene el pico blanco con la punta negra; los de pico amarillo o naranja no cuentan. Rómpelo para llevártela.
card|Cromo coleccionable. Acércate y cógelo.
scoop|Contenedor cerrado con objetos de valor. Se abre con la radial, desde «De cena con los Heder», capítulo 3.
waink|Cartel, código o curiosidad que se escanea con la aplicación WAiNK del móvil.
magazine|Revista, libro o cómic que puedes leer aquí. El mismo número puede estar en varios sitios.
meditation|Sitio tranquilo donde Jason o Lucía pueden meditar. Sube la concentración.
underwater|Punto bajo el agua que se descubre buceando.
playlist|Cartel que desbloquea música al escanearlo con WAiNK.
hoop|Canasta donde tienes que encestar al menos una vez.
bret|Zona de una cacería de Bret Vogel.
stunt|Rampa para saltar a toda velocidad.
race|Salida de una carrera. Acércate con un vehículo del tipo que pida.
drone|Carrera de drones. Participar cuesta 250 $.
range|Prueba de puntería de una galería de tiro. La entrada cuesta 5 $.
arcade|Sitio con billar, recreativas o minigolf.
gang|Negocio ilegal con guardias, dinero y objetos que coger.
bank|Banco que puedes atracar.
smash|Tienda con vitrinas que puedes atracar.
store|Tienda que puedes atracar a mano armada.
fence|Sitio donde vender lo robado o arreglar y pintar el coche.
kittylab|Laboratorio de drogas que Tyrone quiere destruir.
loot|Caja o contenedor amarillo que se registra. Lo que hay dentro cambia: dinero, munición, cromos u objetos para vender.
doubloon|Doblón antiguo. Búscalo con el detector de metales y véndelo en una casa de empeños.
watch|Reloj de lujo que puedes llevarte y ponerte.
clothing|Prenda suelta. Cógela y queda en tu armario.
easteregg|Curiosidad o broma escondida. No cuenta para el 100 %.
other|Punto de interés suelto, que no encaja en las demás capas.
package|Paquete escondido con dinero, droga u objetos para vender.
meteorite|Trozo de meteorito. Se vende en las casas de empeños.
treasure|Tesoro enterrado bajo el agua, de los que busca Kenton. Lleva el detector.
bottle|Botella con un mensaje dentro.
bookswap|Caja de la calle con libros para coger y dejar.
mural|Mural de 1010. Hazle una foto cuando tengas el encargo.
streetart|Objeto de la calle pintado por Ahol. Escanéalo con WAiNK.
vehicle|Sitio donde suele aparecer este vehículo. Si no está, aléjate y vuelve más tarde.
bridge|Puente que se cruza volando por debajo.
knife|Hueco que se cruza con la avioneta de lado.
basejump|Punto de salto en paracaídas, o sitio donde coger uno.
fishing|Buen sitio para pescar.
hunting|Zona donde es fácil encontrar este animal.
event|Suceso al azar. Sale mientras te mueves por la zona: si no aparece, aléjate y vuelve más tarde.
safe|Caja fuerte. Fuérzala, vuélala o busca su código en una nota cercana.
towatm|Cajero que se arranca enganchándolo a una camioneta. Llévatelo lejos antes de abrirlo.
payday|Local de préstamos que puedes atracar.
weapon|Arma que puedes coger gratis en este sitio.
safehouse|Refugio o garaje donde descansar, guardar cosas o aparcar.
shop|Tienda o servicio de la ciudad.
food|Sitio para comer o beber algo.
hotel|Hotel o motel.
transport|Parada o estación para moverte por el mapa.
civic|Edificio público: policía, hospital u oficina.
leisure|Sitio de ocio o deporte.
nature|Lugar natural: parque, playa, lago o reserva.
building|Edificio o lugar conocido. Sirve para orientarte.`).forEach(([k,t])=>KDS[k]=t);
