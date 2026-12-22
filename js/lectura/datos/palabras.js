/* Banco de palabras con dibujo (emoji) para conciencia fonológica, letras y comprensión.
   Solo emojis que se ven bien en Windows 10 (versión Emoji 12 o anterior).
   Cada palabra tiene un dibujo distinto para que no haya dudas; la palabra se dice siempre en voz alta. */
(function (MM) {
  'use strict';
  var LISTA = [
    // Animales
    'gato:🐱', 'perro:🐶', 'pato:🦆', 'vaca:🐮', 'cerdo:🐷', 'rana:🐸', 'mono:🐵', 'león:🦁', 'tigre:🐯', 'lobo:🐺',
    'zorro:🦊', 'búho:🦉', 'pollito:🐤', 'gallina:🐔', 'caballo:🐴', 'conejo:🐰', 'ratón:🐭', 'ardilla:🐿️', 'tortuga:🐢',
    'serpiente:🐍', 'ballena:🐳', 'delfín:🐬', 'pulpo:🐙', 'cangrejo:🦀', 'abeja:🐝', 'hormiga:🐜', 'mariposa:🦋',
    'caracol:🐌', 'araña:🕷️', 'jirafa:🦒', 'elefante:🐘', 'camello:🐫', 'pingüino:🐧', 'cocodrilo:🐊', 'dinosaurio:🦕',
    'oso:🐻', 'pez:🐟', 'koala:🐨', 'panda:🐼', 'oveja:🐑', 'cabra:🐐', 'toro:🐂', 'loro:🦜', 'cisne:🦢', 'pavo:🦃',
    'mosquito:🦟', 'oruga:🐛', 'llama:🦙', 'tiburón:🦈', 'pájaro:🐦', 'canguro:🦘', 'gorila:🦍', 'cebra:🦓', 'murciélago:🦇',
    // Comida
    'manzana:🍎', 'pera:🍐', 'plátano:🍌', 'uvas:🍇', 'fresa:🍓', 'limón:🍋', 'cereza:🍒', 'naranja:🍊', 'sandía:🍉',
    'piña:🍍', 'tomate:🍅', 'zanahoria:🥕', 'queso:🧀', 'huevo:🥚', 'leche:🥛', 'pizza:🍕', 'helado:🍦', 'tarta:🎂',
    'galleta:🍪', 'pan:🍞', 'caramelo:🍬', 'sopa:🍲', 'coco:🥥', 'melón:🍈', 'seta:🍄', 'maíz:🌽', 'pepino:🥒',
    'lechuga:🥬', 'chocolate:🍫', 'aguacate:🥑', 'castaña:🌰', 'hueso:🦴', 'patata:🥔', 'cebolla:🧅', 'ajo:🧄',
    // Cosas
    'casa:🏠', 'coche:🚗', 'barco:⛵', 'avión:✈️', 'cohete:🚀', 'globo:🎈', 'pelota:⚽', 'libro:📖', 'lápiz:✏️',
    'llave:🔑', 'reloj:⌚', 'gafas:👓', 'zapato:👞', 'camiseta:👕', 'gorro:🧢', 'paraguas:☂️', 'campana:🔔', 'regalo:🎁',
    'vela:🕯️', 'cama:🛏️', 'silla:🪑', 'puerta:🚪', 'taza:☕', 'cuchara:🥄', 'tijeras:✂️', 'martillo:🔨', 'dado:🎲',
    'tambor:🥁', 'guitarra:🎸', 'trompeta:🎺', 'piano:🎹', 'cometa:🪁', 'robot:🤖', 'bicicleta:🚲', 'moto:🏍️',
    'tractor:🚜', 'camión:🚚', 'corona:👑', 'anillo:💍', 'bolso:👜', 'maleta:🧳', 'tren:🚂', 'bota:👢', 'jabón:🧼',
    'escoba:🧹', 'sobre:✉️', 'botella:🍾', 'pastilla:💊', 'plato:🍽️', 'imán:🧲', 'vaso:🥤', 'teléfono:📞', 'tienda:⛺',
    'cuchillo:🔪', 'cámara:📷', 'mochila:🎒', 'bandera:🚩', 'semáforo:🚦', 'ambulancia:🚑', 'helicóptero:🚁', 'autobús:🚌',
    // Naturaleza y cuerpo
    'sol:☀️', 'luna:🌙', 'nube:☁️', 'estrella:⭐', 'árbol:🌳', 'hoja:🍃', 'rosa:🌹', 'flor:🌸', 'fuego:🔥', 'rayo:⚡',
    'nieve:❄️', 'ola:🌊', 'volcán:🌋', 'girasol:🌻', 'montaña:⛰️', 'gota:💧', 'arcoíris:🌈', 'cactus:🌵',
    'ojo:👁️', 'boca:👄', 'mano:✋', 'pie:🦶', 'nariz:👃', 'oreja:👂', 'diente:🦷', 'corazón:❤️', 'beso:💋',
    // Personas
    'bebé:👶', 'rey:🤴', 'payaso:🤡', 'abuela:👵', 'sirena:🧜', 'bombero:👨‍🚒', 'cocinero:👨‍🍳'
  ];
  MM.lec.PALABRAS = LISTA.map(function (s) {
    var w = MM.lec.parsear(s);
    w.sil = MM.lec.silabas(w.p);
    w.rima = MM.lec.rima(w.p);
    // «Fácil»: todas las sílabas son consonante + vocal o una vocal (ma, pa, a).
    w.facil = w.sil.every(function (x) { return /^[bcdfghjklmnñprstvzy]?[aeiouáéíóú]$/i.test(x); });
    return w;
  });
  /** Palabras con `n` sílabas (n puede ser [min, max]). */
  MM.lec.conSilabas = function (min, max, soloFaciles) {
    return MM.lec.PALABRAS.filter(function (w) { return w.sil.length >= min && w.sil.length <= max && (!soloFaciles || w.facil); });
  };
})(window.MM);
