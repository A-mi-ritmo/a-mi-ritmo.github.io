/* Lengua · Puntuación: elegir la frase bien escrita entre versiones con errores típicos.
   Libro: 1º temas 5, 7, 8, 11, 12; 2º temas 1, 3, 10; 3º temas 2–4; 4º temas 4–6; 5º temas 4–6; 6º temas 5–8. */
(function (MM) {
  'use strict';
  var A = MM.act;

  // Nivel 1: ¿? y ¡! (los errores se generan solos: falta el signo de apertura o el de cierre es otro).
  var PREG_EXCL = ['¿Cómo te llamas?', '¿Dónde vives?', '¿Cuántos años tienes?', '¿Quieres jugar conmigo?', '¿A qué hora sale el tren?', '¿Has visto mi lápiz?',
    '¿Por qué llora el bebé?', '¿Qué hay de merienda?', '¡Qué frío hace!', '¡Cuidado con el perro!', '¡Qué bien lo hemos pasado!', '¡Feliz cumpleaños!',
    '¡Hemos ganado el partido!', '¡Qué susto me has dado!', '¡Corre, que llegamos tarde!', '¡Bienvenidos a clase!'];
  function erroresSignos(f) {
    var abre = f[0], cierra = f[f.length - 1], cuerpo = f.slice(1, -1), otro = cierra === '?' ? '!' : '?';
    return [cuerpo + cierra, abre + cuerpo + '.', abre + cuerpo + otro];
  }
  function F(n, ok, mal) { return { n: n, ok: ok, mal: mal }; }
  var FRASES = [
    // 2. Mayúsculas
    F(2, 'Mi amiga Lucía vive en Burgos.', ['mi amiga Lucía vive en Burgos.', 'Mi amiga lucía vive en burgos.']),
    F(2, 'Los sábados voy al parque con Pablo.', ['Los sábados voy al parque con pablo.', 'los sábados voy al Parque con Pablo.']),
    F(2, 'El río Ebro pasa por Zaragoza.', ['El río ebro pasa por zaragoza.', 'el Río Ebro pasa por Zaragoza.']),
    F(2, 'Hoy es lunes. Mañana iremos al museo.', ['Hoy es lunes. mañana iremos al museo.', 'Hoy es Lunes. Mañana iremos al Museo.']),
    F(2, 'En verano viajamos a Galicia.', ['En Verano viajamos a galicia.', 'en verano viajamos a Galicia.']),
    F(2, 'Mi perro se llama Toby.', ['Mi perro se llama toby.', 'mi Perro se llama Toby.']),
    F(2, 'Ana y Leo juegan al fútbol. Después meriendan.', ['Ana y leo juegan al fútbol. después meriendan.', 'ana y Leo juegan al Fútbol. Después meriendan.']),
    F(2, 'Mi cumpleaños es en marzo.', ['Mi cumpleaños es en Marzo.', 'mi cumpleaños es en marzo.']),
    F(2, 'Vivo en Valladolid, cerca del río Pisuerga.', ['Vivo en valladolid, cerca del río pisuerga.', 'vivo en Valladolid, cerca del Río Pisuerga.']),
    // 3. La coma
    F(3, 'Compré manzanas, peras, uvas y fresas.', ['Compré manzanas peras uvas y fresas.', 'Compré manzanas, peras, uvas, y fresas.']),
    F(3, 'En mi mochila llevo libros, lápices, una goma y el estuche.', ['En mi mochila llevo libros lápices una goma y el estuche.', 'En mi mochila, llevo libros, lápices una goma y el estuche.']),
    F(3, 'Me gustan los perros, los gatos y los conejos.', ['Me gustan los perros los gatos y los conejos.', 'Me gustan los perros, los gatos, y los conejos.']),
    F(3, 'Marta, ven aquí, por favor.', ['Marta ven aquí por favor.', 'Marta ven, aquí por favor.']),
    F(3, 'Hugo, Sara y Omar ganaron el concurso.', ['Hugo Sara y Omar ganaron el concurso.', 'Hugo, Sara, y Omar, ganaron el concurso.']),
    F(3, 'Para la tarta necesitas harina, huevos, azúcar y leche.', ['Para la tarta necesitas harina huevos azúcar y leche.', 'Para la tarta, necesitas, harina, huevos, azúcar y leche.']),
    F(3, 'Papá, ¿me ayudas con los deberes?', ['Papá ¿me ayudas con los deberes?', 'Papá, ¿me ayudas, con los deberes?']),
    // 4. Dos puntos
    F(4, 'En el zoo vimos tres animales: un león, una jirafa y un oso.', ['En el zoo vimos tres animales, un león, una jirafa y un oso.', 'En el zoo vimos: tres animales un león, una jirafa y un oso.']),
    F(4, 'Querida abuela: te echo mucho de menos.', ['Querida abuela, te echo mucho de menos.', 'Querida: abuela te echo mucho de menos.']),
    F(4, 'Mi madre me dijo: «Recoge tu cuarto».', ['Mi madre me dijo, «Recoge tu cuarto».', 'Mi madre me dijo «recoge: tu cuarto».']),
    F(4, 'Necesito estas cosas: papel, tijeras y pegamento.', ['Necesito estas cosas, papel, tijeras y pegamento.', 'Necesito: estas cosas papel, tijeras y pegamento.']),
    F(4, 'Las estaciones son cuatro: primavera, verano, otoño e invierno.', ['Las estaciones son cuatro, primavera, verano, otoño e invierno.', 'Las estaciones son: cuatro primavera, verano, otoño e invierno.']),
    F(4, 'Estimado señor: le escribo para pedirle información.', ['Estimado señor, le escribo para pedirle información.', 'Estimado: señor le escribo para pedirle información.']),
    // 5. Punto y coma, puntos suspensivos y comillas
    F(5, 'Mi padre trabaja en un hospital; mi madre, en una escuela.', ['Mi padre trabaja en un hospital, mi madre, en una escuela.', 'Mi padre trabaja; en un hospital mi madre, en una escuela.']),
    F(5, 'Ana llevó una maleta roja; Luis, una mochila; y Eva, una bolsa.', ['Ana llevó una maleta roja, Luis, una mochila, y Eva, una bolsa.', 'Ana llevó; una maleta roja Luis, una mochila y Eva, una bolsa.']),
    F(5, 'Más vale tarde que…', ['Más vale tarde que.', 'Más vale tarde que…!']),
    F(5, 'Érase una vez…', ['Érase una vez.', '¿Érase una vez…']),
    F(5, 'La profesora dijo: «Mañana hay excursión».', ['La profesora dijo: Mañana hay excursión.', '«La profesora dijo»: mañana hay excursión.']),
    F(5, 'Mi hermano dice que las acelgas son «comida de dinosaurios».', ['Mi hermano dice que las acelgas son comida de «dinosaurios».', 'Mi hermano «dice» que las acelgas son comida de dinosaurios.']),
    F(5, 'Estaba tan nervioso que… no supe qué decir.', ['Estaba tan nervioso que. No supe qué decir.', 'Estaba tan nervioso que… ¿no supe qué decir.']),
    // 6. Raya y paréntesis
    F(6, '—¿Vienes al parque? —preguntó Leo.', ['¿Vienes al parque? preguntó Leo.', '-¿Vienes al parque?- preguntó Leo.']),
    F(6, '—Hola, ¿qué tal? —dijo Marta.', ['Hola, ¿qué tal? dijo Marta.', '—Hola, ¿qué tal? dijo —Marta.']),
    F(6, '—Tengo hambre —dijo el lobo—. ¿Hay algo de cenar?', ['Tengo hambre dijo el lobo. ¿Hay algo de cenar?', '—Tengo hambre —dijo el lobo. ¿Hay algo de cenar?—']),
    F(6, 'La ballena azul (el animal más grande del mundo) vive en el océano.', ['La ballena azul el animal más grande del mundo vive en el océano.', 'La ballena azul (el animal más grande del mundo vive en el océano).']),
    F(6, 'Madrid (España) es una ciudad muy grande.', ['Madrid España es una ciudad muy grande.', 'Madrid (España es una ciudad muy grande).']),
    F(6, 'Lucía (mi prima) viene a cenar esta noche.', ['Lucía mi prima viene a cenar esta noche.', '(Lucía mi prima) viene a cenar esta noche.'])
  ];
  var REGLAS = {
    1: 'En castellano, las preguntas y las exclamaciones llevan signo al principio y al final: ¿…? ¡…!',
    2: 'Mayúscula al empezar a escribir, después de punto y en los nombres propios (personas, ciudades, ríos). Los días de la semana y los meses van en minúscula.',
    3: 'En una enumeración se pone coma entre los elementos, pero no delante de la «y» final. También se pone coma al nombrar a la persona a la que hablamos.',
    4: 'Dos puntos: antes de una enumeración que se anuncia, antes de copiar lo que dice alguien y después del saludo de una carta.',
    5: 'Punto y coma: para separar partes largas que ya llevan comas. Puntos suspensivos: algo queda sin terminar o en suspenso. Comillas: para copiar lo que alguien dice o destacar una expresión.',
    6: 'Raya (—): marca lo que dicen los personajes en un diálogo y lo que añade el narrador. Paréntesis: para añadir una aclaración.'
  };

  MM.registrar({
    id: 'lec-puntuacion', bloque: 'puntuacion', titulo: 'Signos de puntuación y mayúsculas',
    temas: [{ c: 1, t: 5 }, { c: 1, t: 7 }, { c: 1, t: 8 }, { c: 1, t: 11 }, { c: 1, t: 12 }, { c: 2, t: 1 }, { c: 2, t: 3 }, { c: 2, t: 10 },
      { c: 3, t: 2 }, { c: 3, t: 3 }, { c: 3, t: 4 }, { c: 4, t: 4 }, { c: 4, t: 5 }, { c: 4, t: 6 }, { c: 5, t: 4 }, { c: 5, t: 5 }, { c: 5, t: 6 },
      { c: 6, t: 5 }, { c: 6, t: 6 }, { c: 6, t: 7 }, { c: 6, t: 8 }],
    niveles: [
      { curso: 1, desc: 'Preguntas y exclamaciones: ¿? ¡!' },
      { curso: 1, desc: 'Las mayúsculas' },
      { curso: 2, desc: 'La coma' },
      { curso: 3, desc: 'Los dos puntos' },
      { curso: 4, desc: 'Punto y coma, puntos suspensivos y comillas' },
      { curso: 4, desc: 'La raya en los diálogos y el paréntesis' }
    ],
    pista: function (nivel) { return REGLAS[nivel]; },
    generar: function (nivel, ctx) {
      var ok, mal;
      if (nivel === 1) { ok = MM.pick(PREG_EXCL); mal = erroresSignos(ok); }
      else { var f = MM.pick(FRASES.filter(function (x) { return x.n === nivel; })); ok = f.ok; mal = f.mal; }
      var ops = MM.shuffle([ok].concat(MM.shuffle(mal).slice(0, ctx.apoyo ? 1 : 2)));
      return {
        enunciado: '¿Cuál está bien escrita?',
        leer: '¿Cuál está bien escrita? Fíjate en los signos y en las mayúsculas.',
        respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(ok), leer: false, tipoError: 'ortografia', columnas: 1, texto: ok },
        explicacion: REGLAS[nivel]
      };
    }
  });
})(window.MM);
