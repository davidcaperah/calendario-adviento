/**
 * Calendario de Adviento — Nuestra primera Navidad juntos
 * Contenido centralizado de los 31 días
 */

const CALENDAR_CONTENT = [
  {
    day: 1,
    type: "message",
    title: "Una Navidad diferente",
    content: `Este diciembre no se parece a los anteriores.

No porque haya más luces ni más regalos… sino porque, por primera vez, hay alguien con quien quiero abrir cada día.

Preparaste este calendario —bueno, lo preparé yo— para que durante 31 días puedas ir encontrando pedacitos de nosotros: fotos, palabras, sorpresas y un poco de todo lo que siento cuando estoy contigo.

Ocho meses juntos y esta es nuestra primera Navidad. Qué suerte la mía.

Hoy no te pido nada. Solo que abras mañana… y el día siguiente… y el siguiente. Como quien deja que una historia se cuente despacio.

Bienvenida a nuestro diciembre.`
  },
  {
    day: 2,
    type: "photo",
    title: "Melgar conmigo",
    image: "assets/photos/01-melgar.jpg",
    content: `Ahí estás, pegada a mí, con esa sonrisa que ya se me hizo costumbre.

Detrás, las letras grandes de Melgar. Delante, nosotros, como si el calor y el camino hubieran sido solo la excusa para llegar a este instante.

En ese viaje entendí algo sencillo: me gusta descubrir lugares nuevos… pero me gusta más descubrirlos a tu lado. Contigo hasta un letrero se vuelve recuerdo.`
  },
  {
    day: 3,
    type: "poem",
    title: "Qué suerte encontrarte",
    content: `No sé en qué esquina del mundo
empezó esto de conocernos.
Solo sé que un día estabas ahí
y el resto dejó de sentirse igual.

No fue un golpe de suerte de película.
Fue algo más quieto, más real:
una risa compartida,
una mirada que se quedó,
una gana de volver a verte
que no supe cómo apagar.

Qué suerte encontrarte.
No la suerte de los milagros,
sino la de quienes se cruzan
y deciden quedarse un rato…
y luego un poco más.
Y luego, sin darse cuenta,
empiezan a construir casa
en el corazón del otro.`
  },
  {
    day: 4,
    type: "photo",
    title: "Guatavita: el principio",
    image: "assets/photos/02-columpio.jpg",
    content: `Esta es la primera foto que tengo contigo. Guatavita. Y por dentro, algo que no supe nombrar del todo en ese instante.

Ese día vi un futuro contigo. No como una película grandiosa, sino como una certeza quieta: quiero seguir encontrándote en más días como este.

También fue la primera vez que fuimos a un mirador juntos. Desde entonces me quedé enganchado a verte así: con el mundo abierto detrás y tú, de alguna forma, volviéndolo más bonito.`
  },
  {
    day: 5,
    type: "photo",
    title: "Otra vez en un mirador",
    image: "assets/photos/03-mirador-noche.jpg",
    content: `Desde Guatavita me quedó el gusto de verte en los miradores. Y aquí estás otra vez: besándome la mejilla mientras la ciudad se enciende abajo.

Yo miraba a la cámara. Tú, sin proponértelo, me recordabas por qué esos lugares se me volvieron especiales.

No es solo la vista. Es compartirla contigo. Aire frío, bombillos calientes, tu cerca… y esa sensación de que el mejor paisaje siempre eres tú en medio de él.`
  },
  {
    day: 6,
    type: "poem",
    title: "Lo que no sabía que buscaba",
    content: `Durante mucho tiempo creí
que buscaba algo grande,
algo que hiciera ruido al llegar.

Y resultó que eras tú:
una presencia suave,
una complicidad que no se ensaya,
una forma de estar
que no pide permiso para sentirse hogar.

No sabía que buscaba
alguien con quien molestarme
y a la vez cuidarme.
Alguien que me saque risas
y también silencios buenos.
Alguien con quien viajar
sin tener que fingir ser otro.

Te encontré sin mapa.
Y desde entonces,
cada camino nuevo
parece un poco más mío
porque vas conmigo.`
  },
  {
    day: 7,
    type: "gift",
    variant: "candle",
    title: "Primera sorpresa",
    content: `Hoy empieza una pequeña tradición nuestra. Esta vela es para que la prendas como símbolo de nuestro amor: una luz quieta, constante, que se queda aunque el día se apague un poco.

No importa el tamaño del regalo. Lo importante es que lleva un pedacito de todo el cariño que siento por ti. Espero que te guste tanto como a mí me gusta verte feliz.`,
    giftLabel: "Prende la vela"
  },
  {
    day: 8,
    type: "photo",
    title: "Cuando estamos a solas",
    image: "assets/photos/04-pelotas.jpg",
    content: `Hay una versión mía que casi nadie conoce… y tú sí.

Cuando estamos a solas me porto como niño: hago caras, me dejo llevar, pierdo la pose de adulto serio y termino riendo por cualquier cosa. Esta foto me recuerda justo eso.

Me encanta que conmigo puedas ver esa parte. Que no tenga que aparentar nada. Que me dejes ser tonto, espontáneo y feliz… solo porque estás tú.`
  },
  {
    day: 9,
    type: "photo",
    title: "Sibaté, mi foto favorita",
    image: "assets/photos/05-fresa.jpg",
    content: `Esta es mi foto favorita. Sibaté. Uno de los días más lindos que he tenido contigo.

No porque todo fuera perfecto, sino porque se sintió completo: cercanos, en paz, besándonos como si el tiempo hubiera decidido quedarse un rato con nosotros.

Cuando la miro, no solo veo una imagen. Veo un día que todavía me calienta el pecho. De esos que uno guarda cerquita, sin querer compartirlos del todo con nadie más.`
  },
  {
    day: 10,
    type: "poem",
    title: "Mi aventura favorita",
    content: `He caminado miradores,
calles nuevas,
noches con luces lejanas
y mañanas que huelen a viaje.

Pero mi aventura favorita
no es un destino en el mapa.
Eres tú:
aprender cómo ríes,
cómo te enojas poquito,
cómo te emocionas,
cómo te quedas callada
cuando algo te importa de verdad.

Viajar contigo es bonito.
Conocerte, todavía más.

Porque cada salida
es también una entrada:
a tu forma de ver el mundo,
a tu manera de querer,
a ese lugar seguro
que construimos sin darnos cuenta.`
  },
  {
    day: 11,
    type: "photo",
    title: "Pipe Calderón y tú",
    image: "assets/photos/06-noche-gafas.jpg",
    content: `Ese día fuimos al evento de Pipe Calderón… y en medio de la música, las luces y el ruido, me di cuenta de algo muy simple: tenía a la mujer más hermosa a mi lado.

Tú con esas gafas, sonriendo, cercana, inevitable. Yo pegado a ti como si el mejor lugar de toda la noche fuera exactamente ahí.

Puede haber escenario, público y canciones. Pero esa noche lo que más se me quedó grabado fuiste tú.`
  },
  {
    day: 12,
    type: "photo",
    title: "Nicky Jam y tu sonrisa",
    image: "assets/photos/07-evento.jpg",
    content: `Concierto de Nicky Jam. Un día muy lindo… y tú, más hermosa que nunca.

Entre tanta gente, tu sonrisa me hacía sentir que el resto sobraba. Yo me acercaba y listo: ya éramos burbuja.

Me encanta recordarte así: presente, brillante, compartiendo la noche conmigo. Ese concierto fue bonito, sí. Pero tú lo volviste inolvidable.`
  },
  {
    day: 13,
    type: "poem",
    title: "Mi persona favorita para molestar",
    content: `Que conste:
te molesto porque te quiero.
Y te quiero también
cuando me la devuelves.

Me gusta nuestra guerra bonita:
las caras raras,
las bromas a destiempo,
las risas que empiezan por nada
y terminan en abrazo.

Eres mi persona favorita
para provocarte una sonrisa
y también para quedarme callado
cuando necesitas silencio.

En ocho meses aprendí
que la complicidad no se grita.
A veces se esconde
en un guiño,
en una frase tonta,
en esa certeza de que,
pase lo que pase,
vamos a terminar riéndonos juntos.`
  },
  {
    day: 14,
    type: "photo",
    title: "Desde arriba, tú",
    image: "assets/photos/08-beso-mirador.jpg",
    content: `La ciudad abajo, el cielo abierto… y tú robándome un beso en la mejilla como si fuera lo más natural del mundo.

Yo sonriendo, porque sí: es natural. Contigo estos gestos ya no sorprenden; consuelan.

En ese mirador entendí otra vez que me gusta coleccionar vistas… pero sobre todo coleccionarte a ti en cada una de ellas.`
  },
  {
    day: 15,
    type: "photo",
    title: "Comuna 13 y tu sonrisa",
    image: "assets/photos/09-comuna13.jpg",
    content: `Medellín se abre detrás de nosotros en techos de ladrillo y montañas, y yo aprovecho para besarte mientras tú le sonríes a la cámara.

Comuna 13. Un lugar con historia. Y nosotros, escribiendo la nuestra encima de ese paisaje.

Me encanta verte así: feliz, curiosa, abierta al mundo. Viajar contigo no es solo moverse de ciudad… es verte descubrir, y descubrirte un poco más en el proceso.`
  },
  {
    day: 16,
    type: "poem",
    title: "Quiero más capítulos",
    content: `Si nuestra historia fuera un libro,
todavía estaríamos
en las primeras páginas.
Y aun así,
ya hay escenas subrayadas,
fotos dobladas en las esquinas
y frases que me sé de memoria.

No quiero un final rápido.
Quiero más capítulos:
más viajes,
más noches largas,
más mañanas flojas,
más “¿y si nos vamos?”,
más “quédate un rato”.

Quiero seguir leyéndote.
Quiero que sigas leyéndome.
Sin prisa,
sin miedo,
con la misma gana
con la que empezamos
a escribirnos.`
  },
  {
    day: 17,
    type: "photo",
    title: "Sombreros y escenario",
    image: "assets/photos/10-concierto.jpg",
    content: `Sombrero blanco el tuyo, el mío de paja, el escenario lejos y nosotros cerca. Una lata en tu mano, tu cabeza apoyada en mí, y esa sonrisa de “esto sí vale la pena”.

Me gusta cómo te entregas a la noche cuando la música está buena. Cómo compartes el momento sin reservarte.

Esa foto huele a fiesta, a verano, a pareja que sabe disfrutar. Y yo, honestamente, no pediría otra compañía para ese ruido feliz.`
  },
  {
    day: 18,
    type: "photo",
    title: "Ver el mundo contigo",
    image: "assets/photos/11-montana.jpg",
    content: `Lo hermoso no es solo llegar a un lugar bonito. Es mirarlo a tu lado. Sentir que el mundo se abre distinto cuando vas conmigo, más cercano, más vivo, más nuestro.

Me gusta descubrir vistas nuevas… pero me gusta todavía más descubrirlas en tu compañía: tu cabeza cerca, tu sonrisa quieta, esa forma tuya de volver especial cualquier instante.

Contigo hasta el paisaje parece escucharnos.`
  },
  {
    day: 19,
    type: "poem",
    title: "Nueve meses",
    content: `Hoy cumplimos nueve meses.
No es una eternidad
y sin embargo
ya cabe tanta vida adentro.

Nueve meses de risas,
de miradores,
de viajes,
de bromas a destiempo
y de esa certeza suave
de elegirnos otra vez.

No celebro solo una fecha.
Celebro haberte encontrado
y haberme quedado.
Celebro lo que ya somos
y lo que todavía estamos aprendiendo
a ser juntos.

Gracias por estos nueve meses.
Por tu complicidad.
Por tu ternura.
Por dejarme construir contigo
una historia que se siente de verdad.

Que vengan muchos más…
con la misma gana
con la que empezamos.`
  },
  {
    day: 20,
    type: "photo",
    title: "Esa carita",
    image: "assets/photos/12-carita.jpg",
    content: `Me encanta esa versión tuya: espontánea, coqueta, sin filtro. La misma que me desarma en segundos y me recuerda por qué me río tanto contigo.

Es de esas caras que me sacan una sonrisa incluso días después, solo de recordarla. Como si llevaras siempre un interruptor secreto para volverme ligero.`
  },
  {
    day: 21,
    type: "photo",
    title: "En el camino",
    image: "assets/photos/13-auto.jpg",
    content: `No hace falta un gran escenario. A veces basta el asiento de atrás, la luz entrando por la ventana y tu cabeza cerca de la mía.

Esta foto es pequeña y enorme a la vez. Pequeña por el encuadre. Enorme porque captura eso que más me gusta de nosotros: la cercanía fácil, la calma de ir juntos a algún lado… o a ningún lado, da igual.

Contigo, el trayecto también es destino.`
  },
  {
    day: 22,
    type: "poem",
    title: "Nuestra primera Navidad",
    content: `Primera Navidad.
Suena simple
y sin embargo me tiembla un poco
de la emoción buena.

Porque no es solo una fecha.
Es el primer diciembre
en el que tus luces
se mezclan con las mías.
El primero en el que
el “Feliz Navidad”
me sabe distinto
si lo digo mirándote.

No te prometo un diciembre perfecto.
Te prometo uno honesto:
con ganas,
con detalle,
con esta idea terca
de quererte bien.

Que esta sea la primera
de muchas.
Y que cada una
nos encuentre un poco más juntos
que la anterior.`
  },
  {
    day: 23,
    type: "message",
    title: "Una pequeña pausa antes de Navidad",
    content: `Mañana es Nochebuena.

Hoy solo quiero pedirte una pausa. Como cuando uno deja el libro un segundo antes del capítulo bueno.

Piensa en estos días: en las fotos, en las palabras, en lo que ya abrimos y en lo que falta. Piensa en lo lejos que hemos llegado en solo ocho meses… y en lo cerca que nos sentimos.

Mañana no es solo una celebración grande. Es nuestra primera Nochebuena. Y yo quiero llegar a ese día sabiendo que lo construimos con calma, con cariño y con la misma complicidad de siempre.

Descansa el corazón un poquito.
Mañana lo abrimos de nuevo.`
  },
  {
    day: 24,
    type: "gift",
    title: "Nuestra primera Navidad",
    content: `Hoy celebramos algo que recordaré con mucho cariño: nuestra primera Navidad juntos. Si pudiera envolver un deseo y ponerlo debajo del árbol, sería tener muchas más noches como esta a tu lado. Gracias por hacer especial este diciembre.`,
    giftLabel: "Nuestra Nochebuena"
  },
  {
    day: 25,
    type: "poem",
    title: "Después de las luces",
    content: `Cuando se apaguen un poco
las luces de la víspera,
cuando el ruido grande
deje espacio al silencio,
quiero que quede esto:

nosotros.
La mesa compartida.
La mirada cómplice.
La certeza suave
de haber estrenado una Navidad
con las manos entrelazadas.

Después de las luces
sigue el amor cotidiano,
ese que no necesita
vestirse de fiesta
para ser verdadero.

Y yo elijo ese también.
Sobre todo ese.`
  },
  {
    day: 26,
    type: "photo",
    title: "Donde te he visto feliz",
    image: "assets/photos/14-restaurante.jpg",
    content: `Esta es una foto más reciente… y me gusta mucho por eso: porque no habla solo de lo que fuimos al principio, sino de lo que seguimos siendo ahora.

Es un restaurante donde ya te he visto muy feliz dos veces. Y créeme: hay pocos espectáculos mejores que ese. Verte cómoda, sonriente, disfrutando el momento, me confirma que elegí bien con quién sentarme a la mesa.

Que volvamos las veces que haga falta. Yo llego siempre con ganas de volver a encontrarte así.`
  },
  {
    day: 27,
    type: "poem",
    title: "Lo que ya somos",
    content: `Ya no hablo de un comienzo tímido.
Hablo de lo que ya somos:
una costumbre bonita,
una risa fácil,
una confianza que se nota
incluso en silencio.

Hay historias cortas
y otras que todavía
no terminamos de contar.
Hay miradores,
conciertos,
caras tontas,
silencios en el carro
y noches que se alargaron
porque no queríamos irnos.

Nueve meses después
sigo queriendo conocerte.
Sigo encontrando versiones nuevas de ti
y de mí
cuando estamos cerca.

No llevamos décadas…
pero sí llevamos verdad.
Y eso, para mí,
ya es muchísimo.`
  },
  {
    day: 28,
    type: "photo",
    title: "Paz de noche",
    image: "assets/photos/15-piscina.jpg",
    content: `Noche, sillas de piscina, tu signo de paz otra vez… y esa sonrisa entre cansada y feliz que me desarma.

Me gusta cómo en tus fotos siempre hay un gesto tuyo, algo que te delata: la mano, la mirada, la gana de jugarle al momento.

Esa noche se siente a descanso compartido. A “estamos bien”. Y créeme: esos “estamos bien” también son aventura.`
  },
  {
    day: 29,
    type: "photo",
    title: "Salida al mirador",
    image: "assets/photos/16-terraza.jpg",
    content: `No fue una cena. Fue una salida casual a un mirador… y aun así se siente importante.

Tú haciendo pucheros a la cámara, yo a tu lado, y esa complicidad de siempre como si no necesitáramos un plan grande para estar bien.

Me encantan estos planes sin etiqueta: salir, mirar, reírnos un rato y guardar el momento. Gracias por convertir hasta lo casual en algo que quiero recordar.`
  },
  {
    day: 30,
    type: "photo",
    title: "Hasta en el desorden",
    image: "assets/photos/17-taller.jpg",
    content: `No es un paisaje famoso ni una terraza con vista. Es un taller, un desorden, cables, telas… y tú besándome la sien como si el lugar perfecto fuera cualquiera, siempre que estemos juntos.

Esa es una de las cosas que más amo de nosotros: el cariño no espera el escenario ideal. Aparece. Así, de pronto.

Mañana cierra el año.
Hoy solo quiero mirar esta foto y sonreír: porque hasta en medio del caos, tú me encuentras.`
  },
  {
    day: 31,
    type: "finale",
    title: "Un año termina, nuestra historia continúa",
    image: "assets/photos/31-carta.jpg",
    giftLabel: "Tu carta final",
    content: `Amor:

Se acaba el año… y también se cierra este calendario que armé pensando en ti. Treinta y un días para decirte, de distintas formas, lo mismo: qué bonito ha sido encontrarte, y qué ganas tengo de seguir.

Estos nueve meses han sido viaje, risa, complicidad y un montón de momentos en los que te fui conociendo poquito a poquito. Desde aquella primera foto en Guatavita hasta los miradores, conciertos, mesas compartidas, fotos espontáneas y silencios que no necesitaban explicación. Cada salida contigo me dejó una versión nueva de lo que somos.

No te escribo esta carta para prometerte una relación perfecta. No existe. Te escribo para prometerte algo más honesto: ganas reales de construir. De cuidarnos. De molestarnos y reconciliarnos. De seguir descubriendo lugares… y de seguir descubriéndonos.

Gracias por tu confianza. Gracias por tu juego. Gracias por tu lado tierno y por ese humor que me desarma. Gracias por dejarme ser parte de tus días.

Que el año que empieza nos traiga más caminos, más noches largas, más planes improvisados y más razones para elegirnos. Yo llego a ese año con ilusión, con cariño y con la certeza suave de que todavía nos queda mucho por vivir juntos.

Esto no termina aquí... Es apenas nuestro primer diciembre de muchos. ❤️`
  }
];

const TYPE_META = {
  message: { label: "Mensaje", icon: "✉" },
  poem: { label: "Poema", icon: "❧" },
  photo: { label: "Foto", icon: "✧" },
  gift: { label: "Regalo", icon: "✦" },
  finale: { label: "Carta", icon: "♥" }
};
