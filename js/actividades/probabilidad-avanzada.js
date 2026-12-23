/* Probabilidad ampliada (6º tema 12): regla de Laplace y técnicas de conteo. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act;
  function mcd(a, b) { return b ? mcd(b, a % b) : a; }
  function respFraccion(n, d) {
    var g = mcd(n, d);
    return { tipo: 'numeros', plantilla: [{ fr: [{ h: 0 }, { h: 1 }] }], valores: [n / g, d / g], cifras: [2, 2],
      validar: function (v) { return v[0] != null && v[1] && v[0] * d === v[1] * n; }, texto: n + '/' + d + (g > 1 ? ' = ' + n / g + '/' + d / g : '') };
  }
  var COLORES = [['🔴', 'rojas'], ['🔵', 'azules'], ['🟢', 'verdes'], ['🟡', 'amarillas']];
  var SUCESOS_DADO = [['un número par', [2, 4, 6]], ['un número impar', [1, 3, 5]], ['un 6', [6]], ['un número mayor que 4', [5, 6]], ['un número menor que 3', [1, 2]], ['un múltiplo de 3', [3, 6]], ['un número menor que 7', [1, 2, 3, 4, 5, 6]]];
  MM.registrar({
    id: 'probabilidad-avanzada', bloque: 'geometria', titulo: 'Probabilidad: regla de Laplace y conteo',
    temas: [{ c: 6, t: 12 }],
    niveles: [
      { curso: 6, desc: 'Regla de Laplace con un dado' },
      { curso: 6, desc: 'Regla de Laplace con una bolsa de bolas' },
      { curso: 6, desc: 'Contar combinaciones (camisetas y pantalones…)' },
      { curso: 6, desc: '¿Cuántos resultados posibles? (diagrama de árbol)' }
    ],
    pista: function (nivel) {
      return nivel <= 2 ? 'Probabilidad = casos favorables ÷ casos posibles. Cuenta cuántos casos te valen y cuántos hay en total.'
        : 'Cada opción de lo primero se combina con todas las de lo segundo: multiplica.';
    },
    generar: function (nivel) {
      if (nivel === 1) {
        var s = MM.pick(SUCESOS_DADO);
        return { enunciado: 'Lanzas un dado. ¿Qué probabilidad hay de sacar ' + s[0] + '? (Escríbela como fracción)', escena: A.escena(function () { return A.grande('🎲', 'un dado'); }),
          respuesta: respFraccion(s[1].length, 6), explicacion: 'Casos favorables: ' + s[1].join(', ') + ' (' + s[1].length + '). Casos posibles: 6. Probabilidad: ' + s[1].length + '/6.' };
      }
      if (nivel === 2) {
        var cols = MM.shuffle(COLORES).slice(0, 3), cant = cols.map(function () { return R(1, 6); }), tot = cant.reduce(function (a, b) { return a + b; }, 0), k = R(0, 2);
        return { enunciado: 'En la bolsa hay ' + cols.map(function (c, i) { return cant[i] + ' bolas ' + c[1]; }).join(', ') + '. Sacas una sin mirar. ¿Qué probabilidad hay de que sea ' + cols[k][1].replace(/s$/, '').replace(/le$/, 'l') + '?',
          escena: A.escena(function () { return MM.el('div', { class: 'bolsa-prob' }, cols.reduce(function (acc, c, i) { for (var j = 0; j < cant[i]; j++) acc.push(MM.el('span', { class: 'bola', text: c[0] })); return acc; }, [])); }),
          respuesta: respFraccion(cant[k], tot), explicacion: 'Favorables: ' + cant[k] + '. Posibles: ' + tot + '. Probabilidad: ' + cant[k] + '/' + tot + '.' };
      }
      if (nivel === 3) {
        var a = R(2, 5), b = R(2, 4), ctx3 = MM.pick([['camisetas', 'pantalones', 'formas de vestirte'], ['primeros platos', 'segundos platos', 'menús distintos'], ['sabores de helado', 'tipos de cucurucho', 'helados distintos']]);
        return { enunciado: 'Tienes ' + a + ' ' + ctx3[0] + ' y ' + b + ' ' + ctx3[1] + '. ¿Cuántos ' + ctx3[2] + ' puedes hacer?', respuesta: { tipo: 'numeros', valores: [a * b] },
          explicacion: 'Cada una de las ' + a + ' opciones se combina con las ' + b + ' de la otra: ' + a + ' × ' + b + ' = ' + a * b + '.' };
      }
      var exp = MM.pick([['una moneda', 2, 'un dado', 6], ['dos monedas', 2, '', 2], ['un dado', 6, 'otro dado', 6], ['una moneda', 2, 'una ruleta de 4 colores', 4]]);
      var res = exp[1] * exp[3];
      return { enunciado: 'Lanzas ' + exp[0] + (exp[2] ? ' y ' + exp[2] : '') + '. ¿Cuántos resultados posibles hay?', respuesta: { tipo: 'numeros', valores: [res] },
        explicacion: (exp[2] ? exp[1] + ' resultados × ' + exp[3] + ' resultados' : '2 resultados de la primera × 2 de la segunda') + ' = ' + res + ' (en un diagrama de árbol, ' + res + ' ramas).' };
    }
  });
})(window.MM);
