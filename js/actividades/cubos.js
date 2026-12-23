/* Visión espacial: contar cubos apilados en 3D, contando también los que no se ven.
   Libro: 2º temas 3 y 8 («visión espacial»); 3º tema 12 y 4º tema 11 (cuerpos geométricos); 6º temas 6 y 11 (volumen).
   Dos modos que el alumno cambia en el propio ejercicio: fácil (3 opciones parecidas) y difícil (escribir el número).
   Las torres de atrás nunca son más bajas que las de delante: así se ve la cara de arriba de todas y se puede contar. */
(function (MM) {
  'use strict';
  var R = MM.rand, S = MM.svg;
  var CLAVE_MODO = 'mm_cubos_modo';

  /** Alturas al azar (filas = de delante a atrás) que cumplen: cada torre ≥ las que tiene delante (y en diagonal delante). */
  function alturas(ancho, fondo, max, conHuecos) {
    var h = [], x, z;
    for (z = 0; z < fondo; z++) { h.push([]); for (x = 0; x < ancho; x++) h[z].push(conHuecos && z === 0 && Math.random() < 0.3 ? 0 : R(1, max)); }
    for (z = 1; z < fondo; z++) for (x = 0; x < ancho; x++) {
      var delante = Math.max(h[z - 1][x], x > 0 ? h[z - 1][x - 1] : 0, x < ancho - 1 ? h[z - 1][x + 1] : 0);
      if (h[z][x] < delante) h[z][x] = Math.min(max, delante + (Math.random() < 0.4 ? 1 : 0));
      if (h[z][x] < delante) h[z][x] = delante;
    }
    return h;
  }
  function total(h) { return h.reduce(function (a, fila) { return a + fila.reduce(function (b, c) { return b + c; }, 0); }, 0); }

  /** Dibujo en perspectiva: de atrás hacia delante y de abajo arriba, para que lo de delante tape lo de detrás. */
  function dibujo(h) {
    var fondo = h.length, ancho = h[0].length, max = Math.max.apply(null, [].concat.apply([], h));
    var u = 40, dx = 20, dy = 16, W = ancho * u + fondo * dx + 40, H = max * u + fondo * dy + 40, els = [];
    els.push(S('path', { d: 'M20,' + (H - 20) + ' h' + ancho * u + ' l' + fondo * dx + ',' + -fondo * dy + ' h' + -ancho * u + ' Z', fill: '#eceff1', stroke: '#b0bec5' }));
    function cubo(x, y, z) {
      var X = 20 + x * u + z * dx, Y = H - 20 - y * u - z * dy;
      els.push(S('path', { d: 'M' + X + ',' + Y + ' h' + u + ' v' + -u + ' h' + -u + ' Z', fill: '#90caf9', stroke: '#0d47a1', 'stroke-width': 1.5 }));
      els.push(S('path', { d: 'M' + X + ',' + (Y - u) + ' l' + dx + ',' + -dy + ' h' + u + ' l' + -dx + ',' + dy + ' Z', fill: '#e3f2fd', stroke: '#0d47a1', 'stroke-width': 1.5 }));
      els.push(S('path', { d: 'M' + (X + u) + ',' + Y + ' l' + dx + ',' + -dy + ' v' + -u + ' l' + -dx + ',' + dy + ' Z', fill: '#42a5f5', stroke: '#0d47a1', 'stroke-width': 1.5 }));
    }
    for (var z = fondo - 1; z >= 0; z--) for (var x = 0; x < ancho; x++) for (var y = 0; y < h[z][x]; y++) cubo(x, y, z);
    return S('svg', { viewBox: '0 0 ' + W + ' ' + H, width: Math.min(W, 460), class: 'mat cubos-3d', role: 'img', 'aria-label': 'Cubos apilados' }, els);
  }
  /** Vista desde arriba con el número de cubos de cada torre (para la corrección). */
  function vistaArriba(h) {
    var t = MM.el('table', { class: 'vista-arriba', 'aria-label': 'Vista desde arriba: cubos de cada torre' });
    for (var z = h.length - 1; z >= 0; z--) t.appendChild(MM.el('tr', {}, h[z].map(function (c) { return MM.el('td', { class: c ? '' : 'vacia', text: c || '' }); })));
    return MM.el('div', { class: 'vista-arriba-cont' }, [MM.el('span', { class: 'ayuda', text: 'Vista desde arriba (atrás arriba, delante abajo):' }), t]);
  }

  /** Respuesta con los dos modos. */
  function respuestaCubos(n) {
    var cand = [n - 2, n - 1, n + 1, n + 2].filter(function (x) { return x > 0; });
    var ops = MM.shuffle([n].concat(MM.shuffle(cand).slice(0, 2)));
    return {
      tipo: 'custom', texto: n + ' cubos', valorCorrecto: n,
      montar: function (cont, modo) {
        if (modo === 'print') { MM.resp.montar({ respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(n) } }, cont, 'print'); return null; }
        var dificil = localStorage.getItem(CLAVE_MODO) === 'dificil', hijo = null, zona = MM.el('div', { class: 'respuesta' }), ctrl = {};
        var bF = MM.el('button', { type: 'button', class: 'btn btn-peq modo-cubos', text: '🟢 Fácil: elegir', onclick: function () { poner(false); } });
        var bD = MM.el('button', { type: 'button', class: 'btn btn-peq modo-cubos', text: '🔴 Difícil: escribir', onclick: function () { poner(true); } });
        cont.appendChild(MM.el('div', { class: 'selector-modo', role: 'group', 'aria-label': 'Dificultad' }, [bF, bD]));
        cont.appendChild(zona);
        function poner(d) {
          dificil = d; localStorage.setItem(CLAVE_MODO, d ? 'dificil' : 'facil');
          bF.classList.toggle('activo', !d); bD.classList.toggle('activo', d);
          zona.innerHTML = '';
          hijo = MM.resp.montar(d ? { respuesta: { tipo: 'numeros', valores: [n], cifras: [String(n).length > 1 ? 2 : 1] } } : { respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(n), grandes: true, leer: false } }, zona, 'app');
          ctrl.inputs = hijo.inputs;
          var tecl = MM.qs('#teclado'); if (tecl) tecl.hidden = !d;
          if (hijo.enfocar) hijo.enfocar();
        }
        poner(dificil);
        ctrl.valor = function () { var v = hijo.valor(); return dificil ? (v[0] == null ? null : v[0]) : (v == null ? null : ops[v]); };
        ctrl.completo = function () { return hijo.completo(); };
        ctrl.enfocar = function () { if (hijo.enfocar) hijo.enfocar(); };
        ctrl.mostrarSolucion = function () { bF.disabled = bD.disabled = true; hijo.mostrarSolucion(); };
        ctrl.marcarBien = function () { bF.disabled = bD.disabled = true; hijo.marcarBien(); };
        return ctrl;
      },
      correcto: function (v) { var ok = v === n; return { ok: ok, tipoError: ok ? null : (v != null && v < n ? 'otro' : 'otro') }; }
    };
  }

  var NIVELES = [
    { curso: 2, desc: 'Base de 2 × 2, torres de hasta 2 cubos', ancho: 2, fondo: 2, max: 2 },
    { curso: 3, desc: 'Base de 3 × 2, torres de hasta 3 cubos', ancho: 3, fondo: 2, max: 3 },
    { curso: 4, desc: 'Base de 3 × 3, torres de hasta 3 cubos', ancho: 3, fondo: 3, max: 3 },
    { curso: 6, desc: 'Base de 4 × 3, torres de hasta 4 cubos y huecos', ancho: 4, fondo: 3, max: 4, huecos: true }
  ];
  MM.registrar({
    id: 'cubos-apilados', bloque: 'geometria', titulo: 'Contar cubos apilados (visión espacial)',
    temas: [{ c: 2, t: 3 }, { c: 2, t: 8 }, { c: 3, t: 12 }, { c: 4, t: 11 }, { c: 6, t: 6 }, { c: 6, t: 11 }],
    niveles: NIVELES,
    pista: function () { return 'Cuenta torre por torre: mira cuántos cubos tiene de alto cada una (los de abajo no se ven, pero están). Después suma todas las torres.'; },
    generar: function (nivel, ctx) {
      var L = NIVELES[nivel - 1], h;
      do { h = alturas(ctx.apoyo && nivel > 1 ? L.ancho - 1 : L.ancho, L.fondo, L.max, L.huecos); } while (total(h) < 3);
      var n = total(h), cols = [].concat.apply([], h).filter(function (c) { return c; });
      return {
        enunciado: '¿Cuántos cubos hay en total? Cuenta también los que no se ven.',
        escena: MM.act.escena(function () { return dibujo(h); }),
        respuesta: respuestaCubos(n),
        explicacion: 'Torre por torre: ' + cols.join(' + ') + ' = ' + n + ' cubos.',
        dibujoSolucion: function (c) { c.appendChild(vistaArriba(h)); }
      };
    }
  });
})(window.MM);
