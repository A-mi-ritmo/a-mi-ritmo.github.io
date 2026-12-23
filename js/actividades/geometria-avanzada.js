/* Geometría ampliada: orientación y coordenadas; rectas y ángulos; triángulos, cuadriláteros y círculo; cuerpos geométricos.
   Libro: 1º temas 1, 2, 5; 2º temas 1, 5–8; 3º temas 3, 8, 12; 4º temas 10, 11; 5º temas 10, 11; 6º temas 1, 8–11. Dibujos propios en SVG. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act, S = MM.svg;
  var ANIMALES = [['🐱', 'el gato'], ['🐶', 'el perro'], ['🐰', 'el conejo'], ['🐸', 'la rana'], ['🦊', 'el zorro'], ['🐻', 'el oso'],
    ['🐼', 'el panda'], ['🐵', 'el mono'], ['🐯', 'el tigre'], ['🦁', 'el león'], ['🐨', 'el koala'], ['🐷', 'el cerdo'], ['🐔', 'la gallina'], ['🐢', 'la tortuga']];
  /** «de» + nombre con artículo, contrayendo «de el» en «del». */
  function de(nombre) { return nombre.indexOf('el ') === 0 ? 'del ' + nombre.slice(3) : 'de ' + nombre; }
  function opcionAnimal(a) { return MM.el('span', { class: 'opcion-lec' }, [MM.el('span', { class: 'tarjeta-emoji peq', text: a[0] }), MM.el('span', { text: a[1] })]); }
  function opcionesAnimales(bueno, otros, n) {
    var lista = MM.shuffle([bueno].concat(MM.shuffle(otros.filter(function (x) { return x !== bueno; })).slice(0, n - 1)));
    return { tipo: 'opcion', opciones: lista.map(opcionAnimal), correcta: lista.indexOf(bueno), texto: bueno[1] };
  }

  // ================================================================ Orientación y coordenadas
  function estanteria(m) { // m: matriz 3×3 de animales
    return MM.el('div', { class: 'estanteria' }, m.map(function (fila) { return MM.el('div', { class: 'estante' }, fila.map(function (a) { return MM.el('span', { class: 'hueco-estante', text: a ? a[0] : '' }); })); }));
  }
  function cuadriculaLetras(cols, filas, celdas, conEtiquetas) {
    var u = 56, hijos = [];
    for (var c = 0; c < cols; c++) hijos.push(S('text', { x: 40 + c * u + u / 2, y: 22, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 'bold', fill: '#2a6fdb', text: 'ABCDEF'[c] }));
    for (var f = 0; f < filas; f++) hijos.push(S('text', { x: 22, y: 30 + f * u + u / 2 + 6, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 'bold', fill: '#d64545', text: f + 1 }));
    for (var i = 0; i <= cols; i++) hijos.push(S('line', { x1: 40 + i * u, y1: 30, x2: 40 + i * u, y2: 30 + filas * u, stroke: '#90a4ae' }));
    for (var j = 0; j <= filas; j++) hijos.push(S('line', { x1: 40, y1: 30 + j * u, x2: 40 + cols * u, y2: 30 + j * u, stroke: '#90a4ae' }));
    celdas.forEach(function (x) { hijos.push(S('text', { x: 40 + x.c * u + u / 2, y: 30 + x.f * u + u / 2 + 12, 'text-anchor': 'middle', 'font-size': 32, text: x.e })); });
    return S('svg', { viewBox: '0 0 ' + (50 + cols * u) + ' ' + (40 + filas * u), width: 50 + cols * u, class: 'mat', role: 'img', 'aria-label': 'Cuadrícula con letras y números' }, hijos);
  }
  function ejes(min, max, puntos) {
    var u = 34, n = max - min, W = n * u + 70, H = n * u + 70, ox = 35 + (-min) * u, oy = 35 + max * u, hijos = [];
    for (var v = min; v <= max; v++) {
      hijos.push(S('line', { x1: ox + v * u, y1: 35, x2: ox + v * u, y2: 35 + n * u, stroke: v ? '#e3eaf3' : '#37474f', 'stroke-width': v ? 1 : 2.5 }));
      hijos.push(S('line', { x1: 35, y1: oy - v * u, x2: 35 + n * u, y2: oy - v * u, stroke: v ? '#e3eaf3' : '#37474f', 'stroke-width': v ? 1 : 2.5 }));
      if (v) { hijos.push(S('text', { x: ox + v * u, y: oy + 18, 'text-anchor': 'middle', 'font-size': 13, fill: '#2a6fdb', text: v })); hijos.push(S('text', { x: ox - 10, y: oy - v * u + 5, 'text-anchor': 'end', 'font-size': 13, fill: '#d64545', text: v })); }
    }
    hijos.push(S('text', { x: ox - 8, y: oy + 16, 'text-anchor': 'end', 'font-size': 13, text: '0' }));
    hijos.push(S('text', { x: 35 + n * u + 8, y: oy + 5, 'font-size': 15, 'font-weight': 'bold', fill: '#2a6fdb', text: 'x' }));
    hijos.push(S('text', { x: ox + 6, y: 30, 'font-size': 15, 'font-weight': 'bold', fill: '#d64545', text: 'y' }));
    puntos.forEach(function (p) { hijos.push(S('circle', { cx: ox + p.x * u, cy: oy - p.y * u, r: 4, fill: '#37474f' })); hijos.push(S('text', { x: ox + p.x * u, y: oy - p.y * u - 6, 'text-anchor': 'middle', 'font-size': 24, text: p.e })); });
    return S('svg', { viewBox: '0 0 ' + W + ' ' + H, width: Math.min(W, 420), class: 'mat', role: 'img', 'aria-label': 'Ejes de coordenadas' }, hijos);
  }
  MM.registrar({
    id: 'orientacion', bloque: 'geometria', titulo: 'Orientación y coordenadas',
    temas: [{ c: 1, t: 1 }, { c: 1, t: 2 }, { c: 2, t: 1 }, { c: 2, t: 7 }, { c: 3, t: 6 }, { c: 4, t: 10 }, { c: 6, t: 1 }],
    niveles: [
      { curso: 1, desc: 'Encima, debajo, al lado' },
      { curso: 1, desc: 'Izquierda y derecha' },
      { curso: 1, desc: 'Seguir un recorrido con flechas' },
      { curso: 3, desc: 'Casillas con letra y número (B3)' },
      { curso: 4, desc: 'Coordenadas (x, y)' },
      { curso: 6, desc: 'Coordenadas con números negativos' }
    ],
    pista: function (nivel) {
      return ['', 'Busca primero el animal que te dicen y después mira la balda de arriba o la de abajo.', 'Tu mano derecha es la del lado del dibujo de la mano ✋ derecha. Mira justo al lado.',
        'Pon el dedo en la salida y muévelo una casilla por cada flecha.', 'La letra dice la columna (de arriba) y el número, la fila (de la izquierda).',
        'Primero el número de abajo (x, hacia la derecha) y después el de la izquierda (y, hacia arriba).', 'Los negativos de x están a la izquierda del 0; los de y, debajo.'][nivel];
    },
    generar: function (nivel, ctx) {
      var an = MM.shuffle(ANIMALES), n = ctx.apoyo ? 3 : 4;
      if (nivel === 1) {
        var m = [[an[0], an[1], an[2]], [an[3], an[4], an[5]], [an[6], an[7], an[8]]];
        var f = R(0, 2), c = R(0, 2), arriba = f === 2 || (f !== 0 && Math.random() < 0.5);
        var ref = m[f][c], bueno = arriba ? m[f - 1][c] : m[f + 1][c];
        return { enunciado: '¿Qué hay justo ' + (arriba ? 'encima' : 'debajo') + ' ' + de(ref[1]) + '?', escena: A.escena(function () { return estanteria(m); }),
          respuesta: opcionesAnimales(bueno, an.slice(0, 9), n), explicacion: (arriba ? 'Encima' : 'Debajo') + ' ' + de(ref[1]) + ' está ' + bueno[1] + '.' };
      }
      if (nivel === 2) {
        var fila = an.slice(0, 5), k = R(0, 4), der = k === 0 || (k !== 4 && Math.random() < 0.5), bueno2 = fila[der ? k + 1 : k - 1];
        return { enunciado: '¿Qué hay justo a la ' + (der ? 'derecha' : 'izquierda') + ' ' + de(fila[k][1]) + '?',
          escena: A.escena(function () { return MM.el('div', { class: 'fila-orientacion' }, [MM.el('span', { class: 'mano-lado', text: '🤚 izquierda' })].concat(fila.map(function (a) { return MM.el('span', { class: 'animal-fila', text: a[0] }); }), [MM.el('span', { class: 'mano-lado', text: 'derecha ✋' })])); }),
          respuesta: opcionesAnimales(bueno2, fila, n), explicacion: 'A la ' + (der ? 'derecha' : 'izquierda') + ' ' + de(fila[k][1]) + ' está ' + bueno2[1] + '.' };
      }
      if (nivel === 3) {
        var pos = { c: 0, f: 4 }, flechas = [], guard = 0;
        while (flechas.length < (ctx.apoyo ? 3 : 5) && guard++ < 50) {
          var d = MM.pick([['→', 1, 0], ['↑', 0, -1], ['←', -1, 0], ['↓', 0, 1]]), nc = pos.c + d[1], nf = pos.f + d[2];
          if (nc >= 0 && nc < 5 && nf >= 0 && nf < 5 && !(nc === 0 && nf === 4)) { flechas.push(d[0]); pos = { c: nc, f: nf }; }
        }
        var celdas = [{ c: 0, f: 4, e: '🏠' }], usados = { '0,4': 1 };
        var meta = an[0]; celdas.push({ c: pos.c, f: pos.f, e: meta[0] }); usados[pos.c + ',' + pos.f] = 1;
        var otros = an.slice(1, 5);
        otros.forEach(function (a) { var g = 0, cc, ff; do { cc = R(0, 4); ff = R(0, 4); g++; } while (usados[cc + ',' + ff] && g < 50); usados[cc + ',' + ff] = 1; celdas.push({ c: cc, f: ff, e: a[0] }); });
        return { enunciado: 'Sal de la casa 🏠 y sigue las flechas: ' + flechas.join(' ') + '. ¿A quién llegas?', leer: 'Sal de la casa y sigue las flechas. ¿A quién llegas?',
          escena: A.escena(function () { return cuadriculaLetras(5, 5, celdas, false); }),
          respuesta: opcionesAnimales(meta, [meta].concat(otros), n), explicacion: 'Siguiendo ' + flechas.join(' ') + ' llegas a ' + meta[1] + '.' };
      }
      if (nivel === 4) {
        var cel = [], ocup = {};
        an.slice(0, 6).forEach(function (a) { var g = 0, cc, ff; do { cc = R(0, 3); ff = R(0, 3); g++; } while (ocup[cc + ',' + ff] && g < 50); ocup[cc + ',' + ff] = 1; cel.push({ c: cc, f: ff, e: a[0], a: a }); });
        var x = MM.pick(cel), nombre = 'ABCD'[x.c] + (x.f + 1);
        if (Math.random() < 0.5) return { enunciado: '¿Qué hay en la casilla ' + nombre + '?', escena: A.escena(function () { return cuadriculaLetras(4, 4, cel); }), respuesta: opcionesAnimales(x.a, cel.map(function (y) { return y.a; }), n), explicacion: 'Columna ' + 'ABCD'[x.c] + ', fila ' + (x.f + 1) + ': ' + x.a[1] + '.' };
        var ops = MM.shuffle([nombre, 'ABCD'[x.f] + (x.c + 1), 'ABCD'[(x.c + 1) % 4] + (x.f + 1), 'ABCD'[x.c] + ((x.f + 1) % 4 + 1)].filter(function (v, i, arr) { return arr.indexOf(v) === i; })).slice(0, n);
        if (ops.indexOf(nombre) < 0) ops[0] = nombre;
        return { enunciado: '¿En qué casilla está ' + x.a[1] + '?', escena: A.escena(function () { return cuadriculaLetras(4, 4, cel); }), respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(nombre), grandes: true, leer: false }, explicacion: x.a[1] + ' está en la columna ' + 'ABCD'[x.c] + ' y la fila ' + (x.f + 1) + ': ' + nombre + '.' };
      }
      var neg = nivel === 6, min = neg ? -5 : 0, max = neg ? 5 : 6, pts = [], ocu = {};
      // Puntos sin coordenadas 0 y con x ≠ y, para que las opciones con trampa (cambiar x e y, o el signo) sean distintas.
      an.slice(0, 5).forEach(function (a) { var g = 0, px, py; do { px = R(min, max); py = R(min, max); g++; } while ((ocu[px + ',' + py] || !px || !py || px === py) && g < 200); ocu[px + ',' + py] = 1; pts.push({ x: px, y: py, e: a[0], a: a }); });
      var p = MM.pick(pts);
      if (Math.random() < 0.5) return { enunciado: '¿Qué hay en el punto (' + p.x + ', ' + p.y + ')?', escena: A.escena(function () { return ejes(min, max, pts); }), respuesta: opcionesAnimales(p.a, pts.map(function (y) { return y.a; }), n), explicacion: 'x = ' + p.x + ' (horizontal), y = ' + p.y + ' (vertical): ' + p.a[1] + '.' };
      var tx = function (v) { return v; };
      if (!neg) return { enunciado: '¿En qué coordenadas está ' + p.a[1] + '?', escena: A.escena(function () { return ejes(min, max, pts); }), respuesta: { tipo: 'numeros', plantilla: ['(', { h: 0 }, ', ', { h: 1 }, ')'], valores: [p.x, p.y], texto: '(' + p.x + ', ' + p.y + ')' }, explicacion: p.a[1] + ' está en (' + tx(p.x) + ', ' + tx(p.y) + ').' };
      var buena = '(' + p.x + ', ' + p.y + ')', cand = [buena, '(' + p.y + ', ' + p.x + ')', '(' + -p.x + ', ' + p.y + ')', '(' + p.x + ', ' + -p.y + ')'].filter(function (v, i, arr) { return arr.indexOf(v) === i; });
      cand = MM.shuffle(cand).slice(0, n); if (cand.indexOf(buena) < 0) cand[0] = buena;
      return { enunciado: '¿En qué coordenadas está ' + p.a[1] + '?', escena: A.escena(function () { return ejes(min, max, pts); }), respuesta: { tipo: 'opcion', opciones: cand, correcta: cand.indexOf(buena), leer: false }, explicacion: p.a[1] + ' está en ' + buena + '.' };
    }
  });

  // ================================================================ Rectas y ángulos
  function rad(g) { return g * Math.PI / 180; }
  function angulo(g, conTransportador) {
    var cx = 160, cy = 170, L = 130, hijos = [];
    if (conTransportador) {
      hijos.push(S('path', { d: 'M30,170 A130,130 0 0 1 290,170 Z', fill: '#fff8e1', stroke: '#c0a000', 'stroke-width': 2 }));
      for (var t = 0; t <= 180; t += 5) {
        var largo = t % 10 === 0 ? 14 : 7;
        hijos.push(S('line', { x1: cx + Math.cos(rad(180 - t)) * 130, y1: cy - Math.sin(rad(180 - t)) * 130, x2: cx + Math.cos(rad(180 - t)) * (130 - largo), y2: cy - Math.sin(rad(180 - t)) * (130 - largo), stroke: '#8d6e00', 'stroke-width': 1.5 }));
        if (t % 30 === 0) hijos.push(S('text', { x: cx + Math.cos(rad(180 - t)) * 102, y: cy - Math.sin(rad(180 - t)) * 102 + 5, 'text-anchor': 'middle', 'font-size': 12, fill: '#5d4037', text: t }));
      }
    }
    hijos.push(S('line', { x1: cx, y1: cy, x2: cx - L, y2: cy, stroke: '#1565c0', 'stroke-width': 4, 'stroke-linecap': 'round' }));
    hijos.push(S('line', { x1: cx, y1: cy, x2: cx - Math.cos(rad(g)) * L, y2: cy - Math.sin(rad(g)) * L, stroke: '#1565c0', 'stroke-width': 4, 'stroke-linecap': 'round' }));
    if (!conTransportador) hijos.push(g === 90 ? S('path', { d: 'M' + (cx - 22) + ',' + cy + ' v-22 h22', fill: 'none', stroke: '#d64545', 'stroke-width': 2 }) : S('path', { d: 'M' + (cx - 30) + ',' + cy + ' A30,30 0 0 1 ' + (cx - Math.cos(rad(g)) * 30) + ',' + (cy - Math.sin(rad(g)) * 30), fill: 'none', stroke: '#d64545', 'stroke-width': 2.5 }));
    hijos.push(S('circle', { cx: cx, cy: cy, r: 4, fill: '#263238' }));
    return S('svg', { viewBox: '0 0 320 190', width: 320, class: 'mat', role: 'img', 'aria-label': 'Ángulo' }, hijos);
  }
  function rectas(tipo) {
    var h = [];
    if (tipo === 'paralelas') { h.push(S('line', { x1: 20, y1: 50, x2: 280, y2: 20, stroke: '#1565c0', 'stroke-width': 4 })); h.push(S('line', { x1: 20, y1: 130, x2: 280, y2: 100, stroke: '#c62828', 'stroke-width': 4 })); }
    else if (tipo === 'perpendiculares') { h.push(S('line', { x1: 30, y1: 80, x2: 270, y2: 80, stroke: '#1565c0', 'stroke-width': 4 })); h.push(S('line', { x1: 150, y1: 10, x2: 150, y2: 150, stroke: '#c62828', 'stroke-width': 4 })); h.push(S('path', { d: 'M150,62 h18 v18', fill: 'none', stroke: '#263238', 'stroke-width': 2 })); }
    else { h.push(S('line', { x1: 20, y1: 30, x2: 280, y2: 130, stroke: '#1565c0', 'stroke-width': 4 })); h.push(S('line', { x1: 40, y1: 140, x2: 260, y2: 10, stroke: '#c62828', 'stroke-width': 4 })); }
    return S('svg', { viewBox: '0 0 300 160', width: 300, class: 'mat', role: 'img', 'aria-label': 'Dos rectas' }, h);
  }
  function tipoAngulo(g) { return g < 90 ? 'agudo' : g === 90 ? 'recto' : g < 180 ? 'obtuso' : 'llano'; }
  MM.registrar({
    id: 'angulos', bloque: 'geometria', titulo: 'Rectas y ángulos',
    temas: [{ c: 1, t: 5 }, { c: 2, t: 5 }, { c: 3, t: 3 }, { c: 4, t: 10 }, { c: 5, t: 10 }, { c: 6, t: 8 }],
    niveles: [
      { curso: 3, desc: 'Paralelas, perpendiculares y secantes' },
      { curso: 3, desc: 'Agudo, recto, obtuso o llano' },
      { curso: 4, desc: 'Medir con el transportador' },
      { curso: 5, desc: 'Complementario, suplementario y suma de ángulos' },
      { curso: 6, desc: 'Grados, minutos y segundos' }
    ],
    pista: function (nivel) {
      return ['', 'Paralelas: nunca se cortan. Perpendiculares: se cortan formando una esquina recta. Secantes: se cortan sin esquina recta.',
        'Recto: como la esquina de un folio (90°). Agudo: más cerrado. Obtuso: más abierto. Llano: una línea recta (180°).',
        'Pon el centro del transportador en el vértice y lee el número por donde pasa el otro lado, empezando a contar desde 0.',
        'Complementarios suman 90°. Suplementarios suman 180°.', '1 grado = 60 minutos. 1 minuto = 60 segundos.'][nivel];
    },
    generar: function (nivel, ctx) {
      var g, ops;
      if (nivel === 1) { var t = MM.pick(['paralelas', 'perpendiculares', 'secantes']); ops = ['paralelas', 'perpendiculares', 'secantes']; return { enunciado: '¿Cómo son estas dos rectas?', escena: A.escena(function () { return rectas(t); }), respuesta: { tipo: 'opcion', opciones: ops.map(function (o) { return o.charAt(0).toUpperCase() + o.slice(1); }), correcta: ops.indexOf(t) }, explicacion: 'Son ' + t + '.' }; }
      if (nivel === 2) { g = MM.pick([R(2, 8) * 10, 90, R(10, 17) * 10, 180, 90]); ops = ['agudo', 'recto', 'obtuso', 'llano']; return { enunciado: '¿Qué tipo de ángulo es?', escena: A.escena(function () { return angulo(g, false); }), respuesta: { tipo: 'opcion', opciones: ops.map(function (o) { return o.charAt(0).toUpperCase() + o.slice(1); }), correcta: ops.indexOf(tipoAngulo(g)), grandes: true }, explicacion: 'Mide ' + g + '°: es ' + tipoAngulo(g) + '.' }; }
      if (nivel === 3) { g = R(1, 17) * 10; return { enunciado: '¿Cuántos grados mide el ángulo? Usa el transportador.', escena: A.escena(function () { return angulo(g, true); }), respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' °'], valores: [g], cifras: [3] }, explicacion: 'Empezando en 0, el otro lado pasa por el ' + g + ': ' + g + '°.' }; }
      if (nivel === 4) {
        var tipo = R(1, 3), a = R(1, 8) * 10 + (Math.random() < 0.5 ? 5 : 0), b = R(2, 7) * 10;
        if (tipo === 1) return { enunciado: '¿Cuánto mide el complementario de un ángulo de ' + a + '°?', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' °'], valores: [90 - a] }, explicacion: 'Complementarios suman 90°: 90 − ' + a + ' = ' + (90 - a) + '°.' };
        if (tipo === 2) return { enunciado: '¿Cuánto mide el suplementario de un ángulo de ' + a + '°?', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' °'], valores: [180 - a], cifras: [3] }, explicacion: 'Suplementarios suman 180°: 180 − ' + a + ' = ' + (180 - a) + '°.' };
        return { enunciado: 'Suma los ángulos: ' + a + '° + ' + b + '°', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' °'], valores: [a + b], cifras: [3] }, explicacion: a + ' + ' + b + ' = ' + (a + b) + '°.' };
      }
      var tipo5 = R(1, 3), gg = R(1, 9), mm = R(1, 59);
      if (tipo5 === 1) return { enunciado: '¿Cuántos minutos son ' + gg + '° y ' + mm + '\'?', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' \''], valores: [gg * 60 + mm], cifras: [3] }, explicacion: gg + ' × 60 = ' + gg * 60 + '; más ' + mm + ': ' + (gg * 60 + mm) + ' minutos.' };
      if (tipo5 === 2) { var tot = R(61, 299); return { enunciado: 'Escribe ' + tot + '\' en grados y minutos.', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, '° ', { h: 1 }, '\''], valores: [Math.floor(tot / 60), tot % 60], cifras: [1, 2] }, explicacion: tot + ' : 60 = ' + Math.floor(tot / 60) + ' y sobran ' + tot % 60 + ': ' + Math.floor(tot / 60) + '° ' + tot % 60 + '\'.' }; }
      var m1 = R(10, 50), m2 = R(15, 55), g1 = R(10, 60), g2 = R(10, 60), sm = m1 + m2;
      return { enunciado: 'Suma: ' + g1 + '° ' + m1 + '\' + ' + g2 + '° ' + m2 + '\'', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, '° ', { h: 1 }, '\''], valores: [g1 + g2 + Math.floor(sm / 60), sm % 60], cifras: [3, 2] },
        explicacion: 'Minutos: ' + m1 + ' + ' + m2 + ' = ' + sm + (sm >= 60 ? ' = 1° ' + (sm - 60) + '\'' : '') + '. Grados: ' + g1 + ' + ' + g2 + (sm >= 60 ? ' + 1' : '') + ' = ' + (g1 + g2 + Math.floor(sm / 60)) + '°.' };
    }
  });

  // ================================================================ Triángulos, cuadriláteros, círculo y polígonos
  function poligono(puntos, etiquetas, color) {
    var h = [S('polygon', { points: puntos.map(function (p) { return p.join(','); }).join(' '), fill: color || '#e3f2fd', stroke: '#1565c0', 'stroke-width': 3, 'stroke-linejoin': 'round' })];
    (etiquetas || []).forEach(function (e) { h.push(S('text', { x: e[0], y: e[1], 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 'bold', fill: '#37474f', text: e[2] })); });
    return S('svg', { viewBox: '0 0 300 220', width: 300, class: 'mat', role: 'img', 'aria-label': 'Figura' }, h);
  }
  var CUADRILATEROS = {
    cuadrado: [[90, 40], [210, 40], [210, 160], [90, 160]], 'rectángulo': [[50, 60], [250, 60], [250, 160], [50, 160]],
    rombo: [[150, 20], [240, 110], [150, 200], [60, 110]], romboide: [[90, 50], [270, 50], [210, 170], [30, 170]],
    trapecio: [[100, 50], [200, 50], [260, 170], [40, 170]], trapezoide: [[70, 60], [220, 30], [260, 180], [40, 150]]
  };
  function circunferencia(elemento) {
    var h = [S('circle', { cx: 150, cy: 110, r: 85, fill: '#fffde7', stroke: '#37474f', 'stroke-width': 3 })];
    var c = '#d64545';
    if (elemento === 'centro') h.push(S('circle', { cx: 150, cy: 110, r: 7, fill: c }));
    if (elemento === 'radio') { h.push(S('line', { x1: 150, y1: 110, x2: 235, y2: 110, stroke: c, 'stroke-width': 5 })); h.push(S('circle', { cx: 150, cy: 110, r: 4, fill: '#37474f' })); }
    if (elemento === 'diámetro') h.push(S('line', { x1: 65, y1: 110, x2: 235, y2: 110, stroke: c, 'stroke-width': 5 }));
    if (elemento === 'cuerda') h.push(S('line', { x1: 90, y1: 50, x2: 225, y2: 150, stroke: c, 'stroke-width': 5 }));
    if (elemento === 'arco') h.push(S('path', { d: 'M150,25 A85,85 0 0 1 235,110', fill: 'none', stroke: c, 'stroke-width': 7 }));
    return S('svg', { viewBox: '0 0 300 220', width: 280, class: 'mat', role: 'img', 'aria-label': 'Circunferencia' }, h);
  }
  function regular(n, r, concava) {
    var p = [];
    for (var i = 0; i < n; i++) { var a = rad(-90 + 360 * i / n), rr = concava && i % 2 ? r * 0.45 : r; p.push([150 + Math.cos(a) * rr, 110 + Math.sin(a) * rr]); }
    return p;
  }
  MM.registrar({
    id: 'triangulos-circulo', bloque: 'geometria', titulo: 'Triángulos, cuadriláteros, polígonos y círculo',
    temas: [{ c: 2, t: 6 }, { c: 2, t: 7 }, { c: 3, t: 8 }, { c: 4, t: 11 }, { c: 5, t: 11 }, { c: 6, t: 9 }, { c: 6, t: 10 }],
    niveles: [
      { curso: 3, desc: 'Triángulos según sus lados' },
      { curso: 4, desc: 'Triángulos según sus ángulos' },
      { curso: 4, desc: 'Cuadriláteros' },
      { curso: 4, desc: 'Elementos de la circunferencia' },
      { curso: 5, desc: 'Polígonos regulares, cóncavos y convexos' },
      { curso: 6, desc: 'Los ángulos de un triángulo suman 180°' }
    ],
    pista: function (nivel) {
      return ['', 'Equilátero: 3 lados iguales. Isósceles: 2 iguales. Escaleno: los 3 distintos.', 'Rectángulo: tiene un ángulo de 90°. Obtusángulo: uno de más de 90°. Acutángulo: los tres de menos de 90°.',
        'Fíjate en los lados paralelos y en si todos los lados o ángulos son iguales.', 'Radio: del centro al borde. Diámetro: de borde a borde pasando por el centro. Cuerda: de borde a borde sin pasar por el centro. Arco: un trozo del borde.',
        'Regular: todos los lados y ángulos iguales. Cóncavo: tiene algún «pico hacia dentro».', 'Suma los dos ángulos que conoces y réstalo de 180.'][nivel];
    },
    generar: function (nivel, ctx) {
      var ops, t;
      if (nivel === 1) {
        t = MM.pick(['equilátero', 'isósceles', 'escaleno']), ops = ['equilátero', 'isósceles', 'escaleno'];
        var l = R(3, 9), m = l + R(1, 4), k = m + R(1, 3), lados = t === 'equilátero' ? [l, l, l] : t === 'isósceles' ? [m, m, l] : [l, m, k];
        var pts = t === 'equilátero' ? [[150, 25], [250, 195], [50, 195]] : t === 'isósceles' ? [[150, 20], [225, 195], [75, 195]] : [[90, 30], [270, 195], [30, 170]];
        var et = [[(pts[0][0] + pts[1][0]) / 2 + 18, (pts[0][1] + pts[1][1]) / 2, lados[0] + ' cm'], [(pts[1][0] + pts[2][0]) / 2, (pts[1][1] + pts[2][1]) / 2 + 20, lados[2] + ' cm'], [(pts[2][0] + pts[0][0]) / 2 - 22, (pts[2][1] + pts[0][1]) / 2, lados[1] + ' cm']];
        return { enunciado: '¿Qué triángulo es, según sus lados?', escena: A.escena(function () { return poligono(pts, et); }), respuesta: { tipo: 'opcion', opciones: ops.map(function (o) { return o.charAt(0).toUpperCase() + o.slice(1); }), correcta: ops.indexOf(t) }, explicacion: 'Lados: ' + lados.join(', ') + ' cm. Es ' + t + '.' };
      }
      if (nivel === 2) {
        t = MM.pick(['rectángulo', 'acutángulo', 'obtusángulo']); ops = ['rectángulo', 'acutángulo', 'obtusángulo'];
        var angs = t === 'rectángulo' ? [90, R(25, 65)] : t === 'obtusángulo' ? [R(100, 130), R(20, 40)] : [R(50, 75), R(50, 70)];
        angs.push(180 - angs[0] - angs[1]);
        var p2 = t === 'rectángulo' ? [[50, 190], [250, 190], [50, 40]] : t === 'obtusángulo' ? [[110, 190], [280, 190], [30, 80]] : [[60, 190], [250, 190], [170, 30]];
        var et2 = p2.map(function (p, i) { return [p[0] + (i === 1 ? -26 : i === 0 ? 26 : 0), p[1] + (i === 2 ? 28 : -10), angs[i] + '°']; });
        return { enunciado: '¿Qué triángulo es, según sus ángulos?', escena: A.escena(function () { return poligono(p2, et2, '#fce4ec'); }), respuesta: { tipo: 'opcion', opciones: ops.map(function (o) { return o.charAt(0).toUpperCase() + o.slice(1); }), correcta: ops.indexOf(t) },
          explicacion: 'Ángulos: ' + angs.join('°, ') + '°. Es ' + t + '.' };
      }
      if (nivel === 3) {
        var nombres = Object.keys(CUADRILATEROS); t = MM.pick(nombres);
        ops = MM.shuffle([t].concat(MM.shuffle(nombres.filter(function (x) { return x !== t; })).slice(0, ctx.apoyo ? 2 : 3)));
        return { enunciado: '¿Qué cuadrilátero es?', escena: A.escena(function () { return poligono(CUADRILATEROS[t], [], '#e8f5e9'); }), respuesta: { tipo: 'opcion', opciones: ops.map(function (o) { return o.charAt(0).toUpperCase() + o.slice(1); }), correcta: ops.indexOf(t) }, explicacion: 'Es un ' + t + '.' };
      }
      if (nivel === 4) { t = MM.pick(['centro', 'radio', 'diámetro', 'cuerda', 'arco']); ops = ['centro', 'radio', 'diámetro', 'cuerda', 'arco']; return { enunciado: '¿Qué elemento de la circunferencia está marcado en rojo?', escena: A.escena(function () { return circunferencia(t); }), respuesta: { tipo: 'opcion', opciones: ops.map(function (o) { return o.charAt(0).toUpperCase() + o.slice(1); }), correcta: ops.indexOf(t) }, explicacion: 'Es ' + (t === 'arco' ? 'un ' : 'el ') + t + '.' }; }
      if (nivel === 5) {
        var caso = R(1, 3), nl = R(5, 8), puntos = caso === 1 ? regular(nl, 90) : caso === 2 ? regular(2 * R(3, 5), 95, true) : regular(nl, 90).map(function (p, i) { return [p[0] + (i % 2 ? 18 : -10), p[1] + (i % 3 ? 14 : -6)]; });
        var bien = caso === 1 ? 'Regular' : caso === 2 ? 'Cóncavo' : 'Irregular y convexo';
        ops = ['Regular', 'Irregular y convexo', 'Cóncavo'];
        return { enunciado: '¿Cómo es este polígono?', escena: A.escena(function () { return poligono(puntos, [], '#ede7f6'); }), respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(bien) }, explicacion: caso === 1 ? 'Todos sus lados y ángulos son iguales: es regular.' : caso === 2 ? 'Tiene picos hacia dentro: es cóncavo.' : 'Sus lados no son iguales y no tiene picos hacia dentro: irregular y convexo.' };
      }
      var a1 = R(25, 95), a2 = R(25, 155 - a1);
      return { enunciado: 'Dos ángulos de un triángulo miden ' + a1 + '° y ' + a2 + '°. ¿Cuánto mide el tercero?', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' °'], valores: [180 - a1 - a2], cifras: [3] }, explicacion: '180 − ' + a1 + ' − ' + a2 + ' = ' + (180 - a1 - a2) + '°.' };
    }
  });

  // ================================================================ Cuerpos geométricos
  function cuerpo(t) {
    var h = [], st = { fill: '#c5cae9', stroke: '#283593', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, oc = { fill: 'none', stroke: '#283593', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' };
    function P(d, s) { h.push(S('path', Object.assign({ d: d }, s || st))); }
    if (t === 'cubo') { P('M60,80 L140,80 L140,160 L60,160 Z'); P('M60,80 L100,45 L180,45 L140,80 Z', Object.assign({}, st, { fill: '#e8eaf6' })); P('M140,80 L180,45 L180,125 L140,160 Z', Object.assign({}, st, { fill: '#9fa8da' })); }
    else if (t === 'prisma') { P('M40,90 L160,90 L160,160 L40,160 Z'); P('M40,90 L80,55 L200,55 L160,90 Z', Object.assign({}, st, { fill: '#e8eaf6' })); P('M160,90 L200,55 L200,125 L160,160 Z', Object.assign({}, st, { fill: '#9fa8da' })); }
    else if (t === 'pirámide') { P('M50,160 L150,160 L110,30 Z'); P('M150,160 L190,135 L110,30 Z', Object.assign({}, st, { fill: '#9fa8da' })); P('M50,160 L90,135 L190,135', oc); }
    else if (t === 'esfera') { h.push(S('circle', { cx: 120, cy: 100, r: 65, fill: '#c5cae9', stroke: '#283593', 'stroke-width': 2.5 })); h.push(S('ellipse', { cx: 120, cy: 100, rx: 65, ry: 18, fill: 'none', stroke: '#283593', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' })); }
    else if (t === 'cilindro') { P('M60,50 L60,150 A60,18 0 0 0 180,150 L180,50'); h.push(S('ellipse', { cx: 120, cy: 50, rx: 60, ry: 18, fill: '#e8eaf6', stroke: '#283593', 'stroke-width': 2.5 })); h.push(S('path', { d: 'M60,150 A60,18 0 0 1 180,150', fill: 'none', stroke: '#283593', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' })); }
    else if (t === 'cono') { P('M60,150 L120,30 L180,150 A60,18 0 0 1 60,150 Z'); h.push(S('path', { d: 'M60,150 A60,18 0 0 1 180,150', fill: 'none', stroke: '#283593', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' })); }
    return S('svg', { viewBox: '0 0 240 190', width: 220, class: 'mat', role: 'img', 'aria-label': 'Cuerpo geométrico' }, h);
  }
  function caja(l, a, h) { // cubitos en perspectiva
    var u = 38, dx = 18, dy = 15, W = (l + a) * u + 40, H = h * u + a * dy + 40, els = [];
    function cubo(x, y, z) {
      var X = 20 + x * u + z * dx, Y = H - 20 - y * u - z * dy;
      els.push(S('path', { d: 'M' + X + ',' + Y + ' h' + u + ' v' + -u + ' h' + -u + ' Z', fill: '#90caf9', stroke: '#1565c0' }));
      els.push(S('path', { d: 'M' + X + ',' + (Y - u) + ' l' + dx + ',' + -dy + ' h' + u + ' l' + -dx + ',' + dy + ' Z', fill: '#bbdefb', stroke: '#1565c0' }));
      els.push(S('path', { d: 'M' + (X + u) + ',' + Y + ' l' + dx + ',' + -dy + ' v' + -u + ' l' + -dx + ',' + dy + ' Z', fill: '#64b5f6', stroke: '#1565c0' }));
    }
    for (var z = a - 1; z >= 0; z--) for (var y = 0; y < h; y++) for (var x = 0; x < l; x++) cubo(x, y, z);
    return S('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, class: 'mat', role: 'img', 'aria-label': 'Caja hecha de cubitos' }, els);
  }
  var DATOS_CUERPOS = [['el cubo', 6, 12, 8], ['el prisma rectangular', 6, 12, 8], ['el prisma triangular', 5, 9, 6], ['la pirámide cuadrangular', 5, 8, 5], ['la pirámide triangular', 4, 6, 4], ['el prisma pentagonal', 7, 15, 10], ['la pirámide pentagonal', 6, 10, 6]];
  MM.registrar({
    id: 'cuerpos', bloque: 'geometria', titulo: 'Cuerpos geométricos',
    temas: [{ c: 2, t: 8 }, { c: 3, t: 12 }, { c: 4, t: 11 }, { c: 5, t: 11 }, { c: 6, t: 11 }],
    niveles: [
      { curso: 2, desc: '¿Cómo se llama este cuerpo?' },
      { curso: 3, desc: '¿Poliedro o cuerpo redondo?' },
      { curso: 4, desc: 'Caras, aristas y vértices' },
      { curso: 6, desc: 'Volumen contando cubitos' },
      { curso: 6, desc: 'Volumen del prisma: largo × ancho × alto' }
    ],
    pista: function (nivel) {
      return ['', 'Fíjate en si tiene caras planas o partes curvas, y en si acaba en punta.', 'Poliedro: todas sus caras son planas (polígonos). Cuerpo redondo: tiene alguna parte curva y puede rodar.',
        'Caras: las superficies planas. Aristas: donde se juntan dos caras. Vértices: las esquinas.', 'Cuenta los cubitos de una capa (largo × ancho) y multiplica por las capas que hay.', 'Volumen = largo × ancho × alto.'][nivel];
    },
    generar: function (nivel, ctx) {
      var t, ops;
      if (nivel === 1 || nivel === 2) {
        t = MM.pick(['cubo', 'prisma', 'pirámide', 'esfera', 'cilindro', 'cono']);
        if (nivel === 1) {
          ops = MM.shuffle([t].concat(MM.shuffle(['cubo', 'prisma', 'pirámide', 'esfera', 'cilindro', 'cono'].filter(function (x) { return x !== t; })).slice(0, ctx.apoyo ? 2 : 3)));
          return { enunciado: '¿Cómo se llama este cuerpo geométrico?', escena: A.escena(function () { return cuerpo(t); }), respuesta: { tipo: 'opcion', opciones: ops.map(function (o) { return o.charAt(0).toUpperCase() + o.slice(1); }), correcta: ops.indexOf(t) }, explicacion: 'Es ' + (t === 'esfera' || t === 'pirámide' ? 'una ' : 'un ') + t + '.' };
        }
        var redondo = ['esfera', 'cilindro', 'cono'].indexOf(t) >= 0;
        return { enunciado: '¿Es un poliedro o un cuerpo redondo?', escena: A.escena(function () { return cuerpo(t); }), respuesta: { tipo: 'opcion', opciones: ['Poliedro (todas las caras planas)', 'Cuerpo redondo (tiene partes curvas)'], correcta: redondo ? 1 : 0 }, explicacion: (t.charAt(0).toUpperCase() + t.slice(1)) + ': ' + (redondo ? 'tiene partes curvas, es un cuerpo redondo.' : 'todas sus caras son planas, es un poliedro.') };
      }
      if (nivel === 3) {
        var d = MM.pick(DATOS_CUERPOS), q = R(1, 3), que = ['', 'caras', 'aristas', 'vértices'][q];
        var dib = /cubo|rectangular/.test(d[0]) ? 'cubo' : /prisma/.test(d[0]) ? null : /pirámide cuadrangular/.test(d[0]) ? 'pirámide' : null;
        return { enunciado: '¿Cuántas ' + que + ' tiene ' + d[0] + '?', escena: dib ? A.escena(function () { return cuerpo(dib); }) : null, respuesta: { tipo: 'numeros', valores: [d[q]] }, explicacion: d[0].charAt(0).toUpperCase() + d[0].slice(1) + ' tiene ' + d[1] + ' caras, ' + d[2] + ' aristas y ' + d[3] + ' vértices.' };
      }
      var l = R(2, 4), a = R(1, 3), h = R(1, 3);
      if (nivel === 4) return { enunciado: '¿Cuántos cubitos forman la caja? (Cuenta también los que no se ven)', escena: A.escena(function () { return caja(l, a, h); }), respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' cubitos'], valores: [l * a * h] }, explicacion: 'Cada capa tiene ' + l + ' × ' + a + ' = ' + l * a + ' cubitos, y hay ' + h + ' capas: ' + l * a * h + '.' };
      l = R(2, 12); a = R(2, 9); h = R(2, 9);
      return { enunciado: 'Una caja mide ' + l + ' cm de largo, ' + a + ' cm de ancho y ' + h + ' cm de alto. ¿Cuál es su volumen?', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' cm³'], valores: [l * a * h] }, explicacion: l + ' × ' + a + ' × ' + h + ' = ' + l * a * h + ' cm³.' };
    }
  });
})(window.MM);
