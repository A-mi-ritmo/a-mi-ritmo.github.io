/* Múltiplos y divisores (con pares e impares de 2º), potencias y raíz cuadrada, y números negativos.
   Libro: 2º tema 9; 5º tema 2; 6º temas 1, 2, 3. Dibujos propios en SVG. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act, S = MM.svg;

  function divisores(n) { var d = []; for (var i = 1; i <= n; i++) if (n % i === 0) d.push(i); return d; }
  function esPrimo(n) { return n > 1 && divisores(n).length === 2; }
  function mcd(a, b) { return b ? mcd(b, a % b) : a; }
  function mcm(a, b) { return a / mcd(a, b) * b; }
  MM.mcd = mcd; MM.mcm = mcm;
  /** Elegir varias cosas (números). */
  function elegirVarios(nums, buenos, texto) {
    var set = {}; buenos.forEach(function (b) { set[b] = true; });
    var idx = []; nums.forEach(function (n, i) { if (set[n]) idx.push(i); });
    return MM.lec && MM.lec.seleccion
      ? MM.lec.seleccion(nums.map(function (n) { return function () { return MM.el('span', { class: 'numero-sel', text: n }); }; }), idx, texto, 'otro')
      : { tipo: 'opcion', opciones: nums, correcta: idx[0] };
  }

  // ================================================================ Múltiplos y divisores
  var NIV_MD = [
    { curso: 2, desc: 'Pares e impares' },
    { curso: 5, desc: '¿Es múltiplo de…?' },
    { curso: 6, desc: 'Encontrar los múltiplos de un número' },
    { curso: 6, desc: 'Todos los divisores de un número' },
    { curso: 6, desc: 'Criterios de divisibilidad (2, 3, 5 y 10)' },
    { curso: 6, desc: 'Números primos y compuestos' },
    { curso: 6, desc: 'Mínimo común múltiplo (mcm)' },
    { curso: 6, desc: 'Máximo común divisor (mcd)' }
  ];
  MM.registrar({
    id: 'multiplos-divisores', bloque: 'numeros', titulo: 'Múltiplos y divisores',
    temas: [{ c: 2, t: 9 }, { c: 5, t: 2 }, { c: 6, t: 2 }],
    niveles: NIV_MD,
    pista: function (nivel) {
      if (nivel === 1) return 'Un número es par si acaba en 0, 2, 4, 6 u 8: se puede repartir en dos grupos iguales.';
      if (nivel <= 3) return 'Los múltiplos de un número son los resultados de su tabla: 4, 8, 12, 16…';
      if (nivel === 4) return 'Busca parejas que multiplicadas den el número: 1 × 12, 2 × 6, 3 × 4.';
      if (nivel === 5) return 'Entre 2: acaba en cifra par. Entre 5: acaba en 0 o 5. Entre 10: acaba en 0. Entre 3: la suma de sus cifras está en la tabla del 3.';
      if (nivel === 6) return 'Un número primo solo se puede dividir entre 1 y entre él mismo.';
      if (nivel === 7) return 'Escribe los primeros múltiplos de cada número y busca el primero que se repite.';
      return 'Escribe los divisores de cada número y busca el mayor que tienen en común.';
    },
    generar: function (nivel, ctx) {
      var n, k, ops, lista;
      if (nivel === 1) {
        n = R(1, ctx.apoyo ? 20 : 99);
        return { enunciado: '¿El número ' + n + ' es par o impar?',
          escena: ctx.apoyo && n <= 20 ? A.escena(function () { return MM.mat.objetos(n, '🍪'); }) : null,
          respuesta: { tipo: 'opcion', opciones: ['Par', 'Impar'], correcta: n % 2 ? 1 : 0, grandes: true },
          explicacion: n + ' acaba en ' + n % 10 + ': es ' + (n % 2 ? 'impar.' : 'par.') };
      }
      if (nivel === 2) {
        k = R(2, 9); n = Math.random() < 0.5 ? k * R(3, 12) : k * R(3, 12) + R(1, k - 1);
        return { enunciado: '¿' + n + ' es múltiplo de ' + k + '?', respuesta: { tipo: 'opcion', opciones: ['👍 Sí', '👎 No'], correcta: n % k ? 1 : 0, leer: false },
          explicacion: n + ' : ' + k + ' = ' + Math.floor(n / k) + (n % k ? ' y sobran ' + n % k + ': no es múltiplo.' : ' exacta: sí es múltiplo (' + k + ' × ' + n / k + ').') };
      }
      if (nivel === 3) {
        k = R(3, 9); var buenos = MM.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, ctx.apoyo ? 2 : 3).map(function (m) { return k * m; });
        var malos = []; while (malos.length < (ctx.apoyo ? 2 : 3)) { var x = R(k + 1, k * 10); if (x % k && malos.indexOf(x) < 0) malos.push(x); }
        lista = MM.shuffle(buenos.concat(malos));
        return { enunciado: 'Marca todos los múltiplos de ' + k + '.', respuesta: elegirVarios(lista, buenos, buenos.join(', ')),
          explicacion: 'Están en la tabla del ' + k + ': ' + buenos.sort(function (a, b) { return a - b; }).join(', ') + '.' };
      }
      if (nivel === 4) {
        n = MM.pick([12, 16, 18, 20, 24, 28, 30, 36, 40, 15, 21, 27]);
        var ds = divisores(n), otros = [];
        while (otros.length < 3) { var o = R(2, n - 1); if (n % o && otros.indexOf(o) < 0) otros.push(o); }
        lista = MM.shuffle(ds.concat(otros));
        return { enunciado: 'Marca todos los divisores de ' + n + '.', respuesta: elegirVarios(lista, ds, ds.join(', ')),
          explicacion: 'Divisores de ' + n + ': ' + ds.join(', ') + '.' };
      }
      if (nivel === 5) {
        k = MM.pick([2, 3, 5, 10]); n = Math.random() < 0.5 ? k * R(12, 99) : k * R(12, 99) + R(1, k - 1);
        var porque = k === 2 ? 'acaba en ' + n % 10 : k === 5 ? 'acaba en ' + n % 10 : k === 10 ? 'acaba en ' + n % 10 : 'sus cifras suman ' + String(n).split('').reduce(function (a, b) { return a + +b; }, 0);
        return { enunciado: '¿' + n + ' se puede dividir exactamente entre ' + k + '?', respuesta: { tipo: 'opcion', opciones: ['👍 Sí', '👎 No'], correcta: n % k ? 1 : 0, leer: false },
          explicacion: n + ' ' + porque + ': ' + (n % k ? 'no es divisible entre ' + k + '.' : 'es divisible entre ' + k + '.') };
      }
      if (nivel === 6) {
        n = R(2, ctx.apoyo ? 30 : 60);
        var ds6 = divisores(n);
        return { enunciado: '¿' + n + ' es primo o compuesto?', respuesta: { tipo: 'opcion', opciones: ['Primo', 'Compuesto'], correcta: esPrimo(n) ? 0 : 1, grandes: true },
          explicacion: 'Divisores de ' + n + ': ' + ds6.join(', ') + '. ' + (esPrimo(n) ? 'Solo tiene dos: es primo.' : 'Tiene más de dos: es compuesto.') };
      }
      var a, b, guard = 0;
      do { a = R(2, 12); b = R(2, 15); guard++; } while (guard < 100 && (a === b || (nivel === 7 ? mcm(a, b) > 60 : mcd(a, b) === 1)));
      if (nivel === 8 && mcd(a, b) === 1) { a = 12; b = 18; }
      if (nivel === 7) {
        var ma = [], mb = []; for (var i = 1; i <= 6; i++) { ma.push(a * i); mb.push(b * i); }
        return { enunciado: '¿Cuál es el mínimo común múltiplo de ' + a + ' y ' + b + '?', respuesta: { tipo: 'numeros', valores: [mcm(a, b)] },
          explicacion: 'Múltiplos de ' + a + ': ' + ma.join(', ') + '… Múltiplos de ' + b + ': ' + mb.join(', ') + '… El primero común es ' + mcm(a, b) + '.' };
      }
      a = a * 2; b = b * 2;
      return { enunciado: '¿Cuál es el máximo común divisor de ' + a + ' y ' + b + '?', respuesta: { tipo: 'numeros', valores: [mcd(a, b)] },
        explicacion: 'Divisores de ' + a + ': ' + divisores(a).join(', ') + '. Divisores de ' + b + ': ' + divisores(b).join(', ') + '. El mayor común es ' + mcd(a, b) + '.' };
    }
  });

  // ================================================================ Potencias y raíz cuadrada
  function cuadradoDibujo(n) {
    var u = Math.min(26, Math.floor(200 / n)), hijos = [];
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) hijos.push(S('rect', { x: 5 + i * u, y: 5 + j * u, width: u - 2, height: u - 2, fill: '#90caf9', stroke: '#1565c0' }));
    return S('svg', { viewBox: '0 0 ' + (n * u + 10) + ' ' + (n * u + 10), width: n * u + 10, class: 'mat', role: 'img', 'aria-label': 'Cuadrado de ' + n + ' por ' + n }, hijos);
  }
  var SUP = { 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶' };
  MM.registrar({
    id: 'potencias', bloque: 'calculo', titulo: 'Potencias y raíz cuadrada',
    temas: [{ c: 5, t: 2 }, { c: 6, t: 3 }],
    niveles: [
      { curso: 5, desc: 'La potencia como multiplicación repetida' },
      { curso: 5, desc: 'Cuadrados y cubos' },
      { curso: 6, desc: 'Potencias de 10' },
      { curso: 6, desc: 'Raíz cuadrada' },
      { curso: 6, desc: 'Descomposición polinómica' }
    ],
    pista: function (nivel) { return nivel === 3 ? '10 elevado a un número es un 1 seguido de tantos ceros como dice el exponente.' : nivel === 4 ? '¿Qué número multiplicado por sí mismo da ese resultado? Piensa en la tabla de los cuadrados: 1, 4, 9, 16, 25…' : 'El número pequeño de arriba (exponente) dice cuántas veces se multiplica el número de abajo (base).'; },
    generar: function (nivel, ctx) {
      var b, e, v;
      if (nivel === 1) {
        do { b = R(2, 9); e = R(2, 5); } while (b === e);
        var buena = Array(e).fill(b).join(' × ');
        // Errores típicos: multiplicar base por exponente, o repetir el exponente.
        var ops = MM.shuffle([buena, b + ' × ' + e, Array(Math.min(b, 4)).fill(e).join(' × '), b + ' + ' + e].filter(function (x, i, arr) { return arr.indexOf(x) === i; }).slice(0, ctx.apoyo ? 2 : 3));
        if (ops.indexOf(buena) < 0) ops[0] = buena;
        return { enunciado: '¿Qué significa ' + b + SUP[e] + '?', leer: '¿Qué significa ' + b + ' elevado a ' + e + '?', respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(buena), leer: false },
          explicacion: b + SUP[e] + ' es ' + b + ' multiplicado ' + e + ' veces por sí mismo: ' + buena + '.' };
      }
      if (nivel === 2) {
        e = Math.random() < 0.6 ? 2 : 3; b = e === 2 ? R(2, ctx.apoyo ? 7 : 12) : R(2, 6); v = Math.pow(b, e);
        return { enunciado: '¿Cuánto es ' + b + SUP[e] + '?', leer: '¿Cuánto es ' + b + (e === 2 ? ' al cuadrado' : ' al cubo') + '?',
          escena: e === 2 && ctx.apoyo ? A.escena(function () { return cuadradoDibujo(b); }) : null,
          respuesta: { tipo: 'numeros', valores: [v] }, explicacion: Array(e).fill(b).join(' × ') + ' = ' + v + '.' };
      }
      if (nivel === 3) {
        e = R(2, 6); v = Math.pow(10, e);
        if (Math.random() < 0.5) return { enunciado: '¿Cuánto es 10' + SUP[e] + '?', leer: '¿Cuánto es 10 elevado a ' + e + '?', respuesta: { tipo: 'numeros', valores: [v], texto: MM.conPuntos(v) }, explicacion: 'Un 1 y ' + e + ' ceros: ' + MM.conPuntos(v) + '.' };
        return { enunciado: MM.conPuntos(v) + ' = 10 elevado a ¿cuánto?', respuesta: { tipo: 'numeros', plantilla: [MM.conPuntos(v) + ' = 10^', { h: 0 }], valores: [e] }, explicacion: MM.conPuntos(v) + ' tiene ' + e + ' ceros: 10' + SUP[e] + '.' };
      }
      if (nivel === 4) {
        b = R(2, 12);
        return { enunciado: '¿Cuál es la raíz cuadrada de ' + b * b + '?', leer: '¿Cuál es la raíz cuadrada de ' + b * b + '?',
          escena: A.escena(function () { return A.grande('√' + b * b, 'raíz cuadrada de ' + b * b); }),
          respuesta: { tipo: 'numeros', valores: [b] }, explicacion: b + ' × ' + b + ' = ' + b * b + ', así que √' + b * b + ' = ' + b + '.' };
      }
      v = R(1001, 99999);
      var s = String(v), partes = [], vals = [];
      s.split('').forEach(function (c, i) { var p = s.length - 1 - i; if (+c) partes.push(c + ' × 10' + (p > 1 ? SUP[p] : p === 1 ? '' : '⁰')); });
      var pos = R(0, s.length - 2), cifra = +s[pos], pot = s.length - 1 - pos;
      if (!cifra) { pos = 0; cifra = +s[0]; pot = s.length - 1; }
      return { enunciado: 'En la descomposición de ' + MM.conPuntos(v) + ', ¿qué número multiplica a 10' + (pot > 1 ? SUP[pot] : '') + '?',
        respuesta: { tipo: 'numeros', valores: [cifra] },
        explicacion: MM.conPuntos(v) + ' = ' + partes.join(' + ') + '. La cifra de las ' + MM.NOMBRE_LUGAR[MM.LUGARES[pot]] + ' es ' + cifra + '.' };
    }
  });

  // ================================================================ Números negativos
  function termometro(t) {
    var hijos = [S('rect', { x: 40, y: 10, width: 24, height: 250, rx: 12, fill: '#fff', stroke: '#455a64', 'stroke-width': 3 })];
    for (var v = -20; v <= 30; v += 5) {
      var y = 235 - (v + 20) * 4.4;
      hijos.push(S('line', { x1: 64, y1: y, x2: 76, y2: y, stroke: '#455a64', 'stroke-width': 2 }));
      hijos.push(S('text', { x: 82, y: y + 5, 'font-size': 14, fill: v < 0 ? '#1565c0' : v > 0 ? '#c62828' : '#263238', text: v + '°' }));
    }
    var yt = 235 - (t + 20) * 4.4;
    hijos.push(S('rect', { x: 46, y: yt, width: 12, height: 250 - yt, rx: 6, fill: '#e53935' }));
    hijos.push(S('circle', { cx: 52, cy: 262, r: 16, fill: '#e53935', stroke: '#455a64', 'stroke-width': 3 }));
    return S('svg', { viewBox: '0 0 130 285', width: 130, class: 'mat', role: 'img', 'aria-label': 'Termómetro' }, hijos);
  }
  MM.registrar({
    id: 'negativos', bloque: 'numeros', titulo: 'Números positivos y negativos',
    temas: [{ c: 6, t: 1 }],
    niveles: [
      { curso: 6, desc: 'Leer el termómetro (bajo cero)' },
      { curso: 6, desc: 'Comparar números negativos' },
      { curso: 6, desc: 'Subir y bajar: el ascensor y la temperatura' }
    ],
    pista: function () { return 'En la recta, los negativos están a la izquierda del 0: cuanto más lejos del 0, más pequeños. −5 es menor que −2.'; },
    generar: function (nivel, ctx) {
      if (nivel === 1) {
        var t = R(-4, 6) * 5;
        var ops = MM.shuffle([t, -t || 5, t + 5, t - 5].filter(function (x, i, a) { return a.indexOf(x) === i && x >= -20 && x <= 30; })).slice(0, ctx.apoyo ? 2 : 4);
        if (ops.indexOf(t) < 0) ops[0] = t;
        return { enunciado: '¿Qué temperatura marca el termómetro?', escena: A.escena(function () { return termometro(t); }),
          respuesta: { tipo: 'opcion', opciones: ops.map(function (x) { return (x > 0 ? '+' : '') + x + ' °C'; }), correcta: ops.indexOf(t), grandes: true, leer: false },
          explicacion: 'El líquido llega al ' + t + (t < 0 ? ': está bajo cero.' : '.') };
      }
      if (nivel === 2) {
        var a = R(-12, 8), b = R(-12, 8); if (a === b) b = a - R(1, 4);
        return { enunciado: '¿Qué signo va en medio?',
          escena: A.escena(function () { return [MM.el('div', { class: 'comparacion' }, [MM.el('span', { text: String(a).replace('-', '−') }), MM.el('span', { class: 'hueco-signo', text: '?' }), MM.el('span', { text: String(b).replace('-', '−') })]),
            ctx.apoyo ? MM.mat.recta({ min: -12, max: 8, paso: 1, etiqueta: function (x) { return x % 4 === 0; }, puntos: [{ v: a, texto: String(a) }, { v: b, texto: String(b), color: '#c03a8a' }] }) : null]; }),
          respuesta: { tipo: 'opcion', opciones: ['<', '=', '>'], correcta: a < b ? 0 : 2, grandes: true, leer: false },
          explicacion: a + (a < b ? ' < ' : ' > ') + b + ': ' + (a < b ? a : b) + ' está más a la izquierda en la recta.' };
      }
      // Opciones: la buena y errores típicos (un paso de más o de menos, cambiar el signo).
      function opcionesCon(bien, sufijo) {
        var ops = MM.shuffle([bien, bien + 1, bien - 1, -bien || 2].filter(function (x, i, a) { return a.indexOf(x) === i; }));
        return { tipo: 'opcion', opciones: ops.map(function (x) { return x + sufijo; }), correcta: ops.indexOf(bien), leer: false };
      }
      if (Math.random() < 0.5) {
        var ini = R(-3, 5), cambio = R(-6, 6) || 2, fin = ini + cambio;
        return { enunciado: 'Estás en la planta ' + ini + ' (las negativas son sótanos). El ascensor ' + (cambio > 0 ? 'sube ' : 'baja ') + Math.abs(cambio) + ' plantas. ¿En qué planta acabas?',
          respuesta: opcionesCon(fin, ''), explicacion: ini + (cambio > 0 ? ' + ' : ' − ') + Math.abs(cambio) + ' = ' + fin + '.' };
      }
      var t0 = R(-5, 8), d = R(-10, 10) || 3, t1 = t0 + d;
      return { enunciado: 'Por la mañana había ' + t0 + ' °C. Al mediodía la temperatura ' + (d > 0 ? 'subió ' : 'bajó ') + Math.abs(d) + ' grados. ¿Qué temperatura hace?',
        respuesta: opcionesCon(t1, ' °C'), explicacion: t0 + (d > 0 ? ' + ' : ' − ') + Math.abs(d) + ' = ' + t1 + ' °C.' };
    }
  });
})(window.MM);
