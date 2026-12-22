/* Bloque 5: Geometría y probabilidad. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act, S = MM.svg;

  /** Dibuja polígonos (coordenadas de 0 a 100) sobre una cuadrícula. */
  function lienzo(ancho, alto, hijos, tam) {
    var g = [S('rect', { x: 0, y: 0, width: ancho, height: alto, fill: '#fbfdff' })];
    for (var x = 0; x <= ancho; x += 10) g.push(S('line', { x1: x, y1: 0, x2: x, y2: alto, stroke: '#e3eaf3', 'stroke-width': 0.6 }));
    for (var y = 0; y <= alto; y += 10) g.push(S('line', { x1: 0, y1: y, x2: ancho, y2: y, stroke: '#e3eaf3', 'stroke-width': 0.6 }));
    return S('svg', { viewBox: '-2 -2 ' + (ancho + 4) + ' ' + (alto + 4), class: 'mat mat-geo', width: tam || ancho * 2.8, role: 'img', 'aria-label': 'Figura' }, g.concat(hijos));
  }
  function poli(p, color, extra) {
    return S('polygon', Object.assign({ points: p.map(function (q) { return q.join(','); }).join(' '), fill: color || '#b3e5fc', stroke: '#37474f', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }, extra || {}));
  }
  function lado(p, i, color) {
    var a = p[i], b = p[(i + 1) % p.length];
    return S('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: color, 'stroke-width': 3.5, 'stroke-linecap': 'round' });
  }

  // ---------------------------------------------------------------- Geometría
  var SIMETRICAS = [
    [[25, 75], [75, 75], [62, 35], [38, 35]], [[25, 30], [75, 30], [75, 70], [25, 70]], [[30, 80], [30, 45], [50, 22], [70, 45], [70, 80]],
    [[25, 78], [75, 78], [50, 22]], [[50, 15], [75, 50], [50, 85], [25, 50]], [[50, 15], [75, 45], [60, 45], [60, 85], [40, 85], [40, 45], [25, 45]]
  ];
  var ASIMETRICAS = [[[25, 75], [75, 75], [75, 35], [45, 35]], [[20, 78], [80, 78], [35, 25]], [[30, 85], [30, 20], [70, 32], [38, 45], [38, 85]]];

  function regular(n, r) {
    var p = []; for (var i = 0; i < n; i++) { var t = -Math.PI / 2 + i * 2 * Math.PI / n + (n === 4 ? Math.PI / 4 : 0); p.push([50 + r * Math.cos(t), 50 + r * Math.sin(t)]); }
    return p;
  }
  var POLIGONOS = [
    { n: 'triángulo', p: regular(3, 40) }, { n: 'cuadrado', p: regular(4, 42) }, { n: 'pentágono', p: regular(5, 40) },
    { n: 'hexágono', p: regular(6, 40) }, { n: 'octógono', p: regular(8, 40) }, { n: 'rectángulo', p: [[10, 30], [90, 30], [90, 70], [10, 70]] },
    { n: 'rombo', p: [[50, 10], [78, 50], [50, 90], [22, 50]] }, { n: 'trapecio', p: [[10, 75], [90, 75], [68, 30], [32, 30]] }, { n: 'círculo', circulo: true }
  ];
  var CUADRILATEROS = [
    { n: 'cuadrado', pares: 2, p: [[20, 20], [70, 20], [70, 70], [20, 70]], par: [[0, 2], [1, 3]] },
    { n: 'rectángulo', pares: 2, p: [[10, 30], [90, 30], [90, 70], [10, 70]], par: [[0, 2], [1, 3]] },
    { n: 'rombo', pares: 2, p: [[50, 10], [80, 50], [50, 90], [20, 50]], par: [[0, 2], [1, 3]] },
    { n: 'romboide (paralelogramo)', pares: 2, p: [[10, 70], [30, 25], [90, 25], [70, 70]], par: [[0, 2], [1, 3]] },
    { n: 'trapecio', pares: 1, p: [[10, 75], [90, 75], [68, 30], [32, 30]], par: [[0, 2]] },
    { n: 'trapecio rectángulo', pares: 1, p: [[15, 75], [85, 75], [85, 30], [45, 30]], par: [[0, 2]] },
    { n: 'trapezoide', pares: 0, p: [[15, 70], [30, 20], [75, 35], [88, 80]], par: [] }
  ];
  var BANDERA = [[20, 85], [20, 15], [55, 25], [28, 38], [28, 85]];

  // Clasificación de un cuadrilátero dibujado en la cuadrícula (coordenadas enteras).
  function vec(a, b) { return [b[0] - a[0], b[1] - a[1]]; }
  function cruz(u, v) { return u[0] * v[1] - u[1] * v[0]; }
  function seCortan(p1, p2, p3, p4) {
    var d1 = cruz(vec(p3, p4), vec(p3, p1)), d2 = cruz(vec(p3, p4), vec(p3, p2)), d3 = cruz(vec(p1, p2), vec(p1, p3)), d4 = cruz(vec(p1, p2), vec(p1, p4));
    return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
  }
  function clasificar(p) {
    if (p.length !== 4) return null;
    var v = [0, 1, 2, 3].map(function (i) { return vec(p[i], p[(i + 1) % 4]); });
    for (var i = 0; i < 4; i++) if (cruz(v[i], v[(i + 1) % 4]) === 0) return 'no-valido'; // tres puntos en línea o repetidos
    if (seCortan(p[0], p[1], p[2], p[3]) || seCortan(p[1], p[2], p[3], p[0])) return 'no-valido';
    var pares = (cruz(v[0], v[2]) === 0 ? 1 : 0) + (cruz(v[1], v[3]) === 0 ? 1 : 0);
    if (pares === 0) return 'trapezoide';
    if (pares === 1) return 'trapecio';
    var recto = v[0][0] * v[1][0] + v[0][1] * v[1][1] === 0;
    return recto ? 'rectángulo' : 'paralelogramo';
  }
  var EJEMPLOS = { trapezoide: [[0, 4], [1, 1], [4, 0], [6, 3]], trapecio: [[0, 4], [6, 4], [4, 1], [2, 1]], paralelogramo: [[0, 4], [4, 4], [6, 1], [2, 1]], 'rectángulo': [[1, 4], [5, 4], [5, 1], [1, 1]] };
  var DEFINICION = { trapezoide: 'ningún lado paralelo a otro', trapecio: 'solo un par de lados paralelos', paralelogramo: 'dos pares de lados paralelos', 'rectángulo': 'dos pares de lados paralelos y ángulos rectos' };

  function construir(objetivo) {
    var C = 7, F = 5, esp = 50, m = 25;
    function px(q) { return [m + q[0] * esp, m + q[1] * esp]; }
    return {
      tipo: 'custom', texto: 'un ' + objetivo + ': ' + DEFINICION[objetivo],
      montar: function (cont, modo) {
        var svg = S('svg', { viewBox: '0 0 ' + (2 * m + (C - 1) * esp) + ' ' + (2 * m + (F - 1) * esp), class: 'mat construir', width: 2 * m + (C - 1) * esp, role: 'img', 'aria-label': 'Cuadrícula de puntos' });
        var gFig = S('g', {}), gPts = S('g', {});
        svg.appendChild(gFig); svg.appendChild(gPts);
        var elegidos = [], bloqueado = false;
        function pintar() {
          gFig.innerHTML = '';
          if (elegidos.length >= 2) {
            var pts = elegidos.map(px);
            var el = elegidos.length === 4 ? S('polygon', { points: pts.map(function (q) { return q.join(','); }).join(' '), fill: 'rgba(0,137,123,.18)', stroke: '#00897b', 'stroke-width': 3 })
              : S('polyline', { points: pts.map(function (q) { return q.join(','); }).join(' '), fill: 'none', stroke: '#00897b', 'stroke-width': 3 });
            gFig.appendChild(el);
          }
          elegidos.forEach(function (q, i) { var c = px(q); gFig.appendChild(S('circle', { cx: c[0], cy: c[1], r: 9, fill: '#00897b' })); gFig.appendChild(S('text', { x: c[0] + 10, y: c[1] - 10, 'font-size': 14, fill: '#00695c', text: 'ABCD'[i] })); });
        }
        for (var i = 0; i < C; i++) for (var j = 0; j < F; j++) (function (q) {
          var c = px(q);
          var g = S('g', { class: 'punto-rejilla' }, [S('circle', { cx: c[0], cy: c[1], r: 18, fill: 'transparent' }), S('circle', { cx: c[0], cy: c[1], r: 5, fill: '#78909c' })]);
          if (modo !== 'print') g.addEventListener('click', function () {
            if (bloqueado || elegidos.length >= 4) return;
            if (elegidos.some(function (e) { return e[0] === q[0] && e[1] === q[1]; })) return;
            elegidos.push(q); pintar();
          });
          gPts.appendChild(g);
        })([i, j]);
        cont.appendChild(svg);
        if (modo === 'print') return null;
        cont.appendChild(MM.el('button', { type: 'button', class: 'btn btn-peq btn-gris', text: '↺ Empezar de nuevo', onclick: function () { if (!bloqueado) { elegidos = []; pintar(); } } }));
        return {
          valor: function () { return elegidos.slice(); },
          completo: function () { return elegidos.length === 4; },
          mensajeIncompleto: function () { return 'Toca 4 puntos para hacer la figura.'; },
          mostrarSolucion: function () {
            bloqueado = true;
            var ej = EJEMPLOS[objetivo].map(px);
            gFig.appendChild(S('polygon', { points: ej.map(function (q) { return q.join(','); }).join(' '), fill: 'none', stroke: '#e07b00', 'stroke-width': 3, 'stroke-dasharray': '8 5' }));
          },
          marcarBien: function () { bloqueado = true; }
        };
      },
      correcto: function (p) {
        var c = clasificar(p);
        var ok = c === objetivo || (objetivo === 'paralelogramo' && c === 'rectángulo');
        return { ok: ok, tipoError: ok ? null : 'otro' };
      }
    };
  }

  MM.registrar({
    id: 'geometria', bloque: 'geometria', titulo: 'Figuras y movimientos',
    niveles: [
      { curso: 1, desc: '¿La línea parte la figura en dos mitades iguales? (simetría)' },
      { curso: 2, desc: 'Nombrar polígonos' },
      { curso: 3, desc: 'Traslación, giro o simetría' },
      { curso: 4, desc: 'Cuadriláteros: pares de lados paralelos' },
      { curso: 5, desc: 'Construir un cuadrilátero en la cuadrícula' }
    ],
    generar: function (nivel) {
      if (nivel === 1) {
        var sim = Math.random() < 0.5, fig, xl = 50;
        if (sim) fig = MM.pick(SIMETRICAS);
        else if (Math.random() < 0.5) { fig = MM.pick(SIMETRICAS); xl = MM.pick([36, 64]); }
        else fig = MM.pick(ASIMETRICAS);
        return {
          enunciado: '¿La línea verde parte la figura en dos mitades iguales, como un espejo?',
          escena: A.escena(function () { return lienzo(100, 100, [poli(fig), S('line', { x1: xl, y1: 4, x2: xl, y2: 96, stroke: '#2e9d55', 'stroke-width': 1.8 })], 260); }),
          respuesta: { tipo: 'opcion', opciones: ['👍 Sí', '👎 No'], correcta: sim ? 0 : 1, grandes: true },
          pista: 'Imagina que doblas el papel por la línea verde: ¿las dos partes quedan una encima de la otra?'
        };
      }
      if (nivel === 2) {
        var f = MM.pick(POLIGONOS);
        var nombres = MM.shuffle([f.n].concat(MM.shuffle(POLIGONOS.filter(function (x) { return x.n !== f.n; })).slice(0, 3).map(function (x) { return x.n; })));
        return {
          enunciado: '¿Cómo se llama esta figura?',
          escena: A.escena(function () { return lienzo(100, 100, [f.circulo ? S('circle', { cx: 50, cy: 50, r: 40, fill: '#b3e5fc', stroke: '#37474f', 'stroke-width': 1.4 }) : poli(f.p)], 240); }),
          respuesta: { tipo: 'opcion', opciones: nombres, correcta: nombres.indexOf(f.n), columnas: 2 },
          pista: f.circulo ? 'No tiene lados ni esquinas.' : 'Cuenta los lados: tiene ' + f.p.length + '.'
        };
      }
      if (nivel === 3) {
        var tipo = MM.pick(['traslacion', 'giro', 'simetria']), cx = 37, cy = 50;
        var t = BANDERA.map(function (q) {
          if (tipo === 'traslacion') return [q[0] + 100, q[1]];
          if (tipo === 'simetria') return [200 - q[0], q[1]];
          return [cx - (q[1] - cy) + 100, cy + (q[0] - cx)];
        });
        var ops = ['➡️ Traslación: se ha deslizado', '🔄 Giro: ha dado una vuelta', '🪞 Simetría: está como en un espejo'];
        return {
          enunciado: 'La figura de la izquierda se ha movido hasta la derecha. ¿Qué movimiento ha hecho?',
          escena: A.escena(function () {
            return lienzo(200, 100, [poli(BANDERA, '#ffe0b2'), tipo === 'simetria' ? S('line', { x1: 100, y1: 4, x2: 100, y2: 96, stroke: '#90a4ae', 'stroke-width': 1, 'stroke-dasharray': '3 3' }) : null, poli(t, '#ffb74d')], 520);
          }),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ['traslacion', 'giro', 'simetria'].indexOf(tipo), columnas: 1 },
          pista: 'Mira hacia dónde apunta la bandera. Si apunta igual, solo se ha deslizado. Si apunta al revés, es un espejo. Si apunta hacia arriba o abajo, ha girado.'
        };
      }
      if (nivel === 4) {
        var q = MM.pick(CUADRILATEROS), porNombre = Math.random() < 0.5;
        var nombreTipo = q.pares === 2 ? 'Paralelogramo' : q.pares === 1 ? 'Trapecio' : 'Trapezoide';
        var dibujo = function (c) {
          var colores = ['#2a6fdb', '#e07b00'], lineas = [];
          q.par.forEach(function (par, k) { lineas.push(lado(q.p, par[0], colores[k]), lado(q.p, par[1], colores[k])); });
          c.appendChild(lienzo(100, 100, [poli(q.p, '#eceff1')].concat(lineas), 200));
          c.appendChild(MM.el('p', { class: 'pista', text: q.pares ? 'Los lados del mismo color son paralelos: nunca se juntan.' : 'Ningún lado es paralelo a otro.' }));
        };
        return {
          enunciado: porNombre ? 'Según sus lados paralelos, ¿qué tipo de cuadrilátero es?' : '¿Cuántos pares de lados paralelos tiene este cuadrilátero?',
          escena: A.escena(function () { return lienzo(100, 100, [poli(q.p)], 240); }),
          respuesta: porNombre
            ? { tipo: 'opcion', opciones: ['Paralelogramo (2 pares)', 'Trapecio (1 par)', 'Trapezoide (ninguno)'], correcta: 2 - q.pares, columnas: 1 }
            : { tipo: 'opcion', opciones: ['2 pares', '1 par', 'Ninguno'], correcta: 2 - q.pares, grandes: false },
          pista: 'Dos lados son paralelos si van en la misma dirección y nunca se juntan, como las vías del tren.',
          explicacion: 'Es un ' + q.n + ': tiene ' + (q.pares === 2 ? 'dos pares' : q.pares === 1 ? 'un par' : 'ningún par') + ' de lados paralelos (' + nombreTipo.toLowerCase() + ').',
          dibujoSolucion: dibujo
        };
      }
      var objetivo = MM.pick(['trapezoide', 'trapecio', 'paralelogramo', 'rectángulo']);
      return {
        enunciado: 'Construye un ' + objetivo + ' tocando 4 puntos de la cuadrícula, uno detrás de otro.',
        respuesta: construir(objetivo),
        pista: 'Un ' + objetivo + ' tiene ' + DEFINICION[objetivo] + '.',
        explicacion: 'Un ' + objetivo + ' tiene ' + DEFINICION[objetivo] + '. Mira el ejemplo naranja.'
      };
    }
  });

  // ---------------------------------------------------------------- Probabilidad
  var COLORES = [{ e: '🔴', n: 'roja', p: 'rojas' }, { e: '🔵', n: 'azul', p: 'azules' }, { e: '🟢', n: 'verde', p: 'verdes' }, { e: '🟡', n: 'amarilla', p: 'amarillas' }];
  function bolsa(cuentas, etiqueta) {
    var bolas = [];
    cuentas.forEach(function (c) { for (var i = 0; i < c.k; i++) bolas.push(c.col.e); });
    return MM.el('div', { class: 'bolsa-prob-cont' }, [etiqueta ? MM.el('div', { class: 'bolsa-etiqueta', text: etiqueta }) : null,
      MM.el('div', { class: 'bolsa-prob', role: 'img', 'aria-label': cuentas.map(function (c) { return c.k + ' ' + (c.k === 1 ? c.col.n : c.col.p); }).join(', ') },
        MM.shuffle(bolas).map(function (b) { return MM.el('span', { class: 'bola', text: b }); }))]);
  }

  MM.registrar({
    id: 'probabilidad', bloque: 'geometria', titulo: 'Probabilidad (¿qué es más fácil que salga?)',
    niveles: [
      { curso: 2, desc: '¿De qué color es más fácil sacar una bola?' },
      { curso: 3, desc: 'Suceso seguro, posible o imposible' },
      { curso: 4, desc: '¿En qué bolsa es más fácil sacar una bola roja?' },
      { curso: 5, desc: 'La probabilidad como fracción' }
    ],
    generar: function (nivel) {
      var cols = MM.shuffle(COLORES);
      if (nivel === 1) {
        var iguales = Math.random() < 0.2, k = R(2, 4);
        var cuentas = cols.slice(0, 3).map(function (c, i) { return { col: c, k: iguales ? k : [R(5, 8), R(1, 3), R(2, 4)][i] }; });
        var max = Math.max.apply(null, cuentas.map(function (c) { return c.k; }));
        if (!iguales && cuentas.filter(function (c) { return c.k === max; }).length > 1) cuentas[0].k = max + 1;
        var opciones = cuentas.map(function (c) { return c.col.e; }).concat(['Todas igual']);
        var correcta = iguales ? 3 : cuentas.map(function (c) { return c.k; }).indexOf(Math.max.apply(null, cuentas.map(function (c) { return c.k; })));
        return {
          enunciado: 'Si sacas una bola sin mirar, ¿de qué color es más fácil que salga?',
          escena: A.escena(function () { return bolsa(cuentas); }),
          respuesta: { tipo: 'opcion', opciones: opciones, correcta: correcta, grandes: true, leer: false },
          pista: 'Cuenta cuántas bolas hay de cada color. Es más fácil sacar el color del que hay más.',
          explicacion: cuentas.map(function (c) { return c.k + ' ' + c.col.p; }).join(', ') + '.'
        };
      }
      if (nivel === 2) {
        var caso = MM.pick(['seguro', 'posible', 'imposible']), obj = cols[0], cs;
        if (caso === 'seguro') cs = [{ col: obj, k: R(5, 9) }];
        else if (caso === 'posible') cs = [{ col: obj, k: R(2, 5) }, { col: cols[1], k: R(2, 5) }];
        else cs = [{ col: cols[1], k: R(3, 6) }, { col: cols[2], k: R(2, 5) }];
        var ops = MM.shuffle(['seguro', 'posible', 'imposible']);
        return {
          enunciado: 'Sacar una bola ' + obj.n + ' sin mirar es un suceso…',
          escena: A.escena(function () { return bolsa(cs); }),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(caso), grandes: false },
          pista: 'Seguro: pasa siempre. Posible: puede pasar o no. Imposible: no puede pasar nunca.',
          explicacion: caso === 'seguro' ? 'Todas las bolas son ' + obj.p + ': saldrá ' + obj.n + ' seguro.' : caso === 'posible' ? 'Hay bolas ' + obj.p + ' y de otro color: puede salir ' + obj.n + ' o no.' : 'No hay ninguna bola ' + obj.n + ': es imposible.'
        };
      }
      var roja = COLORES[0], azul = COLORES[1];
      if (nivel === 3) {
        var igual = Math.random() < 0.25, rA, tA, rB, tB;
        do {
          rA = R(1, 5); tA = R(rA + 1, 8);
          if (igual) { var m = R(2, 2); rB = rA * m; tB = tA * m; if (tB > 12) { rB = rA; tB = tA; } }
          else { rB = R(1, 5); tB = R(rB + 1, 8); }
        } while (!igual && rA * tB === rB * tA);
        var ca = rA / tA, cb = rB / tB, corr = Math.abs(ca - cb) < 1e-9 ? 2 : ca > cb ? 0 : 1;
        return {
          enunciado: '¿En qué bolsa es más fácil sacar una bola roja sin mirar?',
          escena: A.escena(function () { return A.fila([bolsa([{ col: roja, k: rA }, { col: azul, k: tA - rA }], 'Bolsa A'), bolsa([{ col: roja, k: rB }, { col: azul, k: tB - rB }], 'Bolsa B')], 'dos'); }),
          respuesta: { tipo: 'opcion', opciones: ['Bolsa A', 'Bolsa B', 'Igual en las dos'], correcta: corr },
          pista: 'No basta con contar las rojas: mira también cuántas azules hay. Compara rojas con el total de bolas.',
          explicacion: 'Bolsa A: ' + rA + ' rojas de ' + tA + '. Bolsa B: ' + rB + ' rojas de ' + tB + '.'
        };
      }
      var fav = R(1, 6), tot = R(fav + 1, 10), c2 = MM.pick([azul, COLORES[2]]);
      return {
        enunciado: '¿Qué probabilidad hay de sacar una bola roja? Escríbelo como fracción.',
        escena: A.escena(function () { return bolsa([{ col: roja, k: fav }, { col: c2, k: tot - fav }]); }),
        respuesta: { tipo: 'numeros', plantilla: [{ fr: [{ h: 0 }, { h: 1 }] }], valores: [fav, tot], cifras: [1, 2],
          validar: function (v) { return v[1] > 0 && v[0] * tot === fav * v[1]; } },
        pista: 'Arriba: las bolas rojas. Abajo: todas las bolas de la bolsa.',
        explicacion: 'Hay ' + fav + ' rojas de ' + tot + ' bolas: ' + fav + '/' + tot + '.'
      };
    }
  });
})(window.MM);
