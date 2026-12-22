/* Primeros pasos (Infantil, 1º y 2º): dedos y dados, más/menos/igual, comparar tamaños,
   clasificar por color y forma, y cuentos animados de sumar y restar.
   Ideas tomadas de cómo trabaja Smartick en 1º; dibujos, textos y mecánicas concretas propios. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act, S = MM.svg;

  // ================================================================ Dibujos comunes
  /** Mano con k dedos levantados (0-5). Orden: índice, corazón, anular, meñique y pulgar. */
  function mano(k, ancho) {
    var piel = '#f4c59f', borde = '#a0663f';
    // Dedos bien separados para que 2 dedos no parezcan 1.
    var dedos = [{ x: 24, top: 12 }, { x: 42, top: 5 }, { x: 60, top: 10 }, { x: 77, top: 22 }];
    var g = [];
    dedos.forEach(function (d, i) {
      var arriba = i < k;
      g.push(S('rect', { x: d.x - 6, y: arriba ? d.top : 44, width: 12, height: arriba ? 62 - d.top : 20, rx: 6, fill: piel, stroke: borde, 'stroke-width': 2.2 }));
    });
    // El pulgar levantado se dibuja antes que la palma para que salga de ella.
    if (k >= 5) g.push(S('rect', { x: 10, y: 50, width: 13, height: 44, rx: 6.5, fill: piel, stroke: borde, 'stroke-width': 2.2, transform: 'rotate(-40 16 92)' }));
    g.push(S('rect', { x: 14, y: 52, width: 72, height: 54, rx: 16, fill: piel, stroke: borde, 'stroke-width': 2.2 }));
    if (k < 5) g.push(S('rect', { x: 20, y: 72, width: 32, height: 12, rx: 6, fill: piel, stroke: borde, 'stroke-width': 2.2 }));
    return S('svg', { viewBox: '-10 0 100 110', width: ancho || 84, class: 'mano', role: 'img', 'aria-label': 'Mano con ' + k + (k === 1 ? ' dedo levantado' : ' dedos levantados') }, g);
  }
  /** Una o dos manos para números del 0 al 10. */
  function manos(n, ancho) {
    if (n <= 5) return mano(n, ancho);
    return MM.el('span', { class: 'dos-manos', role: 'img', 'aria-label': 'Dos manos: 5 y ' + (n - 5) }, [mano(5, ancho), mano(n - 5, ancho)]);
  }
  var PIPS = {
    1: [[30, 30]], 2: [[17, 17], [43, 43]], 3: [[17, 17], [30, 30], [43, 43]], 4: [[17, 17], [43, 17], [17, 43], [43, 43]],
    5: [[17, 17], [43, 17], [30, 30], [17, 43], [43, 43]], 6: [[17, 15], [43, 15], [17, 30], [43, 30], [17, 45], [43, 45]]
  };
  function dado(k, ancho) {
    var g = [S('rect', { x: 2, y: 2, width: 56, height: 56, rx: 11, fill: '#ede7f6', stroke: '#5e35b1', 'stroke-width': 3 })];
    (PIPS[k] || []).forEach(function (p) { g.push(S('circle', { cx: p[0], cy: p[1], r: 6, fill: '#4527a0' })); });
    return S('svg', { viewBox: '0 0 60 60', width: ancho || 64, class: 'dado', role: 'img', 'aria-label': 'Dado con ' + k + ' puntos' }, g);
  }
  function numeroGrande(n) { return MM.el('span', { class: 'rep-numero', text: n }); }

  /** Representación de una cantidad. tipo: dedos | dado | objetos | numero | marco */
  function representar(tipo, n, emoji) {
    if (tipo === 'dedos') return manos(n);
    if (tipo === 'dado') return dado(n);
    if (tipo === 'marco') return MM.mat.marcos(n, 0, { escala: 0.7 });
    if (tipo === 'objetos') return MM.mat.objetos(n, emoji || '⭐', { clase: 'rep-objetos' });
    return numeroGrande(n);
  }
  var NOMBRE_REP = { dedos: 'la mano', dado: 'el dado', objetos: 'el dibujo', numero: 'el número', marco: 'el marco' };
  function caja(hijos, clase) { return MM.el('span', { class: 'rep ' + (clase || '') }, hijos); }

  /** Tarjeta que se enseña un momento y se tapa. Con «Ver otra vez» se vuelve a enseñar. */
  function tarjetaFlash(fabrica, ms, modo) {
    var t = MM.el('div', { class: 'tarjeta-flash' });
    if (modo === 'print') { t.appendChild(fabrica()); return t; }
    var dentro = MM.el('div', { class: 'flash-cara' }), dorso = MM.el('div', { class: 'flash-dorso', text: '❓' });
    t.appendChild(dentro); t.appendChild(dorso);
    var temp;
    function ensenar() {
      clearTimeout(temp);
      dentro.innerHTML = ''; dentro.appendChild(fabrica());
      t.classList.remove('tapada');
      temp = setTimeout(function () { t.classList.add('tapada'); }, ms);
    }
    var btn = MM.el('button', { type: 'button', class: 'btn btn-peq btn-borde', text: '👁 Ver otra vez', onclick: ensenar });
    setTimeout(ensenar, 400);
    return MM.el('div', { class: 'flash-cont' }, [t, btn]);
  }

  /** Respuesta de «tocar varias cosas» (selección múltiple). elementos: nodos; buenos: índices correctos. */
  function seleccionMultiple(fabricas, buenos, texto, clase) {
    var set = {}; buenos.forEach(function (i) { set[i] = true; });
    return {
      tipo: 'custom', texto: texto,
      montar: function (cont, modo) {
        var fila = MM.el('div', { class: 'sel-multiple ' + (clase || '') }), botones = [], bloqueado = false;
        fabricas.forEach(function (f, i) {
          var b = MM.el(modo === 'print' ? 'div' : 'button', { type: 'button', class: 'sel-item' }, [f()]);
          if (modo !== 'print') b.addEventListener('click', function () { if (!bloqueado) b.classList.toggle('sel'); });
          botones.push(b); fila.appendChild(b);
        });
        cont.appendChild(fila);
        if (modo === 'print') return null;
        function elegidos() { var r = []; botones.forEach(function (b, i) { if (b.classList.contains('sel')) r.push(i); }); return r; }
        return {
          valor: elegidos,
          completo: function () { return elegidos().length > 0; },
          mensajeIncompleto: function () { return 'Toca al menos una.'; },
          mostrarSolucion: function () {
            bloqueado = true;
            botones.forEach(function (b, i) {
              b.disabled = true;
              // Verde: bien elegida. Naranja discontinuo: faltaba elegirla. Tachada: no había que elegirla.
              if (set[i]) b.classList.add(b.classList.contains('sel') ? 'bien' : 'faltaba');
              else if (b.classList.contains('sel')) b.classList.add('mal');
            });
          },
          marcarBien: function () { bloqueado = true; botones.forEach(function (b, i) { b.disabled = true; if (set[i]) b.classList.add('bien'); }); }
        };
      },
      correcto: function (v) {
        var ok = v.length === buenos.length && v.every(function (i) { return set[i]; });
        return { ok: ok, tipoError: ok ? null : 'otro' };
      }
    };
  }

  /** Mover objetos tocándolos a un círculo hasta tener n. */
  function construirCantidad(n, total, emoji, conContador) {
    return {
      tipo: 'custom', texto: n + ' en el círculo',
      montar: function (cont, modo) {
        var fuera = MM.el('div', { class: 'zona-objetos' }), circ = MM.el('div', { class: 'circulo-meter', 'aria-label': 'círculo' });
        var contador = MM.el('div', { class: 'contador-bolsa', text: '0' }), bloqueado = false;
        function cuenta() { return circ.querySelectorAll('.obj-mov').length; }
        for (var i = 0; i < total; i++) {
          var o = MM.el(modo === 'print' ? 'span' : 'button', { type: 'button', class: 'obj obj-mov', text: emoji });
          if (modo !== 'print') o.addEventListener('click', function (ev) {
            if (bloqueado) return;
            var el = ev.currentTarget;
            (el.parentNode === circ ? fuera : circ).appendChild(el);
            contador.textContent = cuenta();
          });
          fuera.appendChild(o);
        }
        cont.appendChild(A.fila([fuera, MM.el('div', { class: 'bolsa-cont' }, [circ, conContador && modo !== 'print' ? contador : null])], 'bolsa-fila'));
        if (modo === 'print') { cont.appendChild(MM.el('p', { class: 'pista', text: 'Rodea con un lápiz los que hay que meter.' })); return null; }
        cont.appendChild(MM.el('p', { class: 'pista', text: 'Toca cada uno para meterlo o sacarlo.' }));
        return {
          valor: cuenta, completo: function () { return cuenta() > 0; },
          mensajeIncompleto: function () { return 'Toca los dibujos para meterlos en el círculo.'; },
          mostrarSolucion: function () {
            bloqueado = true;
            while (cuenta() > n) fuera.appendChild(circ.querySelector('.obj-mov'));
            while (cuenta() < n) circ.appendChild(fuera.querySelector('.obj-mov'));
            contador.textContent = n; circ.classList.add('corregido');
          },
          marcarBien: function () { bloqueado = true; circ.classList.add('bien'); }
        };
      },
      correcto: function (v) { return { ok: v === n, tipoError: v === n ? null : (Math.abs(v - n) === 1 ? 'conteo±1' : 'otro') }; }
    };
  }

  // ================================================================ 1. Dedos, dados y cantidades
  MM.registrar({
    id: 'dedos-dados', bloque: 'numeros', titulo: 'Dedos, dados y cantidades',
    niveles: [
      { curso: 0, desc: 'La misma cantidad en dedos, dados y dibujos (hasta 5)' },
      { curso: 0, desc: 'Tarjeta que se ve un momento: ¿cuántos había? (hasta 5)' },
      { curso: 1, desc: 'Meter en el círculo la cantidad de la tarjeta (hasta 10)' },
      { curso: 1, desc: 'Contar con las dos manos: del 6 al 10' },
      { curso: 1, desc: 'Marco de 10 que se ve un momento (hasta 10)' }
    ],
    pista: function (nivel) {
      if (nivel === 2 || nivel === 5) return 'Mira la tarjeta sin contar uno a uno: fíjate en la forma que hacen. Si no te da tiempo, pulsa «Ver otra vez».';
      if (nivel === 4) return 'Una mano entera son 5. Empieza en 5 y sigue contando los dedos de la otra mano: 6, 7, 8…';
      if (nivel === 3) return 'Toca los dibujos de uno en uno y di el número en voz alta. Para cuando llegues al de la tarjeta.';
      return 'Cuenta despacio tocando cada dedo, cada punto o cada dibujo.';
    },
    generar: function (nivel, ctx) {
      var e = MM.pick(MM.EMOJIS), n, ops;
      if (nivel === 1) {
        n = R(1, 5);
        var tipos = MM.shuffle(['dedos', 'dado', 'objetos', 'numero']), modelo = tipos[0], destino = tipos[1];
        ops = MM.distractores(n, ctx.apoyo ? 3 : 4, 1, 5);
        return {
          enunciado: destino === 'numero' ? '¿Qué número es?' : 'Elige ' + NOMBRE_REP[destino] + ' que tiene la misma cantidad.',
          escena: A.escena(function () { return caja([representar(modelo, n, e)], 'modelo'); }),
          respuesta: { tipo: 'opcion', opciones: ops.map(function (v) { return destino === 'numero' ? v : caja([representar(destino, v, e)]); }),
            correcta: ops.indexOf(n), grandes: true, texto: String(n) }
        };
      }
      if (nivel === 2) {
        n = R(1, 5);
        var mod2 = MM.pick(['dedos', 'dado', 'objetos']), dest2 = MM.pick(['numero', mod2 === 'dado' ? 'dedos' : 'dado']);
        ops = MM.distractores(n, 4, 1, 5);
        return {
          enunciado: 'Mira bien la tarjeta antes de que se tape. ¿Cuántos había?',
          escena: function (cont, modo) { cont.appendChild(tarjetaFlash(function () { return representar(mod2, n, e); }, ctx.apoyo ? 4000 : 2200, modo)); },
          respuesta: { tipo: 'opcion', opciones: ops.map(function (v) { return dest2 === 'numero' ? v : caja([representar(dest2, v, e)]); }),
            correcta: ops.indexOf(n), grandes: true, texto: String(n) }
        };
      }
      if (nivel === 3) {
        n = R(3, ctx.apoyo ? 6 : 10);
        var mod3 = n <= 5 ? MM.pick(['numero', 'dado', 'dedos']) : MM.pick(['numero', 'dedos', 'marco']);
        var bicho = MM.pick(['🐭', '🐞', '🐟', '🍓', '⚽']);
        return {
          enunciado: 'Mete en el círculo tantos ' + bicho + ' como dice la tarjeta.',
          leer: 'Mete en el círculo tantos como dice la tarjeta.',
          escena: A.escena(function () { return caja([representar(mod3, n)], 'modelo'); }),
          respuesta: construirCantidad(n, n + R(2, 4), bicho, ctx.apoyo)
        };
      }
      if (nivel === 4) {
        n = R(6, 10);
        if (Math.random() < 0.5) {
          ops = MM.distractores(n, 4, 5, 10);
          return {
            enunciado: '¿Qué número marcan las manos?',
            escena: A.escena(function () { return [caja([manos(n)], 'modelo'), ctx.apoyo ? MM.el('p', { class: 'pista', text: 'Una mano entera son 5.' }) : null]; }),
            respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(n), grandes: true }
          };
        }
        ops = MM.distractores(n, 3, 5, 10);
        return {
          enunciado: 'Elige las manos que marcan el ' + n + '.',
          escena: A.escena(function () { return [caja([numeroGrande(n)], 'modelo'), ctx.apoyo ? MM.mat.marcos(n, 0, { escala: 0.6 }) : null]; }),
          respuesta: { tipo: 'opcion', opciones: ops.map(function (v) { return caja([manos(v, 56)]); }), correcta: ops.indexOf(n), texto: String(n) }
        };
      }
      n = R(3, 10);
      ops = MM.distractores(n, 4, 1, 10);
      return {
        enunciado: 'Mira el marco antes de que se tape. ¿Cuántas fichas había?',
        escena: function (cont, modo) { cont.appendChild(tarjetaFlash(function () { return MM.mat.marcos(n, 0, { escala: 0.8 }); }, ctx.apoyo ? 5000 : 2800, modo)); },
        respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(n), grandes: true },
        explicacion: n >= 5 ? 'Una fila entera del marco son 5. ' + (n === 10 ? 'Dos filas: 10.' : '5 y ' + (n - 5) + ' más: ' + n + '.') : null
      };
    }
  });

  // ================================================================ 2. Muchos, pocos, más, menos o igual
  /** Tarjeta con n dibujos. Ordenados de 5 en 5, o desordenados (repartidos por la tarjeta) para obligar a contar. */
  function cartaCantidad(n, e, clase) {
    if (clase !== 'desordenada') return MM.el('span', { class: 'carta-cantidad' }, [MM.mat.objetos(n, e)]);
    var c = MM.el('span', { class: 'carta-cantidad desordenada', role: 'img', 'aria-label': n + ' dibujos' });
    var celdas = []; for (var f = 0; f < 4; f++) for (var k = 0; k < 4; k++) celdas.push([f, k]);
    MM.shuffle(celdas).slice(0, n).forEach(function (q) {
      c.appendChild(MM.el('span', { class: 'obj', text: e, style: { top: (q[0] * 21 + R(0, 4)) + '%', left: (q[1] * 21 + R(0, 5)) + '%' } }));
    });
    return c;
  }
  /** Dos filas alineadas, una casilla por objeto: se ve enseguida a cuál le sobran. */
  function filasAlineadas(a, e1, b, e2) {
    function fila(n, e) {
      var f = MM.el('div', { class: 'fila-alineada' });
      for (var i = 0; i < 10; i++) f.appendChild(MM.el('span', { class: 'casilla-alin', text: i < n ? e : '' }));
      return f;
    }
    return MM.el('div', { class: 'filas-alineadas', role: 'img', 'aria-label': a + ' y ' + b + ' en filas' }, [fila(a, e1), fila(b, e2)]);
  }

  MM.registrar({
    id: 'mas-menos', bloque: 'numeros', titulo: 'Muchos, pocos, más, menos o igual',
    niveles: [
      { curso: 0, desc: 'Muchos y pocos' },
      { curso: 0, desc: '¿Dónde hay menos? (hasta 10)' },
      { curso: 0, desc: '¿Tienen el mismo número? (hasta 6)' },
      { curso: 1, desc: 'Más, menos o igual con cantidades parecidas (hasta 10)' }
    ],
    pista: function (nivel) {
      return nivel <= 2 ? 'Mira las dos tarjetas. Si hace falta, cuenta cada una tocando los dibujos.'
        : 'Une con el dedo un dibujo de un lado con uno del otro. Si a uno le sobran, tiene más.';
    },
    generar: function (nivel, ctx) {
      var e1 = MM.pick(MM.EMOJIS), e2 = MM.pick(MM.EMOJIS.filter(function (x) { return x !== e1; })), a, b;
      if (nivel === 1) {
        a = R(1, 2); b = R(7, 10);
        var muchos = Math.random() < 0.5, izqMuchos = Math.random() < 0.5;
        var cant = izqMuchos ? [b, a] : [a, b];
        return {
          enunciado: 'Elige la tarjeta que tiene ' + (muchos ? 'muchos.' : 'pocos.'),
          respuesta: { tipo: 'opcion', opciones: cant.map(function (v) { return cartaCantidad(v, e1); }),
            correcta: (muchos === izqMuchos) ? 0 : 1, texto: muchos ? 'la de ' + b : 'la de ' + a }
        };
      }
      if (nivel === 2) {
        a = R(1, 10); do { b = R(1, 10); } while (Math.abs(a - b) < 2);
        return {
          enunciado: '¿Dónde hay menos?',
          respuesta: { tipo: 'opcion', opciones: [cartaCantidad(a, e1), cartaCantidad(b, e1)], correcta: a < b ? 0 : 1, texto: 'la de ' + Math.min(a, b) }
        };
      }
      if (nivel === 3) {
        a = R(2, 6); b = Math.random() < 0.5 ? a : a + MM.pick([-1, 1]);
        if (b < 1) b = 2;
        return {
          enunciado: '¿Hay el mismo número de ' + e1 + ' que de ' + e2 + '?',
          leer: '¿Hay el mismo número en las dos tarjetas?',
          escena: A.escena(function () {
            return ctx.apoyo ? filasAlineadas(a, e1, b, e2) : A.fila([cartaCantidad(a, e1), cartaCantidad(b, e2)], 'dos');
          }),
          respuesta: { tipo: 'opcion', opciones: ['👍 Sí', '👎 No'], correcta: a === b ? 0 : 1, grandes: true },
          explicacion: a === b ? 'Hay ' + a + ' y ' + b + ': los mismos.' : 'Hay ' + a + ' y ' + b + ': no son los mismos.'
        };
      }
      a = R(3, 10); b = Math.random() < 0.3 ? a : a + MM.pick([-1, 1]);
      if (b < 1 || b > 10) b = a - 1;
      return {
        enunciado: 'Cuenta bien. ¿De qué hay más?',
        escena: A.escena(function () {
          return ctx.apoyo ? filasAlineadas(a, e1, b, e2) : A.fila([cartaCantidad(a, e1, 'desordenada'), cartaCantidad(b, e2, 'desordenada')], 'dos');
        }),
        respuesta: { tipo: 'opcion', opciones: ['Hay más ' + e1, 'Hay más ' + e2, 'Hay los mismos'], correcta: a > b ? 0 : a < b ? 1 : 2, leer: false },
        explicacion: 'Hay ' + a + ' ' + e1 + ' y ' + b + ' ' + e2 + '.'
      };
    }
  });

  // ================================================================ 3. Comparar tamaños
  var COLORES_DIB = ['#ef6c00', '#1e88e5', '#8e24aa', '#43a047', '#e53935', '#00897b'];
  /** Edificio de altura h (todos apoyados en el mismo suelo para poder comparar). */
  function edificioSvg(h, color) {
    var W = 50, H = 160, g = [S('rect', { x: 2, y: H - h, width: W, height: h, rx: 3, fill: color, stroke: '#37474f', 'stroke-width': 2 })];
    for (var y = H - h + 10; y < H - 26; y += 20) for (var x = 10; x < W - 6; x += 16) g.push(S('rect', { x: x, y: y, width: 9, height: 11, fill: '#e3f2fd', stroke: '#37474f', 'stroke-width': 0.8 }));
    g.push(S('rect', { x: W / 2 - 5, y: H - 16, width: 12, height: 16, fill: '#5d4037' }));
    return S('svg', { viewBox: '0 0 54 ' + H, width: 54, height: H, class: 'dib-medida', role: 'img', 'aria-label': 'Edificio' }, g);
  }
  /** Lápiz de pie de largo l. */
  function lapiz(l, color) {
    var H = 170, w = 22, punta = H - l, cuerpo = punta + 22;
    return S('svg', { viewBox: '0 0 ' + (w + 4) + ' ' + H, width: w + 4, height: H, class: 'dib-medida', role: 'img', 'aria-label': 'Lápiz' }, [
      S('rect', { x: 2, y: cuerpo, width: w, height: H - 8 - cuerpo, fill: color, stroke: '#37474f', 'stroke-width': 1.5 }),
      S('polygon', { points: '2,' + cuerpo + ' ' + (2 + w) + ',' + cuerpo + ' ' + (2 + w / 2) + ',' + punta, fill: '#ffe0b2', stroke: '#37474f', 'stroke-width': 1.5 }),
      S('rect', { x: 2, y: H - 8, width: w, height: 8, fill: '#f48fb1', stroke: '#37474f', 'stroke-width': 1.5 })
    ]);
  }
  function vaso(nivel) { // nivel de 0 (vacío) a 1 (lleno)
    var top = 20, bot = 120, h = (bot - top - 6) * nivel;
    return S('svg', { viewBox: '0 0 90 126', width: 80, class: 'dib-medida', role: 'img', 'aria-label': nivel >= 0.9 ? 'Vaso lleno' : nivel <= 0.05 ? 'Vaso vacío' : 'Vaso a medias' }, [
      h > 0 ? S('polygon', { points: (14 + 6 * (1 - h / 100)) + ',' + (bot - 3 - h) + ' ' + (76 - 6 * (1 - h / 100)) + ',' + (bot - 3 - h) + ' 70,' + (bot - 3) + ' 20,' + (bot - 3), fill: '#64b5f6' }) : null,
      S('polyline', { points: '10,' + top + ' 18,' + bot + ' 72,' + bot + ' 80,' + top, fill: 'none', stroke: '#455a64', 'stroke-width': 4, 'stroke-linejoin': 'round' })
    ]);
  }
  function tam(e, em) { return MM.el('span', { class: 'obj-tam', style: { fontSize: em + 'em' }, text: e }); }
  function dibujoMedida(familia, v, color, e) {
    if (familia === 'alto') return edificioSvg(v, color);
    if (familia === 'largo') return lapiz(v, color);
    if (familia === 'lleno') return vaso(v);
    return tam(e, v);
  }
  var FAMILIAS = {
    alto: { mas: 'más alto', menos: 'más bajo', valores: [50, 80, 110, 150], orden: ['del más bajo al más alto', 'del más alto al más bajo'] },
    largo: { mas: 'más largo', menos: 'más corto', valores: [60, 90, 125, 165], orden: ['del más corto al más largo', 'del más largo al más corto'] },
    grande: { mas: 'más grande', menos: 'más pequeño', valores: [1.2, 2, 3, 4.2] },
    lleno: { mas: 'lleno', menos: 'vacío', valores: [0, 0.5, 0.95] }
  };
  var EMOJIS_TAM = ['🐘', '🍎', '🚗', '🐶', '⚽', '🌳', '🎁'];

  function ordenarDibujos(familia, valores, desc, colores) {
    var correcto = valores.slice().sort(function (a, b) { return desc ? b - a : a - b; });
    var F = FAMILIAS[familia];
    return {
      tipo: 'custom', texto: F.orden[desc ? 1 : 0],
      montar: function (cont, modo) {
        var orden = valores.slice(), sel = null, bloqueado = false, fila = MM.el('div', { class: 'fila-medidas' });
        cont.appendChild(fila);
        function pintar() {
          fila.innerHTML = '';
          orden.forEach(function (v, i) {
            var b = MM.el(modo === 'print' ? 'div' : 'button', { type: 'button', class: 'medida-item' + (sel === i ? ' sel' : '') }, [dibujoMedida(familia, v, colores[valores.indexOf(v)])]);
            if (modo !== 'print') b.addEventListener('click', function () {
              if (bloqueado) return;
              if (sel == null) sel = i; else { var t = orden[sel]; orden[sel] = orden[i]; orden[i] = t; sel = null; }
              pintar();
            });
            fila.appendChild(b);
          });
        }
        pintar();
        if (modo === 'print') { cont.appendChild(MM.el('p', { class: 'pista', text: 'Escribe 1, 2, 3… debajo de cada dibujo.' })); return null; }
        cont.appendChild(MM.el('p', { class: 'pista', text: 'Toca dos dibujos para cambiarlos de sitio.' }));
        return {
          valor: function () { return orden.slice(); },
          completo: function () { return true; },
          mostrarSolucion: function () { bloqueado = true; orden = correcto.slice(); sel = null; pintar(); fila.classList.add('corregido'); },
          marcarBien: function () { bloqueado = true; fila.classList.add('bien'); }
        };
      },
      correcto: function (v) { return v.join() === correcto.join(); }
    };
  }

  MM.registrar({
    id: 'medidas', bloque: 'geometria', titulo: 'Comparar tamaños',
    niveles: [
      { curso: 0, desc: 'Más alto o más bajo, más grande o más pequeño (2 dibujos)' },
      { curso: 0, desc: 'Lleno o vacío, más largo o más corto (2 dibujos)' },
      { curso: 1, desc: 'El más alto, el más corto… entre 3 dibujos' },
      { curso: 1, desc: 'Ordenar de más bajo a más alto o de más corto a más largo' }
    ],
    pista: function () { return 'Pon los dibujos uno al lado del otro con la mirada. Fíjate dónde empiezan y dónde acaban.'; },
    generar: function (nivel, ctx) {
      var cols = MM.shuffle(COLORES_DIB), e = MM.pick(EMOJIS_TAM), familia, F, vals, mas, idx;
      if (nivel <= 2) {
        familia = nivel === 1 ? MM.pick(['alto', 'grande']) : MM.pick(['lleno', 'largo']);
        F = FAMILIAS[familia];
        vals = familia === 'lleno' ? MM.shuffle([0, 0.95]) : MM.shuffle([F.valores[0], F.valores[ctx.apoyo ? 3 : MM.pick([2, 3])]]);
        mas = Math.random() < 0.5;
        idx = mas ? vals.indexOf(Math.max.apply(null, vals)) : vals.indexOf(Math.min.apply(null, vals));
        var palabra = mas ? F.mas : F.menos;
        return {
          enunciado: familia === 'lleno' ? '¿Qué vaso está ' + palabra + '?' : '¿Cuál es ' + palabra + '?',
          respuesta: { tipo: 'opcion', opciones: vals.map(function (v, i) { return MM.el('span', { class: 'medida-item' }, [dibujoMedida(familia, v, cols[i], e)]); }),
            correcta: idx, columnas: null, texto: 'el ' + (idx === 0 ? 'primero' : 'segundo') }
        };
      }
      if (nivel === 3) {
        familia = MM.pick(['alto', 'largo', 'grande']);
        F = FAMILIAS[familia];
        vals = MM.shuffle(ctx.apoyo ? [F.valores[0], F.valores[1], F.valores[3]] : MM.shuffle(F.valores).slice(0, 3));
        mas = Math.random() < 0.5;
        idx = mas ? vals.indexOf(Math.max.apply(null, vals)) : vals.indexOf(Math.min.apply(null, vals));
        return {
          enunciado: '¿Cuál es el ' + (mas ? F.mas : F.menos) + '?',
          respuesta: { tipo: 'opcion', opciones: vals.map(function (v, i) { return MM.el('span', { class: 'medida-item' }, [dibujoMedida(familia, v, cols[i], e)]); }),
            correcta: idx, texto: ['el primero', 'el segundo', 'el tercero'][idx] }
        };
      }
      familia = MM.pick(['alto', 'largo']);
      F = FAMILIAS[familia];
      var n = ctx.apoyo ? 3 : 4, desc = Math.random() < 0.3;
      vals = F.valores.slice(0, 4);
      if (n === 3) vals = [vals[0], vals[1], vals[3]];
      var mezcla; do { mezcla = MM.shuffle(vals); } while (mezcla.join() === vals.join() || mezcla.join() === vals.slice().reverse().join());
      return {
        enunciado: 'Ordena ' + F.orden[desc ? 1 : 0] + '.',
        respuesta: ordenarDibujos(familia, mezcla, desc, cols)
      };
    }
  });

  // ================================================================ 4. Clasificar por color y forma
  var COLORES = [
    { id: 'rojo', c: '#e53935', fs: 'roja', fp: 'rojas' }, { id: 'azul', c: '#1e88e5', fs: 'azul', fp: 'azules' },
    { id: 'amarillo', c: '#fdd835', fs: 'amarilla', fp: 'amarillas' }, { id: 'verde', c: '#43a047', fs: 'verde', fp: 'verdes' }
  ];
  var FORMAS = [
    { id: 'círculo', p: 'círculos' }, { id: 'cuadrado', p: 'cuadrados' }, { id: 'triángulo', p: 'triángulos' }, { id: 'rectángulo', p: 'rectángulos' }
  ];
  function figura(forma, color, t) {
    t = t || 60;
    var hijos, st = { fill: color, stroke: '#37474f', 'stroke-width': 2.5, 'stroke-linejoin': 'round' };
    if (forma === 'círculo') hijos = [S('circle', Object.assign({ cx: 50, cy: 50, r: 40 }, st))];
    else if (forma === 'cuadrado') hijos = [S('rect', Object.assign({ x: 12, y: 12, width: 76, height: 76 }, st))];
    else if (forma === 'triángulo') hijos = [S('polygon', Object.assign({ points: '50,10 92,88 8,88' }, st))];
    else hijos = [S('rect', Object.assign({ x: 4, y: 28, width: 92, height: 44 }, st))];
    return S('svg', { viewBox: '0 0 100 100', width: t, height: t, class: 'figura', role: 'img', 'aria-label': forma + ' ' + (COLORES.filter(function (c) { return c.c === color; })[0] || { id: '' }).id }, hijos);
  }
  function etiquetaColor(col) { return MM.el('span', { class: 'etiqueta-clas' }, [MM.el('span', { class: 'mancha', style: { background: col.c } }), col.id]); }
  function etiquetaForma(f) { return MM.el('span', { class: 'etiqueta-clas' }, [figura(f.id, '#cfd8dc', 30), f.id]); }

  /** Separar figuras en dos grupos: tocar una figura y después el grupo. */
  function separarGrupos(figs, grupos, clave) {
    return {
      tipo: 'custom', texto: grupos.map(function (g) { return g.texto; }).join(' · '),
      montar: function (cont, modo) {
        var mesa = MM.el('div', { class: 'mesa-figuras' }), cajas = [], sel = null, bloqueado = false, nodos = [];
        var filaG = MM.el('div', { class: 'grupos-clas' });
        grupos.forEach(function (g, gi) {
          var dentro = MM.el('div', { class: 'grupo-dentro' });
          var c = MM.el(modo === 'print' ? 'div' : 'button', { type: 'button', class: 'grupo-clas' }, [g.etiqueta(), dentro]);
          c._dentro = dentro;
          if (modo !== 'print') c.addEventListener('click', function () {
            if (bloqueado || sel == null) return;
            dentro.appendChild(nodos[sel]); nodos[sel].classList.remove('sel'); nodos[sel]._grupo = gi; sel = null;
          });
          cajas.push(c); filaG.appendChild(c);
        });
        figs.forEach(function (f, i) {
          var b = MM.el(modo === 'print' ? 'span' : 'button', { type: 'button', class: 'fig-mov' }, [figura(f.forma, f.color.c, f.t)]);
          b._grupo = null;
          if (modo !== 'print') b.addEventListener('click', function (ev) {
            ev.stopPropagation();
            if (bloqueado) return;
            nodos.forEach(function (x) { x.classList.remove('sel'); });
            if (sel === i) { sel = null; return; }
            sel = i; b.classList.add('sel');
          });
          // Cada figura tiene su hueco en la mesa: al quitarla, las demás no se mueven de sitio.
          nodos.push(b); mesa.appendChild(MM.el('span', { class: 'hueco-fig' }, [b]));
        });
        cont.appendChild(mesa); cont.appendChild(filaG);
        if (modo === 'print') { cont.appendChild(MM.el('p', { class: 'pista', text: 'Une cada figura con su grupo con una flecha.' })); return null; }
        cont.appendChild(MM.el('p', { class: 'pista', text: 'Toca una figura y después el grupo donde va.' }));
        return {
          valor: function () { return nodos.map(function (n) { return n._grupo; }); },
          completo: function () { return nodos.every(function (n) { return n._grupo != null; }); },
          mensajeIncompleto: function () { return 'Todavía quedan figuras sin colocar.'; },
          mostrarSolucion: function () {
            bloqueado = true;
            nodos.forEach(function (n, i) {
              var bueno = grupos.findIndex(function (g) { return g.valor === clave(figs[i]); });
              if (n._grupo !== bueno) n.classList.add('mal-colocada');
              cajas[bueno]._dentro.appendChild(n);
            });
          },
          marcarBien: function () { bloqueado = true; cajas.forEach(function (c) { c.classList.add('bien'); }); }
        };
      },
      correcto: function (v) {
        var ok = v.every(function (g, i) { return g != null && grupos[g].valor === clave(figs[i]); });
        return { ok: ok, tipoError: ok ? null : 'otro' };
      }
    };
  }

  // Objetos de casa con forma de figura plana (dibujos propios).
  var OBJETOS_FORMA = [
    { n: 'la puerta', f: 'rectángulo', d: function () { return S('svg', { viewBox: '0 0 100 120', width: 90 }, [S('rect', { x: 28, y: 8, width: 44, height: 106, rx: 2, fill: '#a1887f', stroke: '#4e342e', 'stroke-width': 3 }), S('circle', { cx: 62, cy: 64, r: 4, fill: '#ffd54f' })]); } },
    { n: 'la ventana', f: 'cuadrado', d: function () { return S('svg', { viewBox: '0 0 100 100', width: 90 }, [S('rect', { x: 12, y: 12, width: 76, height: 76, fill: '#bbdefb', stroke: '#5d4037', 'stroke-width': 5 }), S('line', { x1: 50, y1: 12, x2: 50, y2: 88, stroke: '#5d4037', 'stroke-width': 4 }), S('line', { x1: 12, y1: 50, x2: 88, y2: 50, stroke: '#5d4037', 'stroke-width': 4 })]); } },
    { n: 'la señal', f: 'triángulo', d: function () { return S('svg', { viewBox: '0 0 100 100', width: 90 }, [S('polygon', { points: '50,8 94,88 6,88', fill: '#fff', stroke: '#e53935', 'stroke-width': 8, 'stroke-linejoin': 'round' }), S('text', { x: 50, y: 78, 'text-anchor': 'middle', 'font-size': 42, 'font-weight': 'bold', fill: '#263238', text: '!' })]); } },
    { n: 'el reloj', f: 'círculo', d: function () { return S('svg', { viewBox: '0 0 100 100', width: 90 }, [S('circle', { cx: 50, cy: 50, r: 42, fill: '#fff', stroke: '#1e88e5', 'stroke-width': 6 }), S('line', { x1: 50, y1: 50, x2: 50, y2: 22, stroke: '#263238', 'stroke-width': 4 }), S('line', { x1: 50, y1: 50, x2: 70, y2: 58, stroke: '#263238', 'stroke-width': 4 })]); } },
    { n: 'la galleta', f: 'círculo', d: function () { return S('svg', { viewBox: '0 0 100 100', width: 90 }, [S('circle', { cx: 50, cy: 50, r: 40, fill: '#d7a86e', stroke: '#8d6e63', 'stroke-width': 4 }), S('circle', { cx: 38, cy: 38, r: 5, fill: '#5d4037' }), S('circle', { cx: 62, cy: 46, r: 5, fill: '#5d4037' }), S('circle', { cx: 46, cy: 64, r: 5, fill: '#5d4037' })]); } },
    { n: 'el libro', f: 'rectángulo', d: function () { return S('svg', { viewBox: '0 0 100 100', width: 90 }, [S('rect', { x: 8, y: 26, width: 84, height: 48, rx: 3, fill: '#7e57c2', stroke: '#311b92', 'stroke-width': 4 }), S('line', { x1: 20, y1: 26, x2: 20, y2: 74, stroke: '#311b92', 'stroke-width': 3 })]); } },
    { n: 'el trozo de pizza', f: 'triángulo', d: function () { return S('svg', { viewBox: '0 0 100 100', width: 90 }, [S('polygon', { points: '50,92 10,14 90,14', fill: '#ffcc80', stroke: '#e65100', 'stroke-width': 5, 'stroke-linejoin': 'round' }), S('circle', { cx: 42, cy: 32, r: 6, fill: '#e53935' }), S('circle', { cx: 60, cy: 40, r: 6, fill: '#e53935' }), S('circle', { cx: 50, cy: 60, r: 5, fill: '#e53935' })]); } },
    { n: 'la baldosa', f: 'cuadrado', d: function () { return S('svg', { viewBox: '0 0 100 100', width: 90 }, [S('rect', { x: 12, y: 12, width: 76, height: 76, fill: '#80cbc4', stroke: '#00695c', 'stroke-width': 5 }), S('circle', { cx: 50, cy: 50, r: 14, fill: '#fff59d' })]); } }
  ];

  MM.registrar({
    id: 'clasificar', bloque: 'geometria', titulo: 'Clasificar por color y forma',
    niveles: [
      { curso: 0, desc: '¿De qué color es? Elegir la etiqueta' },
      { curso: 0, desc: 'Tocar todas las figuras de un color o de una forma' },
      { curso: 1, desc: 'Marcar las dos etiquetas: el color y la forma' },
      { curso: 1, desc: 'Separar figuras en dos grupos (por color o por forma)' },
      { curso: 1, desc: '¿Qué forma tiene? Formas en objetos de casa' }
    ],
    pista: function (nivel) {
      if (nivel === 5) return 'Mira el borde del dibujo. ¿Es redondo? ¿Tiene 3 lados? ¿4 lados iguales? ¿4 lados, dos largos y dos cortos?';
      if (nivel === 4) return 'Mira la etiqueta de cada grupo. Coge una figura y pregúntate: ¿se parece a esta etiqueta o a la otra?';
      return 'Fíjate solo en una cosa cada vez: primero el color, después la forma.';
    },
    generar: function (nivel, ctx) {
      var col, forma, figs, i;
      if (nivel === 1) {
        col = MM.pick(COLORES); forma = MM.pick(FORMAS);
        var cols = MM.shuffle(COLORES).slice(0, ctx.apoyo ? 3 : 4);
        if (cols.indexOf(col) < 0) cols[0] = col;
        cols = MM.shuffle(cols);
        return {
          enunciado: '¿De qué color es esta figura?',
          escena: A.escena(function () { return figura(forma.id, col.c, 110); }),
          respuesta: { tipo: 'opcion', opciones: cols.map(etiquetaColor), correcta: cols.indexOf(col), texto: col.id }
        };
      }
      if (nivel === 2) {
        var porColor = Math.random() < 0.5, objetivo = porColor ? MM.pick(COLORES) : MM.pick(FORMAS.slice(0, 3));
        var nBuenos = R(2, 4), total = ctx.apoyo ? 6 : 8;
        figs = [];
        for (i = 0; i < total; i++) {
          var bueno = i < nBuenos;
          var c = porColor ? (bueno ? objetivo : MM.pick(COLORES.filter(function (x) { return x !== objetivo; }))) : MM.pick(COLORES);
          var fo = porColor ? MM.pick(FORMAS) : (bueno ? objetivo : MM.pick(FORMAS.filter(function (x) { return x !== objetivo; })));
          figs.push({ forma: fo.id, color: c, t: MM.pick([46, 60, 74]), bueno: bueno });
        }
        figs = MM.shuffle(figs);
        var buenos = []; figs.forEach(function (f, k) { if (f.bueno) buenos.push(k); });
        var txt = porColor ? 'Marca todas las figuras ' + objetivo.fp + '.' : 'Marca todos los ' + objetivo.p + '.';
        return {
          enunciado: txt,
          respuesta: seleccionMultiple(figs.map(function (f) { return function () { return figura(f.forma, f.color.c, f.t); }; }), buenos,
            buenos.length + ' ' + (porColor ? 'figuras ' + objetivo.fp : objetivo.p))
        };
      }
      if (nivel === 3) {
        col = MM.pick(COLORES); forma = MM.pick(FORMAS.slice(0, 3));
        var etFormas = FORMAS.slice(0, 3), etCols = MM.shuffle(COLORES).slice(0, ctx.apoyo ? 2 : 4);
        if (etCols.indexOf(col) < 0) etCols[0] = col;
        var fab = [], bien = [];
        etFormas.forEach(function (f) { if (f === forma) bien.push(fab.length); fab.push(function () { return etiquetaForma(f); }); });
        MM.shuffle(etCols).forEach(function (c) { if (c === col) bien.push(fab.length); fab.push(function () { return etiquetaColor(c); }); });
        return {
          enunciado: 'Marca las dos etiquetas de esta figura: su forma y su color.',
          escena: A.escena(function () { return figura(forma.id, col.c, 110); }),
          respuesta: seleccionMultiple(fab, bien, forma.id + ' y ' + col.id, 'etiquetas')
        };
      }
      if (nivel === 4) {
        var poresColor = Math.random() < 0.5, grupos, clave, n4 = ctx.apoyo ? 4 : 6;
        figs = [];
        if (poresColor) {
          var dos = MM.shuffle(COLORES).slice(0, 2);
          for (i = 0; i < n4; i++) figs.push({ forma: MM.pick(FORMAS).id, color: dos[i % 2], t: 54 });
          grupos = dos.map(function (c) { return { valor: c.id, texto: 'grupo ' + c.id, etiqueta: function () { return etiquetaColor(c); } }; });
          clave = function (f) { return f.color.id; };
        } else {
          var dosF = MM.shuffle(FORMAS.slice(0, 3)).slice(0, 2);
          for (i = 0; i < n4; i++) figs.push({ forma: dosF[i % 2].id, color: MM.pick(COLORES), t: 54 });
          grupos = dosF.map(function (f) { return { valor: f.id, texto: 'grupo de ' + f.p, etiqueta: function () { return etiquetaForma(f); } }; });
          clave = function (f) { return f.forma; };
        }
        return { enunciado: 'Coloca cada figura en el grupo que le corresponde.', respuesta: separarGrupos(MM.shuffle(figs), grupos, clave) };
      }
      var obj = MM.pick(OBJETOS_FORMA);
      var opcF = MM.shuffle(FORMAS.filter(function (f) { return f.id !== obj.f; })).slice(0, ctx.apoyo ? 1 : 2).concat(FORMAS.filter(function (f) { return f.id === obj.f; }));
      opcF = MM.shuffle(opcF);
      return {
        enunciado: '¿Qué forma tiene ' + obj.n + '?',
        escena: A.escena(function () { return MM.el('span', { class: 'rep modelo' }, [obj.d()]); }),
        respuesta: { tipo: 'opcion', opciones: opcF.map(function (f) { return MM.el('span', { class: 'etiqueta-clas grande' }, [figura(f.id, '#90caf9', 54), f.id]); }),
          correcta: opcF.findIndex(function (f) { return f.id === obj.f; }), texto: obj.f }
      };
    }
  });

  // ================================================================ 5. Cuentos animados de sumar y restar
  var PERSONAJES = [
    { e: '🐥', p: 'pollitos', f: false, lugar: 'el corral' }, { e: '🐟', p: 'peces', f: false, lugar: 'la pecera' },
    { e: '🐸', p: 'ranas', f: true, lugar: 'la charca' }, { e: '🐞', p: 'mariquitas', f: true, lugar: 'la hoja' },
    { e: '🐑', p: 'ovejas', f: true, lugar: 'el prado' }, { e: '🐱', p: 'gatos', f: false, lugar: 'la cesta' },
    { e: '🐦', p: 'pájaros', f: false, lugar: 'el árbol' }
  ];
  function cuantos(pj) { return pj.f ? '¿Cuántas ' : '¿Cuántos '; }

  /** Escena animada. tipo 'llegan' | 'sevan'. tapar: tapar el lugar al terminar. */
  function cuentoAnimado(pj, a, b, tipo, tapar, lento) {
    var ref = {};
    function escena(cont, modo) {
      var zona = MM.el('div', { class: 'cuento-zona' }), etiqueta = MM.el('div', { class: 'cuento-lugar', text: pj.lugar });
      var tapa = MM.el('div', { class: 'cuento-tapa', text: '?' });
      var marco = MM.el('div', { class: 'cuento' }, [etiqueta, zona, tapa]);
      var texto = MM.el('p', { class: 'cuento-texto' });
      ref.tapa = tapa; ref.marco = marco;
      if (modo === 'print') {
        // Ficha: dibujo fijo del principio y de lo que pasa.
        for (var i = 0; i < a; i++) zona.appendChild(MM.el('span', { class: 'bicho' + (tipo === 'sevan' && i >= a - b ? ' obj tachado' : ''), text: pj.e }));
        var extra = tipo === 'llegan' ? MM.el('div', { class: 'cuento-llegan' }, [MM.el('small', { text: 'Llegan:' }), MM.mat.objetos(b, pj.e)]) : MM.el('small', { text: 'Los tachados se van.' });
        cont.appendChild(A.fila([marco, extra]));
        return;
      }
      var btn = MM.el('button', { type: 'button', class: 'btn btn-peq btn-borde', text: '▶ Ver el cuento' });
      var paso = lento ? 1800 : 1250, temps = [];
      function limpiar() { temps.forEach(clearTimeout); temps = []; }
      function t(fn, ms) { temps.push(setTimeout(fn, ms)); }
      function reiniciar() {
        limpiar(); zona.innerHTML = ''; marco.classList.remove('tapado');
        for (var i = 0; i < a; i++) zona.appendChild(MM.el('span', { class: 'bicho', text: pj.e }));
        texto.textContent = lento ? 'Al principio hay ' + a + '.' : 'Al principio…';
      }
      function reproducir() {
        reiniciar();
        btn.disabled = true;
        var ms = paso;
        for (var k = 0; k < b; k++) (function (k) {
          t(function () {
            if (tipo === 'llegan') {
              var nuevo = MM.el('span', { class: 'bicho llegando' + (lento ? ' marcado' : ''), text: pj.e });
              zona.appendChild(nuevo);
              requestAnimationFrame(function () { requestAnimationFrame(function () { nuevo.classList.remove('llegando'); }); });
              texto.textContent = lento ? 'Llega ' + (k + 1) + '.' : '¡Llegan más!';
            } else {
              var quedan = zona.querySelectorAll('.bicho:not(.yendo)');
              var ultimo = quedan[quedan.length - 1];
              if (ultimo) { ultimo.classList.add('yendo'); setTimeout(function () { if (ultimo.parentNode) ultimo.remove(); }, 700); }
              texto.textContent = lento ? 'Se va ' + (k + 1) + '.' : '¡Se van!';
            }
          }, ms);
          ms += paso;
        })(k);
        t(function () {
          if (tapar && !ref.resuelto) marco.classList.add('tapado');
          texto.textContent = 'Fin del cuento.';
          btn.disabled = false; btn.textContent = '🔁 Ver otra vez';
        }, ms + 500);
      }
      btn.addEventListener('click', reproducir);
      reiniciar();
      cont.appendChild(marco); cont.appendChild(texto); cont.appendChild(btn);
      t(reproducir, 2200); // da tiempo a que la voz lea la pregunta antes de empezar
      ref.parar = limpiar;
    }
    return { escena: escena, destapar: function () {
      ref.resuelto = true;
      if (ref.marco) ref.marco.classList.remove('tapado');
    } };
  }

  MM.registrar({
    id: 'cuentos', bloque: 'problemas', titulo: 'Cuentos animados (sumar y restar)',
    niveles: [
      { curso: 0, desc: 'Llegan más: ¿cuántos hay ahora? (hasta 5)' },
      { curso: 0, desc: 'Se van: ¿cuántos quedan? (hasta 5)' },
      { curso: 1, desc: 'Llegan o se van, hasta 10: escribir el número' },
      { curso: 1, desc: 'Elegir la suma o la resta del cuento y calcular (hasta 10)' }
    ],
    pista: function () { return 'Mira el cuento con atención. Si se te olvida, pulsa «Ver otra vez» y cuenta con los dedos lo que llega o lo que se va.'; },
    generar: function (nivel, ctx) {
      var pj = MM.pick(PERSONAJES), tipo, a, b, preg, res, cu;
      var max = nivel <= 2 ? 5 : 10;
      tipo = nivel === 1 ? 'llegan' : nivel === 2 ? 'sevan' : MM.pick(['llegan', 'sevan']);
      if (tipo === 'llegan') { a = R(1, max - 1); b = R(1, Math.min(nivel <= 2 ? 2 : 4, max - a)); }
      else { a = R(2, max); b = R(1, Math.min(nivel <= 2 ? 2 : 4, a - 1)); }
      // Pregunta: el total, lo que queda, lo que ha llegado o lo que se ha ido.
      preg = nivel === 3 && Math.random() < 0.35 ? (tipo === 'llegan' ? 'llegado' : 'ido') : (tipo === 'llegan' ? 'total' : 'quedan');
      res = preg === 'total' ? a + b : preg === 'quedan' ? a - b : b;
      var tapar = (preg === 'total' || preg === 'quedan') && !ctx.apoyo;
      cu = cuentoAnimado(pj, a, b, tipo, tapar, !!ctx.apoyo);
      var pregunta = preg === 'total' ? cuantos(pj) + pj.p + ' hay ahora en ' + pj.lugar + '?'
        : preg === 'quedan' ? cuantos(pj) + pj.p + ' quedan en ' + pj.lugar + '?'
        : preg === 'llegado' ? cuantos(pj) + pj.p + ' han llegado?' : cuantos(pj) + pj.p + ' se han ido?';
      var item = { enunciado: 'Mira el cuento. ' + pregunta, escena: cu.escena, alCorregir: cu.destapar };
      var expl = tipo === 'llegan' ? 'Había ' + a + ' y llegan ' + b + ': ' + a + ' + ' + b + ' = ' + (a + b) + '.' : 'Había ' + a + ' y se van ' + b + ': ' + a + ' − ' + b + ' = ' + (a - b) + '.';
      item.explicacion = expl;
      if (nivel <= 2) {
        var ops = MM.distractores(res, 4, nivel === 2 ? 0 : 1, 5);
        item.respuesta = { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(res), grandes: true };
        return item;
      }
      if (nivel === 3) { item.respuesta = { tipo: 'numeros', valores: [res], cifras: [2] }; return item; }
      var suma = a + ' + ' + b, resta = a + ' − ' + b, opOk = tipo === 'llegan' ? suma : resta;
      var opsOp = MM.shuffle([suma, resta]);
      item.respuesta = A.dosPasos(
        { respuesta: { tipo: 'opcion', opciones: opsOp, correcta: opsOp.indexOf(opOk), leer: false, tipoError: 'operacion' } },
        { respuesta: { tipo: 'numeros', plantilla: ['Resultado: ', { h: 0 }], valores: [res], cifras: [2] } },
        '1. ¿Qué cuenta el cuento?', '2. Calcula', opOk + ' = ' + res);
      return item;
    }
  });
})(window.MM);
