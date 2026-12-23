/* Fracciones y decimales ampliados (4º–6º): propias e impropias, número mixto, simplificar, operaciones;
   milésimas y operaciones con decimales. Libro: 4º tema 5; 5º temas 4–6; 6º temas 4, 5. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act;
  function mcd(a, b) { return b ? mcd(b, a % b) : a; }
  function frac(n, d) { return MM.el('span', { class: 'fraccion-tpl fraccion-op' }, [MM.el('span', { class: 'num', text: n }), MM.el('span', { class: 'den', text: d })]); }
  function fracTxt(n, d) { return n + '/' + d; }
  /** Respuesta de fracción que acepta cualquier fracción equivalente (salvo si exacta = true). */
  function respFraccion(n, d, exacta, delante) {
    var g = mcd(n, d), rn = n / g, rd = d / g;
    return { tipo: 'numeros', plantilla: (delante || []).concat([{ fr: [{ h: 0 }, { h: 1 }] }]), valores: [rn, rd], cifras: [String(n).length + 1, String(d).length + 1],
      validar: exacta ? null : function (v) { return v[0] != null && v[1] && v[0] * rd === v[1] * rn; }, texto: fracTxt(rn, rd) + (g > 1 && !exacta ? ' (o ' + fracTxt(n, d) + ')' : '') };
  }
  function opFracciones(a, b, c, d, op) {
    if (op === '+') return [a * d + c * b, b * d];
    if (op === '−') return [a * d - c * b, b * d];
    if (op === '×') return [a * c, b * d];
    return [a * d, b * c];
  }

  MM.registrar({
    id: 'fracciones-avanzado', bloque: 'fracciones', titulo: 'Fracciones: mixtos, simplificar y operar',
    temas: [{ c: 4, t: 5 }, { c: 5, t: 4 }, { c: 6, t: 5 }],
    niveles: [
      { curso: 4, desc: 'Fracciones propias e impropias' },
      { curso: 5, desc: 'De número mixto a fracción' },
      { curso: 5, desc: 'De fracción a número mixto' },
      { curso: 6, desc: 'Simplificar: fracción irreducible' },
      { curso: 6, desc: 'Sumar y restar con distinto denominador' },
      { curso: 6, desc: 'Multiplicar fracciones' },
      { curso: 6, desc: 'Dividir fracciones' }
    ],
    pista: function (nivel) {
      return ['', 'Propia: el numerador (arriba) es menor que el denominador; vale menos de 1. Impropia: el de arriba es mayor o igual; vale 1 o más.',
        'Multiplica el número entero por el denominador y suma el numerador.', 'Divide el numerador entre el denominador: el cociente son los enteros y el resto, el nuevo numerador.',
        'Divide arriba y abajo entre el mismo número hasta que no se pueda más.', 'Busca un denominador común (el mcm), pasa las dos fracciones a ese denominador y suma o resta los numeradores.',
        'Multiplica numerador por numerador y denominador por denominador.', 'Multiplica en cruz: numerador de la primera por denominador de la segunda (arriba) y denominador de la primera por numerador de la segunda (abajo).'][nivel];
    },
    generar: function (nivel, ctx) {
      var n, d, e, a, b, c, dd, r;
      switch (nivel) {
        case 1:
          d = R(2, 9); n = Math.random() < 0.5 ? R(1, d - 1) : R(d, 2 * d + 3);
          return { enunciado: '¿Esta fracción es propia o impropia?', leer: '¿' + n + ' partido por ' + d + ' es propia o impropia?', escena: A.escena(function () { return frac(n, d); }),
            respuesta: { tipo: 'opcion', opciones: ['Propia (menos de 1)', 'Impropia (1 o más)'], correcta: n < d ? 0 : 1 },
            explicacion: n + (n < d ? ' es menor que ' : ' es mayor o igual que ') + d + ': es ' + (n < d ? 'propia.' : 'impropia.') };
        case 2:
          d = R(2, 8); e = R(1, 4); n = R(1, d - 1);
          return { enunciado: 'Escribe el número mixto como fracción.', leer: 'Escribe ' + e + ' y ' + n + ' partido por ' + d + ' como fracción.',
            escena: A.escena(function () { return MM.el('div', { class: 'fila-escena' }, [MM.el('span', { class: 'fraccion-grande', text: e }), frac(n, d)]); }),
            respuesta: { tipo: 'numeros', plantilla: [{ fr: [{ h: 0 }, String(d)] }], valores: [e * d + n], texto: fracTxt(e * d + n, d) },
            explicacion: e + ' × ' + d + ' + ' + n + ' = ' + (e * d + n) + ': ' + fracTxt(e * d + n, d) + '.' };
        case 3:
          d = R(2, 8); e = R(1, 4); n = e * d + R(1, d - 1);
          return { enunciado: 'Escribe la fracción como número mixto.', leer: 'Escribe ' + n + ' partido por ' + d + ' como número mixto.', escena: A.escena(function () { return frac(n, d); }),
            respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' y ', { fr: [{ h: 1 }, String(d)] }], valores: [Math.floor(n / d), n % d], texto: Math.floor(n / d) + ' y ' + fracTxt(n % d, d) },
            explicacion: n + ' : ' + d + ' = ' + Math.floor(n / d) + ' y sobran ' + n % d + ': ' + Math.floor(n / d) + ' y ' + fracTxt(n % d, d) + '.' };
        case 4: {
          var base = MM.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 6], [5, 6], [3, 7], [4, 9]]), k = R(2, ctx.apoyo ? 4 : 8);
          n = base[0] * k; d = base[1] * k;
          return { enunciado: 'Simplifica hasta la fracción irreducible.', leer: 'Simplifica ' + n + ' partido por ' + d + '.', escena: A.escena(function () { return frac(n, d); }),
            respuesta: respFraccion(base[0], base[1], true),
            explicacion: 'Divide ' + n + ' y ' + d + ' entre ' + k + ': ' + fracTxt(base[0], base[1]) + '. Ya no se puede simplificar más.' };
        }
        default: {
          var op = nivel === 5 ? MM.pick(['+', '−']) : nivel === 6 ? '×' : ':';
          do { b = R(2, 6); a = R(1, b - 1); dd = R(2, 6); c = R(1, dd - 1); r = opFracciones(a, b, c, dd, op); } while (r[0] <= 0 || (nivel === 5 && b === dd));
          var paso = op === '+' || op === '−' ? 'Denominador común ' + b * dd + ': ' + fracTxt(a * dd, b * dd) + ' ' + op + ' ' + fracTxt(c * b, b * dd) + ' = ' + fracTxt(r[0], r[1])
            : op === '×' ? a + ' × ' + c + ' = ' + r[0] + ' y ' + b + ' × ' + dd + ' = ' + r[1] + ': ' + fracTxt(r[0], r[1])
            : 'En cruz: ' + a + ' × ' + dd + ' = ' + r[0] + ' y ' + b + ' × ' + c + ' = ' + r[1] + ': ' + fracTxt(r[0], r[1]);
          var g = mcd(r[0], r[1]);
          return { enunciado: 'Calcula (puedes simplificar el resultado o dejarlo así).', leer: 'Calcula ' + a + ' partido por ' + b + ({ '+': ' más ', '−': ' menos ', '×': ' por ', ':': ' entre ' })[op] + c + ' partido por ' + dd,
            escena: A.escena(function () { return MM.el('div', { class: 'fila-escena' }, [frac(a, b), MM.el('span', { class: 'signo-grande', text: op }), frac(c, dd), MM.el('span', { class: 'signo-grande', text: '=' })]); }),
            respuesta: respFraccion(r[0], r[1], false),
            explicacion: paso + (g > 1 ? ', que simplificada es ' + fracTxt(r[0] / g, r[1] / g) : '') + '.' };
        }
      }
    }
  });

  // ================================================================ Decimales: milésimas y operaciones
  function dec(x, nd) { var f = Math.pow(10, nd), c = Math.round(x * f); return { e: Math.floor(c / f), d: c % f, t: Math.floor(c / f) + (nd ? ',' + String(c % f).padStart(nd, '0') : '') }; }
  function respDecimal(x, nd, unidad) {
    var v = dec(x, nd);
    return { tipo: 'numeros', plantilla: [{ h: 0 }, ',', { h: 1 }].concat(unidad ? [' ' + unidad] : []), valores: [v.e, v.d], cifras: [Math.max(1, String(v.e).length), nd], texto: v.t + (unidad ? ' ' + unidad : '') };
  }
  var LUG_DEC = ['unidades', 'décimas', 'centésimas', 'milésimas'];
  MM.registrar({
    id: 'decimales-operaciones', bloque: 'fracciones', titulo: 'Decimales: milésimas y operaciones',
    temas: [{ c: 4, t: 6 }, { c: 5, t: 5 }, { c: 5, t: 6 }, { c: 6, t: 4 }],
    niveles: [
      { curso: 5, desc: 'Décimas, centésimas y milésimas: ¿cuánto vale la cifra?' },
      { curso: 4, desc: 'Sumar y restar decimales' },
      { curso: 5, desc: 'Multiplicar y dividir por 10, 100 y 1.000' },
      { curso: 5, desc: 'Decimal por número natural' },
      { curso: 6, desc: 'Decimal por decimal' },
      { curso: 6, desc: 'Decimal entre número natural' }
    ],
    pista: function (nivel) {
      return ['', 'Después de la coma: la primera cifra son décimas, la segunda centésimas y la tercera milésimas.', 'Coloca las comas una debajo de otra y opera como siempre; la coma baja en el mismo sitio.',
        'Por 10, 100, 1.000 la coma se mueve 1, 2 o 3 lugares a la derecha; entre 10, 100, 1.000, a la izquierda.',
        'Multiplica sin coma y después pon tantos decimales como tenía el número decimal.', 'Multiplica sin comas y pon en el resultado tantos decimales como tienen los dos números juntos.',
        'Divide como siempre y, al bajar la primera cifra decimal, pon la coma en el cociente.'][nivel];
    },
    generar: function (nivel, ctx) {
      var a, b, x;
      if (nivel === 1) {
        var s = R(1, 9) + ',' + R(100, 999), cifras = s.split(','), pos = R(0, 3), dig = pos === 0 ? cifras[0] : cifras[1][pos - 1];
        var ops = LUG_DEC.map(function (l) { return dig + ' ' + l; });
        return { enunciado: 'En el número ' + s + ', ¿cuánto vale la cifra marcada?',
          escena: A.escena(function () { return MM.el('div', { class: 'texto-grande numero' }, s.split('').map(function (c, i) { var p = i === 0 ? 0 : i - 1; return MM.el('span', { class: i !== 1 && p === pos ? 'cifra-marcada' : '', text: c }); })); }),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: pos },
          explicacion: 'Está en el lugar de las ' + LUG_DEC[pos] + ': vale ' + dig + ' ' + LUG_DEC[pos] + '.' };
      }
      if (nivel === 2) {
        a = R(105, 999) / 100; b = R(105, 899) / 100;
        var suma = Math.random() < 0.5 || a < b;
        x = suma ? a + b : a - b;
        return { enunciado: 'Calcula: ' + dec(a, 2).t + (suma ? ' + ' : ' − ') + dec(b, 2).t, respuesta: respDecimal(x, 2),
          explicacion: 'Con las comas en columna: ' + dec(a, 2).t + (suma ? ' + ' : ' − ') + dec(b, 2).t + ' = ' + dec(x, 2).t + '.' };
      }
      if (nivel === 3) {
        var p = MM.pick([10, 100, 1000]), por = Math.random() < 0.5;
        a = R(101, 9999) / 1000;
        if (por) { x = a * p; var nd = Math.max(0, 3 - String(p).length + 1); return { enunciado: 'Calcula: ' + dec(a, 3).t + ' × ' + MM.conPuntos(p), respuesta: nd ? respDecimal(x, nd) : { tipo: 'numeros', valores: [Math.round(x)] }, explicacion: 'La coma se mueve ' + (String(p).length - 1) + ' lugares a la derecha: ' + dec(x, nd).t + '.' }; }
        a = R(12, 999); x = a / p; var nd2 = String(p).length - 1;
        return { enunciado: 'Calcula: ' + a + ' : ' + MM.conPuntos(p), respuesta: respDecimal(x, nd2), explicacion: 'La coma se mueve ' + nd2 + ' lugares a la izquierda: ' + dec(x, nd2).t + '.' };
      }
      if (nivel === 4) { a = R(11, 99) / 10; b = R(2, 9); x = a * b; return { enunciado: 'Calcula: ' + dec(a, 1).t + ' × ' + b, respuesta: respDecimal(x, 1), explicacion: Math.round(a * 10) + ' × ' + b + ' = ' + Math.round(a * 10) * b + '; con un decimal: ' + dec(x, 1).t + '.' }; }
      if (nivel === 5) { a = R(11, 49) / 10; b = R(11, 39) / 10; x = a * b; return { enunciado: 'Calcula: ' + dec(a, 1).t + ' × ' + dec(b, 1).t + ' (escribe dos decimales)', respuesta: respDecimal(x, 2), explicacion: Math.round(a * 10) + ' × ' + Math.round(b * 10) + ' = ' + Math.round(a * 10) * Math.round(b * 10) + '; con dos decimales: ' + dec(x, 2).t + '.' }; }
      b = R(2, 9); x = R(11, 99) / 10; a = x * b;
      return { enunciado: 'Calcula: ' + dec(a, 1).t + ' : ' + b, respuesta: respDecimal(x, 1), explicacion: dec(a, 1).t + ' : ' + b + ' = ' + dec(x, 1).t + ' (prueba: ' + dec(x, 1).t + ' × ' + b + ' = ' + dec(a, 1).t + ').' };
    }
  });
})(window.MM);
