/* Temas del libro de Lengua (índices de docs/fuentes). Sirven para «Empezar desde el tema N»:
   cada habilidad de lectura dice en qué curso y tema aparece (hab.temas = [{c: curso, t: tema}]). */
(function (MM) {
  'use strict';
  MM.TEMAS_LENGUA = {
    1: ['¡Comenzamos con orden!', '¿Qué te hace feliz?', 'Un, dos, tres… me cuido otra vez', '¡Lanzamos ideas al aire!',
        'Los quiero y los cuido', 'Nos importa la naturaleza', 'Vamos de excursión', 'Cada gota cuenta',
        'Reducir, reciclar y reutilizar', 'Investigamos con energía', '¡Salimos a escena!', '¡Por un océano limpio!'],
    2: ['¿Cuál es tu sueño?', 'Nuestros derechos', '¡Barreras fuera!', 'Yo quiero ser…',
        '¡SOS, salvemos el mar!', 'Respetamos la naturaleza', 'De ruta por el bosque', 'Si lo cuido, yo me cuido',
        'Mensajes a favor del planeta', '¡Cómo hemos avanzado!', '¡Lo que importa es la salud!', '¡Nos encanta aprender!'],
    3: ['Te voy a ayudar', 'Yo quiero colaborar', 'Quiero aprender', 'Te voy a hacer reír',
        'Tenemos las mismas oportunidades', '¡Cuidemos del planeta!', 'Freno el cambio climático', 'Vamos a ser un equipo',
        'Conservo los recursos', 'Salvemos el mar', 'Soñamos el futuro', 'Buscamos nuevos caminos'],
    4: ['Respeto mi planeta', '¿Elegimos reutilizar?', '¿Disfrutamos de la vida silvestre?', 'Me gusta leer',
        'Expreso mis emociones', 'Inventamos maravillas', 'Protegemos el mar', 'Defendemos la igualdad',
        'Usamos energías renovables', 'Aprendo a estudiar', 'Sabemos convivir', 'Valoramos las tradiciones'],
    5: ['Escucho al árbol', 'Vivo la cultura', '¡Quiero ayudar!', 'Me gusta aprender',
        'Por el agua, nos mojamos', 'Caminamos hacia la igualdad', 'Comunidades con futuro', 'Actúo por el planeta',
        'Cuido mi salud', 'Apoyo la ciencia', 'Visita al punto limpio', 'Construimos la paz'],
    6: ['Todas las miradas, todas las voces', '¿Hacemos las maletas?', '¡Que suene la música!', 'Y tú, ¿qué quieres ser?',
        '¡Hagamos magia!', 'Me siento bien', 'Acción por el clima', 'Construimos un equipo',
        'Cuidemos la vida en el planeta', 'Me comprometo con la igualdad', 'Descubrimos el gran azul', 'Final de etapa']
  };

  /** ¿Puede salir esta habilidad si la clase va por el tema `tema` del curso `curso`?
      tema 0 = desde el principio (todo vale). Las habilidades sin temas (p. ej. conciencia fonológica) salen siempre. */
  MM.habEnTema = function (hab, curso, tema) {
    if (!tema || !hab.temas || !hab.temas.length) return true;
    return hab.temas.some(function (x) { return x.c < curso || (x.c === curso && x.t <= tema); });
  };
  /** ¿Es una habilidad del tema actual (para darle prioridad en la sesión)? */
  MM.habDelTema = function (hab, curso, tema) {
    return !!tema && !!hab.temas && hab.temas.some(function (x) { return x.c === curso && x.t === tema; });
  };
})(window.MM);
