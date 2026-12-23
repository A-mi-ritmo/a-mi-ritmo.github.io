/* Bloque 1: Sentido numérico. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act;

  function cifrasDe(n) { return String(n).length; }

  // ---------------------------------------------------------------- 1. Contar cantidades
  MM.registrar({
    id: 'contar', bloque: 'numeros', titulo: 'Contar cantidades',
    niveles: [
      { curso: 0, desc: 'Contar hasta 5 objetos' },
      { curso: 1, desc: 'Contar hasta 10 con el marco de 10' },
      { curso: 1, desc: 'Contar hasta 10 objetos y escribir el número' },
      { curso: 1, desc: 'Contar del 11 al 20 con dos marcos de 10' },
      { curso: 2, desc: 'Contar paquetes de 10 y sueltos (hasta 59)' }
    ],
    generar: function (nivel, ctx) {
      var e = MM.pick(MM.EMOJIS), n;
      if (nivel === 1) {
        n = R(1, 5);
        return { enunciado: '¿Cuántos hay?', escena: A.escena(function () { return MM.mat.objetos(n, e, { clase: 'grandes' }); }),
          respuesta: { tipo: 'opcion', opciones: [1, 2, 3, 4, 5], correcta: n - 1, grandes: true } };
      }
      if (nivel === 2) {
        n = R(3, 10);
        var ops = MM.distractores(n, 4, 1, 10);
        return { enunciado: '¿Cuántas fichas hay en el marco?', escena: A.escena(function () { return MM.mat.marcos(n, 0); }),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(n), grandes: true } };
      }
      if (nivel === 3) {
        n = R(4, 10);
        return { enunciado: 'Cuenta y escribe cuántos hay.', escena: A.escena(function () { return MM.mat.objetos(n, e, { clase: 'grandes' }); }),
          respuesta: { tipo: 'numeros', valores: [n], cifras: [2] } };
      }
      if (nivel === 4) {
        n = R(11, 20);
        return { enunciado: '¿Cuántas fichas hay? Recuerda: un marco lleno son 10.', escena: A.escena(function () { return MM.mat.marcos(n, 0); }),
          respuesta: { tipo: 'numeros', valores: [n], cifras: [2], etiquetas: true } };
      }
      var p = R(2, 5), s = R(1, 9);
      n = p * 10 + s;
      return {
        enunciado: 'Cada paquete tiene 10. ¿Cuántos hay en total?',
        escena: A.escena(function () {
          var cajas = MM.el('div', { class: 'paquetes' });
          for (var i = 0; i < p; i++) cajas.appendChild(MM.el('div', { class: 'paquete' }, [MM.mat.objetos(10, e), MM.el('span', { class: 'etiqueta-paquete', text: '10' })]));
          return [cajas, MM.mat.objetos(s, e, { clase: 'sueltos' })];
        }),
        respuesta: { tipo: 'numeros', valores: [n], cifras: [2], etiquetas: true },
        explicacion: p + ' paquetes de 10 son ' + p * 10 + ', y ' + s + ' sueltos: ' + n + '.'
      };
    }
  });

  // ---------------------------------------------------------------- 2. Leer y escribir números
  MM.registrar({
    id: 'leer-escribir', bloque: 'numeros', titulo: 'Números en palabras y en cifras',
    niveles: [
      { curso: 0, desc: 'Leer números del 0 al 10', min: 0, max: 10, modo: 'elegir' },
      { curso: 1, desc: 'Leer números del 11 al 20', min: 11, max: 20, modo: 'elegir' },
      { curso: 1, desc: 'Escribir números hasta el 20', min: 5, max: 20, modo: 'escribir' },
      { curso: 2, desc: 'Leer números hasta el 99', min: 21, max: 99, modo: 'elegir' },
      { curso: 2, desc: 'Escribir números hasta el 99', min: 21, max: 99, modo: 'escribir' },
      { curso: 3, desc: 'Leer números hasta el 999', min: 100, max: 999, modo: 'elegir' },
      { curso: 3, desc: 'Escribir números hasta el 999', min: 100, max: 999, modo: 'escribir' }
    ],
    generar: function (nivel, ctx) {
      var L = this.niveles[nivel - 1], v = R(L.min, L.max), pal = MM.enPalabras(v);
      if (L.modo === 'elegir') {
        if (nivel >= 2 && Math.random() < 0.4) {
          // De cifra a palabra
          var nums = MM.distractores(v, 4, L.min, L.max);
          return { enunciado: '¿Cómo se escribe este número con letras?', escena: A.escena(function () { return A.grande(String(v), pal, 'numero'); }),
            respuesta: { tipo: 'opcion', opciones: nums.map(MM.enPalabras), correcta: nums.indexOf(v), columnas: 2 } };
        }
        var ops = MM.distractores(v, 6, L.min, L.max);
        return { enunciado: 'Marca el número.', leer: 'Marca el número ' + pal,
          escena: A.escena(function () { return A.grande(pal, pal, 'palabra'); }),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(v), grandes: true } };
      }
      var it = { enunciado: 'Escribe el número con cifras.', leer: 'Escribe el número ' + pal,
        escena: A.escena(function (modo) {
          var nodos = [A.grande(pal, pal, 'palabra')];
          if (ctx.apoyo) nodos.push(MM.mat.bloques(Math.floor(v / 100), Math.floor(v / 10) % 10, v % 10));
          return nodos;
        }),
        respuesta: { tipo: 'numeros', valores: [v], cifras: [cifrasDe(L.max)], etiquetas: L.max > 20 || ctx.apoyo } };
      return it;
    }
  });

  // ---------------------------------------------------------------- 3. Series
  MM.registrar({
    id: 'series', bloque: 'numeros', titulo: 'Series: el número que falta',
    niveles: [
      { curso: 0, desc: 'Del 1 al 10, hacia delante', min: 1, max: 10, pasos: [1], dir: '+', len: 10, huecos: 1 },
      { curso: 1, desc: 'Del 1 al 20, hacia delante', min: 1, max: 20, pasos: [1], dir: '+', len: 10, huecos: 2 },
      { curso: 1, desc: 'Hacia atrás, del 10 al 1', min: 1, max: 10, pasos: [1], dir: '-', len: 10, huecos: 1 },
      { curso: 1, desc: 'Hacia atrás desde el 20', min: 1, max: 20, pasos: [1], dir: '-', len: 10, huecos: 2 },
      { curso: 2, desc: 'Hasta 100, hacia delante y hacia atrás', min: 1, max: 100, pasos: [1], dir: '±', len: 8, huecos: 2 },
      { curso: 2, desc: 'De 2, 3, 5 y 10 en 10 (con la tabla del 100 sombreada)', min: 0, max: 100, pasos: [2, 3, 5, 10], dir: '+', len: 6, huecos: 2, tabla: true },
      { curso: 3, desc: 'Hacia atrás de 2, 5 y 10', min: 0, max: 100, pasos: [2, 5, 10], dir: '-', len: 6, huecos: 2 },
      { curso: 3, desc: 'De 10 en 10 y de 100 en 100 hasta 1000', min: 0, max: 1000, pasos: [10, 100], dir: '±', len: 6, huecos: 2 }
    ],
    generar: function (nivel, ctx) {
      var L = this.niveles[nivel - 1], paso = MM.pick(L.pasos);
      var dir = L.dir === '±' ? MM.pick(['+', '-']) : L.dir;
      var len = L.len, span = paso * (len - 1);
      var start = R(Math.ceil(L.min / paso), Math.floor((L.max - span) / paso)) * paso;
      if (paso === 1) start = R(L.min, L.max - span);
      var seq = []; for (var i = 0; i < len; i++) seq.push(start + i * paso);
      if (dir === '-') seq.reverse();
      var posibles = []; for (i = 2; i < len; i++) posibles.push(i);
      var huecos = MM.shuffle(posibles).slice(0, L.huecos).sort(function (a, b) { return a - b; });
      var plantilla = [], valores = [], digitos = cifrasDe(Math.max.apply(null, seq));
      seq.forEach(function (v, i) {
        var h = huecos.indexOf(i);
        if (h >= 0) { plantilla.push({ h: valores.length }); valores.push(v); } else plantilla.push(v);
        if (L.len <= 8 && i < len - 1) plantilla.push(A.flecha(ctx.apoyo || nivel === 6 ? (dir === '+' ? '+' : '−') + paso : ''));
      });
      var cifras = valores.map(function () { return digitos; });
      // Apoyo: tabla del 100 con los múltiplos del salto sombreados (se ve el "camino" de la serie).
      var conTabla = paso > 1 && L.max <= 100 && (L.tabla || ctx.apoyo);
      return {
        escena: conTabla ? A.escena(function () {
          return MM.mat.tabla100({ sombrear: function (n) { return n % paso === start % paso; }, mostrar: function (n) { return n === seq[0]; }, marca: seq[0] });
        }) : null,
        pista: paso > 1 ? 'Cada vez ' + (dir === '+' ? 'sumas ' : 'restas ') + paso + '. ' + (conTabla ? 'Las casillas sombreadas de la tabla son los números de la serie.' : 'Puedes contar con los dedos de ' + paso + ' en ' + paso + '.')
          : 'Di los números en voz alta, uno detrás de otro' + (dir === '-' ? ', hacia atrás.' : '.'),
        enunciado: paso === 1 ? (dir === '+' ? 'Completa la serie.' : 'Completa la serie: ¡va hacia atrás!') :
          'Completa la serie. Va ' + (dir === '+' ? 'sumando' : 'restando') + ' de ' + paso + ' en ' + paso + '.',
        respuesta: { tipo: 'numeros', plantilla: plantilla, valores: valores, cifras: cifras, estilo: L.len > 8 ? 'tira' : 'serie' }
      };
    }
  });

  // ---------------------------------------------------------------- 4. Tabla del 100
  MM.registrar({
    id: 'tabla100', bloque: 'numeros', titulo: 'La tabla del 100',
    niveles: [
      { curso: 1, desc: 'Encontrar números hasta el 20', max: 20, ocultos: 0.3 },
      { curso: 1, desc: 'Encontrar números hasta el 50', max: 50, ocultos: 0.5 },
      { curso: 2, desc: 'Encontrar números hasta el 100', max: 100, ocultos: 0.7 },
      { curso: 2, desc: 'Tabla casi vacía (solo la primera fila y columna)', max: 100, ocultos: 1 }
    ],
    generar: function (nivel, ctx) {
      var L = this.niveles[nivel - 1], max = L.max, frac = ctx.apoyo ? Math.min(L.ocultos, 0.3) : L.ocultos;
      var objetivo = R(Math.min(11, max - 2), max);
      var oculto = {};
      for (var i = 1; i <= max; i++) {
        if (L.ocultos === 1 && !ctx.apoyo) oculto[i] = !(i <= 10 || i % 10 === 1);
        else oculto[i] = Math.random() < frac;
      }
      oculto[objetivo] = true;
      var f = Math.ceil(objetivo / 10), c = (objetivo - 1) % 10 + 1;
      return {
        enunciado: 'Pinta la casilla del número ' + objetivo + '.',
        escena: A.escena(function () { return A.grande(String(objetivo), MM.enPalabras(objetivo), 'numero'); }),
        respuesta: {
          tipo: 'custom', texto: 'fila ' + f + ', columna ' + c,
          montar: function (cont, modo) {
            var elegido = null, celdas = {};
            var tabla = MM.el('div', { class: 'tabla100' + (modo === 'print' ? ' print' : '') });
            for (var n = 1; n <= max; n++) (function (n) {
              var cel = MM.el(modo === 'print' ? 'div' : 'button', { type: 'button', class: 'celda100' + (oculto[n] ? ' oculta' : ''), text: oculto[n] ? '' : String(n), 'aria-label': oculto[n] ? 'casilla vacía' : String(n) });
              if (modo !== 'print') cel.addEventListener('click', function () {
                if (cel.disabled) return;
                if (elegido) celdas[elegido].classList.remove('sel');
                elegido = n; cel.classList.add('sel');
              });
              celdas[n] = cel; tabla.appendChild(cel);
            })(n);
            cont.appendChild(tabla);
            if (modo === 'print') return null;
            return {
              valor: function () { return elegido; },
              completo: function () { return elegido != null; },
              mostrarSolucion: function () {
                Object.keys(celdas).forEach(function (k) { celdas[k].disabled = true; });
                celdas[objetivo].textContent = objetivo; celdas[objetivo].classList.add('bien');
                if (elegido !== objetivo && elegido) { celdas[elegido].textContent = elegido; celdas[elegido].classList.add('mal'); }
              },
              marcarBien: function () { this.mostrarSolucion(); }
            };
          },
          correcto: function (v) { return { ok: v === objetivo, tipoError: v === objetivo ? null : MM.adapt.tipoError(objetivo, v) }; }
        }
      };
    }
  });

  // ---------------------------------------------------------------- 5. Comparar y ordenar
  function ordenar(nums, desc) {
    var correcto = nums.slice().sort(function (a, b) { return desc ? b - a : a - b; });
    return {
      tipo: 'custom', texto: correcto.join(desc ? ' > ' : ' < '),
      montar: function (cont, modo) {
        var orden = nums.slice(), sel = null, fila = MM.el('div', { class: 'tarjetas' });
        cont.appendChild(fila);
        if (modo === 'print') {
          orden.forEach(function (n) { fila.appendChild(MM.el('div', { class: 'tarjeta', text: n })); });
          var lin = MM.el('div', { class: 'plantilla' });
          orden.forEach(function (n, i) { lin.appendChild(MM.el('span', { class: 'linea-print' })); if (i < orden.length - 1) lin.appendChild(MM.el('span', { class: 'tpl-texto', text: desc ? '>' : '<' })); });
          cont.appendChild(lin);
          return null;
        }
        var bloqueado = false;
        function pintar() {
          fila.innerHTML = '';
          orden.forEach(function (n, i) {
            fila.appendChild(MM.el('button', { type: 'button', class: 'tarjeta' + (sel === i ? ' sel' : ''), text: n, onclick: function () {
              if (bloqueado) return;
              if (sel == null) { sel = i; }
              else { var t = orden[sel]; orden[sel] = orden[i]; orden[i] = t; sel = null; }
              pintar();
            } }));
            if (i < orden.length - 1) fila.appendChild(MM.el('span', { class: 'signo-orden', text: desc ? '>' : '<' }));
          });
        }
        pintar();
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
    id: 'comparar', bloque: 'numeros', titulo: 'Comparar y ordenar',
    niveles: [
      { curso: 0, desc: '¿Dónde hay más? (hasta 10)' },
      { curso: 1, desc: '¿Qué número es mayor? (hasta 20)', max: 20 },
      { curso: 2, desc: 'Signos <, > e = (hasta 100)', max: 100 },
      { curso: 2, desc: 'Un número que esté entre otros dos (hasta 100)', max: 100 },
      { curso: 2, desc: 'Ordenar de menor a mayor (hasta 100)', max: 100 },
      { curso: 3, desc: 'Signos <, > e = (hasta 1000)', max: 999 },
      { curso: 3, desc: 'Ordenar números hasta 1000', max: 999 }
    ],
    generar: function (nivel, ctx) {
      var L = this.niveles[nivel - 1], a, b;
      if (nivel === 1) {
        var e1 = MM.pick(MM.EMOJIS), e2 = MM.pick(MM.EMOJIS.filter(function (x) { return x !== e1; }));
        a = R(1, 10); do { b = R(1, 10); } while (Math.abs(a - b) < 2);
        return { enunciado: '¿De qué hay más?', escena: A.escena(function () { return [MM.mat.objetos(a, e1), MM.mat.objetos(b, e2)]; }),
          respuesta: { tipo: 'opcion', opciones: [e1, e2], correcta: a > b ? 0 : 1, grandes: true, leer: false } };
      }
      if (nivel === 2) {
        a = R(1, L.max); do { b = R(1, L.max); } while (a === b);
        return { enunciado: '¿Qué número es mayor?',
          escena: ctx.apoyo ? A.escena(function () { return A.fila([MM.mat.marcos(a, 0, { escala: 0.6 }), MM.mat.marcos(b, 0, { escala: 0.6 })], 'dos'); }) : null,
          respuesta: { tipo: 'opcion', opciones: [a, b], correcta: a > b ? 0 : 1, grandes: true } };
      }
      if (nivel === 3 || nivel === 6) {
        var top = L.max;
        a = R(10, top);
        var r = Math.random();
        b = r < 0.15 ? a : r < 0.55 ? Number(String(a).split('').reverse().join('')) || a + 1 : R(10, top);
        if (b > top) b = R(10, top);
        var correcta = a < b ? 0 : a === b ? 1 : 2;
        return {
          enunciado: '¿Qué signo va en medio?', leer: '¿Qué signo va en medio de ' + a + ' y ' + b + '?',
          escena: A.escena(function () {
            var nodos = [MM.el('div', { class: 'comparacion' }, [MM.el('span', { text: a }), MM.el('span', { class: 'hueco-signo', text: '?' }), MM.el('span', { text: b })])];
            if (ctx.apoyo) nodos.push(A.fila([MM.mat.bloques(Math.floor(a / 100), Math.floor(a / 10) % 10, a % 10, { escala: 1 }), MM.mat.bloques(Math.floor(b / 100), Math.floor(b / 10) % 10, b % 10, { escala: 1 })], 'dos'));
            nodos.push(MM.el('p', { class: 'pista', text: 'Pista: la boca del signo se abre hacia el número mayor.' }));
            return nodos;
          }),
          respuesta: { tipo: 'opcion', opciones: ['<', '=', '>'], correcta: correcta, grandes: true, leer: false }
        };
      }
      if (nivel === 4) {
        a = R(10, 80); b = a + R(3, 20);
        return {
          enunciado: 'Escribe un número que esté entre ' + a + ' y ' + b + '.',
          respuesta: { tipo: 'numeros', plantilla: [a, ' < ', { h: 0 }, ' < ', b], valores: [a + 1], cifras: [cifrasDe(b)],
            validar: function (v) { return v[0] > a && v[0] < b; }, texto: 'cualquier número entre ' + (a + 1) + ' y ' + (b - 1) }
        };
      }
      var n = nivel === 5 ? 4 : 5, set = {}, nums = [];
      while (nums.length < n) { var x = R(nivel === 5 ? 10 : 100, L.max); if (!set[x]) { set[x] = 1; nums.push(x); } }
      var desc = nivel === 7 && Math.random() < 0.5;
      return { enunciado: 'Ordena los números de ' + (desc ? 'mayor a menor' : 'menor a mayor') + '. Toca dos tarjetas para cambiarlas de sitio.',
        respuesta: ordenar(nums, desc) };
    }
  });

  // ---------------------------------------------------------------- 6. Valor posicional
  function bolsaDecena() {
    var total = R(12, 16), e = MM.pick(['🍬', '🍪', '⚽', '🍓']);
    return {
      enunciado: 'Mete una decena (10) en la bolsa. Toca cada ' + e + ' para meterlo o sacarlo.',
      respuesta: {
        tipo: 'custom', texto: '10 en la bolsa',
        montar: function (cont, modo) {
          var fuera = MM.el('div', { class: 'zona-objetos' }), bolsa = MM.el('div', { class: 'bolsa', 'aria-label': 'bolsa' });
          var contador = MM.el('div', { class: 'contador-bolsa', text: '0' });
          var bloqueado = false;
          function cuenta() { return bolsa.querySelectorAll('.obj-mov').length; }
          for (var i = 0; i < total; i++) {
            var o = MM.el(modo === 'print' ? 'span' : 'button', { type: 'button', class: 'obj obj-mov', text: e });
            if (modo !== 'print') o.addEventListener('click', function (ev) {
              if (bloqueado) return;
              var el = ev.currentTarget;
              (el.parentNode === bolsa ? fuera : bolsa).appendChild(el);
              contador.textContent = cuenta();
            });
            fuera.appendChild(o);
          }
          cont.appendChild(A.fila([fuera, MM.el('div', { class: 'bolsa-cont' }, [bolsa, modo === 'print' ? null : contador])], 'bolsa-fila'));
          if (modo === 'print') { cont.appendChild(MM.el('p', { class: 'pista', text: 'Rodea 10 con un lápiz.' })); return null; }
          return {
            valor: cuenta, completo: function () { return cuenta() > 0; },
            mostrarSolucion: function () {
              bloqueado = true;
              while (cuenta() > 10) fuera.appendChild(bolsa.querySelector('.obj-mov'));
              while (cuenta() < 10) bolsa.appendChild(fuera.querySelector('.obj-mov'));
              contador.textContent = '10'; bolsa.classList.add('corregido');
            },
            marcarBien: function () { bloqueado = true; bolsa.classList.add('bien'); }
          };
        },
        correcto: function (v) { return { ok: v === 10, tipoError: v === 10 ? null : (Math.abs(v - 10) === 1 ? 'conteo±1' : 'otro') }; }
      }
    };
  }

  MM.registrar({
    id: 'valor-posicional', bloque: 'numeros', titulo: 'Decenas, unidades y centenas',
    niveles: [
      { curso: 1, desc: 'Hacer una decena: meter 10 en la bolsa' },
      { curso: 1, desc: 'Decenas y unidades hasta 20 (con tabla)', min: 11, max: 20, tabla: true },
      { curso: 2, desc: 'Decenas y unidades hasta 99 (con tabla)', min: 21, max: 99, tabla: true },
      { curso: 2, desc: 'Leer bloques hasta 99 (sin tabla)', min: 21, max: 99 },
      { curso: 2, desc: 'Descomponer: 47 = 4 decenas y 7 unidades', min: 21, max: 99, desc2: true },
      { curso: 3, desc: 'Centenas, decenas y unidades (con tabla)', min: 101, max: 999, tabla: true },
      { curso: 3, desc: 'Leer bloques hasta 999 (sin tabla)', min: 101, max: 999 },
      { curso: 3, desc: 'Descomponer: 352 = 300 + 50 + 2', min: 111, max: 999, desc3: true }
    ],
    generar: function (nivel, ctx) {
      if (nivel === 1) return bolsaDecena();
      var L = this.niveles[nivel - 1], v;
      do { v = R(L.min, L.max); } while ((L.desc3 && (v % 10 === 0 || Math.floor(v / 10) % 10 === 0)));
      var c = Math.floor(v / 100), d = Math.floor(v / 10) % 10, u = v % 10;
      var conTabla = L.tabla || ctx.apoyo;
      var bloques = function () { return A.fila([MM.mat.bloques(c, d, u), MM.mat.leyendaBloques(L.min >= 100)], 'con-leyenda'); };
      if (L.desc2) {
        return { enunciado: 'Descompón el número ' + v + '.',
          escena: ctx.apoyo ? A.escena(bloques) : null,
          respuesta: { tipo: 'numeros', plantilla: [v, ' = ', { h: 0 }, ' decenas y ', { h: 1 }, ' unidades'], valores: [d, u], cifras: [1, 1] } };
      }
      if (L.desc3) {
        return { enunciado: 'Descompón el número ' + v + ' en centenas, decenas y unidades.',
          escena: ctx.apoyo ? A.escena(bloques) : null,
          respuesta: { tipo: 'numeros', plantilla: [v, ' = ', { h: 0 }, ' + ', { h: 1 }, ' + ', { h: 2 }], valores: [c * 100, d * 10, u], cifras: [3, 2, 1], etiquetas: true } };
      }
      if (conTabla) {
        var pl = [], vals = [], cif = [];
        if (c || L.min >= 100) { pl.push(MM.el('span', { class: 'tpl-texto lugar-txt-C', text: 'Centenas' }), { h: vals.length }); vals.push(c); cif.push(1); }
        pl.push(MM.el('span', { class: 'tpl-texto lugar-txt-D', text: 'Decenas' }), { h: vals.length }); vals.push(d); cif.push(1);
        pl.push(MM.el('span', { class: 'tpl-texto lugar-txt-U', text: 'Unidades' }), { h: vals.length }); vals.push(u); cif.push(1);
        pl.push({ br: 1 }, 'Número: ', { h: vals.length }); vals.push(v); cif.push(String(L.max).length);
        pl = pl.map(function (t) { return t && t.nodeType ? { nodo: t } : t; });
        return { enunciado: '¿Qué número representan los bloques?', escena: A.escena(bloques),
          respuesta: { tipo: 'numeros', plantilla: pl, valores: vals, cifras: cif, etiquetas: false, estilo: 'tabla-pos' },
          explicacion: (c ? c + ' centenas, ' : '') + d + ' decenas y ' + u + ' unidades forman el ' + v + '.' };
      }
      return { enunciado: '¿Qué número representan los bloques?', escena: A.escena(bloques),
        respuesta: { tipo: 'numeros', valores: [v], cifras: [String(L.max).length], etiquetas: true },
        explicacion: (c ? c + ' centenas, ' : '') + d + ' decenas y ' + u + ' unidades forman el ' + v + '.' };
    }
  });

  // ---------------------------------------------------------------- 7. Recta numérica
  MM.registrar({
    id: 'recta', bloque: 'numeros', titulo: 'La recta numérica',
    niveles: [
      { curso: 1, desc: 'Recta del 0 al 10: ¿qué número señala la flecha?' },
      { curso: 1, desc: 'Recta del 0 al 20 (marcas de 5 en 5)' },
      { curso: 2, desc: 'Recta del 0 al 100 de 10 en 10' },
      { curso: 2, desc: 'Recta del 0 al 100: cualquier número' },
      { curso: 3, desc: 'Situar un número en la recta (0 a 100)' },
      { curso: 3, desc: 'Recta del 0 al 1000' }
    ],
    generar: function (nivel, ctx) {
      var v, cfg;
      if (nivel === 1) {
        v = R(1, 9);
        cfg = { min: 0, max: 10, paso: 1, flecha: v, etiqueta: function (x) { return x !== v; } };
        var ops = MM.distractores(v, 4, 0, 10);
        return { enunciado: '¿Qué número señala la flecha?', escena: A.escena(function () { return MM.mat.recta(cfg); }),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(v), grandes: true } };
      }
      if (nivel === 2) {
        do { v = R(1, 19); } while (v % 5 === 0);
        cfg = { min: 0, max: 20, paso: 1, flecha: v, grande: function (x) { return x % 5 === 0; },
          etiqueta: function (x) { return ctx.apoyo ? x !== v : x % 5 === 0; } };
      } else if (nivel === 3) {
        v = R(1, 9) * 10;
        cfg = { min: 0, max: 100, paso: 10, flecha: v, etiqueta: function (x) { return ctx.apoyo ? x !== v : x === 0 || x === 50 || x === 100; } };
      } else if (nivel === 4) {
        do { v = R(2, 98); } while (v % 10 === 0);
        cfg = { min: 0, max: 100, paso: 1, flecha: v, grande: function (x) { return x % 10 === 0; }, fuente: 14,
          etiqueta: function (x) { return x % 10 === 0 || (ctx.apoyo && x % 5 === 0 && x !== v); } };
      } else if (nivel === 6) {
        v = R(1, 19) * 50;
        cfg = { min: 0, max: 1000, paso: 50, flecha: v, grande: function (x) { return x % 100 === 0; }, fuente: 15,
          etiqueta: function (x) { return ctx.apoyo ? x % 100 === 0 && x !== v : x === 0 || x === 500 || x === 1000; } };
      } else {
        // nivel 5: tocar en la recta
        v = R(5, 95);
        var tol = ctx.apoyo ? 6 : 4;
        return {
          enunciado: 'Toca en la recta dónde está el ' + v + '.',
          respuesta: {
            tipo: 'custom', texto: v + ' (entre ' + Math.floor(v / 10) * 10 + ' y ' + (Math.floor(v / 10) * 10 + 10) + ')',
            montar: function (cont, modo) {
              var svg = MM.mat.recta({ min: 0, max: 100, paso: 10, etiqueta: function (x) { return ctx.apoyo || x % 50 === 0; } });
              svg.classList.add('recta-clic');
              cont.appendChild(svg);
              if (modo === 'print') return null;
              var marcado = null, marca = null, bloqueado = false;
              svg.addEventListener('click', function (e) {
                if (bloqueado) return;
                var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
                var p = pt.matrixTransform(svg.getScreenCTM().inverse());
                marcado = Math.max(0, Math.min(100, Math.round(svg._valor(p.x))));
                if (marca) marca.remove();
                marca = MM.svg('circle', { cx: svg._X(marcado), cy: 50, r: 9, fill: '#e07b00' });
                svg.appendChild(marca);
              });
              return {
                valor: function () { return marcado; }, completo: function () { return marcado != null; },
                mostrarSolucion: function () {
                  bloqueado = true;
                  svg.appendChild(MM.svg('circle', { cx: svg._X(v), cy: 50, r: 9, fill: '#2e9d55' }));
                  svg.appendChild(MM.svg('text', { x: svg._X(v), y: 30, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 'bold', fill: '#2e9d55', text: v }));
                },
                marcarBien: function () { this.mostrarSolucion(); }
              };
            },
            correcto: function (m) { return { ok: Math.abs(m - v) <= tol, tipoError: Math.abs(m - v) <= tol ? null : 'otro' }; }
          }
        };
      }
      return { enunciado: '¿Qué número señala la flecha?', escena: A.escena(function () { return MM.mat.recta(cfg); }),
        respuesta: { tipo: 'numeros', valores: [v], cifras: [String(cfg.max === 1000 ? 999 : cfg.max).length], etiquetas: true } };
    }
  });

  // ---------------------------------------------------------------- 8. Unir puntos
  var FORMAS = [
    { nombre: 'una casa', color: '#ffcc80', p: [[20, 92], [20, 48], [50, 14], [80, 48], [80, 92]] },
    { nombre: 'un cohete', color: '#90caf9', p: [[50, 5], [66, 30], [66, 68], [82, 92], [50, 80], [18, 92], [34, 68], [34, 30]] },
    { nombre: 'un pez', color: '#80deea', p: [[8, 50], [30, 28], [58, 24], [78, 42], [95, 26], [95, 74], [78, 58], [58, 76], [30, 72]] },
    { nombre: 'una estrella', color: '#fff59d', p: (function () { var a = []; for (var i = 0; i < 10; i++) { var r = i % 2 ? 20 : 46, t = -Math.PI / 2 + i * Math.PI / 5; a.push([50 + r * Math.cos(t), 52 + r * Math.sin(t)]); } return a; })() },
    { nombre: 'un árbol', color: '#a5d6a7', p: [[50, 5], [76, 34], [62, 34], [86, 64], [57, 64], [57, 92], [43, 92], [43, 64], [14, 64], [38, 34], [24, 34]] }
  ];
  function remuestrear(poly, n) {
    // Mantiene los vértices y añade puntos en los lados más largos hasta tener n.
    var pts = poly.map(function (p) { return { x: p[0], y: p[1] }; });
    var segs = pts.map(function (p, i) { var q = pts[(i + 1) % pts.length]; return { k: 1, len: Math.hypot(q.x - p.x, q.y - p.y) }; });
    for (var extra = n - pts.length; extra > 0; extra--) {
      var bi = 0, bv = -1; segs.forEach(function (s, i) { if (s.len / s.k > bv) { bv = s.len / s.k; bi = i; } });
      segs[bi].k++;
    }
    var out = [];
    pts.forEach(function (p, i) {
      var q = pts[(i + 1) % pts.length], k = segs[i].k;
      for (var j = 0; j < k; j++) out.push({ x: p.x + (q.x - p.x) * j / k, y: p.y + (q.y - p.y) * j / k });
    });
    return out;
  }

  MM.registrar({
    id: 'unir-puntos', bloque: 'numeros', titulo: 'Unir los puntos contando',
    niveles: [
      { curso: 0, desc: 'Contar del 1 al 10', n: 10, inicio: 1, paso: 1 },
      { curso: 1, desc: 'Contar del 1 al 15', n: 15, inicio: 1, paso: 1 },
      { curso: 1, desc: 'Contar del 1 al 20', n: 20, inicio: 1, paso: 1 },
      { curso: 2, desc: 'Contar a partir de un número (hasta 60)', n: 12, inicio: [20, 48], paso: 1 },
      { curso: 2, desc: 'Contar de 2 en 2', n: 12, inicio: [0, 10], paso: 2 },
      { curso: 2, desc: 'Contar de 5 en 5', n: 12, inicio: 0, paso: 5 },
      { curso: 3, desc: 'Contar de 10 en 10', n: 12, inicio: [0, 30], paso: 10 }
    ],
    generar: function (nivel) {
      var L = this.niveles[nivel - 1];
      var inicio = Array.isArray(L.inicio) ? R(L.inicio[0], L.inicio[1]) : L.inicio;
      if (L.paso > 1) inicio = Math.round(inicio / L.paso) * L.paso;
      var forma = MM.pick(FORMAS.filter(function (f) { return f.p.length <= L.n; }));
      var pts = remuestrear(forma.p, L.n);
      var labels = pts.map(function (_, i) { return inicio + i * L.paso; });
      var cx = 50, cy = 50;
      return {
        enunciado: 'Une los puntos: toca los números en orden, empezando por el ' + inicio + (L.paso > 1 ? ' y saltando de ' + L.paso + ' en ' + L.paso : '') + '.',
        respuesta: {
          tipo: 'custom', texto: 'de ' + labels[0] + ' a ' + labels[labels.length - 1] + ' (' + forma.nombre + ')',
          montar: function (cont, modo) {
            var S = MM.svg, k = 4.2;
            var svg = S('svg', { viewBox: '-20 -20 460 460', class: 'mat unir-puntos', width: 440 });
            var gLineas = S('g', {}), gPuntos = S('g', {});
            var relleno = S('polygon', { points: pts.map(function (p) { return p.x * k + ',' + p.y * k; }).join(' '), fill: forma.color, opacity: 0 });
            svg.appendChild(relleno); svg.appendChild(gLineas); svg.appendChild(gPuntos);
            var sig = 0, errores = 0, hecho = false, ctrl = {};
            var circ = [];
            pts.forEach(function (p, i) {
              var dx = p.x - cx, dy = p.y - cy, d = Math.hypot(dx, dy) || 1;
              var lx = p.x * k + dx / d * 24, ly = p.y * k + dy / d * 24 + 6;
              var g = S('g', { class: 'punto' + (i === 0 ? ' primero' : '') });
              var c = S('circle', { cx: p.x * k, cy: p.y * k, r: 9, fill: i === 0 ? '#e07b00' : '#2a6fdb' });
              g.appendChild(S('circle', { cx: p.x * k, cy: p.y * k, r: 22, fill: 'transparent' }));
              g.appendChild(c);
              g.appendChild(S('text', { x: lx, y: ly, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 'bold', fill: '#1a237e', text: labels[i] }));
              if (modo !== 'print') g.addEventListener('click', function () { tocar(i); });
              circ.push(c); gPuntos.appendChild(g);
            });
            cont.appendChild(svg);
            if (modo === 'print') return null;
            function linea(i, j) { gLineas.appendChild(S('line', { x1: pts[i].x * k, y1: pts[i].y * k, x2: pts[j].x * k, y2: pts[j].y * k, stroke: '#2a6fdb', 'stroke-width': 4, 'stroke-linecap': 'round' })); }
            function terminar() {
              linea(pts.length - 1, 0); hecho = true;
              relleno.setAttribute('opacity', 1);
              svg.appendChild(S('text', { x: 210, y: 440, 'text-anchor': 'middle', 'font-size': 24, fill: '#37474f', text: '¡Es ' + forma.nombre + '!' }));
              if (ctrl.alCompletar) setTimeout(ctrl.alCompletar, 700);
            }
            function tocar(i) {
              if (hecho) return;
              if (i === sig) {
                if (i > 0) linea(i - 1, i);
                circ[i].setAttribute('fill', '#2e9d55');
                MM.voz.decir(String(labels[i]));
                sig++;
                if (sig === pts.length) terminar();
              } else if (i > sig) {
                errores++;
                circ[i].classList.add('sacudir');
                setTimeout(function () { circ[i].classList.remove('sacudir'); }, 500);
                MM.voz.decir('Busca el ' + labels[sig]);
              }
            }
            ctrl.valor = function () { return errores; };
            ctrl.completo = function () { return hecho; };
            ctrl.mensajeIncompleto = function () { return 'Todavía no has unido todos los puntos. Busca el ' + labels[sig] + '.'; };
            ctrl.mostrarSolucion = function () { while (!hecho) tocar(sig); };
            ctrl.marcarBien = function () {};
            return ctrl;
          },
          correcto: function (errores) { return { ok: errores <= 1, tipoError: errores <= 1 ? null : 'conteo±1' }; }
        }
      };
    }
  });
})(window.MM);
