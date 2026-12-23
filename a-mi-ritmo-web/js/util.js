/* Mates a mi ritmo — utilidades comunes.
   Todo cuelga del objeto global MM para poder abrir la app con doble clic (file://) sin módulos. */
window.MM = window.MM || {};

(function (MM) {
  'use strict';

  // ---------- Azar ----------
  MM.rand = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  MM.pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
  MM.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };
  /** Opciones de respuesta: la correcta + distractores plausibles (±1, ±10, inversión de cifras). */
  MM.distractores = function (correcto, n, min, max) {
    min = min == null ? 0 : min; max = max == null ? correcto + 10 : max;
    var set = {}; set[correcto] = true;
    var cand = [correcto + 1, correcto - 1, correcto + 10, correcto - 10, correcto + 2, correcto - 2];
    var inv = parseInt(String(correcto).split('').reverse().join(''), 10);
    if (correcto >= 10 && inv !== correcto) cand.unshift(inv);
    var out = [correcto];
    cand.forEach(function (c) {
      if (out.length < n && c >= min && c <= max && !set[c]) { set[c] = true; out.push(c); }
    });
    var guard = 0;
    while (out.length < n && guard++ < 200) {
      var r = MM.rand(min, max);
      if (!set[r]) { set[r] = true; out.push(r); }
    }
    return MM.shuffle(out);
  };

  // ---------- Números en palabras (0-1000) ----------
  var U = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
  var DIECI = ['diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'];
  var VEINTI = ['veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
  var DEC = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  var CEN = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
  function menor100(n) {
    if (n < 10) return U[n];
    if (n < 20) return DIECI[n - 10];
    if (n < 30) return VEINTI[n - 20];
    var d = Math.floor(n / 10), u = n % 10;
    return DEC[d] + (u ? ' y ' + U[u] : '');
  }
  MM.enPalabras = function (n) {
    if (n === 1000) return 'mil';
    if (n === 100) return 'cien';
    if (n < 100) return menor100(n);
    var c = Math.floor(n / 100), r = n % 100;
    return CEN[c] + (r ? ' ' + menor100(r) : '');
  };

  // ---------- DOM ----------
  MM.el = function (tag, attrs, children) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.indexOf('on') === 0 && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
      else e.setAttribute(k, v === true ? '' : v);
    });
    MM.append(e, children);
    return e;
  };
  MM.append = function (parent, children) {
    if (children == null) return parent;
    if (!Array.isArray(children)) children = [children];
    children.forEach(function (c) {
      if (c == null || c === false) return;
      parent.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    });
    return parent;
  };
  var SVGNS = 'http://www.w3.org/2000/svg';
  MM.svg = function (tag, attrs, children) {
    var e = document.createElementNS(SVGNS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'text') e.textContent = v;
      else if (k.indexOf('on') === 0 && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    });
    MM.append(e, children);
    return e;
  };
  MM.qs = function (sel, root) { return (root || document).querySelector(sel); };
  MM.param = function (name) { return new URLSearchParams(location.search).get(name); };

  // ---------- Colores de valor posicional (iguales en toda la app) ----------
  // M = unidades de millar; DM, CM = decenas y centenas de millar; Mi = unidades de millón.
  MM.COLOR = { U: '#2e9d55', D: '#2a6fdb', C: '#d64545', M: '#8a4fd1', DM: '#00897b', CM: '#e07b00', Mi: '#6d4c41' };
  MM.LUGARES = ['U', 'D', 'C', 'M', 'DM', 'CM', 'Mi'];
  MM.NOMBRE_LUGAR = { U: 'unidades', D: 'decenas', C: 'centenas', M: 'unidades de millar', DM: 'decenas de millar', CM: 'centenas de millar', Mi: 'unidades de millón' };
  /** Número con punto de millares: 1234567 → '1.234.567' (los de 4 cifras también: 4.532). */
  MM.conPuntos = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  /** Números en palabras hasta 999.999.999. */
  MM.enPalabrasGrande = function (n) {
    // Delante de «mil» y «millones», «uno» se acorta: veintiún mil, ciento un mil, treinta y un millones.
    function apocope(s) { return s.replace(/veintiuno$/, 'veintiún').replace(/(^|\s)uno$/, '$1un'); }
    if (n < 1000) return MM.enPalabras(n);
    if (n < 1000000) {
      var miles = Math.floor(n / 1000), resto = n % 1000;
      var m = miles === 1 ? 'mil' : apocope(MM.enPalabras(miles)) + ' mil';
      return m + (resto ? ' ' + MM.enPalabras(resto) : '');
    }
    var mill = Math.floor(n / 1000000), r = n % 1000000;
    var t = mill === 1 ? 'un millón' : apocope(MM.enPalabrasGrande(mill)) + ' millones';
    return t + (r ? ' ' + MM.enPalabrasGrande(r) : '');
  };

  // ---------- Mascota propia: "Tito", un búho ----------
  MM.mascota = function (estado, size) {
    size = size || 90;
    var ojos = estado === 'triste' ? 'M-14,-4 q6,-5 12,0 M2,-4 q6,-5 12,0' : null;
    var g = MM.svg('svg', { viewBox: '-50 -55 100 110', width: size, height: size * 1.1, class: 'mascota mascota-' + (estado || 'normal'), 'aria-hidden': 'true' }, [
      MM.svg('ellipse', { cx: 0, cy: 10, rx: 40, ry: 42, fill: '#8c6bd6' }),
      MM.svg('ellipse', { cx: 0, cy: 22, rx: 26, ry: 26, fill: '#d9cdf5' }),
      MM.svg('path', { d: 'M-38,-20 L-30,-48 L-14,-28 Z', fill: '#8c6bd6' }),
      MM.svg('path', { d: 'M38,-20 L30,-48 L14,-28 Z', fill: '#8c6bd6' }),
      MM.svg('circle', { cx: -15, cy: -8, r: 14, fill: '#fff' }),
      MM.svg('circle', { cx: 15, cy: -8, r: 14, fill: '#fff' }),
      ojos ? MM.svg('path', { d: ojos, stroke: '#333', 'stroke-width': 3, fill: 'none', transform: 'translate(0,-4)' })
        : MM.svg('g', {}, [
          MM.svg('circle', { cx: -13, cy: -7, r: 6, fill: '#333' }),
          MM.svg('circle', { cx: 17, cy: -7, r: 6, fill: '#333' }),
          MM.svg('circle', { cx: -11, cy: -9, r: 2, fill: '#fff' }),
          MM.svg('circle', { cx: 19, cy: -9, r: 2, fill: '#fff' })
        ]),
      MM.svg('path', { d: 'M-6,4 L6,4 L0,13 Z', fill: '#f5a623' }),
      estado === 'contento' ? MM.svg('path', { d: 'M-46,10 q-6,-18 4,-26 M46,10 q6,-18 -4,-26', stroke: '#8c6bd6', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }) : null
    ]);
    return g;
  };

  MM.ESTIMULOS_OK = ['¡Muy bien!', '¡Genial!', '¡Lo has conseguido!', '¡Estupendo!', '¡Así se hace!', '¡Fenomenal!'];
  MM.ESTIMULOS_FALLO = ['¡Casi! Mira cómo se hace.', 'No pasa nada, vamos a verlo juntos.', 'Equivocarse ayuda a aprender. Mira:', 'Fíjate bien en la solución.'];
})(window.MM);
