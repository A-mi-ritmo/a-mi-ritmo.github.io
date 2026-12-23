/* Lectura · Ortografía: acentuación.
   - Sílaba tónica (3º–4º): marcar la que suena más fuerte; aguda, llana o esdrújula.
   - Tildes (4º–6º): elegir la bien escrita y dictado.
   - Diptongo, hiato y triptongo (4º–6º).
   - Tilde en palabras compuestas y adverbios en -mente (6º).
   Datos en js/lectura/datos/acentuacion.js; separador de sílabas y tónica en comun-lectura.js. */
(function (MM) {
  'use strict';
  var L = MM.lec, A = MM.act, D = L.ACENTO;

  function unicas(lista) { var v = {}; return lista.filter(function (p) { if (v[p]) return false; v[p] = 1; return true; }); }
  // Palabras con hiato de í / ú (día, país…) siguen otra regla: fuera de tónica y tildes.
  function hiatoAcentuado(p) { return /[aeiouáéó]h?[íú]|[íú]h?[aeoáéó]/i.test(p); }
  var TODAS = unicas(L.PALABRAS.map(function (w) { return w.p; })
    .concat(D.agudasConTilde, D.agudasSinTilde, D.llanasConTilde, D.llanasSinTilde, D.esdrujulas))
    .filter(function (p) { return !hiatoAcentuado(p); });
  var EMOJI = {}; L.PALABRAS.forEach(function (w) { EMOJI[w.p] = w.e; });
  function tipo(p) { return L.tipoAcento(p) === 'sobresdrújula' ? 'esdrújula' : L.tipoAcento(p); }
  function conSilabas(min, max) {
    return TODAS.filter(function (p) {
      var s = L.silabas(p).map(function (x) { return L.sinTilde(x).toLowerCase(); });
      return s.length >= min && s.length <= max && unicas(s).length === s.length;   // sílabas sin repetir (no «co-co»)
    });
  }
  function escenaPalabra(p, colores) {
    return A.escena(function () {
      return L.tarjeta({ p: p, e: EMOJI[p] }, { clase: 'grande', colores: colores });
    });
  }
  var NOMBRE_TIPO = { aguda: 'Aguda (la última)', llana: 'Llana (la penúltima)', 'esdrújula': 'Esdrújula (la antepenúltima)' };

  // ================================================================ Sílaba tónica
  MM.registrar({
    id: 'orto-tonica', bloque: 'ortografia', titulo: 'Sílaba tónica: aguda, llana, esdrújula',
    temas: [{ c: 3, t: 1 }, { c: 4, t: 1 }, { c: 5, t: 1 }],
    niveles: [
      { curso: 3, desc: '¿Qué sílaba suena más fuerte? (2 sílabas)' },
      { curso: 3, desc: '¿Qué sílaba suena más fuerte? (3 y 4 sílabas)' },
      { curso: 4, desc: '¿Es aguda, llana o esdrújula?' },
      { curso: 4, desc: 'Clasificar en agudas, llanas y esdrújulas' }
    ],
    pista: function (nivel) {
      return nivel <= 2 ? 'Di la palabra como si llamaras a alguien de lejos: la sílaba que alargas es la tónica.'
        : 'Busca la sílaba que suena más fuerte y cuenta desde el final: última, aguda; penúltima, llana; antepenúltima, esdrújula.';
    },
    generar: function (nivel, ctx) {
      var p, sil, k;
      if (nivel <= 2) {
        p = MM.pick(nivel === 1 ? conSilabas(2, 2) : conSilabas(3, 4));
        sil = L.silabas(p); k = L.tonica(p, sil);
        var ops = sil.map(function (s) { return L.sinTilde(s).toLowerCase(); });
        return {
          enunciado: '¿Qué sílaba suena más fuerte?',
          leer: '¿Qué sílaba suena más fuerte en ' + p + '?',
          escena: escenaPalabra(p, false),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: k, grandes: true, leer: false, tipoError: 'tilde', texto: sil[k] },
          explicacion: 'En ' + p + ' suena más fuerte «' + sil[k] + '».',
          dibujoSolucion: function (c) { c.appendChild(L.palabraColores(p, { guiones: true, tonica: true, clase: 'mediana' })); }
        };
      }
      if (nivel === 3) {
        p = MM.pick(conSilabas(2, 5));
        var t = tipo(p), opsT = ['aguda', 'llana', 'esdrújula'];
        return {
          enunciado: '¿Esta palabra es aguda, llana o esdrújula?',
          leer: '¿' + p + ' es aguda, llana o esdrújula?',
          escena: escenaPalabra(p, ctx.apoyo),
          respuesta: { tipo: 'opcion', opciones: opsT.map(function (x) { return NOMBRE_TIPO[x]; }), correcta: opsT.indexOf(t), leer: false, tipoError: 'tilde', texto: t },
          explicacion: L.explicarTilde(p),
          dibujoSolucion: function (c) { c.appendChild(L.palabraColores(p, { guiones: true, tonica: true, clase: 'mediana' })); }
        };
      }
      var n = ctx.apoyo ? 3 : 6, porTipo = { aguda: [], llana: [], 'esdrújula': [] };
      MM.shuffle(conSilabas(2, 5)).forEach(function (x) { porTipo[tipo(x)].push(x); });
      var items = [], claves = ['aguda', 'llana', 'esdrújula'];
      for (var i = 0; items.length < n; i++) items.push(porTipo[claves[i % 3]].shift());
      return {
        enunciado: 'Lleva cada palabra a su grupo según la sílaba que suena más fuerte.',
        leer: 'Lleva cada palabra a su grupo. Toca una palabra para oírla.',
        respuesta: L.clasificar(MM.shuffle(items).map(function (x) { return { texto: x, grupo: tipo(x) }; }),
          claves.map(function (c) { return { id: c, etiqueta: NOMBRE_TIPO[c] }; }), 'tilde'),
        explicacion: 'Aguda: suena más fuerte la última sílaba. Llana: la penúltima. Esdrújula: la antepenúltima.'
      };
    }
  });

  // ================================================================ Tildes
  /** Versiones mal escritas: sin tilde, o con la tilde puesta en otra sílaba / en la tónica si no debía llevarla. */
  function malEscritas(p) {
    var sil = L.silabas(p), k = L.tonica(p, sil), base = L.sinTilde(p), out = [];
    function add(x) { if (x && x !== p && out.indexOf(x) < 0) out.push(x); }
    if (base !== p) add(base); else add(L.conTildeEn(base, k));
    for (var i = sil.length - 1; i >= 0; i--) if (i !== k) add(L.conTildeEn(base, i));
    return out;
  }
  function poolTildes(nivel) {
    if (nivel === 1) return D.agudasConTilde.concat(D.agudasSinTilde);
    if (nivel === 2) return D.llanasConTilde.concat(D.llanasSinTilde);
    if (nivel === 3) return D.esdrujulas.concat(D.llanasConTilde);
    return TODAS.filter(function (p) { return L.silabas(p).length > 1; });
  }
  MM.registrar({
    id: 'orto-tildes', bloque: 'ortografia', titulo: 'Reglas de la tilde',
    temas: [{ c: 4, t: 1 }, { c: 4, t: 2 }, { c: 5, t: 1 }, { c: 5, t: 2 }, { c: 6, t: 1 }],
    regla: 'Agudas: llevan tilde si acaban en vocal, n o s (camión). Llanas: si NO acaban en vocal, n o s (árbol). Esdrújulas: siempre (pájaro).',
    niveles: [
      { curso: 4, desc: 'Agudas: ¿cuál está bien escrita?' },
      { curso: 4, desc: 'Llanas: ¿cuál está bien escrita?' },
      { curso: 5, desc: 'Esdrújulas y llanas con tilde' },
      { curso: 5, desc: 'Todas mezcladas' },
      { curso: 6, desc: 'Dictado de palabras con y sin tilde' }
    ],
    pista: function () { return 'Busca la sílaba que suena más fuerte, decide si es aguda, llana o esdrújula y mira cómo acaba.'; },
    generar: function (nivel, ctx) {
      var p = MM.pick(poolTildes(nivel));
      if (nivel === 5) {
        return {
          enunciado: 'Escucha y escribe la palabra. Cuidado con la tilde.',
          leer: 'Escribe: ' + p + '.',
          escena: function (cont, modo) { if (modo !== 'print') cont.appendChild(MM.el('button', { type: 'button', class: 'btn btn-borde btn-oir', text: '🔊 Oír otra vez', onclick: function () { MM.voz.decir(p, true); } })); },
          respuesta: L.escribir({ esperado: p }),
          explicacion: L.explicarTilde(p),
          dibujoSolucion: function (c) { c.appendChild(L.palabraColores(p, { guiones: true, tonica: true, clase: 'mediana' })); }
        };
      }
      var ops = MM.shuffle([p].concat(malEscritas(p).slice(0, ctx.apoyo ? 1 : 2)));
      return {
        enunciado: '¿Cuál está bien escrita?',
        leer: '¿Cuál está bien escrita? ' + p + '.',
        escena: function (cont) { cont.appendChild(A.fila([EMOJI[p] ? MM.el('span', { class: 'tarjeta-emoji', text: EMOJI[p] }) : null, A.botonAudio(p)], 'fila-palabra')); },
        respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(p), grandes: true, leer: false, tipoError: 'tilde', texto: p },
        explicacion: L.explicarTilde(p),
        dibujoSolucion: function (c) { c.appendChild(L.palabraColores(p, { guiones: true, tonica: true, clase: 'mediana' })); }
      };
    }
  });

  // ================================================================ Diptongo, hiato y triptongo
  var GRUPOS_V = { diptongo: D.diptongos, hiato: D.hiatos, triptongo: D.triptongos };
  var EXPLICA_V = {
    diptongo: 'Diptongo: dos vocales seguidas que se pronuncian en la misma sílaba',
    hiato: 'Hiato: dos vocales seguidas que se pronuncian en sílabas distintas',
    triptongo: 'Triptongo: tres vocales seguidas en la misma sílaba'
  };
  function vocales(tipoV) { return GRUPOS_V[tipoV].map(function (s) { var w = L.parsear(s); w.tipoV = tipoV; return w; }); }
  function explicarV(w) { return EXPLICA_V[w.tipoV] + ': ' + w.p + ' → ' + L.silabas(w.p).join('-') + '.'; }
  MM.registrar({
    id: 'orto-diptongo', bloque: 'ortografia', titulo: 'Diptongo, hiato y triptongo',
    temas: [{ c: 4, t: 3 }, { c: 5, t: 3 }, { c: 6, t: 2 }],
    niveles: [
      { curso: 4, desc: '¿Diptongo o hiato?' },
      { curso: 5, desc: 'Clasificar palabras con diptongo y con hiato' },
      { curso: 5, desc: '¿Cuántas sílabas tiene? (palabras con diptongo o hiato)' },
      { curso: 6, desc: 'Diptongo, hiato o triptongo' }
    ],
    pista: function () { return 'Di la palabra despacio dando palmadas: si las vocales marcadas van en la misma palmada, es diptongo; si van en dos, es hiato.'; },
    generar: function (nivel, ctx) {
      var w, ops;
      var base = vocales('diptongo').concat(vocales('hiato'));
      function escena(x) { return A.escena(function () { return A.fila([L.resaltar(x.antes, x.trozo, x.despues, 'mediana'), A.botonAudio(x.p)], 'fila-palabra'); }); }
      if (nivel === 1 || nivel === 4) {
        var lista = nivel === 4 ? base.concat(vocales('triptongo'), vocales('triptongo')) : base;
        w = MM.pick(lista);
        ops = nivel === 4 ? ['diptongo', 'hiato', 'triptongo'] : ['diptongo', 'hiato'];
        return {
          enunciado: 'Las vocales marcadas, ¿forman diptongo' + (nivel === 4 ? ', hiato o triptongo?' : ' o hiato?'),
          leer: 'En ' + w.p + ', ¿las vocales marcadas forman diptongo' + (nivel === 4 ? ', hiato o triptongo?' : ' o hiato?'),
          escena: escena(w),
          respuesta: { tipo: 'opcion', opciones: ops.map(function (o) { return o.charAt(0).toUpperCase() + o.slice(1); }), correcta: ops.indexOf(w.tipoV), leer: false, tipoError: 'silabas', texto: w.tipoV },
          explicacion: explicarV(w),
          dibujoSolucion: function (c) { c.appendChild(L.palabraColores(w.p, { guiones: true, clase: 'mediana' })); }
        };
      }
      if (nivel === 2) {
        var d = MM.shuffle(vocales('diptongo')), h = MM.shuffle(vocales('hiato')), n = ctx.apoyo ? 2 : 3;
        var items = MM.shuffle(d.slice(0, n).concat(h.slice(0, n)));
        return {
          enunciado: 'Lleva cada palabra a su grupo: ¿tiene diptongo o hiato?',
          leer: 'Lleva cada palabra a su grupo: diptongo o hiato. Toca una palabra para oírla.',
          respuesta: L.clasificar(items.map(function (x) { return { texto: x.p, grupo: x.tipoV }; }),
            [{ id: 'diptongo', etiqueta: 'Diptongo (misma sílaba)' }, { id: 'hiato', etiqueta: 'Hiato (dos sílabas)' }], 'silabas'),
          explicacion: EXPLICA_V.diptongo + '. ' + EXPLICA_V.hiato + '.'
        };
      }
      w = MM.pick(base);
      var nS = L.silabas(w.p).length, desde = Math.max(1, nS - 1);
      ops = [desde, desde + 1, desde + 2];
      return {
        enunciado: '¿Cuántas sílabas tiene esta palabra?',
        leer: '¿Cuántas sílabas tiene ' + w.p + '?',
        escena: escena(w),
        respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(nS), grandes: true, tipoError: 'silabas', texto: L.silabas(w.p).join('-') },
        explicacion: explicarV(w),
        dibujoSolucion: function (c) { c.appendChild(L.palabraColores(w.p, { guiones: true, clase: 'mediana' })); }
      };
    }
  });

  // ================================================================ Compuestas y adverbios en -mente
  MM.registrar({
    id: 'orto-compuestas', bloque: 'ortografia', titulo: 'Tilde en compuestas y en -mente',
    temas: [{ c: 6, t: 3 }],
    regla: 'Los adverbios en -mente conservan la tilde del adjetivo (rápido → rápidamente; claro → claramente). Las palabras compuestas siguen las reglas generales como una sola palabra (décimo + séptimo → decimoséptimo).',
    niveles: [
      { curso: 6, desc: 'Adverbios en -mente: ¿cuál está bien escrita?' },
      { curso: 6, desc: 'Palabras compuestas: ¿cuál está bien escrita?' },
      { curso: 6, desc: 'Dictado de compuestas y adverbios en -mente' }
    ],
    pista: function (nivel) { return nivel === 1 ? 'Quita «-mente»: ¿el adjetivo que queda lleva tilde?' : 'Lee la palabra entera como una sola y aplica las reglas de agudas, llanas y esdrújulas.'; },
    generar: function (nivel, ctx) {
      var par = MM.pick(nivel === 1 ? D.mente : nivel === 2 ? D.compuestas : D.mente.concat(D.compuestas)), p = par[0];
      var explic = /mente$/.test(p) ? p + ': viene de «' + p.replace(/mente$/, '') + '» y conserva su tilde' + (/[áéíóú]/.test(p) ? '.' : ' (no tiene).') : p + ' se escribe como una sola palabra y sigue las reglas generales: ' + L.explicarTilde(p);
      if (nivel === 3) {
        return {
          enunciado: 'Escucha y escribe la palabra. Cuidado con la tilde.',
          leer: 'Escribe: ' + p + '.',
          escena: function (cont, modo) { if (modo !== 'print') cont.appendChild(MM.el('button', { type: 'button', class: 'btn btn-borde btn-oir', text: '🔊 Oír otra vez', onclick: function () { MM.voz.decir(p, true); } })); },
          respuesta: L.escribir({ esperado: p }),
          explicacion: explic
        };
      }
      var ops = MM.shuffle(par.slice(0, ctx.apoyo ? 2 : 3));
      return {
        enunciado: '¿Cuál está bien escrita?',
        leer: '¿Cuál está bien escrita? ' + p + '.',
        escena: function (cont) { cont.appendChild(A.fila([A.botonAudio(p)], 'fila-palabra')); },
        respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(p), leer: false, tipoError: 'tilde', texto: p },
        explicacion: explic
      };
    }
  });
})(window.MM);
