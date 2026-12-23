/* Lectura · Sonidos y sílabas (conciencia fonológica, 1º y 2º, y repaso con apoyo).
   Tipos S1 (contar sílabas), S2 (primera / última sílaba) y S4 (rimas) de docs/secuencia-lectura.md. */
(function (MM) {
  'use strict';
  var L = MM.lec, A = MM.act;

  function base(s) { return L.quitarTildes(String(s).toLowerCase()); }
  function escenaTarjeta(w, opts) { return A.escena(function () { return L.tarjeta(w, Object.assign({ clase: 'grande' }, opts || {})); }); }
  function solucionSilabas(w) {
    return function (cont) { cont.appendChild(L.palabraColores(w.p, { guiones: true, clase: 'mediana' })); };
  }

  // ================================================================ S1. Contar sílabas
  var RANGOS = [null, [1, 2], [2, 3], [3, 4], [2, 5]];
  MM.registrar({
    id: 'lec-contar-silabas', bloque: 'sonidos', titulo: 'Contar sílabas',
    niveles: [
      { curso: 0, desc: 'Palabras de 1 o 2 sílabas, con dibujo' },
      { curso: 1, desc: 'Palabras de 2 y 3 sílabas' },
      { curso: 1, desc: 'Palabras de 3 y 4 sílabas' },
      { curso: 2, desc: 'Palabras de 2 a 5 sílabas, más difíciles' }
    ],
    pista: function () { return 'Di la palabra despacio y da una palmada en cada trozo: ma-ri-po-sa.'; },
    generar: function (nivel, ctx) {
      var r = RANGOS[nivel], w = MM.pick(L.conSilabas(r[0], r[1])), n = w.sil.length;
      var desde = Math.max(1, n - (ctx.apoyo ? 1 : 2)), hasta = desde + (ctx.apoyo ? 2 : 3);
      if (nivel === 1) { desde = 1; hasta = 3; }
      var ops = []; for (var k = desde; k <= hasta; k++) ops.push(k);
      return {
        enunciado: '¿Cuántas sílabas tiene esta palabra?',
        leer: '¿Cuántas sílabas tiene ' + w.p + '?',
        escena: escenaTarjeta(w),
        respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(n), grandes: true, tipoError: 'silabas', texto: w.sil.join('-') + ' (' + n + ')' },
        explicacion: w.p + ' tiene ' + n + (n === 1 ? ' sílaba: ' : ' sílabas: ') + w.sil.join(' - ') + '.',
        dibujoSolucion: solucionSilabas(w)
      };
    }
  });

  // ================================================================ S2. Primera y última sílaba
  var VOC = 'aeiou';
  var PARECIDAS = { b: ['d', 'p'], d: ['b', 't'], p: ['b', 'q'], t: ['d'], m: ['n'], n: ['m', 'ñ'], l: ['r'], r: ['l'], f: ['s', 'z'], s: ['f', 'z'], g: ['j', 'c'], c: ['g'], z: ['s'], j: ['g'] };
  /** Sílabas que se parecen a s (para opciones con trampa): otra vocal, al revés, letra parecida. */
  function parecidas(s, w) {
    var b = base(s), out = [], m;
    function add(x) { if (x && x !== b && out.indexOf(x) < 0) out.push(x); }
    if ((m = b.match(/^([^aeiou]*)([aeiou])([^aeiou]*)$/))) {
      // letras al revés: ma → am, al → la, pla → pal
      if (m[1].length === 1 && !m[3]) add(m[2] + m[1]);
      if (!m[1] && m[3].length === 1) add(m[3] + m[2]);
      if (m[1].length === 2 && /[lr]$/.test(m[1]) && !m[3]) { add(m[1][0] + m[2] + m[1][1]); add(m[1][0] + m[2]); }
      // otra vocal
      MM.shuffle(VOC.split('')).slice(0, 2).forEach(function (v) { add(m[1] + v + m[3]); });
      // consonante parecida
      var c0 = m[1][0];
      if (c0 && PARECIDAS[c0]) add(MM.pick(PARECIDAS[c0]) + m[1].slice(1) + m[2] + m[3]);
    }
    // otras sílabas de la misma palabra
    w.sil.forEach(function (x) { add(base(x)); });
    return out;
  }
  function opcionesSilaba(correcta, w, n, trampas) {
    var cand = parecidas(correcta, w);
    if (!trampas) cand = w.sil.map(base).filter(function (x) { return x !== base(correcta); }).concat(cand);
    var ops = [base(correcta)];
    cand.forEach(function (c) { if (ops.length < n && ops.indexOf(c) < 0) ops.push(c); });
    return MM.shuffle(ops);
  }
  var TRABADA_O_INVERSA = function (w) { var s = base(w.sil[0]); return /^[bcdfgkpt][lr][aeiou]/.test(s) || /^[aeiou][^aeiou]/.test(s); };

  MM.registrar({
    id: 'lec-silaba-inicial', bloque: 'sonidos', titulo: 'Primera y última sílaba',
    niveles: [
      { curso: 0, desc: '¿Por qué sílaba empieza? 2 opciones' },
      { curso: 1, desc: '¿Por qué sílaba empieza? 3 opciones parecidas' },
      { curso: 1, desc: '¿Por qué sílaba acaba?' },
      { curso: 1, desc: '¿Qué dibujo empieza por esta sílaba?' },
      { curso: 2, desc: 'Sílabas trabadas (pla, bra) e inversas (al, es)' }
    ],
    pista: function (nivel) {
      return nivel === 3 ? 'Di la palabra despacio y quédate con el último trozo.' : 'Di la palabra despacio y quédate con el primer trozo: ma… de mano.';
    },
    generar: function (nivel, ctx) {
      var w, sil, ops;
      if (nivel === 4) {
        var pool = L.conSilabas(2, 3);
        w = MM.pick(pool); sil = base(w.sil[0]);
        var otras = L.elegir(pool.filter(function (x) { return base(x.sil[0]) !== sil; }), ctx.apoyo ? 1 : 2);
        var lista = MM.shuffle([w].concat(otras));
        return {
          enunciado: '¿Qué dibujo empieza por «' + sil + '»?',
          leer: '¿Qué dibujo empieza por ' + sil + '?',
          escena: A.escena(function () { return MM.el('div', { class: 'silaba-grande' }, [MM.act.botonAudio(sil), sil]); }),
          respuesta: { tipo: 'opcion', opciones: lista.map(function (x) { return L.opcionTarjeta(x); }), correcta: lista.indexOf(w), texto: w.p },
          explicacion: w.p + ' empieza por ' + sil + ': ' + w.sil.join(' - ') + '.',
          dibujoSolucion: solucionSilabas(w)
        };
      }
      var n = nivel === 1 || ctx.apoyo ? 2 : 3;
      if (nivel === 1) w = MM.pick(L.conSilabas(2, 3, true));
      else if (nivel === 5) w = MM.pick(L.PALABRAS.filter(TRABADA_O_INVERSA));
      else w = MM.pick(L.conSilabas(2, 4));
      var ultima = nivel === 3;
      sil = ultima ? w.sil[w.sil.length - 1] : w.sil[0];
      ops = opcionesSilaba(sil, w, n, nivel >= 2);
      var que = ultima ? 'acaba' : 'empieza';
      return {
        enunciado: '¿Por qué sílaba ' + que + ' esta palabra?',
        leer: '¿Por qué sílaba ' + que + ' ' + w.p + '?',
        escena: escenaTarjeta(w),
        respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(base(sil)), grandes: true, tipoError: 'sonido', texto: base(sil) },
        explicacion: w.p + ' ' + que + ' por ' + base(sil) + ': ' + w.sil.join(' - ') + '.',
        dibujoSolucion: solucionSilabas(w)
      };
    }
  });

  // ================================================================ S4. Rimas
  function gruposRima() {
    var g = {};
    L.PALABRAS.forEach(function (w) { (g[w.rima] = g[w.rima] || []).push(w); });
    return g;
  }
  MM.registrar({
    id: 'lec-rimas', bloque: 'sonidos', titulo: 'Rimas',
    niveles: [
      { curso: 0, desc: '¿Riman estas dos palabras? Sí o no' },
      { curso: 1, desc: '¿Cuál rima con…? 3 dibujos' },
      { curso: 1, desc: 'Marca todas las que riman' }
    ],
    pista: function () { return 'Dos palabras riman si suenan igual al final: ga-TO y pa-TO.'; },
    generar: function (nivel, ctx) {
      var G = gruposRima();
      var conPareja = Object.keys(G).filter(function (k) { return G[k].length >= 2; });
      var clave = MM.pick(conPareja), grupo = MM.shuffle(G[clave]), t = grupo[0];
      function noRiman(n, aparte) {
        var pool = L.PALABRAS.filter(function (x) { return x.rima !== clave && (aparte || []).indexOf(x) < 0; });
        // Trampa: alguna que empiece igual que la palabra modelo (suena parecido pero no rima).
        var trampa = pool.filter(function (x) { return base(x.sil[0]) === base(t.sil[0]); });
        var out = trampa.length ? [MM.pick(trampa)] : [];
        L.elegir(pool, n + 2).forEach(function (x) { if (out.length < n && out.indexOf(x) < 0) out.push(x); });
        return out.slice(0, n);
      }
      var explic = function (x) { return x.p + ' y ' + t.p + (x.rima === t.rima ? ' riman: las dos acaban en «-' + t.rima + '».' : ' no riman: ' + x.p + ' acaba en «-' + x.rima + '» y ' + t.p + ' en «-' + t.rima + '».'); };
      if (nivel === 1) {
        var siRiman = Math.random() < 0.5, otra = siRiman ? grupo[1] : noRiman(1)[0];
        return {
          enunciado: '¿Riman estas dos palabras?',
          leer: '¿Riman ' + t.p + ' y ' + otra.p + '?',
          escena: A.escena(function () { return A.fila([L.tarjeta(t, { clase: 'grande' }), L.tarjeta(otra, { clase: 'grande' })]); }),
          respuesta: { tipo: 'opcion', opciones: ['👍 Sí, riman', '👎 No riman'], correcta: siRiman ? 0 : 1, tipoError: 'sonido', leer: false },
          explicacion: explic(otra)
        };
      }
      if (nivel === 2) {
        var buena = grupo[1], malas = noRiman(ctx.apoyo ? 1 : 2), lista = MM.shuffle([buena].concat(malas));
        return {
          enunciado: '¿Qué palabra rima con «' + t.p + '»?',
          leer: '¿Qué palabra rima con ' + t.p + '?',
          escena: escenaTarjeta(t),
          respuesta: { tipo: 'opcion', opciones: lista.map(function (x) { return L.opcionTarjeta(x); }), correcta: lista.indexOf(buena), tipoError: 'sonido', texto: buena.p },
          explicacion: explic(buena)
        };
      }
      var nBuenas = Math.min(grupo.length - 1, ctx.apoyo ? 1 : MM.rand(1, 3));
      var buenas = grupo.slice(1, 1 + nBuenas), total = ctx.apoyo ? 4 : 6;
      var todas = MM.shuffle(buenas.concat(noRiman(total - nBuenas, buenas)));
      var idx = []; todas.forEach(function (x, i) { if (buenas.indexOf(x) >= 0) idx.push(i); });
      return {
        enunciado: 'Marca todas las palabras que riman con «' + t.p + '».',
        leer: 'Marca todas las palabras que riman con ' + t.p + '.',
        escena: escenaTarjeta(t),
        respuesta: L.seleccion(todas.map(function (x) { return function () { return L.opcionTarjeta(x); }; }), idx, buenas.map(function (x) { return x.p; }).join(', '), 'sonido'),
        explicacion: 'Riman con ' + t.p + ' las que acaban en «-' + t.rima + '»: ' + buenas.map(function (x) { return x.p; }).join(', ') + '.'
      };
    }
  });
})(window.MM);
