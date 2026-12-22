/* Materiales manipulativos dibujados en SVG/HTML. Sirven igual en pantalla y en las fichas impresas. */
(function (MM) {
  'use strict';
  var S = MM.svg;
  MM.mat = {};

  /** Marcos de 10. a fichas de un color y b de otro (para ver sumas). */
  MM.mat.marcos = function (a, b, opts) {
    opts = opts || {};
    b = b || 0;
    var total = a + b, nMarcos = Math.max(1, Math.ceil(Math.max(total, opts.minimo || 0) / 10));
    var c = 36, mw = 5 * c, mh = 2 * c, gap = 18;
    var porFila = Math.min(nMarcos, 2), filas = Math.ceil(nMarcos / porFila);
    var W = porFila * mw + (porFila - 1) * gap + 4, H = filas * mh + (filas - 1) * gap + 4;
    var svg = S('svg', { viewBox: '-2 -2 ' + W + ' ' + H, class: 'mat mat-marcos', width: W * (opts.escala || 1), role: 'img', 'aria-label': 'Marco de diez con ' + total + ' fichas' });
    for (var m = 0; m < nMarcos; m++) {
      var ox = (m % porFila) * (mw + gap), oy = Math.floor(m / porFila) * (mh + gap);
      for (var i = 0; i < 10; i++) {
        var idx = m * 10 + i, x = ox + (i % 5) * c, y = oy + Math.floor(i / 5) * c;
        svg.appendChild(S('rect', { x: x, y: y, width: c, height: c, fill: '#fff', stroke: '#455a64', 'stroke-width': 2 }));
        if (idx < total) svg.appendChild(S('circle', { cx: x + c / 2, cy: y + c / 2, r: c * 0.36, fill: idx < a ? (opts.colorA || '#e4572e') : (opts.colorB || '#2a6fdb') }));
      }
    }
    return svg;
  };

  /** Ábaco de dos (o más) filas de 10 bolas. Cada fila: cuántas bolas se han movido a la izquierda. */
  MM.mat.abaco = function (filas, opts) {
    opts = opts || {};
    var r = 15, d = 2 * r + 2, W = 10 * d + 220, H = filas.length * 46 + 16;
    var svg = S('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'mat mat-abaco', width: W * (opts.escala || 0.8), role: 'img', 'aria-label': 'Ábaco: ' + filas.join(' y ') });
    svg.appendChild(S('rect', { x: 2, y: 2, width: W - 4, height: H - 4, rx: 10, fill: '#f3e5d0', stroke: '#8d6e63', 'stroke-width': 4 }));
    filas.forEach(function (n, f) {
      var y = 30 + f * 46;
      svg.appendChild(S('line', { x1: 8, y1: y, x2: W - 8, y2: y, stroke: '#6d4c41', 'stroke-width': 3 }));
      for (var i = 0; i < 10; i++) {
        var izq = i < n;
        var x = izq ? 20 + r + i * d : W - 20 - r - (9 - i) * d;
        var roja = i < 5;
        svg.appendChild(S('circle', { cx: x, cy: y, r: r, fill: roja ? '#e4572e' : '#fafafa', stroke: roja ? '#b23a1c' : '#9e9e9e', 'stroke-width': 2 }));
      }
    });
    return svg;
  };

  /** Bloques de base 10: c placas de 100, d barras de 10, u cubos. */
  MM.mat.bloques = function (c, d, u, opts) {
    opts = opts || {};
    var k = 11, x = 0, items = [], H = 10 * k;
    function cubo(px, py, color) { return S('rect', { x: px, y: py, width: k - 1, height: k - 1, fill: color, stroke: '#1b1b1b', 'stroke-width': 0.6, rx: 1 }); }
    for (var i = 0; i < c; i++) {
      var g = S('g', {});
      for (var a = 0; a < 10; a++) for (var b = 0; b < 10; b++) g.appendChild(cubo(x + a * k, b * k, MM.COLOR.C));
      items.push(g); x += 10 * k + 10;
    }
    if (c) x += 8;
    for (i = 0; i < d; i++) {
      var gd = S('g', {});
      for (b = 0; b < 10; b++) gd.appendChild(cubo(x, b * k, MM.COLOR.D));
      items.push(gd); x += k + 6;
    }
    if (d) x += 10;
    var porCol = 5;
    for (i = 0; i < u; i++) {
      var col = Math.floor(i / porCol), fil = i % porCol;
      items.push(cubo(x + col * (k + 4), H - (fil + 1) * (k + 3), MM.COLOR.U));
    }
    if (u) x += Math.ceil(u / porCol) * (k + 4);
    var W = Math.max(x, 20);
    var svg = S('svg', { viewBox: '-2 -2 ' + (W + 4) + ' ' + (H + 4), class: 'mat mat-bloques', width: (W + 4) * (opts.escala || 1.6), role: 'img', 'aria-label': c + ' centenas, ' + d + ' decenas y ' + u + ' unidades' }, items);
    return svg;
  };

  /** Recta numérica. opts: min, max, paso, etiqueta(v)→bool, flecha, saltos[{de,a}], puntos[], ancho */
  MM.mat.recta = function (opts) {
    var min = opts.min, max = opts.max, paso = opts.paso || 1;
    var W = opts.ancho || 640, m = 30, alto = opts.saltos && opts.saltos.length ? 150 : 90, y = alto - 40;
    var svg = S('svg', { viewBox: '0 0 ' + W + ' ' + alto, class: 'mat mat-recta', width: W, role: 'img', 'aria-label': 'Recta numérica de ' + min + ' a ' + max });
    function X(v) { return m + (v - min) / (max - min) * (W - 2 * m); }
    svg._X = X;
    svg._valor = function (px) { return min + (px - m) / (W - 2 * m) * (max - min); };
    svg.appendChild(S('line', { x1: m - 12, y1: y, x2: W - m + 12, y2: y, stroke: '#37474f', 'stroke-width': 3 }));
    for (var v = min; v <= max + 1e-9; v += paso) {
      var vv = Math.round(v * 1000) / 1000;
      var grande = opts.grande ? opts.grande(vv) : true;
      svg.appendChild(S('line', { x1: X(vv), y1: y - (grande ? 10 : 6), x2: X(vv), y2: y + (grande ? 10 : 6), stroke: '#37474f', 'stroke-width': grande ? 2.5 : 1.5 }));
      var lab = opts.etiqueta ? opts.etiqueta(vv) : true;
      if (lab) svg.appendChild(S('text', { x: X(vv), y: y + 30, 'text-anchor': 'middle', 'font-size': opts.fuente || 18, fill: '#263238', text: opts.formato ? opts.formato(vv) : String(vv) }));
    }
    (opts.saltos || []).forEach(function (s, i) {
      // Saltos hacia delante: arcos altos y naranjas. Hacia atrás: arcos bajos y morados (para que no se pisen).
      var adelante = s.a >= s.de;
      var x1 = X(s.de), x2 = X(s.a), color = adelante ? '#e07b00' : '#c03a8a';
      var h = adelante ? Math.min(95, 34 + Math.abs(x2 - x1) * 0.3) : Math.min(40, 14 + Math.abs(x2 - x1) * 0.12);
      svg.appendChild(S('path', { d: 'M' + x1 + ',' + (y - 4) + ' Q' + (x1 + x2) / 2 + ',' + (y - 4 - h * 2) + ' ' + x2 + ',' + (y - 4), fill: 'none', stroke: color, 'stroke-width': 3 }));
      var dir = x2 > x1 ? -1 : 1;
      svg.appendChild(S('path', { d: 'M' + x2 + ',' + (y - 4) + ' l' + (dir * 10) + ',-9 l' + (dir * 2) + ',11 z', fill: color }));
      if (s.texto) svg.appendChild(S('text', { x: (x1 + x2) / 2, y: y - h - 10, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 'bold', fill: color, text: s.texto }));
    });
    (opts.puntos || []).forEach(function (p) {
      svg.appendChild(S('circle', { cx: X(p.v), cy: y, r: 8, fill: p.color || '#2a6fdb' }));
      if (p.texto) svg.appendChild(S('text', { x: X(p.v), y: y - 16, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 'bold', fill: p.color || '#2a6fdb', text: p.texto }));
    });
    if (opts.flecha != null) {
      var fx = X(opts.flecha);
      svg.appendChild(S('path', { d: 'M' + fx + ',' + (y - 14) + ' l-11,-22 l22,0 z', fill: '#e4572e' }));
    }
    return svg;
  };

  /** Tira numérica (1..max) con tramos de colores: [{de, a, color}]. Marca opcional con recuadro. */
  MM.mat.tiraNumerica = function (max, tramos, opts) {
    opts = opts || {};
    var cont = MM.el('div', { class: 'tira-numerica', role: 'img', 'aria-label': 'Tira numérica del 1 al ' + max });
    for (var i = 1; i <= max; i++) {
      var c = MM.el('span', { class: 'tn-celda' + (opts.marca === i ? ' tn-marca' : ''), text: i });
      (tramos || []).forEach(function (t) { if (i >= t.de && i <= t.a) { c.style.background = t.color; c.style.color = '#fff'; } });
      cont.appendChild(c);
    }
    return cont;
  };

  /** Tabla del 100 dibujada (sin interacción): mostrar(n)->bool decide qué números se ven, sombrear(n)->bool. */
  MM.mat.tabla100 = function (opts) {
    opts = opts || {};
    var max = opts.max || 100;
    var t = MM.el('div', { class: 'tabla100 estatica', role: 'img', 'aria-label': 'Tabla del 100' });
    for (var n = 1; n <= max; n++) {
      var c = MM.el('div', { class: 'celda100' + (opts.sombrear && opts.sombrear(n) ? ' sombreada' : '') + (opts.marca === n ? ' marcada' : ''),
        text: opts.mostrar && opts.mostrar(n) ? String(n) : '' });
      t.appendChild(c);
    }
    return t;
  };

  /** Leyenda fija para los bloques de base 10. */
  MM.mat.leyendaBloques = function (conCentena) {
    function fila(svg, txt) { return MM.el('div', { class: 'leyenda-fila' }, [svg, MM.el('span', { text: txt })]); }
    var k = 9;
    var u = S('svg', { viewBox: '0 0 12 12', width: 14 }, [S('rect', { x: 1, y: 1, width: k, height: k, fill: MM.COLOR.U, stroke: '#222', 'stroke-width': 0.6 })]);
    var d = S('svg', { viewBox: '0 0 104 12', width: 70 }, [S('rect', { x: 1, y: 1, width: 100, height: k, fill: MM.COLOR.D, stroke: '#222', 'stroke-width': 0.6 })]);
    var c = S('svg', { viewBox: '0 0 42 42', width: 34 }, [S('rect', { x: 1, y: 1, width: 40, height: 40, fill: MM.COLOR.C, stroke: '#222', 'stroke-width': 0.6 })]);
    return MM.el('div', { class: 'leyenda-bloques', 'aria-label': 'Leyenda' }, [
      fila(u, '1 unidad'), fila(d, '1 decena = 10'), conCentena ? fila(c, '1 centena = 100') : null
    ]);
  };

  /** Ábaco de 2 filas en el que se pueden mover las bolas tocándolas. */
  MM.mat.abacoInteractivo = function () {
    var filas = [0, 0];
    var cont = MM.el('div', { class: 'abaco-interactivo' });
    var total = MM.el('div', { class: 'abaco-total' });
    function pintar() {
      cont.innerHTML = '';
      var svg = MM.mat.abaco(filas, { escala: 0.75 });
      svg.classList.add('abaco-clic');
      var circulos = svg.querySelectorAll('circle');
      circulos.forEach(function (cEl, idx) {
        var f = Math.floor(idx / 10), i = idx % 10;
        cEl.style.cursor = 'pointer';
        cEl.addEventListener('click', function () {
          // Tocar una bola de la derecha la lleva a la izquierda (con las anteriores); tocar una de la izquierda la devuelve.
          filas[f] = i < filas[f] ? i : i + 1;
          pintar();
        });
      });
      cont.appendChild(svg);
      total.textContent = 'Fila 1: ' + filas[0] + '   ·   Fila 2: ' + filas[1] + '   ·   Total: ' + (filas[0] + filas[1]);
      cont.appendChild(total);
      cont.appendChild(MM.el('button', { type: 'button', class: 'btn btn-peq btn-gris', text: '↺ Vaciar', onclick: function () { filas = [0, 0]; pintar(); } }));
    }
    pintar();
    return cont;
  };

  /** Colección de objetos (emoji) agrupados de 5 en 5 para facilitar el conteo. */
  MM.mat.objetos = function (n, emoji, opts) {
    opts = opts || {};
    var cont = MM.el('div', { class: 'mat-objetos' + (opts.clase ? ' ' + opts.clase : ''), role: 'img', 'aria-label': n + ' objetos' });
    var grupo;
    for (var i = 0; i < n; i++) {
      if (i % 5 === 0) { grupo = MM.el('span', { class: 'grupo5' }); cont.appendChild(grupo); }
      grupo.appendChild(MM.el('span', { class: 'obj', text: emoji }));
    }
    return cont;
  };

  /** g grupos (círculos) de k objetos. */
  MM.mat.grupos = function (g, k, emoji) {
    var cont = MM.el('div', { class: 'mat-grupos', role: 'img', 'aria-label': g + ' grupos de ' + k });
    for (var i = 0; i < g; i++) {
      var c = MM.el('div', { class: 'grupo' });
      for (var j = 0; j < k; j++) c.appendChild(MM.el('span', { class: 'obj', text: emoji }));
      cont.appendChild(c);
    }
    return cont;
  };

  /** Matriz filas × columnas de puntos (multiplicación). */
  MM.mat.matriz = function (f, c, color) {
    var d = 30, svg = S('svg', { viewBox: '0 0 ' + (c * d + 10) + ' ' + (f * d + 10), class: 'mat mat-matriz', width: (c * d + 10) * 1.2, role: 'img', 'aria-label': f + ' filas de ' + c });
    for (var i = 0; i < f; i++) {
      svg.appendChild(S('rect', { x: 2, y: 5 + i * d - 2, width: c * d + 6, height: d - 2, rx: 12, fill: i % 2 ? '#eef3fb' : '#f8f9fb' }));
      for (var j = 0; j < c; j++) svg.appendChild(S('circle', { cx: 5 + j * d + d / 2, cy: 5 + i * d + d / 2 - 2, r: 10, fill: color || '#2a6fdb' }));
    }
    return svg;
  };

  /** Barra de fracción: partes iguales (o desiguales si opts.desiguales), coloreadas = número o array de índices. */
  MM.mat.barraFraccion = function (partes, coloreadas, opts) {
    opts = opts || {};
    var W = opts.ancho || 420, H = opts.alto || 60;
    var svg = S('svg', { viewBox: '0 0 ' + (W + 4) + ' ' + (H + 4), class: 'mat mat-fraccion', width: W + 4, role: 'img', 'aria-label': 'Barra dividida en ' + partes + ' partes' });
    var anchos = [];
    if (opts.desiguales) {
      var pesos = []; for (var i = 0; i < partes; i++) pesos.push(i === 0 ? 2 : 1);
      var tot = pesos.reduce(function (a, b) { return a + b; }, 0);
      anchos = pesos.map(function (p) { return W * p / tot; });
    } else for (i = 0; i < partes; i++) anchos.push(W / partes);
    var x = 2;
    var sel = Array.isArray(coloreadas) ? coloreadas : null;
    svg._partes = [];
    anchos.forEach(function (w, i) {
      var on = sel ? sel.indexOf(i) >= 0 : i < coloreadas;
      var r = S('rect', { x: x, y: 2, width: w, height: H, fill: on ? (opts.color || '#c03a8a') : '#fff', stroke: '#37474f', 'stroke-width': 2.5, class: opts.onParte ? 'parte-clic' : null });
      if (opts.onParte) r.addEventListener('click', function () { opts.onParte(i, r); });
      svg._partes.push(r);
      svg.appendChild(r);
      x += w;
    });
    if (opts.etiqueta) svg.appendChild(S('text', { x: W + 2, y: H / 2 + 8, 'font-size': 20, text: '' }));
    return svg;
  };

  /** Círculo (pizza) dividido en partes. */
  MM.mat.circuloFraccion = function (partes, coloreadas, opts) {
    opts = opts || {};
    var R = opts.radio || 80, svg = S('svg', { viewBox: '0 0 ' + (2 * R + 8) + ' ' + (2 * R + 8), class: 'mat mat-fraccion', width: 2 * R + 8, role: 'img', 'aria-label': 'Círculo dividido en ' + partes + ' partes' });
    var cx = R + 4, cy = R + 4, sel = Array.isArray(coloreadas) ? coloreadas : null;
    svg._partes = [];
    for (var i = 0; i < partes; i++) {
      var a1 = -Math.PI / 2 + i * 2 * Math.PI / partes, a2 = a1 + 2 * Math.PI / partes;
      var d = partes === 1 ? null : 'M' + cx + ',' + cy + ' L' + (cx + R * Math.cos(a1)) + ',' + (cy + R * Math.sin(a1)) +
        ' A' + R + ',' + R + ' 0 ' + (a2 - a1 > Math.PI ? 1 : 0) + ' 1 ' + (cx + R * Math.cos(a2)) + ',' + (cy + R * Math.sin(a2)) + ' Z';
      var on = sel ? sel.indexOf(i) >= 0 : i < coloreadas;
      var attrs = { fill: on ? (opts.color || '#f2a541') : '#fff', stroke: '#37474f', 'stroke-width': 2.5, class: opts.onParte ? 'parte-clic' : null };
      var p = d ? S('path', Object.assign({ d: d }, attrs)) : S('circle', Object.assign({ cx: cx, cy: cy, r: R }, attrs));
      (function (idx, el) { if (opts.onParte) el.addEventListener('click', function () { opts.onParte(idx, el); }); })(i, p);
      svg._partes.push(p);
      svg.appendChild(p);
    }
    return svg;
  };

  /** Cuadrícula de décimas (10 tiras) o centésimas (10×10). */
  MM.mat.cuadricula = function (tipo, n) {
    var L = 200, svg = S('svg', { viewBox: '0 0 ' + (L + 4) + ' ' + (L + 4), class: 'mat mat-cuadricula', width: L + 4, role: 'img', 'aria-label': n + (tipo === 10 ? ' décimas' : ' centésimas') });
    if (tipo === 10) {
      for (var i = 0; i < 10; i++) svg.appendChild(S('rect', { x: 2 + i * L / 10, y: 2, width: L / 10, height: L, fill: i < n ? '#c03a8a' : '#fff', stroke: '#37474f', 'stroke-width': 1.5 }));
    } else {
      for (var k = 0; k < 100; k++) {
        var col = Math.floor(k / 10), fil = k % 10;
        svg.appendChild(S('rect', { x: 2 + col * L / 10, y: 2 + fil * L / 10, width: L / 10, height: L / 10, fill: k < n ? '#c03a8a' : '#fff', stroke: '#90a4ae', 'stroke-width': 1 }));
      }
      svg.appendChild(S('rect', { x: 2, y: 2, width: L, height: L, fill: 'none', stroke: '#37474f', 'stroke-width': 2 }));
    }
    return svg;
  };

  /** Modelo de barras para problemas. filas: [{etiqueta, partes:[{v, texto, color}]}], total: {texto} opcional. */
  MM.mat.modeloBarras = function (filas, opts) {
    opts = opts || {};
    var maxV = 0;
    filas.forEach(function (f) { var s = 0; f.partes.forEach(function (p) { s += p.v; }); maxV = Math.max(maxV, s); });
    var izq = 90, W = 560, H = filas.length * 56 + (opts.total ? 44 : 8), esc = (W - izq - 10) / maxV;
    var svg = S('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'mat mat-barras', width: W, role: 'img', 'aria-label': 'Esquema de barras' });
    filas.forEach(function (f, i) {
      var y = 8 + i * 56, x = izq;
      svg.appendChild(S('text', { x: izq - 10, y: y + 28, 'text-anchor': 'end', 'font-size': 17, fill: '#37474f', text: f.etiqueta || '' }));
      f.partes.forEach(function (p) {
        var w = p.v * esc;
        svg.appendChild(S('rect', { x: x, y: y, width: w, height: 40, rx: 4, fill: p.color || '#bbdefb', stroke: '#37474f', 'stroke-width': 2, 'stroke-dasharray': p.punteado ? '6 4' : null }));
        svg.appendChild(S('text', { x: x + w / 2, y: y + 27, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 'bold', fill: '#1a237e', text: p.texto == null ? '' : p.texto }));
        x += w;
      });
    });
    if (opts.total) {
      var yb = filas.length * 56 + 6, x2 = izq + (opts.total.v || maxV) * esc;
      svg.appendChild(S('path', { d: 'M' + izq + ',' + yb + ' q0,10 10,10 L' + ((izq + x2) / 2 - 8) + ',' + (yb + 10) + ' q8,0 8,10 q0,-10 8,-10 L' + (x2 - 10) + ',' + (yb + 10) + ' q10,0 10,-10', fill: 'none', stroke: '#e07b00', 'stroke-width': 2.5 }));
      svg.appendChild(S('text', { x: (izq + x2) / 2, y: yb + 38, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 'bold', fill: '#e07b00', text: opts.total.texto }));
    }
    return svg;
  };
})(window.MM);
