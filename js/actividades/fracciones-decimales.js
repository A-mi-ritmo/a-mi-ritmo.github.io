/* Bloque 4: Fracciones y decimales, siempre partiendo de un dibujo. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act;
  var NOMBRE_DEN = { 2: 'medios', 3: 'tercios', 4: 'cuartos', 5: 'quintos', 6: 'sextos', 7: 'séptimos', 8: 'octavos', 9: 'novenos', 10: 'décimos' };
  var UNO = { 2: 'un medio', 3: 'un tercio', 4: 'un cuarto', 5: 'un quinto', 6: 'un sexto', 8: 'un octavo' };

  function fracNodo(n, d) { return MM.el('span', { class: 'fraccion-tpl fija' }, [MM.el('span', { class: 'num', text: n }), MM.el('span', { class: 'den', text: d })]); }
  function figura(den, pintadas, tipo, opts) {
    return tipo === 'circulo' ? MM.mat.circuloFraccion(den, pintadas, opts) : MM.mat.barraFraccion(den, pintadas, opts);
  }
  function coma(v) { return String(v).replace('.', ','); }

  // ---------------------------------------------------------------- 14. Fracciones
  MM.registrar({
    id: 'fracciones', bloque: 'fracciones', titulo: 'Fracciones',
    niveles: [
      { curso: 1, desc: '¿Está partido en partes iguales?' },
      { curso: 2, desc: 'Medios, tercios y cuartos: ¿qué parte está pintada?' },
      { curso: 2, desc: 'Colorear una fracción' },
      { curso: 3, desc: 'Escribir la fracción pintada (hasta octavos)' },
      { curso: 3, desc: 'Fracción de una cantidad (un tercio de 12)' },
      { curso: 4, desc: 'Comparar fracciones con barras' },
      { curso: 4, desc: 'Fracciones equivalentes' },
      { curso: 4, desc: 'Fracciones en la recta numérica' },
      { curso: 4, desc: 'Sumar y restar fracciones con el mismo denominador' }
    ],
    generar: function (nivel, ctx) {
      var den, num, tipo = MM.pick(['circulo', 'barra']);
      switch (nivel) {
        case 1: {
          var iguales = Math.random() < 0.5; den = R(2, 4);
          var t = iguales ? tipo : 'barra';
          return { enunciado: '¿Está partido en partes iguales?',
            escena: A.escena(function () { return figura(den, 0, t, { desiguales: !iguales }); }),
            respuesta: { tipo: 'opcion', opciones: ['👍 Sí, son iguales', '👎 No son iguales'], correcta: iguales ? 0 : 1, grandes: true } };
        }
        case 2: {
          den = R(2, 4);
          var ops = ['un medio (½)', 'un tercio (⅓)', 'un cuarto (¼)'];
          return { enunciado: '¿Qué parte está pintada?',
            escena: A.escena(function () { return figura(den, 1, tipo); }),
            respuesta: { tipo: 'opcion', opciones: ops, correcta: den - 2 },
            explicacion: 'Está partido en ' + den + ' partes iguales y hay 1 pintada: ' + UNO[den] + '.' };
        }
        case 3: {
          den = R(2, 6); num = R(1, den - 1);
          return { enunciado: 'Colorea ' + num + '/' + den + '. Toca las partes para pintarlas.',
            leer: 'Colorea ' + num + ' partido por ' + den,
            escena: A.escena(function () { return MM.el('div', { class: 'fraccion-grande' }, [fracNodo(num, den)]); }),
            respuesta: {
              tipo: 'custom', texto: num + ' de ' + den + ' partes pintadas',
              montar: function (cont, modo) {
                var on = {}, bloqueado = false;
                var fig = figura(den, [], tipo, modo === 'print' ? {} : { onParte: function (i, el) {
                  if (bloqueado) return;
                  on[i] = !on[i]; el.setAttribute('fill', on[i] ? '#c03a8a' : '#fff');
                } });
                cont.appendChild(fig);
                if (modo === 'print') return null;
                function n() { return Object.keys(on).filter(function (k) { return on[k]; }).length; }
                return {
                  valor: n, completo: function () { return n() > 0; },
                  mostrarSolucion: function () { bloqueado = true; fig._partes.forEach(function (p, i) { p.setAttribute('fill', i < num ? '#2e9d55' : '#fff'); }); },
                  marcarBien: function () { bloqueado = true; }
                };
              },
              correcto: function (v) { return v === num; }
            } };
        }
        case 4:
          den = R(2, 8); num = R(1, den - 1);
          return { enunciado: '¿Qué fracción está pintada?',
            escena: A.escena(function () {
              return [figura(den, num, tipo), ctx.apoyo ? MM.el('p', { class: 'pista', text: 'Arriba: las partes pintadas. Abajo: las partes que hay en total.' }) : null];
            }),
            respuesta: { tipo: 'numeros', plantilla: [{ fr: [{ h: 0 }, { h: 1 }] }], valores: [num, den], cifras: [1, 1] },
            explicacion: 'Hay ' + num + ' partes pintadas de ' + den + ': ' + num + '/' + den + '.' };
        case 5: {
          den = R(2, 5); var q = R(2, 5), total = den * q, e = MM.pick(MM.EMOJIS);
          return { enunciado: '¿Cuánto es ' + UNO[den] + ' de ' + total + '? Reparte ' + total + ' en ' + den + ' grupos iguales.',
            escena: A.escena(function () { return ctx.apoyo ? MM.mat.grupos(den, q, e) : MM.mat.objetos(total, e); }),
            respuesta: { tipo: 'numeros', plantilla: [{ nodo: fracNodo(1, den) }, ' de ' + total + ' = ', { h: 0 }], valores: [q], cifras: [1] },
            explicacion: total + ' ÷ ' + den + ' = ' + q + '.' };
        }
        case 6: {
          var a, b, c, d;
          if (Math.random() < 0.5) { d = b = R(3, 8); a = R(1, b - 1); do { c = R(1, d - 1); } while (c === a && Math.random() < 0.7); }
          else { a = c = R(1, 3); b = R(a + 1, 8); do { d = R(a + 1, 8); } while (d === b && Math.random() < 0.7); }
          var va = a / b, vc = c / d, correcta = Math.abs(va - vc) < 1e-9 ? 1 : va < vc ? 0 : 2;
          return { enunciado: 'Compara las fracciones. Mira las barras: ¿cuál tiene más parte pintada?',
            escena: A.escena(function () {
              return [MM.el('div', { class: 'comparacion' }, [fracNodo(a, b), MM.el('span', { class: 'hueco-signo', text: '?' }), fracNodo(c, d)]),
                MM.el('div', { class: 'barras-apiladas' }, [MM.mat.barraFraccion(b, a, { ancho: 360, alto: 44 }), MM.mat.barraFraccion(d, c, { ancho: 360, alto: 44, color: '#2a6fdb' })])];
            }),
            respuesta: { tipo: 'opcion', opciones: ['<', '=', '>'], correcta: correcta, grandes: true, leer: false } };
        }
        case 7: {
          var pares = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5]];
          var p = MM.pick(pares), m = R(2, p[1] <= 3 ? 4 : 2);
          return { enunciado: 'Completa la fracción equivalente. Las dos barras tienen pintado lo mismo.',
            escena: A.escena(function () { return MM.el('div', { class: 'barras-apiladas' }, [MM.mat.barraFraccion(p[1], p[0], { ancho: 360, alto: 44 }), MM.mat.barraFraccion(p[1] * m, p[0] * m, { ancho: 360, alto: 44, color: '#2a6fdb' })]); }),
            respuesta: { tipo: 'numeros', plantilla: [{ nodo: fracNodo(p[0], p[1]) }, ' = ', { fr: [{ h: 0 }, p[1] * m] }], valores: [p[0] * m], cifras: [String(p[0] * m).length] },
            explicacion: 'Si partes cada trozo en ' + m + ', tienes ' + p[0] * m + ' de ' + p[1] * m + '.' };
        }
        case 9: {
          den = R(3, 10);
          var resta = Math.random() < 0.4, x, y2, res;
          if (resta) { x = R(2, den - 1); y2 = R(1, x - 1); res = x - y2; } else { x = R(1, den - 1); y2 = R(1, den - x); res = x + y2; }
          var signo = resta ? ' − ' : ' + ';
          return {
            enunciado: (resta ? 'Resta' : 'Suma') + ' las fracciones. Fíjate: el número de abajo no cambia.',
            leer: (resta ? 'Resta ' : 'Suma ') + x + ' ' + NOMBRE_DEN[den] + signo + y2 + ' ' + NOMBRE_DEN[den],
            escena: ctx.apoyo ? A.escena(function () { return MM.el('div', { class: 'barras-apiladas' }, [MM.mat.barraFraccion(den, x, { ancho: 360, alto: 40 }), MM.mat.barraFraccion(den, y2, { ancho: 360, alto: 40, color: resta ? '#e57373' : '#2a6fdb' })]); }) : null,
            respuesta: { tipo: 'numeros', plantilla: [{ nodo: fracNodo(x, den) }, signo, { nodo: fracNodo(y2, den) }, ' = ', { fr: [{ h: 0 }, den] }], valores: [res], cifras: [String(res).length] },
            pista: 'Los trozos son del mismo tamaño (' + NOMBRE_DEN[den] + '), así que solo ' + (resta ? 'restas' : 'sumas') + ' los de arriba.',
            explicacion: x + signo + y2 + ' = ' + res + ' ' + (NOMBRE_DEN[den] || 'partes') + ': ' + res + '/' + den + '.',
            dibujoSolucion: function (c) {
              c.appendChild(MM.el('div', { class: 'barras-apiladas' }, [
                MM.mat.barraFraccion(den, x, { ancho: 300, alto: 30 }),
                MM.mat.barraFraccion(den, y2, { ancho: 300, alto: 30, color: resta ? '#e57373' : '#2a6fdb' }),
                MM.mat.barraFraccion(den, res, { ancho: 300, alto: 30, color: '#2e9d55' })
              ]));
            }
          };
        }
        default: {
          den = R(2, 8); num = R(1, den - 1);
          return { enunciado: '¿Qué fracción señala la flecha?',
            escena: A.escena(function () { return MM.mat.recta({ min: 0, max: 1, paso: 1 / den, flecha: num / den, etiqueta: function (x) { return x === 0 || x === 1; } }); }),
            respuesta: { tipo: 'numeros', plantilla: [{ fr: [{ h: 0 }, { h: 1 }] }], valores: [num, den], cifras: [1, 1] },
            explicacion: 'De 0 a 1 hay ' + den + ' saltos iguales; la flecha está en el salto ' + num + ': ' + num + '/' + den + '.' };
        }
      }
    }
  });

  // ---------------------------------------------------------------- 15. Decimales
  function monedas(euros, cents) {
    var cont = MM.el('div', { class: 'monedas' });
    function moneda(txt, cls) { cont.appendChild(MM.el('span', { class: 'moneda ' + cls, text: txt })); }
    var e2 = Math.floor(euros / 2), e1 = euros % 2;
    for (var i = 0; i < e2; i++) moneda('2€', 'm-euro2');
    for (i = 0; i < e1; i++) moneda('1€', 'm-euro');
    [50, 20, 10, 5].forEach(function (v) { while (cents >= v) { moneda(v + 'c', v >= 10 ? 'm-oro' : 'm-cobre'); cents -= v; } });
    return cont;
  }

  MM.registrar({
    id: 'decimales', bloque: 'fracciones', titulo: 'Decimales y dinero',
    niveles: [
      { curso: 4, desc: 'Décimas con la cuadrícula (0,3)' },
      { curso: 4, desc: 'De fracción a decimal (3/10 = 0,3)' },
      { curso: 4, desc: 'Euros y céntimos' },
      { curso: 5, desc: 'Centésimas con la cuadrícula de 100' },
      { curso: 5, desc: 'Comparar decimales' },
      { curso: 5, desc: 'Decimales en la recta (de 0 a 2)' }
    ],
    generar: function (nivel, ctx) {
      var n;
      switch (nivel) {
        case 1:
          n = R(1, 9);
          return { enunciado: 'La cuadrícula tiene 10 tiras. ¿Qué número decimal está pintado?', escena: A.escena(function () { return MM.mat.cuadricula(10, n); }),
            respuesta: { tipo: 'numeros', plantilla: ['0,', { h: 0 }], valores: [n], cifras: [1] }, explicacion: n + ' de 10 tiras = ' + n + ' décimas = 0,' + n + '.' };
        case 2:
          n = R(1, 9);
          if (Math.random() < 0.5) return { enunciado: 'Escribe la fracción como número decimal.', escena: ctx.apoyo ? A.escena(function () { return MM.mat.cuadricula(10, n); }) : null,
            respuesta: { tipo: 'numeros', plantilla: [{ nodo: fracNodo(n, 10) }, ' = 0,', { h: 0 }], valores: [n], cifras: [1] } };
          return { enunciado: 'Escribe el número decimal como fracción.', escena: ctx.apoyo ? A.escena(function () { return MM.mat.cuadricula(10, n); }) : null,
            respuesta: { tipo: 'numeros', plantilla: ['0,' + n + ' = ', { fr: [{ h: 0 }, 10] }], valores: [n], cifras: [1] } };
        case 4:
          do { n = R(11, 99); } while (n % 10 === 0);
          return { enunciado: 'La cuadrícula tiene 100 cuadraditos. ¿Qué número decimal está pintado?', escena: A.escena(function () { return MM.mat.cuadricula(100, n); }),
            respuesta: { tipo: 'numeros', plantilla: ['0,', { h: 0 }], valores: [n], cifras: [2] }, explicacion: n + ' de 100 = ' + n + ' centésimas = 0,' + n + '.' };
        case 3: {
          var eu = R(0, 5), ce = R(2, 19) * 5;
          return { enunciado: '¿Cuánto dinero hay? Cuenta primero los euros y después los céntimos.', escena: A.escena(function () { return monedas(eu, ce); }),
            respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ',', { h: 1 }, ' €'], valores: [eu, ce], cifras: [1, 2], texto: eu + ',' + (ce < 10 ? '0' : '') + ce + ' €' },
            explicacion: eu + ' euros y ' + ce + ' céntimos: ' + eu + ',' + ce + ' €.' };
        }
        case 5: {
          var a = R(1, 19) / 10, b = R(1, 19) / 10;
          if (Math.random() < 0.3) b = a;
          var correcta = a < b ? 0 : a === b ? 1 : 2;
          return { enunciado: '¿Qué signo va en medio?',
            escena: A.escena(function () {
              return [MM.el('div', { class: 'comparacion' }, [MM.el('span', { text: coma(a) }), MM.el('span', { class: 'hueco-signo', text: '?' }), MM.el('span', { text: coma(b) })]),
                ctx.apoyo ? MM.mat.recta({ min: 0, max: 2, paso: 0.1, formato: coma, etiqueta: function (x) { return x === 0 || x === 1 || x === 2; }, puntos: [{ v: a, texto: coma(a) }, { v: b, texto: coma(b), color: '#c03a8a' }] }) : null];
            }),
            respuesta: { tipo: 'opcion', opciones: ['<', '=', '>'], correcta: correcta, grandes: true, leer: false } };
        }
        default: {
          do { n = R(1, 19); } while (n === 10);
          return { enunciado: '¿Qué número decimal señala la flecha?',
            escena: A.escena(function () { return MM.mat.recta({ min: 0, max: 2, paso: 0.1, flecha: n / 10, formato: coma, grande: function (x) { return Math.abs(x * 2 - Math.round(x * 2)) < 1e-9; }, etiqueta: function (x) { return x === 0 || x === 1 || x === 2 || (ctx.apoyo && x === 0.5) || (ctx.apoyo && x === 1.5); } }); }),
            respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ',', { h: 1 }], valores: [Math.floor(n / 10), n % 10], cifras: [1, 1] } };
        }
      }
    }
  });
})(window.MM);
