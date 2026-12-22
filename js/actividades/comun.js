/* Ayudas compartidas por los archivos de actividades. */
(function (MM) {
  'use strict';
  MM.act = {};

  MM.act.botonAudio = function (texto, clase) {
    return MM.el('button', { type: 'button', class: 'btn-audio ' + (clase || ''), 'aria-label': 'Escuchar', title: 'Escuchar',
      onclick: function (e) { e.stopPropagation(); MM.voz.decir(texto, true); } }, '🔊');
  };
  /** Texto grande con botón de audio (palabras-número, operaciones). */
  MM.act.grande = function (texto, leer, clase) {
    return MM.el('div', { class: 'texto-grande ' + (clase || '') }, [MM.act.botonAudio(leer || texto), MM.el('span', { text: texto })]);
  };
  MM.act.fila = function (hijos, clase) { return MM.el('div', { class: 'fila-escena ' + (clase || '') }, hijos); };
  MM.act.flecha = function (texto) { return { nodo: MM.el('span', { class: 'flecha-serie' }, [texto ? MM.el('small', { text: texto }) : null, '➜']) }; };

  MM.EMOJIS = ['🍎', '⭐', '🍬', '⚽', '🐟', '🌸', '🚗', '🍪', '🎈', '🐞', '🍓', '🧁'];
  MM.NOMBRES = ['Lucía', 'Hugo', 'Martina', 'Leo', 'Sofía', 'Mateo', 'Vera', 'Dani', 'Alba', 'Pablo', 'Noa', 'Iker', 'Carla', 'Omar', 'Aya'];

  /** Respuesta en dos pasos visibles a la vez: paso 1 (elegir) y paso 2 (calcular).
      sub1 y sub2 son objetos {respuesta: {...}} normales. */
  MM.act.dosPasos = function (sub1, sub2, titulo1, titulo2, textoSol) {
    return {
      tipo: 'custom', texto: textoSol,
      montar: function (cont, modo) {
        var p1 = MM.el('div', { class: 'paso' }, [MM.el('div', { class: 'paso-titulo', text: titulo1 })]);
        var p2 = MM.el('div', { class: 'paso' }, [MM.el('div', { class: 'paso-titulo', text: titulo2 })]);
        cont.appendChild(p1); cont.appendChild(p2);
        var c1 = MM.resp.montar(sub1, p1, modo), c2 = MM.resp.montar(sub2, p2, modo);
        if (modo === 'print') return null;
        return {
          inputs: (c1.inputs || []).concat(c2.inputs || []),
          valor: function () { return [c1.valor(), c2.valor()]; },
          completo: function () { return c1.completo() && c2.completo(); },
          enfocar: function () {},
          mostrarSolucion: function () { c1.mostrarSolucion(); c2.mostrarSolucion(); },
          marcarBien: function () { c1.marcarBien(); c2.marcarBien(); }
        };
      },
      correcto: function (v) {
        var r1 = MM.resp.comprobar(sub1, v[0]), r2 = MM.resp.comprobar(sub2, v[1]);
        return { ok: r1.ok && r2.ok, tipoError: !r1.ok ? (r1.tipoError || 'operacion') : r2.tipoError };
      }
    };
  };

  /** Recta numérica "vacía" (sin todas las marcas): solo los puntos clave y los saltos. */
  MM.act.rectaVacia = function (puntos, saltos) {
    var S = MM.svg, W = 600, y = 120, m = 40;
    var min = Math.min.apply(null, puntos), max = Math.max.apply(null, puntos);
    function X(v) { return m + (v - min) / (max - min || 1) * (W - 2 * m); }
    var svg = S('svg', { viewBox: '0 0 ' + W + ' 160', class: 'mat mat-recta', width: W, role: 'img', 'aria-label': 'Recta numérica vacía' });
    svg.appendChild(S('line', { x1: 10, y1: y, x2: W - 10, y2: y, stroke: '#37474f', 'stroke-width': 3 }));
    puntos.forEach(function (p) {
      svg.appendChild(S('line', { x1: X(p), y1: y - 10, x2: X(p), y2: y + 10, stroke: '#37474f', 'stroke-width': 2.5 }));
      svg.appendChild(S('text', { x: X(p), y: y + 32, 'text-anchor': 'middle', 'font-size': 20, fill: '#263238', text: p }));
    });
    (saltos || []).forEach(function (s, i) {
      var x1 = X(s.de), x2 = X(s.a), h = Math.min(90, 28 + Math.abs(x2 - x1) * 0.1 + (s.alto ? 40 : 0));
      var col = s.color || '#e07b00';
      svg.appendChild(S('path', { d: 'M' + x1 + ',' + (y - 4) + ' Q' + (x1 + x2) / 2 + ',' + (y - 4 - h * 2) + ' ' + x2 + ',' + (y - 4), fill: 'none', stroke: col, 'stroke-width': 3 }));
      svg.appendChild(S('path', { d: 'M' + x2 + ',' + (y - 4) + ' l-10,-9 l-2,11 z', fill: col }));
      svg.appendChild(S('text', { x: (x1 + x2) / 2, y: y - h - 8, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 'bold', fill: col, text: s.texto || '' }));
    });
    return svg;
  };

  /** Construye la escena con cualquier lista de nodos; devuelve función escena(cont, modo). */
  MM.act.escena = function (fabrica) {
    return function (cont, modo) { MM.append(cont, fabrica(modo)); };
  };
})(window.MM);
