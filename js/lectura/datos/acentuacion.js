/* Datos de acentuación (sílaba tónica, tildes, diptongo e hiato, compuestas y -mente).
   El código está en js/lectura/acentuacion.js. Las palabras van bien escritas: la sílaba tónica se calcula sola. */
(function (MM) {
  'use strict';
  MM.lec.ACENTO = {
    // Palabras para tónica y tildes (además del banco de palabras con dibujo).
    agudasConTilde: ['sofá', 'café', 'ratón', 'camión', 'jabón', 'colibrí', 'menú', 'sillón', 'también', 'compás', 'inglés', 'autobús',
      'balón', 'corazón', 'avión', 'limón', 'melón', 'tiburón', 'volcán', 'imán', 'delfín', 'bebé', 'champú', 'francés', 'ciempiés', 'jamás'],
    agudasSinTilde: ['reloj', 'pared', 'papel', 'comer', 'salud', 'animal', 'feliz', 'ciudad', 'color', 'mantel', 'tambor', 'tractor', 'robot',
      'nariz', 'arroz', 'jugar', 'caracol', 'girasol', 'verdad', 'escribir', 'altavoz', 'lombriz', 'cantar', 'motor'],
    llanasConTilde: ['árbol', 'lápiz', 'fácil', 'difícil', 'césped', 'azúcar', 'cárcel', 'móvil', 'débil', 'mármol', 'útil', 'ángel',
      'carácter', 'túnel', 'fútbol', 'néctar', 'álbum', 'cráter', 'dócil', 'ágil', 'récord', 'Héctor'],
    llanasSinTilde: ['casa', 'mesa', 'libro', 'zapato', 'examen', 'joven', 'martes', 'lunes', 'origen', 'gato', 'perro', 'ventana',
      'pelota', 'mariposa', 'tortuga', 'elefante', 'cuaderno', 'juegan', 'cantan', 'flores', 'imagen', 'virgen', 'tesis', 'crisis'],
    esdrujulas: ['música', 'pájaro', 'plátano', 'lámpara', 'médico', 'número', 'sábado', 'miércoles', 'teléfono', 'águila', 'brújula',
      'rápido', 'pétalo', 'fábrica', 'lágrima', 'círculo', 'bolígrafo', 'murciélago', 'cámara', 'helicóptero', 'semáforo', 'océano',
      'película', 'matemáticas', 'pirámide', 'último', 'cómico', 'sílaba'],

    // Diptongo, hiato y triptongo: entre paréntesis, las vocales que van juntas.
    diptongos: ['p(ia)no', 'c(ue)nto', 'n(ie)ve', 'c(iu)dad', 'v(ia)je', 'p(ue)rta', 'c(ui)dado', 'c(au)sa', 'p(ei)ne', 'h(ue)vo',
      's(ue)lo', 'ag(ua)', 'c(ua)tro', 'L(ui)s', '(ai)re', 'b(ue)no', 't(ie)rra', 'f(ue)go', 'r(ue)da', 'j(au)la', '(au)tobús',
      'n(ue)ve', 'h(ie)lo', 'v(ie)nto', 'ac(ei)te', 'h(oy)', 'r(ey)'],
    hiatos: ['d(ía)', 'r(ío)', 't(ío)', 'fr(ío)', 'p(aí)s', 'm(aí)z', '(oí)do', 'b(aú)l', 'p(oe)ta', 'l(eó)n', 't(ea)tro', '(aé)reo',
      'hér(oe)', 'Mar(ía)', 'R(aú)l', 'r(eí)r', 'l(ee)r', 'oc(éa)no', 'c(ao)s', 'm(ae)stro', 'p(ea)tón', 'tr(ae)r', 'cr(ee)r',
      'sand(ía)', 'r(aí)z'],
    triptongos: ['b(uey)', 'Urug(uay)', 'Parag(uay)', 'm(iau)', 'g(uau)', 'estud(iái)s', 'averig(uái)s', 'limp(iéi)s', 'conf(iái)s',
      'cop(iéi)s', 'camb(iái)s', 'santig(uái)s'],

    // Adverbios en -mente y palabras compuestas: [bien escrita, mal escrita, mal escrita…]
    mente: [['rápidamente', 'rapidamente'], ['fácilmente', 'facilmente'], ['ágilmente', 'agilmente'], ['cortésmente', 'cortesmente'],
      ['útilmente', 'utilmente'], ['cómodamente', 'comodamente'], ['difícilmente', 'dificilmente'], ['últimamente', 'ultimamente'],
      ['débilmente', 'debilmente'], ['claramente', 'cláramente'], ['lentamente', 'léntamente'], ['felizmente', 'felízmente'],
      ['tranquilamente', 'tranquílamente'], ['suavemente', 'suávemente'], ['alegremente', 'alégremente'], ['amablemente', 'amáblemente'],
      ['valientemente', 'valiéntemente'], ['tímidamente', 'timidamente'], ['cálidamente', 'calidamente'], ['públicamente', 'publicamente']],
    compuestas: [['decimoséptimo', 'décimoséptimo'], ['tiovivo', 'tíovivo'], ['vaivén', 'vaiven'], ['ciempiés', 'ciempies'],
      ['puntapié', 'puntapie'], ['balompié', 'balompie'], ['traspiés', 'traspies'], ['asimismo', 'asímismo'], ['baloncesto', 'balóncesto'],
      ['cortacésped', 'cortacesped'], ['decimocuarto', 'décimocuarto'], ['sabelotodo', 'sábelotodo'],
      ['parabrisas', 'parábrisas'], ['portalámparas', 'portalamparas'], ['guardabosques', 'guárdabosques'], ['pasatiempo', 'pásatiempo'],
      ['abrelatas', 'ábrelatas'], ['cumpleaños', 'cúmpleaños'], ['hispanohablante', 'hispánohablante']]
  };
})(window.MM);
