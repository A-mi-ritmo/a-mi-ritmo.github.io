/* Sentido numérico ampliado: números grandes (4 a 9 cifras), redondeo y ordinales.
   Libro: 1º tema 12; 2º temas 2, 8; 3º tema 1; 4º tema 1; 5º temas 1, 5; 6º temas 1, 4. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act;

  function nC(n) { return String(n).length; }
  /** Número con una cifra cambiada de sitio o con un cero de más / de menos (errores típicos). */
  function parecidos(v, cuantos) {
    var s = String(v), out = [], g = 0;
    function add(t) { var x = +t; if (t[0] !== '0' && x !== v && out.indexOf(x) < 0) out.push(x); }
    while (out.length < cuantos && g++ < 200) {
      var t = R(1, 4), i = R(0, s.length - 2);
      if (t === 1 && s[i] !== s[i + 1]) add(s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2));    // dos cifras cambiadas de sitio
      else if (t === 2) add(s.slice(0, i + 1) + '0' + s.slice(i + 1));                            // un cero de más
      else if (t === 3 && s.indexOf('0') > 0) add(s.replace('0', ''));                             // un cero de menos
      else { var k = R(0, s.length - 1); add(s.slice(0, k) + ((+s[k] + R(1, 8)) % 10) + s.slice(k + 1)); } // una cifra distinta
    }
    return out;
  }
  /** Número al azar de n cifras con algún cero de vez en cuando. */
  function numero(n) {
    var s = String(R(1, 9));
    for (var i = 1; i < n; i++) s += Math.random() < 0.2 ? '0' : String(R(0, 9));
    return +s;
  }

  var NIVELES = [
    { curso: 3, desc: 'Leer números de 4 cifras', n: 4, modo: 'leer' },
    { curso: 3, desc: 'Escribir números de 4 cifras', n: 4, modo: 'escribir' },
    { curso: 4, desc: '¿Cuánto vale esta cifra? (hasta 6 cifras)', n: [5, 6], modo: 'valor' },
    { curso: 4, desc: 'Comparar números de 5 y 6 cifras', n: [5, 6], modo: 'comparar' },
    { curso: 5, desc: 'Escribir números de hasta 7 cifras', n: [6, 7], modo: 'escribir' },
    { curso: 5, desc: 'Componer un número (3 CM + 4 DM + …)', n: [6, 7], modo: 'componer' },
    { curso: 6, desc: 'Millones: leer números de 7 a 9 cifras', n: [7, 9], modo: 'leer' }
  ];
  MM.registrar({
    id: 'numeros-grandes', bloque: 'numeros', titulo: 'Números grandes',
    temas: [{ c: 3, t: 1 }, { c: 4, t: 1 }, { c: 5, t: 1 }, { c: 6, t: 1 }],
    niveles: NIVELES,
    pista: function () { return 'Separa el número de tres en tres desde la derecha: unidades, miles y millones. Cada cifra vale según su lugar: U, D, C, UM…'; },
    generar: function (nivel, ctx) {
      var L = NIVELES[nivel - 1], n = Array.isArray(L.n) ? R(L.n[0], L.n[1]) : L.n, v = numero(n), pal = MM.enPalabrasGrande(v), ops;
      if (L.modo === 'leer') {
        ops = MM.shuffle([v].concat(parecidos(v, ctx.apoyo ? 1 : 3)));
        return { enunciado: 'Marca el número.', leer: 'Marca el número ' + pal + '.', escena: A.escena(function () { return A.grande(pal, pal, 'palabra'); }),
          respuesta: { tipo: 'opcion', opciones: ops.map(MM.conPuntos), correcta: ops.indexOf(v), grandes: true }, explicacion: pal + ' se escribe ' + MM.conPuntos(v) + '.' };
      }
      if (L.modo === 'escribir') {
        return { enunciado: 'Escribe el número con cifras.', leer: 'Escribe el número ' + pal + '.', escena: A.escena(function () { return A.grande(pal, pal, 'palabra'); }),
          respuesta: { tipo: 'numeros', valores: [v], cifras: [n], etiquetas: true, texto: MM.conPuntos(v) }, explicacion: pal + ' = ' + MM.conPuntos(v) + '.' };
      }
      if (L.modo === 'valor') {
        var s = String(v), pos, guard = 0;
        do { pos = R(0, s.length - 1); guard++; } while (s[pos] === '0' && guard < 20);
        var dig = +s[pos], lugar = s.length - 1 - pos, valor = dig * Math.pow(10, lugar);
        var cand = [0, 1, 2, 3, 4, 5].filter(function (k) { return k < s.length && k !== lugar; }).map(function (k) { return dig * Math.pow(10, k); });
        ops = MM.shuffle([valor].concat(MM.shuffle(cand).slice(0, ctx.apoyo ? 1 : 3)));
        return { enunciado: 'En el número ' + MM.conPuntos(v) + ', ¿cuánto vale el ' + dig + ' marcado?',
          escena: A.escena(function () { return MM.el('div', { class: 'texto-grande numero' }, s.split('').map(function (c, i) { return MM.el('span', { class: i === pos ? 'cifra-marcada' : '', text: c }); })); }),
          respuesta: { tipo: 'opcion', opciones: ops.map(MM.conPuntos), correcta: ops.indexOf(valor), grandes: true },
          explicacion: 'Está en el lugar de las ' + MM.NOMBRE_LUGAR[MM.LUGARES[lugar]] + ': vale ' + MM.conPuntos(valor) + '.' };
      }
      if (L.modo === 'comparar') {
        var w = Math.random() < 0.2 ? v : parecidos(v, 1)[0] || v + 10;
        return { enunciado: '¿Qué signo va en medio?',
          escena: A.escena(function () { return MM.el('div', { class: 'comparacion' }, [MM.el('span', { text: MM.conPuntos(v) }), MM.el('span', { class: 'hueco-signo', text: '?' }), MM.el('span', { text: MM.conPuntos(w) })]); }),
          respuesta: { tipo: 'opcion', opciones: ['<', '=', '>'], correcta: v < w ? 0 : v === w ? 1 : 2, grandes: true, leer: false },
          explicacion: 'Compara cifra a cifra desde la izquierda: ' + MM.conPuntos(v) + (v < w ? ' < ' : v === w ? ' = ' : ' > ') + MM.conPuntos(w) + '.' };
      }
      // componer
      var cifs = String(v).split('').map(Number), partes = [];
      cifs.forEach(function (c, i) { if (c) partes.push(c + ' ' + MM.LUGARES[cifs.length - 1 - i]); });
      return { enunciado: '¿Qué número es? ' + partes.join(' + '),
        leer: '¿Qué número es? ' + cifs.map(function (c, i) { return c ? c + ' ' + MM.NOMBRE_LUGAR[MM.LUGARES[cifs.length - 1 - i]] : null; }).filter(Boolean).join(', '),
        respuesta: { tipo: 'numeros', valores: [v], cifras: [n], etiquetas: true, texto: MM.conPuntos(v) },
        explicacion: partes.join(' + ') + ' = ' + MM.conPuntos(v) + '. Donde no hay nada se pone un 0.' };
    }
  });

  // ================================================================ Redondeo
  function redondear(v, a) { return Math.round(v / a) * a; }
  var NIV_RED = [
    { curso: 2, desc: 'A la decena más cercana (con la recta)', a: 10, min: 11, max: 99 },
    { curso: 2, desc: 'A la centena más cercana', a: 100, min: 101, max: 999 },
    { curso: 4, desc: 'Al millar más cercano', a: 1000, min: 1001, max: 99999 },
    { curso: 5, desc: 'Números grandes a cualquier orden', a: 0, min: 10000, max: 9999999 },
    { curso: 5, desc: 'Decimales a la unidad y a la décima', a: -1 }
  ];
  MM.registrar({
    id: 'redondeo', bloque: 'numeros', titulo: 'Redondear y aproximar',
    temas: [{ c: 2, t: 2 }, { c: 2, t: 8 }, { c: 3, t: 2 }, { c: 4, t: 1 }, { c: 5, t: 1 }, { c: 5, t: 5 }, { c: 6, t: 4 }],
    niveles: NIV_RED,
    pista: function () { return 'Mira la cifra de la derecha del lugar al que redondeas: si es 5 o más, sube; si es menos de 5, se queda.'; },
    generar: function (nivel, ctx) {
      var L = NIV_RED[nivel - 1], v, res;
      if (L.a === -1) {
        var x = R(101, 999), alUnidad = Math.random() < 0.5; // x centésimas: 3,46
        var ent = Math.floor(x / 100), dec = x % 100;
        if (alUnidad) {
          res = Math.round(x / 100);
          return { enunciado: 'Redondea ' + ent + ',' + (dec < 10 ? '0' : '') + dec + ' a la unidad.', respuesta: { tipo: 'numeros', valores: [res] },
            explicacion: 'La primera cifra decimal es ' + Math.floor(dec / 10) + (Math.floor(dec / 10) >= 5 ? ': sube a ' + res : ': se queda en ' + res) + '.' };
        }
        var dd = Math.round(x / 10); // en décimas
        return { enunciado: 'Redondea ' + ent + ',' + (dec < 10 ? '0' : '') + dec + ' a las décimas.', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ',', { h: 1 }], valores: [Math.floor(dd / 10), dd % 10], cifras: [1, 1], texto: Math.floor(dd / 10) + ',' + dd % 10 },
          explicacion: 'Mira las centésimas (' + dec % 10 + '): ' + (dec % 10 >= 5 ? 'sube' : 'se queda') + '. Queda ' + Math.floor(dd / 10) + ',' + dd % 10 + '.' };
      }
      var a = L.a;
      if (!a) { v = R(L.min, L.max); a = Math.pow(10, R(1, nC(v) - 1)); }
      else do { v = R(L.min, L.max); } while (v % a === 0);
      res = redondear(v, a);
      var nombre = { 10: 'la decena', 100: 'la centena', 1000: 'el millar', 10000: 'la decena de millar', 100000: 'la centena de millar', 1000000: 'el millón' }[a];
      if (nivel <= 2) {
        var abajo = Math.floor(v / a) * a, arriba = abajo + a, ops = [abajo, arriba];
        return { enunciado: 'Redondea ' + v + ' a ' + nombre + ' más cercana. ¿Está más cerca de ' + abajo + ' o de ' + arriba + '?',
          escena: A.escena(function () { return MM.mat.recta({ min: abajo, max: arriba, paso: a / 10, flecha: v, etiqueta: function (x) { return x === abajo || x === arriba || (ctx.apoyo && x === abajo + a / 2); } }); }),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(res), grandes: true },
          explicacion: v + ' está más cerca de ' + res + (v - abajo === a / 2 ? ' (justo en medio: se redondea hacia arriba)' : '') + '.' };
      }
      return { enunciado: 'Redondea ' + MM.conPuntos(v) + ' a ' + nombre + '.', respuesta: { tipo: 'numeros', valores: [res], texto: MM.conPuntos(res), etiquetas: nC(res) > 3 },
        explicacion: MM.conPuntos(v) + ' redondeado a ' + nombre + ' es ' + MM.conPuntos(res) + '.' };
    }
  });

  // ================================================================ Ordinales
  var ORD = ['primero', 'segundo', 'tercero', 'cuarto', 'quinto', 'sexto', 'séptimo', 'octavo', 'noveno', 'décimo',
    'undécimo', 'duodécimo', 'decimotercero', 'decimocuarto', 'decimoquinto', 'decimosexto', 'decimoséptimo', 'decimoctavo', 'decimonoveno', 'vigésimo'];
  var CORREDORES = ['🐸', '🐢', '🐰', '🦊', '🐼', '🐯', '🐨', '🦁', '🐵', '🐧'];
  MM.registrar({
    id: 'ordinales', bloque: 'numeros', titulo: 'Números ordinales',
    temas: [{ c: 1, t: 12 }, { c: 3, t: 1 }],
    niveles: [
      { curso: 1, desc: '¿En qué puesto llega? (hasta el quinto)', n: 5 },
      { curso: 1, desc: '¿En qué puesto llega? (hasta el décimo)', n: 10 },
      { curso: 3, desc: 'Escribir los ordinales hasta el vigésimo', n: 20 }
    ],
    pista: function () { return 'Cuenta desde la meta (la bandera): el que está pegado a ella es el primero.'; },
    generar: function (nivel, ctx) {
      var ops;
      if (nivel <= 2) {
        var n = nivel === 1 ? 5 : (ctx.apoyo ? 6 : 10), fila = MM.shuffle(CORREDORES).slice(0, n), k = R(0, n - 1);
        var cand = [k]; while (cand.length < 3) { var o = R(0, n - 1); if (cand.indexOf(o) < 0) cand.push(o); }
        cand = MM.shuffle(cand);
        ops = cand.map(function (c) { return ORD[c] + ' (' + (c + 1) + '.º)'; });
        return { enunciado: 'Una carrera hacia la meta 🏁. ¿En qué puesto va el ' + fila[k] + '?',
          escena: A.escena(function () { return MM.el('div', { class: 'carrera' }, [MM.el('span', { class: 'meta', text: '🏁' })].concat(fila.map(function (a) { return MM.el('span', { class: 'corredor', text: a }); }))); }),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: cand.indexOf(k) },
          explicacion: 'Contando desde la meta, va ' + ORD[k] + ' (' + (k + 1) + '.º).' };
      }
      var j = R(0, 19), cs = [j]; while (cs.length < 3) { var q = R(Math.max(0, j - 3), Math.min(19, j + 3)); if (cs.indexOf(q) < 0) cs.push(q); }
      cs = MM.shuffle(cs);
      return { enunciado: '¿Cómo se lee ' + (j + 1) + '.º?', respuesta: { tipo: 'opcion', opciones: cs.map(function (c) { return ORD[c]; }), correcta: cs.indexOf(j) },
        explicacion: (j + 1) + '.º se lee ' + ORD[j] + '.' };
    }
  });
})(window.MM);
