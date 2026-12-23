/* Lengua · Letras y palabras (1º–2º y repaso con apoyo). Tipos L1–L4 de docs/secuencia-lectura.md.
   Libro: 1º temas 1–8 (las letras una a una, las trabadas y el repaso de todas las letras). */
(function (MM) {
  'use strict';
  var L = MM.lec, A = MM.act;
  function base(s) { return L.quitarTildes(String(s).toLowerCase()); }
  function tarjeta(w, sinTexto) { return A.escena(function () { return L.tarjeta(w, { clase: 'grande', sinTexto: sinTexto }); }); }

  // Pseudopalabras inventadas (no existen en castellano) para «¿Es una palabra de verdad?».
  var INVENTADAS = ['trelo', 'plimo', 'dacho', 'folpa', 'cupelo', 'bertilo', 'galima', 'tocuro', 'pirneta', 'bodaro', 'lumeta', 'fasilo',
    'zopena', 'nerima', 'calbuto', 'gonepa', 'jirucho', 'madelo', 'pesucho', 'rabolo', 'tibura', 'dulena', 'faroba', 'misalo', 'bulapo', 'sefina',
    'tranelo', 'glopi', 'nusela', 'fiorta', 'mantiro', 'perbal', 'culeba', 'dorpe', 'lisapo', 'gapuno'];
  var PARECIDAS = { b: ['d', 'p'], d: ['b', 'p'], p: ['q', 'b'], q: ['p', 'd'], m: ['n', 'u'], n: ['m', 'u'], u: ['n'], l: ['r'], r: ['l'], f: ['t'], t: ['f', 'l'], s: ['z'], z: ['s'], c: ['e', 'o'], e: ['c', 'a'], a: ['o', 'e'], o: ['a', 'c'], i: ['l'], g: ['q', 'j'], j: ['g', 'i'], v: ['b'], ñ: ['n'], ch: ['c'], ll: ['l'], h: ['n'], k: ['c'], x: ['s'], y: ['ll'], rr: ['r'], gu: ['g'], qu: ['q'] };

  function primeraLetra(w) { var s = base(w.p); return /^(ch|ll|rr)/.test(s) ? s.slice(0, 2) : s[0]; }
  function cambiaUnaLetra(p) { // palabra parecida para las trampas: se cambia una letra por otra que se confunde
    var s = p.toLowerCase(), out = [], g = 0;
    while (out.length < 3 && g++ < 60) {
      var i = MM.rand(0, s.length - 1), c = s[i], alt = PARECIDAS[c];
      if (!alt) continue;
      var x = s.slice(0, i) + MM.pick(alt) + s.slice(i + 1);
      if (x !== s && out.indexOf(x) < 0 && x.length === s.length) out.push(x);
    }
    return out;
  }

  var NIVELES = [
    { curso: 0, desc: '¿Por qué vocal empieza?' },
    { curso: 1, desc: '¿Por qué letra empieza?' },
    { curso: 1, desc: 'Letras que se confunden: b, d, p, q' },
    { curso: 1, desc: 'Formar la palabra con sílabas' },
    { curso: 2, desc: 'Formar la palabra con letras' },
    { curso: 1, desc: 'Toca la palabra que oyes (palabras parecidas)' },
    { curso: 2, desc: '¿Es una palabra de verdad?' }
  ];
  MM.registrar({
    id: 'lec-letras', bloque: 'letras', titulo: 'Letras y palabras',
    temas: [{ c: 1, t: 1 }, { c: 1, t: 2 }, { c: 1, t: 3 }, { c: 1, t: 4 }, { c: 1, t: 5 }, { c: 1, t: 6 }, { c: 1, t: 7 }, { c: 1, t: 8 }],
    niveles: NIVELES,
    pista: function (nivel) {
      return ['', 'Di la palabra despacio y escucha el primer sonido.', 'Di la palabra despacio: ¿con qué sonido empieza?',
        'La b tiene la barriga a la derecha (b); la d, a la izquierda (d). La p tiene el palo hacia abajo con la barriga a la derecha; la q, a la izquierda.',
        'Di la palabra despacio, trozo a trozo, y busca cada trozo.', 'Di la palabra muy despacio, sonido a sonido, y busca cada letra.',
        'Escucha bien y fíjate en cada letra: estas palabras se parecen mucho.', 'Léela en voz alta despacio: ¿la has oído alguna vez? ¿Sabes lo que significa?'][nivel];
    },
    generar: function (nivel, ctx) {
      var w, ops, P = L.PALABRAS;
      if (nivel === 1) {
        w = MM.pick(P.filter(function (x) { return /^[aeiou]/.test(base(x.p)); }));
        var v = base(w.p)[0]; ops = ctx.apoyo ? MM.shuffle([v, MM.pick('aeiou'.replace(v, '').split(''))]) : ['a', 'e', 'i', 'o', 'u'];
        return { enunciado: '¿Por qué vocal empieza esta palabra?', leer: '¿Por qué vocal empieza ' + w.p + '?', escena: tarjeta(w, true),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(v), grandes: true, tipoError: 'sonido' }, explicacion: w.p + ' empieza por ' + v + '.', dibujoSolucion: function (c) { c.appendChild(L.palabraColores(w.p, { clase: 'mediana' })); } };
      }
      if (nivel === 2) {
        w = MM.pick(P.filter(function (x) { return /^[bcdfgjlmnprstvz]/.test(base(x.p)) && !/^(ce|ci|ge|gi|gue|gui|que|qui)/.test(base(x.p)); }));
        var l = primeraLetra(w), cand = [l].concat(PARECIDAS[l] || []).concat(['m', 's', 't', 'l', 'p']);
        ops = []; cand.forEach(function (x) { if (ops.length < (ctx.apoyo ? 2 : 4) && ops.indexOf(x) < 0) ops.push(x); });
        ops = MM.shuffle(ops);
        return { enunciado: '¿Por qué letra empieza esta palabra?', leer: '¿Por qué letra empieza ' + w.p + '?', escena: tarjeta(w, true),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(l), grandes: true, tipoError: 'confusion-letras' }, explicacion: w.p + ' empieza por ' + l + '.', dibujoSolucion: function (c) { c.appendChild(L.palabraColores(w.p, { clase: 'mediana' })); } };
      }
      if (nivel === 3) {
        w = MM.pick(P.filter(function (x) { return /[bdpq]/.test(base(x.p)) && x.e; }));
        var s = w.p, idx = []; for (var i = 0; i < s.length; i++) if (/[bdpq]/.test(s[i])) idx.push(i);
        var k = MM.pick(idx), letra = s[k];
        ops = ctx.apoyo ? MM.shuffle([letra, ({ b: 'd', d: 'b', p: 'q', q: 'p' })[letra]]) : ['b', 'd', 'p', 'q'];
        var h;
        return { enunciado: '¿Qué letra falta?', leer: 'Completa la palabra: ' + w.p + '.',
          escena: function (cont) { h = MM.el('span', { class: 'hueco-letra', text: '?' }); cont.appendChild(A.fila([MM.el('span', { class: 'tarjeta-emoji', text: w.e }), MM.el('span', { class: 'palabra-hueco' }, [s.slice(0, k), h, s.slice(k + 1)]), A.botonAudio(w.p)], 'fila-palabra')); },
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(letra), grandes: true, leer: false, tipoError: 'confusion-letras', texto: w.p },
          alCorregir: function () { if (h) { h.textContent = letra; h.classList.add('lleno'); } },
          explicacion: 'Es ' + w.p + ', con ' + letra + '. ' + ({ b: 'La b tiene la barriga a la derecha.', d: 'La d tiene la barriga a la izquierda.', p: 'La p tiene la barriga a la derecha, arriba.', q: 'La q tiene la barriga a la izquierda, arriba.' })[letra] };
      }
      if (nivel === 4 || nivel === 5) {
        var conSil = nivel === 4;
        w = MM.pick(P.filter(function (x) { return x.e && (conSil ? x.sil.length >= 2 && x.sil.length <= 4 : x.p.length >= 3 && x.p.length <= (ctx.apoyo ? 4 : 6) && !/[áéíóúü]/.test(x.p)); }));
        var trozos = conSil ? w.sil.map(function (x) { return x.toLowerCase(); }) : w.p.split('');
        var extra = conSil ? [MM.pick(['ma', 'pe', 'lo', 'su', 'ta', 'ni', 'ra'].filter(function (x) { return trozos.indexOf(x) < 0; }))] : [MM.pick('bdmnpst'.split('').filter(function (x) { return trozos.indexOf(x) < 0; }))];
        return { enunciado: 'Forma la palabra con ' + (conSil ? 'las sílabas' : 'las letras') + '.', leer: 'Forma la palabra ' + w.p + '.', escena: tarjeta(w, true),
          respuesta: L.ordenar(trozos, ctx.apoyo ? [] : extra, { junto: true, tipoError: 'inversion-letras' }), explicacion: w.p + ': ' + trozos.join(conSil ? '-' : ' ') + '.' };
      }
      if (nivel === 6) {
        w = MM.pick(P.filter(function (x) { return x.p.length >= 4 && x.p.length <= 7; }));
        var falsas = cambiaUnaLetra(w.p);
        ops = MM.shuffle([w.p.toLowerCase()].concat(falsas.slice(0, ctx.apoyo ? 1 : 3)));
        return { enunciado: 'Escucha y toca la palabra que oyes.', leer: 'Toca la palabra ' + w.p + '.',
          escena: A.escena(function () { return MM.el('button', { type: 'button', class: 'btn btn-borde btn-oir', text: '🔊 Oír otra vez', onclick: function () { MM.voz.decir(w.p, true); } }); }),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(w.p.toLowerCase()), grandes: true, leer: false, tipoError: 'confusion-letras' }, explicacion: 'La palabra era ' + w.p + '.' };
      }
      var real = Math.random() < 0.5, pal = real ? MM.pick(P.filter(function (x) { return x.p.length >= 4; })).p : MM.pick(INVENTADAS);
      return { enunciado: '¿Es una palabra de verdad?', leer: '¿Es ' + pal + ' una palabra de verdad?',
        escena: A.escena(function () { return A.grande(pal, pal); }),
        respuesta: { tipo: 'opcion', opciones: ['👍 Sí, existe', '👎 No, es inventada'], correcta: real ? 0 : 1, leer: false, tipoError: 'otro' },
        explicacion: real ? pal + ' es una palabra de verdad.' : pal + ' no existe: es inventada.' };
    }
  });
})(window.MM);
