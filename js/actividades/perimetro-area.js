/* Perímetro y área: de contar cuadraditos a las fórmulas. Circunferencia y círculo en 6º.
   Libro: 3º tema 8; 4º tema 11; 5º temas 11, 12; 6º temas 9, 10. Dibujos propios en SVG. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act, S = MM.svg;
  var U = 30; // lado del cuadradito en el dibujo

  /** Figura dibujada sobre cuadrícula. celdas: lista de [col, fila] pintadas. */
  function cuadricula(cols, filas, celdas, contorno) {
    var hijos = [];
    celdas.forEach(function (c) { hijos.push(S('rect', { x: 10 + c[0] * U, y: 10 + c[1] * U, width: U, height: U, fill: '#c8e6c9' })); });
    for (var x = 0; x <= cols; x++) hijos.push(S('line', { x1: 10 + x * U, y1: 10, x2: 10 + x * U, y2: 10 + filas * U, stroke: '#cfd8dc', 'stroke-width': 1 }));
    for (var y = 0; y <= filas; y++) hijos.push(S('line', { x1: 10, y1: 10 + y * U, x2: 10 + cols * U, y2: 10 + y * U, stroke: '#cfd8dc', 'stroke-width': 1 }));
    if (contorno) hijos.push(S('polygon', { points: contorno.map(function (p) { return (10 + p[0] * U) + ',' + (10 + p[1] * U); }).join(' '), fill: 'none', stroke: '#2e7d32', 'stroke-width': 4, 'stroke-linejoin': 'round' }));
    return S('svg', { viewBox: '0 0 ' + (cols * U + 20) + ' ' + (filas * U + 20), width: cols * U + 20, class: 'mat', role: 'img', 'aria-label': 'Figura en una cuadrícula' }, hijos);
  }
  function rectCeldas(x0, y0, w, h) { var c = []; for (var i = 0; i < w; i++) for (var j = 0; j < h; j++) c.push([x0 + i, y0 + j]); return c; }
  /** Figura con medidas escritas (sin cuadrícula). tipo: rect | tri | romboide | rombo */
  function figuraMedidas(tipo, a, b) {
    var k = 22, hijos = [], W, H;
    if (tipo === 'rect') {
      W = a * k + 80; H = b * k + 60;
      hijos.push(S('rect', { x: 40, y: 20, width: a * k, height: b * k, fill: '#bbdefb', stroke: '#1565c0', 'stroke-width': 3 }));
      hijos.push(S('text', { x: 40 + a * k / 2, y: 20 + b * k + 26, 'text-anchor': 'middle', 'font-size': 18, text: a + ' cm' }));
      hijos.push(S('text', { x: 32, y: 20 + b * k / 2 + 6, 'text-anchor': 'end', 'font-size': 18, text: b + ' cm' }));
    } else if (tipo === 'tri') {
      W = a * k + 80; H = b * k + 60; var tx = 40 + a * k * 0.35;
      hijos.push(S('polygon', { points: '40,' + (20 + b * k) + ' ' + (40 + a * k) + ',' + (20 + b * k) + ' ' + tx + ',20', fill: '#ffe0b2', stroke: '#e65100', 'stroke-width': 3 }));
      hijos.push(S('line', { x1: tx, y1: 20, x2: tx, y2: 20 + b * k, stroke: '#e65100', 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
      hijos.push(S('text', { x: 40 + a * k / 2, y: 20 + b * k + 26, 'text-anchor': 'middle', 'font-size': 18, text: 'base ' + a + ' cm' }));
      hijos.push(S('text', { x: tx + 8, y: 20 + b * k / 2, 'font-size': 18, text: 'altura ' + b + ' cm' }));
    } else if (tipo === 'romboide') {
      var d = 3 * k; W = a * k + d + 80; H = b * k + 60;
      hijos.push(S('polygon', { points: (40 + d) + ',20 ' + (40 + d + a * k) + ',20 ' + (40 + a * k) + ',' + (20 + b * k) + ' 40,' + (20 + b * k), fill: '#e1bee7', stroke: '#6a1b9a', 'stroke-width': 3 }));
      hijos.push(S('line', { x1: 40 + d, y1: 20, x2: 40 + d, y2: 20 + b * k, stroke: '#6a1b9a', 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
      hijos.push(S('text', { x: 40 + a * k / 2, y: 20 + b * k + 26, 'text-anchor': 'middle', 'font-size': 18, text: 'base ' + a + ' cm' }));
      hijos.push(S('text', { x: 40 + d + 8, y: 20 + b * k / 2, 'font-size': 18, text: 'altura ' + b + ' cm' }));
    } else {
      W = a * k + 160; H = b * k + 40; var cx = 80 + a * k / 2, cy = 20 + b * k / 2;
      hijos.push(S('polygon', { points: cx + ',20 ' + (80 + a * k) + ',' + cy + ' ' + cx + ',' + (20 + b * k) + ' 80,' + cy, fill: '#c8e6c9', stroke: '#2e7d32', 'stroke-width': 3 }));
      hijos.push(S('line', { x1: 80, y1: cy, x2: 80 + a * k, y2: cy, stroke: '#2e7d32', 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
      hijos.push(S('line', { x1: cx, y1: 20, x2: cx, y2: 20 + b * k, stroke: '#2e7d32', 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
      hijos.push(S('text', { x: 80 + a * k + 8, y: cy + 6, 'font-size': 17, text: 'D = ' + a + ' cm' }));
      hijos.push(S('text', { x: cx + 6, y: 16 + b * k, 'font-size': 17, text: 'd = ' + b + ' cm' }));
    }
    return S('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, class: 'mat', role: 'img', 'aria-label': 'Figura con sus medidas' }, hijos);
  }
  function circulo(r) {
    var k = 14, W = 2 * r * k + 60;
    return S('svg', { viewBox: '0 0 ' + W + ' ' + W, width: Math.min(W, 260), class: 'mat', role: 'img', 'aria-label': 'Círculo de radio ' + r + ' cm' }, [
      S('circle', { cx: W / 2, cy: W / 2, r: r * k, fill: '#fff9c4', stroke: '#f9a825', 'stroke-width': 3 }),
      S('line', { x1: W / 2, y1: W / 2, x2: W / 2 + r * k, y2: W / 2, stroke: '#f57f17', 'stroke-width': 3 }),
      S('circle', { cx: W / 2, cy: W / 2, r: 4, fill: '#f57f17' }),
      S('text', { x: W / 2 + r * k / 2, y: W / 2 - 8, 'text-anchor': 'middle', 'font-size': 16, text: 'r = ' + r + ' cm' })
    ]);
  }
  function decimal2(x) { var c = Math.round(x * 100); return { e: Math.floor(c / 100), d: c % 100, t: Math.floor(c / 100) + ',' + (c % 100 < 10 ? '0' : '') + c % 100 }; }

  var NIVELES = [
    { curso: 3, desc: 'Perímetro contando lados en la cuadrícula' },
    { curso: 3, desc: 'Área contando cuadraditos' },
    { curso: 4, desc: 'Figuras en L: área y perímetro' },
    { curso: 5, desc: 'Área del cuadrado y del rectángulo' },
    { curso: 5, desc: 'Área del triángulo' },
    { curso: 5, desc: 'Área del romboide y del rombo' },
    { curso: 6, desc: 'Circunferencia y círculo (π = 3,14)' }
  ];
  MM.registrar({
    id: 'perimetro-area', bloque: 'geometria', titulo: 'Perímetro y área',
    temas: [{ c: 3, t: 8 }, { c: 4, t: 11 }, { c: 5, t: 11 }, { c: 5, t: 12 }, { c: 6, t: 9 }, { c: 6, t: 10 }],
    niveles: NIVELES,
    pista: function (nivel) {
      if (nivel === 1) return 'El perímetro es lo que mide el borde: cuenta todos los lados de cuadradito que tiene el contorno verde.';
      if (nivel === 2) return 'El área es lo que ocupa por dentro: cuenta los cuadraditos pintados. Puedes contar una fila y multiplicar por las filas.';
      if (nivel === 3) return 'Perímetro: recorre el borde contando lados. Área: cuenta los cuadraditos (o parte la figura en dos rectángulos).';
      if (nivel === 4) return 'Área del rectángulo = largo × ancho. Perímetro = suma de los 4 lados.';
      if (nivel === 5) return 'Área del triángulo = base × altura ÷ 2 (es la mitad de un rectángulo).';
      if (nivel === 6) return 'Romboide: base × altura. Rombo: diagonal mayor × diagonal menor ÷ 2.';
      return 'Longitud de la circunferencia = 2 × π × radio. Área del círculo = π × radio × radio. Usa π = 3,14.';
    },
    generar: function (nivel, ctx) {
      var w, h;
      if (nivel <= 2) {
        w = R(2, ctx.apoyo ? 5 : 7); h = R(2, ctx.apoyo ? 4 : 5);
        var cont = [[1, 1], [1 + w, 1], [1 + w, 1 + h], [1, 1 + h]];
        if (nivel === 1) return { enunciado: 'Cada cuadradito mide 1 cm de lado. ¿Cuál es el perímetro de la figura?', escena: A.escena(function () { return cuadricula(w + 2, h + 2, rectCeldas(1, 1, w, h), cont); }),
          respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' cm'], valores: [2 * (w + h)] }, explicacion: w + ' + ' + h + ' + ' + w + ' + ' + h + ' = ' + 2 * (w + h) + ' cm.' };
        return { enunciado: '¿Cuántos cuadraditos ocupa la figura? (Es su área)', escena: A.escena(function () { return cuadricula(w + 2, h + 2, rectCeldas(1, 1, w, h), cont); }),
          respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' cuadraditos'], valores: [w * h] }, explicacion: h + ' filas de ' + w + ': ' + h + ' × ' + w + ' = ' + w * h + ' cuadraditos.' };
      }
      if (nivel === 3) {
        w = R(4, 7); h = R(3, 5); var cw = R(1, w - 2), ch = R(1, h - 2);
        var celdas = rectCeldas(1, 1, w, h).filter(function (c) { return !(c[0] > w - cw && c[1] <= ch); });
        var contL = [[1, 1], [1 + w - cw, 1], [1 + w - cw, 1 + ch], [1 + w, 1 + ch], [1 + w, 1 + h], [1, 1 + h]];
        var area = w * h - cw * ch, per = 2 * (w + h);
        if (Math.random() < 0.5) return { enunciado: 'Cada cuadradito es 1 cm². ¿Cuál es el área de la figura?', escena: A.escena(function () { return cuadricula(w + 2, h + 2, celdas, contL); }),
          respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' cm²'], valores: [area] }, explicacion: 'Rectángulo grande ' + w + ' × ' + h + ' = ' + w * h + ', menos el hueco ' + cw + ' × ' + ch + ' = ' + cw * ch + ': ' + area + ' cm².' };
        return { enunciado: 'Cada lado de cuadradito mide 1 cm. ¿Cuál es el perímetro de la figura?', escena: A.escena(function () { return cuadricula(w + 2, h + 2, celdas, contL); }),
          respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' cm'], valores: [per] }, explicacion: 'Recorriendo el borde hay ' + per + ' lados de 1 cm: ' + per + ' cm.' };
      }
      if (nivel === 4) {
        w = R(3, 12); h = Math.random() < 0.3 ? w : R(2, 9);
        if (Math.random() < 0.65) return { enunciado: '¿Cuál es el área de ' + (w === h ? 'este cuadrado' : 'este rectángulo') + '?', escena: A.escena(function () { return figuraMedidas('rect', w, h); }),
          respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' cm²'], valores: [w * h] }, explicacion: w + ' × ' + h + ' = ' + w * h + ' cm².' };
        return { enunciado: '¿Cuál es el perímetro de ' + (w === h ? 'este cuadrado' : 'este rectángulo') + '?', escena: A.escena(function () { return figuraMedidas('rect', w, h); }),
          respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' cm'], valores: [2 * (w + h)] }, explicacion: w + ' + ' + h + ' + ' + w + ' + ' + h + ' = ' + 2 * (w + h) + ' cm.' };
      }
      if (nivel === 5) {
        do { w = R(3, 12); h = R(2, 9); } while ((w * h) % 2);
        return { enunciado: '¿Cuál es el área del triángulo?', escena: A.escena(function () { return figuraMedidas('tri', w, h); }),
          respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' cm²'], valores: [w * h / 2] }, explicacion: w + ' × ' + h + ' = ' + w * h + '; entre 2: ' + w * h / 2 + ' cm².' };
      }
      if (nivel === 6) {
        if (Math.random() < 0.5) { w = R(3, 10); h = R(2, 7); return { enunciado: '¿Cuál es el área del romboide?', escena: A.escena(function () { return figuraMedidas('romboide', w, h); }), respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' cm²'], valores: [w * h] }, explicacion: 'Base × altura: ' + w + ' × ' + h + ' = ' + w * h + ' cm².' }; }
        do { w = R(4, 12); h = R(2, w - 1); } while ((w * h) % 2);
        return { enunciado: '¿Cuál es el área del rombo?', escena: A.escena(function () { return figuraMedidas('rombo', w, h); }), respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' cm²'], valores: [w * h / 2] }, explicacion: 'D × d ÷ 2: ' + w + ' × ' + h + ' ÷ 2 = ' + w * h / 2 + ' cm².' };
      }
      var r = R(1, 9), longitud = Math.random() < 0.5, x = decimal2(longitud ? 2 * 3.14 * r : 3.14 * r * r);
      return { enunciado: longitud ? '¿Cuánto mide la circunferencia (el borde)? Usa π = 3,14.' : '¿Cuál es el área del círculo? Usa π = 3,14.',
        escena: A.escena(function () { return circulo(r); }),
        respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ',', { h: 1 }, longitud ? ' cm' : ' cm²'], valores: [x.e, x.d], cifras: [String(x.e).length, 2], texto: x.t + (longitud ? ' cm' : ' cm²') },
        explicacion: longitud ? '2 × 3,14 × ' + r + ' = ' + x.t + ' cm.' : '3,14 × ' + r + ' × ' + r + ' = ' + x.t + ' cm².' };
    }
  });
})(window.MM);
