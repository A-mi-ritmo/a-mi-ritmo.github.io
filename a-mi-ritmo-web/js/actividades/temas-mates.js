/* Temas del libro de Matemáticas (índices de docs/fuentes) y en qué temas sale cada actividad de mates.
   Sirve para «Desde el tema N» en el panel (igual que en lectura; ver MM.habEnTema en js/lectura/temas.js).
   Las actividades nuevas (columnas, medida, gráficos…) ya traen sus temas; aquí se añaden a las antiguas. */
(function (MM) {
  'use strict';
  MM.TEMAS_MATES = {
    1: ['Ordeno la clase', 'Me muevo y me oriento', 'Me cuido', 'Respiramos aire limpio', 'Mi mascota cumple años', 'Veo formas en la naturaleza',
        'Mido distancias', 'Uso un vaso en cada casa', 'Cuento y reutilizo', 'Calculo con mi máquina', 'Un día para celebrar', 'Es tiempo de cuidar el mar'],
    2: ['¿A qué te gusta jugar?', 'Ayudo a los demás', 'Me muevo sin dificultad', '¡No llegues tarde!', 'El mar es nuestro hogar', 'Tú eres importante',
        'Investigo zonas verdes', 'Cuido la tierra', 'Y tú, ¿cuidas el planeta?', 'Mi máquina amiga', 'Beber vida', 'Un futuro mejor'],
    3: ['Números de cuatro cifras', 'Sumas y restas', 'Rectas y ángulos', 'La multiplicación', 'Práctica de la multiplicación', 'La división',
        'Práctica de la división', 'Las figuras planas', 'Medidas de longitud', 'La capacidad y la masa', 'El tiempo y el dinero', 'Los cuerpos geométricos'],
    4: ['Los números', 'La suma y la resta', 'La multiplicación', 'La división', 'Las fracciones', 'Los números decimales',
        'Unidades de longitud', 'Unidades de capacidad y masa', 'La medida del tiempo', 'Movimientos y transformaciones', 'Figuras planas y cuerpos geométricos', 'El azar'],
    5: ['Los números. La suma y la resta', 'La multiplicación. Potencias', 'La división', 'Las fracciones', 'Los números decimales', 'Operaciones con decimales',
        'Longitud, capacidad, masa y superficie', 'Organización de la información', 'Medida del tiempo', 'Rectas y ángulos', 'Figuras planas', 'Área de figuras planas'],
    6: ['Números y operaciones', 'Múltiplos y divisores', 'Potencias', 'Decimales y operaciones', 'Fracciones y operaciones', 'Sistema métrico decimal',
        'Porcentaje y proporcionalidad', 'Los ángulos y su medida', 'Polígonos', 'Figuras circulares', 'Cuerpos geométricos', 'Azar y probabilidad']
  };
  function T(lista) { return lista.map(function (x) { return { c: x[0], t: x[1] }; }); }
  var TEMAS = {
    'contar': T([[1, 1], [1, 3], [1, 4], [2, 1]]),
    'dedos-dados': T([[1, 1]]),
    'mas-menos': T([[1, 1]]),
    'leer-escribir': T([[1, 1], [1, 5], [2, 3], [3, 1]]),
    'series': T([[1, 6], [2, 1], [3, 1]]),
    'tabla100': T([[1, 9], [2, 1]]),
    'comparar': T([[1, 1], [1, 5], [1, 10], [2, 2], [3, 1]]),
    'valor-posicional': T([[1, 3], [2, 3], [3, 1]]),
    'recta': T([[1, 5], [2, 2], [3, 2]]),
    'unir-puntos': T([[1, 5], [2, 9]]),
    'medidas': T([[1, 4], [1, 7], [1, 8]]),
    'clasificar': T([[1, 3], [1, 6]]),
    'cuentos': T([[1, 3], [1, 4]]),
    'sumas-restas': T([[1, 3], [1, 4], [1, 6], [2, 1], [2, 4], [2, 5], [3, 2]]),
    'dobles-amigos': T([[1, 3], [2, 1], [3, 1]]),
    'descomposiciones': T([[1, 1], [1, 6]]),
    'estrategias-resta': T([[1, 5], [2, 5], [3, 2]]),
    'contar-desde': T([[1, 5]]),
    'multiplicar': T([[2, 9], [2, 10], [2, 11], [2, 12], [3, 4], [3, 5], [4, 3]]),
    'repartir': T([[2, 12], [3, 6], [4, 4]]),
    'problemas': T([[1, 3], [2, 2], [3, 2], [4, 2], [5, 1]]),
    'fracciones': T([[2, 12], [3, 6], [4, 5], [5, 4], [6, 5]]),
    'decimales': T([[3, 11], [4, 6], [5, 5], [6, 4]]),
    'geometria': T([[1, 6], [2, 5], [2, 6], [3, 3], [3, 8], [4, 10], [4, 11], [5, 11], [6, 9]]),
    'probabilidad': T([[2, 12], [4, 12], [6, 12]])
  };
  Object.keys(TEMAS).forEach(function (id) { if (MM.HABILIDADES[id] && !MM.HABILIDADES[id].temas) MM.HABILIDADES[id].temas = TEMAS[id]; });
})(window.MM);
