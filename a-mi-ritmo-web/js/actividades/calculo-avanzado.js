/* Trucos de cálculo mental, operaciones combinadas, y porcentajes y proporcionalidad.
   Libro: cálculo mental de 1º–6º («¡Dale al coco!», «Cálculo mental»); 4º temas 2–4; 5º temas 2, 3; 6º temas 1, 7. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act;

  // ================================================================ Trucos de cálculo mental
  var NIV_TR = [
    { curso: 1, desc: 'Sumar y restar 10' },
    { curso: 2, desc: 'Sumar y restar decenas y centenas completas' },
    { curso: 3, desc: 'Sumar 9, 11, 19, 21… (redondear y ajustar)' },
    { curso: 3, desc: 'Doble y mitad' },
    { curso: 4, desc: 'Multiplicar y dividir por 10, 100 y 1.000' },
    { curso: 5, desc: 'Multiplicar por 5 y por 25' },
    { curso: 6, desc: 'Multiplicar por 0,5 y calcular el 10 %' }
  ];
  MM.registrar({
    id: 'trucos-calculo', bloque: 'calculo', titulo: 'Trucos de cálculo mental',
    temas: [{ c: 1, t: 9 }, { c: 2, t: 2 }, { c: 2, t: 3 }, { c: 2, t: 5 }, { c: 3, t: 5 }, { c: 3, t: 8 }, { c: 4, t: 3 }, { c: 5, t: 2 }, { c: 6, t: 7 }],
    niveles: NIV_TR,
    pista: function (nivel) {
      return ['', 'Sumar 10 es subir una decena: solo cambia la cifra de las decenas.',
        'Suma o resta solo las decenas (o las centenas); las unidades no cambian.',
        'Sumar 9 es sumar 10 y quitar 1. Sumar 11 es sumar 10 y poner 1 más.',
        'El doble es sumar el número dos veces. La mitad es repartirlo en dos partes iguales.',
        'Por 10, 100 o 1.000 se añaden 1, 2 o 3 ceros. Entre 10, 100 o 1.000 se quitan.',
        'Por 5: multiplica por 10 y haz la mitad. Por 25: multiplica por 100 y divide entre 4.',
        'Por 0,5 es la mitad. El 10 % es dividir entre 10.'][nivel];
    },
    generar: function (nivel, ctx) {
      var a, b, res, txt, expl;
      switch (nivel) {
        case 1: a = R(3, 89); b = Math.random() < 0.5 || a < 10 ? 10 : -10; res = a + b; txt = a + (b > 0 ? ' + 10' : ' − 10'); expl = 'Cambia solo la cifra de las decenas: ' + res + '.'; break;
        case 2: {
          var cent = Math.random() < 0.5; a = cent ? R(110, 899) : R(12, 89); b = (cent ? 100 : 10) * R(1, 4);
          if (Math.random() < 0.5 && a > b) { res = a - b; txt = a + ' − ' + b; } else { res = a + b; txt = a + ' + ' + b; }
          expl = 'Las ' + (cent ? 'centenas' : 'decenas') + ' cambian y lo demás se queda igual: ' + res + '.'; break;
        }
        case 3: {
          b = MM.pick([9, 11, 19, 21, 29, 31]); a = R(14, 78); res = a + b; txt = a + ' + ' + b;
          var red = Math.round(b / 10) * 10, aj = b - red; expl = a + ' + ' + red + ' = ' + (a + red) + (aj < 0 ? ', y quito ' + -aj : ', y sumo ' + aj) + ': ' + res + '.'; break;
        }
        case 4:
          if (Math.random() < 0.5) { a = R(6, 49); res = 2 * a; txt = 'El doble de ' + a; expl = a + ' + ' + a + ' = ' + res + '.'; }
          else { a = 2 * R(6, 49); res = a / 2; txt = 'La mitad de ' + a; expl = a + ' repartido en 2: ' + res + '.'; }
          break;
        case 5: {
          var p = MM.pick([10, 100, 1000]), ceros = String(p).length - 1;
          if (Math.random() < 0.5) { a = R(3, 99); res = a * p; txt = a + ' × ' + MM.conPuntos(p); expl = 'Añade ' + ceros + (ceros === 1 ? ' cero: ' : ' ceros: ') + MM.conPuntos(res) + '.'; }
          else { res = R(3, 99); a = res * p; txt = MM.conPuntos(a) + ' : ' + MM.conPuntos(p); expl = 'Quita ' + ceros + (ceros === 1 ? ' cero: ' : ' ceros: ') + res + '.'; }
          break;
        }
        case 6:
          if (Math.random() < 0.5) { a = 2 * R(3, 49); res = a * 5; txt = a + ' × 5'; expl = a + ' × 10 = ' + a * 10 + '; la mitad: ' + res + '.'; }
          else { a = 4 * R(2, 25); res = a * 25; txt = a + ' × 25'; expl = a + ' × 100 = ' + MM.conPuntos(a * 100) + '; entre 4: ' + MM.conPuntos(res) + '.'; }
          break;
        default:
          if (Math.random() < 0.5) { a = 2 * R(6, 99); res = a / 2; txt = a + ' × 0,5'; expl = 'Multiplicar por 0,5 es hacer la mitad: ' + res + '.'; }
          else { a = 10 * R(3, 99); res = a / 10; txt = 'El 10 % de ' + a; expl = 'El 10 % es dividir entre 10: ' + res + '.'; }
      }
      return { enunciado: 'Calcula de cabeza: ' + txt + (/^(El|La)/.test(txt) ? '.' : ' = ?'), leer: 'Calcula de cabeza: ' + txt, respuesta: { tipo: 'numeros', valores: [res], texto: MM.conPuntos(res) }, explicacion: expl };
    }
  });

  // ================================================================ Operaciones combinadas
  /** Una operación cada vez, en el orden correcto: paréntesis; después × y :; después + y −, de izquierda a derecha.
      tokens: [8, '-', 3, '×', '(', 2, '+', 1, ')'] → { valor, pasos: ['8 − 3 × 3', '8 − 9', …] } */
  function resolverPasos(tokens) {
    var t = tokens.slice(), pasos = [];
    function operar(seg) { // seg sin paréntesis: hace UNA operación
      var i = seg.findIndex(function (x, k) { return k % 2 === 1 && (x === '×' || x === ':'); });
      if (i < 0) i = 1;
      var a = seg[i - 1], b = seg[i + 1], op = seg[i];
      var v = op === '×' ? a * b : op === ':' ? a / b : op === '+' ? a + b : a - b;
      return seg.slice(0, i - 1).concat([v], seg.slice(i + 2));
    }
    var guard = 0;
    while (t.length > 1 && guard++ < 30) {
      var cierra = t.indexOf(')');
      if (cierra >= 0) {
        var abre = t.lastIndexOf('(', cierra), dentro = t.slice(abre + 1, cierra);
        dentro = dentro.length > 1 ? operar(dentro) : dentro;
        t = dentro.length === 1 ? t.slice(0, abre).concat(dentro, t.slice(cierra + 1)) : t.slice(0, abre + 1).concat(dentro, t.slice(cierra));
      } else t = operar(t);
      pasos.push(texto(t));
    }
    return { valor: t[0], pasos: pasos };
  }
  function texto(expr) { return expr.join(' ').replace(/\( /g, '(').replace(/ \)/g, ')').replace(/-/g, '−'); }
  MM.registrar({
    id: 'combinadas', bloque: 'calculo', titulo: 'Operaciones combinadas',
    temas: [{ c: 4, t: 2 }, { c: 4, t: 3 }, { c: 4, t: 4 }, { c: 5, t: 2 }, { c: 5, t: 3 }, { c: 6, t: 1 }],
    niveles: [
      { curso: 4, desc: 'Sumas y restas seguidas' },
      { curso: 4, desc: 'Primero multiplicar: 2 + 3 × 4' },
      { curso: 5, desc: 'Con paréntesis: (8 − 3) × 2' },
      { curso: 6, desc: 'Varias operaciones y paréntesis' }
    ],
    pista: function () { return 'Orden: primero lo de dentro del paréntesis; después multiplicaciones y divisiones; al final sumas y restas, de izquierda a derecha.'; },
    generar: function (nivel) {
      var e, r, guard = 0;
      do {
        var a = R(2, 12), b = R(2, 9), c = R(2, 9), d = R(1, 9);
        if (nivel === 1) e = [a + 10, '+', b, '-', c];
        else if (nivel === 2) e = MM.pick([[a, '+', b, '×', c], [a * 2 + 10, '-', b, '×', 2], [b, '×', c, '+', d]]);
        else if (nivel === 3) e = MM.pick([['(', a + c, '-', c, ')', '×', b], [a, '×', '(', b, '+', c, ')'], ['(', b * c, ':', c, ')', '+', a]]);
        else e = MM.pick([[a, '+', b, '×', '(', c, '+', d, ')'], ['(', a + 6, '-', 6, ')', '×', b, '-', c], [b * c, ':', c, '+', a, '×', 2]]);
        r = resolverPasos(e);
        guard++;
      } while (guard < 50 && (r.valor < 0 || !Number.isInteger(r.valor)));
      var leer = texto(e).replace(/\(/g, ' abre paréntesis ').replace(/\)/g, ' cierra paréntesis ').replace(/×/g, ' por ').replace(/:/g, ' entre ').replace(/−/g, ' menos ').replace(/\+/g, ' más ');
      return { enunciado: 'Calcula: ' + texto(e), leer: 'Calcula ' + leer,
        escena: A.escena(function () { return A.grande(texto(e), leer); }),
        respuesta: { tipo: 'numeros', valores: [r.valor] },
        explicacion: [texto(e)].concat(r.pasos).join(' → ') + '.' };
    }
  });

  // ================================================================ Porcentajes y proporcionalidad
  MM.registrar({
    id: 'porcentajes', bloque: 'fracciones', titulo: 'Porcentajes y proporcionalidad',
    temas: [{ c: 6, t: 7 }],
    niveles: [
      { curso: 6, desc: '¿Qué tanto por ciento está pintado? (cuadrícula de 100)' },
      { curso: 6, desc: 'El 50 %, 25 % y 10 % de una cantidad' },
      { curso: 6, desc: 'Cualquier tanto por ciento' },
      { curso: 6, desc: 'Descuentos y rebajas' },
      { curso: 6, desc: 'Proporcionalidad: reducción a la unidad' },
      { curso: 6, desc: 'Escalas en planos y mapas' }
    ],
    pista: function (nivel) {
      return ['', 'El tanto por ciento es cuántos de cada 100: cuenta los cuadraditos pintados.', 'El 50 % es la mitad; el 25 %, la cuarta parte; el 10 %, dividir entre 10.',
        'Calcula primero el 1 % (dividir entre 100) o el 10 % y multiplica.', 'Calcula cuánto te descuentan y réstalo del precio.',
        'Calcula primero cuánto vale uno (divide) y después multiplica.', '1 cm en el plano son tantos cm en la realidad como dice la escala.'][nivel];
    },
    generar: function (nivel, ctx) {
      var p, c, v;
      if (nivel === 1) { p = R(3, 97); return { enunciado: '¿Qué tanto por ciento de la cuadrícula está pintado?', escena: A.escena(function () { return MM.mat.cuadricula(100, p); }), respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' %'], valores: [p], cifras: [2] }, explicacion: p + ' de 100 cuadraditos: ' + p + ' %.' }; }
      if (nivel === 2) { p = MM.pick([50, 25, 10]); c = (p === 25 ? 4 : p === 50 ? 2 : 10) * R(3, 40); v = c * p / 100; return { enunciado: '¿Cuánto es el ' + p + ' % de ' + c + '?', respuesta: { tipo: 'numeros', valores: [v] }, explicacion: 'El ' + p + ' % es ' + (p === 50 ? 'la mitad' : p === 25 ? 'la cuarta parte' : 'dividir entre 10') + ': ' + c + ' → ' + v + '.' }; }
      if (nivel === 3) { p = MM.pick([20, 30, 40, 60, 70, 75, 80, 5, 15]); c = 20 * R(2, 30); v = c * p / 100; return { enunciado: '¿Cuánto es el ' + p + ' % de ' + c + '?', respuesta: { tipo: 'numeros', valores: [v] }, explicacion: c + ' × ' + p + ' : 100 = ' + v + '.' }; }
      if (nivel === 4) { p = MM.pick([10, 20, 25, 50]); c = 20 * R(2, 15); v = c - c * p / 100; return { enunciado: 'Unas zapatillas cuestan ' + c + ' € y tienen un ' + p + ' % de descuento. ¿Cuánto pagas?', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' €'], valores: [v] }, explicacion: 'Descuento: ' + p + ' % de ' + c + ' = ' + c * p / 100 + ' €. Pagas ' + c + ' − ' + c * p / 100 + ' = ' + v + ' €.' }; }
      if (nivel === 5) { var u = R(2, 9), n1 = R(2, 6), n2 = R(3, 12); if (n2 === n1) n2++; return { enunciado: n1 + ' cuadernos cuestan ' + n1 * u + ' €. ¿Cuánto cuestan ' + n2 + ' cuadernos?', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' €'], valores: [n2 * u] }, explicacion: 'Un cuaderno: ' + n1 * u + ' : ' + n1 + ' = ' + u + ' €. ' + n2 + ' cuadernos: ' + n2 + ' × ' + u + ' = ' + n2 * u + ' €.' }; }
      var esc = MM.pick([[100000, 'km', 1], [1000, 'm', 10], [100, 'm', 1]]), cm = R(2, 9), real = cm * esc[0] / (esc[1] === 'km' ? 100000 : 100);
      return { enunciado: 'En un mapa a escala 1 : ' + MM.conPuntos(esc[0]) + ', dos pueblos están a ' + cm + ' cm. ¿A cuántos ' + (esc[1] === 'km' ? 'kilómetros' : 'metros') + ' están en la realidad?',
        respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' ' + esc[1]], valores: [real], texto: MM.conPuntos(real) + ' ' + esc[1] },
        explicacion: 'Cada cm del mapa son ' + MM.conPuntos(esc[0]) + ' cm reales. ' + cm + ' × ' + MM.conPuntos(esc[0]) + ' = ' + MM.conPuntos(cm * esc[0]) + ' cm = ' + MM.conPuntos(real) + ' ' + esc[1] + '.' };
    }
  });
})(window.MM);
