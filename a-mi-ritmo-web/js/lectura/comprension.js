/* Lengua · Comprensión (C1–C7 de docs/secuencia-lectura.md): frase y dibujo, adivinanzas, textos propios con preguntas,
   ordenar pasos, tipos de texto y escuchar. Los textos son propios, del tipo que trabaja cada tema del libro. */
(function (MM) {
  'use strict';
  var L = MM.lec, A = MM.act;
  var EMOJI = {}; L.PALABRAS.forEach(function (w) { EMOJI[w.p] = w.e; });
  function opcion(ops, bien, extra) { ops = MM.shuffle(ops); return Object.assign({ tipo: 'opcion', opciones: ops, correcta: ops.indexOf(bien), leer: false }, extra || {}); }

  // ================================================================ Textos propios
  function Q(p, ok, mal) { return [p, ok, mal]; }
  var TEXTOS = [
    { n: 1, tipo: 'un cuento', titulo: 'Lola y la cometa',
      texto: 'Lola tiene una cometa roja. Un día de viento fue al parque con su abuelo. La cometa subió muy alto, hasta las nubes. De pronto, se enganchó en un árbol. El abuelo cogió una escalera y la bajó. Lola le dio un abrazo muy fuerte.',
      preguntas: [Q('¿De qué color es la cometa?', 'roja', ['azul', 'verde']), Q('¿Con quién fue Lola al parque?', 'con su abuelo', ['con su madre', 'con una amiga']),
        Q('¿Dónde se enganchó la cometa?', 'en un árbol', ['en una farola', 'en una nube']), Q('¿Cómo bajó el abuelo la cometa?', 'con una escalera', ['saltando', 'con un palo'])],
      pasos: ['Lola fue al parque con su abuelo.', 'La cometa subió muy alto.', 'La cometa se enganchó en un árbol.', 'El abuelo la bajó con una escalera.'] },
    { n: 1, tipo: 'un poema', titulo: 'Nana de la luna',
      texto: 'La luna se asoma / detrás de la loma, / con su cara redonda / de plata y de aroma. // Duerme, gatito, / duerme, chiquito, / que la luna te cuida / hasta el amanecer, bonito.',
      preguntas: [Q('¿Qué se asoma detrás de la loma?', 'la luna', ['el sol', 'un gato']), Q('¿A quién le dicen que duerma?', 'a un gatito', ['a la luna', 'a un perro']),
        Q('¿Con qué palabra rima «loma»?', 'asoma', ['luna', 'cara']), Q('¿Cómo es la cara de la luna?', 'redonda', ['cuadrada', 'pequeña'])] },
    { n: 1, tipo: 'una receta', titulo: 'Batido de plátano',
      texto: 'Ingredientes: un plátano, un vaso de leche y una cucharada de miel. Preparación: pela el plátano y córtalo en trozos. Échalos en la batidora. Añade la leche y la miel. Bate todo hasta que quede cremoso y sírvelo en un vaso.',
      preguntas: [Q('¿Qué hay que hacer primero?', 'pelar el plátano', ['batir', 'servir el batido']), Q('¿Cuántos ingredientes lleva?', 'tres', ['dos', 'cinco']),
        Q('¿Dónde se sirve el batido?', 'en un vaso', ['en un plato', 'en la batidora'])],
      pasos: ['Pela el plátano y córtalo en trozos.', 'Echa los trozos en la batidora.', 'Añade la leche y la miel.', 'Bate todo y sírvelo en un vaso.'] },
    { n: 2, tipo: 'una noticia', titulo: 'Un erizo visita el colegio',
      texto: 'VALLADOLID. Ayer por la mañana, los alumnos de 3º del colegio Río Duero encontraron un erizo en el patio. Estaba escondido debajo de un banco. La conserje llamó a un centro de animales, que vino a recogerlo. Los veterinarios dicen que el erizo está sano y que lo soltarán en el campo la semana que viene.',
      preguntas: [Q('¿Dónde encontraron el erizo?', 'debajo de un banco del patio', ['en la clase de 3º', 'en el comedor']), Q('¿Quién llamó al centro de animales?', 'la conserje', ['la directora', 'un alumno']),
        Q('¿Qué harán con el erizo?', 'soltarlo en el campo', ['dejarlo en el colegio', 'llevarlo a un zoo']), Q('¿Cuándo lo encontraron?', 'ayer por la mañana', ['la semana que viene', 'por la noche'])] },
    { n: 2, tipo: 'una fábula', titulo: 'El ratón que no quería compartir',
      texto: 'Un ratón encontró un trozo de queso enorme. Sus amigos le pidieron un poco, pero él dijo que no. Se lo comió todo él solo y le dolió muchísimo la tripa. Esa noche, sus amigos le llevaron una manta y una infusión. El ratón, avergonzado, les prometió que la próxima vez compartiría. Moraleja: compartir nos hace más felices que guardarlo todo para nosotros.',
      preguntas: [Q('¿Qué encontró el ratón?', 'un trozo de queso', ['una manta', 'una galleta']), Q('¿Por qué le dolió la tripa?', 'porque se comió todo el queso', ['porque tenía frío', 'porque estaba triste']),
        Q('¿Qué enseña la fábula?', 'que compartir nos hace más felices', ['que hay que comer mucho queso', 'que los ratones no tienen amigos']),
        Q('¿Cómo se portaron sus amigos?', 'lo cuidaron aunque no compartió', ['se enfadaron y se fueron', 'se comieron su queso'])],
      pasos: ['El ratón encontró un trozo de queso.', 'No quiso compartirlo con sus amigos.', 'Le dolió la tripa por comer tanto.', 'Sus amigos lo cuidaron y él prometió compartir.'] },
    { n: 2, tipo: 'una carta', titulo: 'Carta a la abuela',
      texto: 'Querida abuela: ¿qué tal estás? Te escribo para contarte que ya sé montar en bici sin ruedines. Me caí dos veces, pero papá me animó y al final lo conseguí. Cuando vengas en verano, iremos juntos al parque y te lo enseñaré. Un abrazo muy fuerte. Tu nieto, Hugo.',
      preguntas: [Q('¿Quién escribe la carta?', 'Hugo', ['la abuela', 'su padre']), Q('¿Qué ha aprendido Hugo?', 'a montar en bici sin ruedines', ['a nadar', 'a patinar']),
        Q('¿Cuándo verá a su abuela?', 'en verano', ['en invierno', 'mañana']), Q('¿Cuántas veces se cayó?', 'dos', ['ninguna', 'cinco'])] },
    { n: 2, tipo: 'unas instrucciones', titulo: 'Cómo plantar una semilla',
      texto: 'Necesitas una maceta, tierra, una semilla y agua. Primero, llena la maceta con tierra. Después, haz un agujero pequeño con el dedo. Mete la semilla y tápala con tierra. Riega un poco y pon la maceta en un sitio con luz.',
      preguntas: [Q('¿Qué se hace con el dedo?', 'un agujero pequeño', ['regar', 'llenar la maceta']), Q('¿Dónde hay que poner la maceta?', 'en un sitio con luz', ['a oscuras', 'en la nevera'])],
      pasos: ['Llena la maceta con tierra.', 'Haz un agujero pequeño con el dedo.', 'Mete la semilla y tápala con tierra.', 'Riega un poco y ponla en un sitio con luz.'] },
    { n: 2, tipo: 'una descripción', titulo: 'Mi perro Tom',
      texto: 'Mi perro Tom es pequeño y peludo. Tiene las orejas largas y caídas, y una mancha blanca en la nariz. Es muy juguetón: le encanta perseguir pelotas y mover la cola cuando llego a casa. Lo que menos le gusta es bañarse.',
      preguntas: [Q('¿Cómo tiene las orejas?', 'largas y caídas', ['cortas', 'de punta']), Q('¿Dónde tiene la mancha blanca?', 'en la nariz', ['en la cola', 'en una pata']),
        Q('¿Qué es lo que menos le gusta?', 'bañarse', ['jugar con pelotas', 'que llegue a casa']), Q('¿Cómo es Tom?', 'pequeño y peludo', ['grande y sin pelo', 'tranquilo y serio'])] },
    { n: 2, tipo: 'un anuncio', titulo: 'Mercadillo solidario',
      texto: '¡GRAN MERCADILLO SOLIDARIO! Sábado 14 de mayo, de 10:00 a 14:00, en el patio del colegio. Juguetes, libros y ropa a 1 €. Todo lo que se recaude será para el comedor social del barrio. ¡Te esperamos!',
      preguntas: [Q('¿Qué día es el mercadillo?', 'el sábado 14 de mayo', ['el domingo', 'el lunes 14 de mayo']), Q('¿Cuánto cuesta cada cosa?', '1 €', ['10 €', 'nada']),
        Q('¿Para qué es el dinero?', 'para el comedor social del barrio', ['para comprar juguetes', 'para el colegio'])] },
    { n: 3, tipo: 'un texto expositivo', titulo: 'Las abejas',
      texto: 'Las abejas viven en colmenas, donde trabajan en equipo. Cada colmena tiene una reina, que pone los huevos, y miles de obreras. Las obreras salen a buscar el néctar de las flores y con él fabrican la miel. Al ir de flor en flor, también llevan el polen de unas plantas a otras, y así ayudan a que nazcan frutos. Por eso las abejas son tan importantes para la naturaleza.',
      preguntas: [Q('¿Quién pone los huevos?', 'la reina', ['las obreras', 'las flores']), Q('¿Con qué fabrican la miel?', 'con el néctar de las flores', ['con el polen', 'con agua']),
        Q('¿Por qué son tan importantes las abejas?', 'porque ayudan a que nazcan frutos', ['porque pican', 'porque viven en colmenas']),
        Q('¿Cuál es la idea principal del texto?', 'Las abejas trabajan en equipo y son importantes para la naturaleza.', ['Las abejas pican a las personas.', 'A las abejas les gusta el sol.'])] },
    { n: 3, tipo: 'un texto teatral', titulo: 'El despiste del pirata',
      texto: 'PERSONAJES: el pirata Barbarroja y el loro Pepe. (En la cubierta del barco. Es de noche.) BARBARROJA: —¡Pepe! ¿Has visto mi mapa del tesoro? PEPE: —Lo tienes en el bolsillo, capitán. BARBARROJA: (Se toca el bolsillo y sonríe.) —¡Ay, qué despiste el mío!',
      preguntas: [Q('¿Dónde ocurre la escena?', 'en la cubierta de un barco', ['en una isla', 'en una cueva']), Q('¿Qué buscaba el pirata?', 'su mapa del tesoro', ['su loro', 'un cofre']),
        Q('¿Dónde estaba el mapa?', 'en su bolsillo', ['en el mar', 'en el camarote']), Q('¿Para qué sirve lo que va entre paréntesis?', 'para explicar dónde están y qué hacen (acotaciones)', ['para decir lo que piensa el loro', 'para poner el título'])] },
    { n: 3, tipo: 'una noticia', titulo: 'Récord de lectura en la biblioteca',
      texto: 'SEGOVIA. La biblioteca municipal ha prestado este año más de 20.000 libros, la cifra más alta de su historia. Según su directora, el éxito se debe al club de lectura infantil, que se reúne todos los martes. «Los niños vienen, eligen un libro y luego lo comentan juntos», explica. El próximo curso, la biblioteca abrirá también los sábados por la mañana.',
      preguntas: [Q('¿Por qué es una noticia?', 'porque cuenta algo que ha pasado de verdad', ['porque tiene rimas', 'porque da instrucciones']),
        Q('¿A qué se debe el éxito, según la directora?', 'al club de lectura infantil', ['a que los libros son nuevos', 'a que abre los sábados']),
        Q('¿Qué cambiará el próximo curso?', 'abrirá también los sábados', ['cerrará los martes', 'dejará de prestar libros']),
        Q('¿Cuál sería otro buen titular?', 'Los niños hacen crecer la biblioteca', ['Segovia tiene un acueducto', 'Los martes llueve en Segovia'])] }
  ];
  var TIPOS = ['un cuento', 'un poema', 'una receta', 'una noticia', 'una fábula', 'una carta', 'unas instrucciones', 'una descripción', 'un anuncio', 'un texto expositivo', 'un texto teatral'];
  function cajaTexto(t, oculto) {
    var parrafos = t.texto.split(' // ').map(function (p) { return MM.el('p', { text: p.replace(/ \/ /g, '\n') }); });
    var caja = MM.el('div', { class: 'texto-lectura' + (oculto ? ' oculto' : '') }, [MM.el('h3', { text: t.titulo })].concat(parrafos));
    return caja;
  }

  MM.registrar({
    id: 'lec-textos', bloque: 'comprension', titulo: 'Leer y comprender textos',
    temas: [{ c: 1, t: 1 }, { c: 1, t: 2 }, { c: 1, t: 4 }, { c: 1, t: 6 }, { c: 1, t: 12 }, { c: 2, t: 2 }, { c: 2, t: 3 }, { c: 2, t: 5 }, { c: 2, t: 7 }, { c: 2, t: 9 }, { c: 2, t: 11 },
      { c: 3, t: 1 }, { c: 3, t: 3 }, { c: 3, t: 5 }, { c: 3, t: 8 }, { c: 3, t: 10 }, { c: 3, t: 12 }, { c: 4, t: 3 }, { c: 4, t: 6 }, { c: 4, t: 10 }, { c: 4, t: 12 },
      { c: 5, t: 2 }, { c: 5, t: 3 }, { c: 5, t: 8 }, { c: 5, t: 10 }, { c: 5, t: 12 }, { c: 6, t: 1 }, { c: 6, t: 8 }, { c: 6, t: 11 }, { c: 6, t: 12 }],
    niveles: [
      { curso: 1, desc: 'Escucha el texto y contesta' },
      { curso: 2, desc: 'Lee un texto corto y contesta' },
      { curso: 3, desc: 'Textos más largos: noticia, fábula, carta…' },
      { curso: 3, desc: 'Ordena lo que pasa o los pasos' },
      { curso: 3, desc: '¿Qué tipo de texto es?' },
      { curso: 5, desc: 'Idea principal y preguntas para pensar' }
    ],
    pista: function (nivel) {
      return ['', 'Escucha con atención. Puedes volver a escucharlo todas las veces que quieras.', 'Vuelve a leer el texto y busca la parte que habla de lo que te preguntan.',
        'Busca en el texto las palabras de la pregunta: la respuesta suele estar cerca.', 'Piensa qué pasa primero, qué pasa después y cómo acaba. En las recetas, sigue el orden de los pasos.',
        'Fíjate en cómo está escrito: ¿cuenta una historia, da instrucciones, tiene versos, cuenta algo que ha pasado de verdad, es una carta?',
        'La idea principal es lo más importante del texto: lo que dirías si tuvieras que resumirlo en una frase.'][nivel];
    },
    generar: function (nivel, ctx) {
      var t, q;
      if (nivel === 4) {
        t = MM.pick(TEXTOS.filter(function (x) { return x.pasos; }));
        return { enunciado: 'Lee «' + t.titulo + '» y ordena lo que pasa.', leer: 'Lee el texto y ordena lo que pasa.',
          escena: A.escena(function () { return cajaTexto(t); }), respuesta: L.ordenar(t.pasos, [], { vertical: true }), explicacion: 'El orden es: ' + t.pasos.join(' → ') };
      }
      if (nivel === 5) {
        t = MM.pick(TEXTOS); var ops = [t.tipo].concat(MM.shuffle(TIPOS.filter(function (x) { return x !== t.tipo; })).slice(0, ctx.apoyo ? 1 : 3));
        return { enunciado: '¿Qué tipo de texto es?', escena: A.escena(function () { return cajaTexto(t); }), respuesta: opcion(ops, t.tipo), explicacion: '«' + t.titulo + '» es ' + t.tipo + '.' };
      }
      var dif = nivel <= 2 ? 1 : nivel === 3 ? 2 : 3;
      t = MM.pick(TEXTOS.filter(function (x) { return x.n === dif; }));
      q = nivel === 6 ? t.preguntas[t.preguntas.length - 1] : MM.pick(t.preguntas);
      var escuchar = nivel === 1;
      var lectura = t.texto.replace(/ \/\/ /g, '. ').replace(/ \/ /g, ', ');
      return {
        enunciado: (escuchar ? 'Escucha «' + t.titulo + '». ' : 'Lee «' + t.titulo + '». ') + q[0],
        leer: escuchar ? t.titulo + '. ' + lectura + ' Pregunta: ' + q[0] : q[0],
        escena: function (cont, modo) {
          if (escuchar && modo !== 'print') cont.appendChild(MM.el('button', { type: 'button', class: 'btn btn-borde btn-oir', text: '🔊 Escuchar el texto otra vez', onclick: function () { MM.voz.decir(t.titulo + '. ' + lectura, true); } }));
          cont.appendChild(cajaTexto(t, escuchar && !ctx.apoyo && modo !== 'print'));
        },
        respuesta: opcion([q[1]].concat(q[2].slice(0, ctx.apoyo ? 1 : 2)), q[1]),
        explicacion: 'La respuesta es: ' + q[1] + '.'
      };
    }
  });

  // ================================================================ Frase y dibujo; adivinanzas
  var COSAS = [['manzana', 'manzanas'], ['pera', 'peras'], ['plátano', 'plátanos'], ['fresa', 'fresas'], ['gato', 'gatos'], ['perro', 'perros'], ['pato', 'patos'], ['globo', 'globos'], ['estrella', 'estrellas'], ['pelota', 'pelotas']];
  var NUM = ['ningún', 'un', 'dos', 'tres', 'cuatro', 'cinco'];
  function grupo(c, k) { return Array(k + 1).join(EMOJI[c[0]]); }
  function escribir(c, k) { return k === 1 ? (/a$/.test(c[0]) ? 'una ' : 'un ') + c[0] : NUM[k] + ' ' + c[1]; }
  var ADIVINANZAS = [['Tengo ocho brazos y vivo en el mar.', 'pulpo'], ['Soy amarillo y largo, y me pelas para comerme.', 'plátano'], ['Tengo trompa y unas orejas enormes.', 'elefante'],
    ['Vuelo de noche y duermo boca abajo.', 'murciélago'], ['Llevo mi casa a cuestas y dejo un rastro brillante.', 'caracol'], ['Doy leche y digo «muuu».', 'vaca'],
    ['Tengo el cuello muy, muy largo.', 'jirafa'], ['Salto mucho y llevo a mi cría en una bolsa.', 'canguro'], ['Tengo agujas pero no sé coser: doy la hora.', 'reloj'],
    ['Me usas para cortar papel.', 'tijeras'], ['Soy blanca, fría y caigo del cielo en invierno.', 'nieve'], ['Alumbro de noche y a veces estoy redonda.', 'luna'],
    ['Tengo teclas blancas y negras y hago música.', 'piano'], ['Tengo dos ruedas y pedales.', 'bicicleta'], ['Hago miel y vivo en una colmena.', 'abeja'], ['Me pones en la cabeza cuando hace frío.', 'gorro']];
  MM.registrar({
    id: 'lec-frase-dibujo', bloque: 'comprension', titulo: 'Frase y dibujo; adivinanzas',
    temas: [{ c: 1, t: 1 }, { c: 1, t: 3 }, { c: 1, t: 9 }, { c: 2, t: 1 }, { c: 3, t: 1 }],
    niveles: [
      { curso: 0, desc: 'Lee y elige el dibujo (una cosa)' },
      { curso: 1, desc: 'Lee y elige el dibujo (dos cosas)' },
      { curso: 2, desc: 'Más que, menos que, ninguno' },
      { curso: 2, desc: 'Adivinanzas' }
    ],
    pista: function (nivel) { return nivel === 4 ? 'Lee cada pista y piensa en qué cosa cumple todas.' : 'Lee la frase despacio: fíjate en el número y en las cosas que dice.'; },
    generar: function (nivel, ctx) {
      var n = ctx.apoyo ? 2 : 3, cs = MM.shuffle(COSAS), a = cs[0], b = cs[1], k1, k2, buena, malas, txt;
      if (nivel === 4) {
        var adv = MM.pick(ADIVINANZAS), lista = MM.shuffle([adv[1]].concat(MM.shuffle(ADIVINANZAS.map(function (x) { return x[1]; }).filter(function (x) { return x !== adv[1]; })).slice(0, n - 1)));
        return { enunciado: 'Adivina, adivinanza: ' + adv[0], respuesta: { tipo: 'opcion', opciones: lista.map(function (p) { return MM.el('span', { class: 'opcion-lec' }, [MM.el('span', { class: 'tarjeta-emoji', text: EMOJI[p] }), MM.el('span', { text: p })]); }), correcta: lista.indexOf(adv[1]), texto: adv[1] },
          explicacion: 'La respuesta es: ' + adv[1] + '.' };
      }
      if (nivel === 1) { k1 = MM.rand(1, 4); txt = 'Hay ' + escribir(a, k1) + '.'; buena = grupo(a, k1); malas = [grupo(a, k1 === 1 ? 2 : k1 - 1), grupo(b, k1), grupo(a, Math.min(5, k1 + 1))]; }
      else if (nivel === 2) { k1 = MM.rand(1, 3); k2 = MM.rand(1, 3); txt = 'Hay ' + escribir(a, k1) + ' y ' + escribir(b, k2) + '.'; buena = grupo(a, k1) + ' ' + grupo(b, k2); malas = [grupo(a, k2) + ' ' + grupo(b, k1), grupo(a, k1) + ' ' + grupo(b, k2 + 1), grupo(a, k1 + 1) + ' ' + grupo(b, k2)]; }
      else {
        var tipo = MM.rand(1, 3);
        if (tipo === 1) { k1 = MM.rand(2, 4); k2 = MM.rand(1, k1 - 1); txt = 'Hay más ' + a[1] + ' que ' + b[1] + '.'; buena = grupo(a, k1) + ' ' + grupo(b, k2); malas = [grupo(a, k2) + ' ' + grupo(b, k1), grupo(a, k1) + ' ' + grupo(b, k1)]; }
        else if (tipo === 2) { k1 = MM.rand(1, 3); k2 = MM.rand(k1 + 1, 4); txt = 'Hay menos ' + a[1] + ' que ' + b[1] + '.'; buena = grupo(a, k1) + ' ' + grupo(b, k2); malas = [grupo(a, k2) + ' ' + grupo(b, k1), grupo(a, k2) + ' ' + grupo(b, k2)]; }
        else { k1 = MM.rand(2, 4); txt = 'Hay ' + escribir(a, k1) + ' y no hay ' + (/a$/.test(b[0]) ? 'ninguna ' : 'ningún ') + b[0] + '.'; buena = grupo(a, k1); malas = [grupo(a, k1) + ' ' + grupo(b, 1), grupo(b, k1)]; }
      }
      var ops = [buena].concat(malas.filter(function (x, i, arr) { return x !== buena && arr.indexOf(x) === i; }).slice(0, n - 1));
      return { enunciado: 'Lee y elige el dibujo: «' + txt + '»', leer: 'Lee y elige el dibujo. ' + txt,
        respuesta: opcion(ops.map(function (s) { return s; }), buena, { grandes: true }), explicacion: txt };
    }
  });
})(window.MM);
