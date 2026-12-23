/* Datos y gráficos (bloque 📊): pictogramas, barras, líneas, sectores; media, moda y rango.
   Libro: 1º tema 9; 2º tema 9; 3º (tratamiento de la información); 5º tema 8. Dibujos propios en SVG. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act, S = MM.svg;

  var TEMAS = [
    { titulo: 'Fruta favorita de la clase', cats: [['🍎', 'manzana'], ['🍌', 'plátano'], ['🍓', 'fresa'], ['🍉', 'sandía']] },
    { titulo: 'Mascotas de la clase', cats: [['🐶', 'perro'], ['🐱', 'gato'], ['🐰', 'conejo'], ['🐢', 'tortuga']] },
    { titulo: 'Deporte favorito', cats: [['⚽', 'fútbol'], ['🏀', 'baloncesto'], ['🎾', 'tenis'], ['🏊', 'natación']] },
    { titulo: 'Cómo venimos al cole', cats: [['🚶', 'andando'], ['🚌', 'en autobús'], ['🚗', 'en coche'], ['🚲', 'en bici']] }
  ];
  function datosAzar(n, min, max, distintos) {
    var tema = MM.pick(TEMAS), cats = tema.cats.slice(0, n), vals, guard = 0;
    do { vals = cats.map(function () { return R(min, max); }); guard++; }
    while (guard < 100 && distintos && new Set(vals).size < vals.length);
    return { tema: tema, cats: cats, vals: vals };
  }

  function pictograma(d) {
    return MM.el('div', { class: 'pictograma' }, [MM.el('div', { class: 'grafico-titulo', text: d.tema.titulo })].concat(d.cats.map(function (c, i) {
      var iconos = MM.el('span', { class: 'picto-iconos' });
      for (var k = 0; k < d.vals[i]; k++) iconos.appendChild(MM.el('span', { text: c[0] }));
      return MM.el('div', { class: 'picto-fila' }, [MM.el('span', { class: 'picto-etq', text: c[1] }), iconos]);
    })));
  }
  /** Gráfico de barras vertical con escala. */
  function barras(d, escala) {
    var max = Math.ceil(Math.max.apply(null, d.vals) / escala) * escala, W = 90 * d.cats.length + 60, H = 260, base = 220, alto = 190;
    var hijos = [S('text', { x: W / 2, y: 18, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 'bold', fill: '#37474f', text: d.tema.titulo })];
    for (var v = 0; v <= max; v += escala) {
      var y = base - v / max * alto;
      hijos.push(S('line', { x1: 45, y1: y, x2: W - 10, y2: y, stroke: v ? '#e0e6ee' : '#37474f', 'stroke-width': v ? 1 : 2 }));
      hijos.push(S('text', { x: 38, y: y + 5, 'text-anchor': 'end', 'font-size': 13, fill: '#37474f', text: v }));
    }
    var colores = ['#2a6fdb', '#e07b00', '#2e9d55', '#c03a8a'];
    d.cats.forEach(function (c, i) {
      var h = d.vals[i] / max * alto, x = 65 + i * 90;
      hijos.push(S('rect', { x: x, y: base - h, width: 50, height: h, fill: colores[i % 4], rx: 4 }));
      hijos.push(S('text', { x: x + 25, y: base + 24, 'text-anchor': 'middle', 'font-size': 22, text: c[0] }));
      hijos.push(S('text', { x: x + 25, y: base + 40, 'text-anchor': 'middle', 'font-size': 12, fill: '#37474f', text: c[1] }));
    });
    return S('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, class: 'mat grafico', role: 'img', 'aria-label': 'Gráfico de barras: ' + d.tema.titulo }, hijos);
  }
  function lineas(dias, temps) {
    var W = 70 * dias.length + 60, base = 210, alto = 170, max = 30, hijos = [];
    for (var v = 0; v <= max; v += 5) {
      var y = base - v / max * alto;
      hijos.push(S('line', { x1: 45, y1: y, x2: W - 10, y2: y, stroke: v ? '#e0e6ee' : '#37474f', 'stroke-width': v ? 1 : 2 }));
      hijos.push(S('text', { x: 38, y: y + 5, 'text-anchor': 'end', 'font-size': 13, fill: '#37474f', text: v + '°' }));
    }
    var pts = temps.map(function (t, i) { return [75 + i * 70, base - t / max * alto]; });
    hijos.push(S('polyline', { points: pts.map(function (p) { return p.join(','); }).join(' '), fill: 'none', stroke: '#d64545', 'stroke-width': 3 }));
    pts.forEach(function (p, i) {
      hijos.push(S('circle', { cx: p[0], cy: p[1], r: 5, fill: '#d64545' }));
      hijos.push(S('text', { x: p[0], y: base + 22, 'text-anchor': 'middle', 'font-size': 13, fill: '#37474f', text: dias[i] }));
    });
    return S('svg', { viewBox: '0 0 ' + W + ' 240', width: W, class: 'mat grafico', role: 'img', 'aria-label': 'Gráfico de líneas de temperaturas' },
      [S('text', { x: W / 2, y: 16, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 'bold', fill: '#37474f', text: 'Temperatura a mediodía' })].concat(hijos));
  }
  function sectores(partes, etiquetas) { // partes en cuartos u octavos que suman 1
    var hijos = [], ang = -Math.PI / 2, col = ['#2a6fdb', '#e07b00', '#2e9d55', '#c03a8a'];
    partes.forEach(function (p, i) {
      var a2 = ang + p * 2 * Math.PI, large = p > 0.5 ? 1 : 0;
      var x1 = 100 + 90 * Math.cos(ang), y1 = 100 + 90 * Math.sin(ang), x2 = 100 + 90 * Math.cos(a2), y2 = 100 + 90 * Math.sin(a2);
      hijos.push(p >= 0.999 ? S('circle', { cx: 100, cy: 100, r: 90, fill: col[i] }) : S('path', { d: 'M100,100 L' + x1 + ',' + y1 + ' A90,90 0 ' + large + ' 1 ' + x2 + ',' + y2 + ' Z', fill: col[i], stroke: '#fff', 'stroke-width': 2 }));
      var am = (ang + a2) / 2;
      hijos.push(S('text', { x: 100 + 55 * Math.cos(am), y: 100 + 55 * Math.sin(am) + 10, 'text-anchor': 'middle', 'font-size': 26, text: etiquetas[i][0] }));
      ang = a2;
    });
    return S('svg', { viewBox: '0 0 200 200', width: 200, class: 'mat grafico', role: 'img', 'aria-label': 'Gráfico de sectores' }, hijos);
  }

  var NIVELES = [
    { curso: 1, desc: 'Pictograma: ¿cuántos hay?' },
    { curso: 1, desc: 'Pictograma: ¿de qué hay más o menos?' },
    { curso: 2, desc: 'Gráfico de barras: leer un dato' },
    { curso: 3, desc: 'Gráfico de barras con escala: ¿cuántos más?' },
    { curso: 5, desc: 'Gráfico de líneas' },
    { curso: 5, desc: 'Media, moda y rango' },
    { curso: 5, desc: 'Gráfico de sectores' }
  ];
  MM.registrar({
    id: 'graficos', bloque: 'datos', titulo: 'Pictogramas y gráficos',
    temas: [{ c: 1, t: 9 }, { c: 2, t: 9 }, { c: 3, t: 1 }, { c: 3, t: 2 }, { c: 3, t: 4 }, { c: 5, t: 8 }],
    niveles: NIVELES,
    pista: function (nivel) {
      if (nivel <= 2) return 'Cuenta los dibujos de cada fila.';
      if (nivel <= 4) return 'Sigue con el dedo el borde de arriba de la barra hasta los números de la izquierda.';
      if (nivel === 6) return 'Moda: el dato que más se repite. Rango: el mayor menos el menor. Media: suma todos y divide entre cuántos hay.';
      if (nivel === 7) return 'Mira qué parte del círculo ocupa cada color: la mitad, un cuarto, tres cuartos…';
      return 'Busca el punto más alto o más bajo de la línea, o resta las temperaturas de dos días.';
    },
    generar: function (nivel, ctx) {
      var d, i, j, ops;
      if (nivel <= 2) {
        d = datosAzar(ctx.apoyo ? 3 : 4, 1, ctx.apoyo ? 6 : 9, nivel === 2);
        if (nivel === 1) {
          i = R(0, d.cats.length - 1);
          return { enunciado: 'Mira el pictograma. ¿Cuántos han elegido ' + d.cats[i][1] + '?', escena: A.escena(function () { return pictograma(d); }),
            respuesta: { tipo: 'numeros', valores: [d.vals[i]] }, explicacion: 'En la fila de ' + d.cats[i][1] + ' hay ' + d.vals[i] + ' dibujos.' };
        }
        var mas = Math.random() < 0.5, k = d.vals.indexOf(mas ? Math.max.apply(null, d.vals) : Math.min.apply(null, d.vals));
        ops = d.cats.map(function (c) { return c[0] + ' ' + c[1]; });
        return { enunciado: '¿Qué han elegido ' + (mas ? 'más' : 'menos') + '?', escena: A.escena(function () { return pictograma(d); }),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: k }, explicacion: d.cats[k][1] + ' tiene ' + d.vals[k] + ': es el que ' + (mas ? 'más' : 'menos') + ' tiene.' };
      }
      if (nivel === 3) {
        d = datosAzar(4, 1, 10, false); i = R(0, 3);
        return { enunciado: 'Mira el gráfico de barras. ¿Cuántos han elegido ' + d.cats[i][1] + '?', escena: A.escena(function () { return barras(d, 1); }),
          respuesta: { tipo: 'numeros', valores: [d.vals[i]], cifras: [2] }, explicacion: 'La barra de ' + d.cats[i][1] + ' llega hasta el ' + d.vals[i] + '.' };
      }
      if (nivel === 4) {
        var esc = MM.pick([2, 5, 10]);
        d = datosAzar(4, 1, 9, true); d.vals = d.vals.map(function (v) { return v * esc; });
        i = d.vals.indexOf(Math.max.apply(null, d.vals)); do { j = R(0, 3); } while (j === i);
        return { enunciado: '¿Cuántos más han elegido ' + d.cats[i][1] + ' que ' + d.cats[j][1] + '? (Fíjate: las rayas van de ' + esc + ' en ' + esc + ')',
          escena: A.escena(function () { return barras(d, esc); }), respuesta: { tipo: 'numeros', valores: [d.vals[i] - d.vals[j]] },
          explicacion: d.cats[i][1] + ': ' + d.vals[i] + '; ' + d.cats[j][1] + ': ' + d.vals[j] + '. ' + d.vals[i] + ' − ' + d.vals[j] + ' = ' + (d.vals[i] - d.vals[j]) + '.' };
      }
      if (nivel === 5) {
        var dias = ['lun', 'mar', 'mié', 'jue', 'vie'], t = dias.map(function () { return R(2, 5) * 5; });
        var pregunta = R(1, 2);
        if (pregunta === 1) {
          var mx = Math.max.apply(null, t), quien = t.indexOf(mx);
          return { enunciado: '¿Qué día hizo más calor?', escena: A.escena(function () { return lineas(dias, t); }),
            respuesta: { tipo: 'opcion', opciones: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes'], correcta: quien },
            explicacion: 'El punto más alto es el del ' + ['lunes', 'martes', 'miércoles', 'jueves', 'viernes'][quien] + ': ' + mx + ' grados.' };
        }
        i = R(0, 3);
        return { enunciado: '¿Cuántos grados de diferencia hay entre el ' + ['lunes', 'martes', 'miércoles', 'jueves', 'viernes'][i] + ' y el ' + ['lunes', 'martes', 'miércoles', 'jueves', 'viernes'][i + 1] + '?',
          escena: A.escena(function () { return lineas(dias, t); }), respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' grados'], valores: [Math.abs(t[i + 1] - t[i])], cifras: [2] },
          explicacion: t[i] + ' y ' + t[i + 1] + ' grados: la diferencia es ' + Math.abs(t[i + 1] - t[i]) + '.' };
      }
      if (nivel === 6) {
        var n = 5, vals;
        do { vals = []; for (var q = 0; q < n; q++) vals.push(R(1, 10)); vals[R(0, 4)] = vals[R(0, 4)]; }
        while (vals.reduce(function (a, b) { return a + b; }, 0) % n !== 0);
        var suma = vals.reduce(function (a, b) { return a + b; }, 0), media = suma / n, rango = Math.max.apply(null, vals) - Math.min.apply(null, vals);
        var cuenta = {}; vals.forEach(function (v) { cuenta[v] = (cuenta[v] || 0) + 1; });
        var maxRep = Math.max.apply(null, Object.keys(cuenta).map(function (k) { return cuenta[k]; }));
        var modas = Object.keys(cuenta).filter(function (k) { return cuenta[k] === maxRep; });
        var tipos = ['media', 'rango']; if (maxRep > 1 && modas.length === 1) tipos.push('moda');
        var cual = MM.pick(tipos), val = cual === 'media' ? media : cual === 'rango' ? rango : +modas[0];
        var expl = cual === 'media' ? 'Suma: ' + vals.join(' + ') + ' = ' + suma + '. Entre ' + n + ': ' + media + '.' : cual === 'rango' ? 'Mayor ' + Math.max.apply(null, vals) + ' menos menor ' + Math.min.apply(null, vals) + ' = ' + rango + '.' : 'El ' + modas[0] + ' es el que más se repite (' + maxRep + ' veces).';
        return { enunciado: 'Goles de un equipo en 5 partidos: ' + vals.join(', ') + '. ¿Cuál es la ' + cual + '?', respuesta: { tipo: 'numeros', valores: [val], cifras: [2] }, explicacion: expl };
      }
      var reparto = MM.pick([[0.5, 0.25, 0.25], [0.5, 0.5], [0.75, 0.25], [0.25, 0.25, 0.25, 0.25], [0.5, 0.125, 0.125, 0.25]]);
      var tema = MM.pick(TEMAS), cats = tema.cats.slice(0, reparto.length);
      i = R(0, reparto.length - 1);
      var nombres = { 0.5: 'la mitad', 0.25: 'un cuarto', 0.75: 'tres cuartos', 0.125: 'un octavo' };
      ops = ['la mitad', 'un cuarto', 'tres cuartos', 'un octavo'];
      return { enunciado: tema.titulo + '. ¿Qué parte de la clase ha elegido ' + cats[i][1] + '?', escena: A.escena(function () { return sectores(reparto, cats); }),
        respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(nombres[reparto[i]]) },
        explicacion: cats[i][1] + ' ocupa ' + nombres[reparto[i]] + ' del círculo (' + reparto[i] * 100 + ' %).' };
    }
  });
})(window.MM);
