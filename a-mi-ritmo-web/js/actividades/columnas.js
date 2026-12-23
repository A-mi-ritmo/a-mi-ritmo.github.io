/* Operaciones en vertical (en columna): sumas y restas con llevadas, multiplicación y división.
   Libro: 1º temas 7, 8, 10, 11; 2º temas 4–6; 3º temas 2, 4–7; 4º temas 2–4; 5º temas 2, 3.
   Columnas de colores (U, D, C…), casillas para apuntar las llevadas (no se corrigen) y resultado de derecha a izquierda. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act;

  function cifras(n) { return String(n).split('').map(Number); }
  function nC(n) { return String(n).length; }

  /** Operación en vertical con filas fijas y filas que escribe el alumno.
      cfg: { filas: [{n, signo}], resultados: [{valor, desplaz}], llevadas: bool, etiquetas: bool, texto } */
  function vertical(cfg) {
    var ancho = 0;
    cfg.filas.forEach(function (f) { ancho = Math.max(ancho, nC(f.n)); });
    cfg.resultados.forEach(function (r) { ancho = Math.max(ancho, nC(r.valor) + (r.desplaz || 0)); });
    var cols = ancho + 1; // la primera columna es la del signo
    function lugarDeCol(c) { return MM.LUGARES[ancho - c] || ''; }   // c = 1..ancho (de izquierda a derecha)

    function soloLlevada(valores) {
      // Resultado que saldría si se olvidan las llevadas (para clasificar el error).
      var ops = cfg.filas, signo = ops[1] && ops[1].signo;
      if (signo !== '+' && signo !== '−') return null;
      var len = ancho, out = '';
      for (var p = 0; p < len; p++) {
        var dig = ops.map(function (f) { var s = String(f.n); return +(s[s.length - 1 - p] || 0); });
        var d = signo === '+' ? dig.reduce(function (a, b) { return a + b; }, 0) % 10 : Math.abs(dig[0] - dig[1]);
        out = d + out;
      }
      return parseInt(out, 10);
    }

    return {
      tipo: 'custom',
      texto: cfg.texto || cfg.resultados.map(function (r) { return r.valor; }).join(' · '),
      valorCorrecto: cfg.resultados.map(function (r) { return r.valor; }),
      montar: function (cont, modo) {
        var g = MM.el('div', { class: 'op-vertical', style: { gridTemplateColumns: '1.2em repeat(' + ancho + ', 1.7em)' } });
        function celda(txt, clase) { return MM.el('span', { class: 'ov-celda ' + (clase || ''), text: txt == null ? '' : String(txt) }); }
        // Fila de etiquetas U D C…
        if (cfg.etiquetas) {
          g.appendChild(celda(''));
          for (var c = 1; c <= ancho; c++) g.appendChild(celda(lugarDeCol(c), 'ov-etiqueta lugar-txt-' + lugarDeCol(c)));
        }
        // Fila de llevadas (para apuntar; no se corrige)
        if (cfg.llevadas) {
          g.appendChild(celda(''));
          for (var c2 = 1; c2 <= ancho; c2++) {
            if (c2 === ancho || modo === 'print') { g.appendChild(celda('', c2 === ancho ? '' : 'ov-llevada-print')); continue; }
            g.appendChild(MM.el('button', { type: 'button', class: 'ov-llevada', title: 'Apunta aquí lo que te llevas', 'aria-label': 'Llevada', text: '',
              onclick: function () { this.textContent = this.textContent === '' ? '1' : this.textContent === '1' ? '2' : ''; } }));
          }
        }
        cfg.filas.forEach(function (f, i) {
          var s = String(f.n), linea = i === cfg.filas.length - 1 ? ' ov-antes-linea' : '';
          g.appendChild(celda(f.signo || '', 'ov-signo' + linea));
          for (var c = 1; c <= ancho; c++) {
            var k = c - (ancho - s.length) - 1;
            g.appendChild(celda(k >= 0 ? s[k] : '', 'ov-dig lugar-col-' + lugarDeCol(c) + linea));
          }
        });
        var filasInp = [];
        cfg.resultados.forEach(function (r, ri) {
          var s = String(r.valor), d = r.desplaz || 0, fila = [];
          // Con varias filas (multiplicar por dos cifras), la penúltima lleva «+» y una raya debajo: se suman.
          var penultima = ri === cfg.resultados.length - 2;
          g.appendChild(celda(penultima ? '+' : '', 'ov-signo' + (penultima ? ' ov-antes-linea' : '')));
          for (var c = 1; c <= ancho; c++) {
            var k = c - (ancho - d - s.length) - 1;
            var claseLinea = ri === cfg.resultados.length - 2 ? ' ov-antes-linea' : '';
            if (k >= 0 && k < s.length) {
              if (modo === 'print') { g.appendChild(celda('', 'ov-caja-print' + claseLinea)); continue; }
              var inp = MM.el('input', { class: 'cifra ov-input lugar-col-' + lugarDeCol(c) + claseLinea, type: 'text', inputmode: 'numeric', maxlength: 1, autocomplete: 'off',
                'aria-label': 'Cifra de las ' + (MM.NOMBRE_LUGAR[lugarDeCol(c)] || '') + (cfg.resultados.length > 1 ? ', fila ' + (ri + 1) : '') });
              inp._k = k; fila.push(inp); g.appendChild(inp);
            } else g.appendChild(celda('', 'ov-dig' + claseLinea));
          }
          filasInp.push(fila);
        });
        cont.appendChild(g);
        if (modo === 'print') return null;
        // Orden de escritura: cada fila de derecha a izquierda.
        var orden = [];
        filasInp.forEach(function (f) { for (var i = f.length - 1; i >= 0; i--) orden.push(f[i]); });
        orden.forEach(function (inp, i) {
          inp.addEventListener('focus', function () { MM.resp.foco = inp; inp.select(); });
          inp.addEventListener('input', function () {
            inp.value = inp.value.replace(/\D/g, '').slice(-1);
            if (inp.value && orden[i + 1]) orden[i + 1].focus();
          });
          inp.addEventListener('keydown', function (e) {
            if (e.key === 'Backspace' && !inp.value && orden[i - 1]) { orden[i - 1].focus(); orden[i - 1].value = ''; e.preventDefault(); }
            if (e.key === 'ArrowLeft') { var a = orden[i + 1]; if (a) a.focus(); }
            if (e.key === 'ArrowRight') { var b = orden[i - 1]; if (b) b.focus(); }
            if (e.key === 'Enter') { e.preventDefault(); var bt = MM.qs('#btn-comprobar'); if (bt && !bt.hidden && !bt.disabled) bt.click(); }
          });
        });
        function leer(f) { var s = f.map(function (x) { return x.value; }).join(''); return /^\d+$/.test(s) && s.length === f.length ? parseInt(s, 10) : null; }
        return {
          inputs: orden,
          valor: function () { return filasInp.map(leer); },
          completo: function () { return orden.every(function (x) { return x.value !== ''; }); },
          mensajeIncompleto: function () { return 'Te faltan cifras por escribir.'; },
          enfocar: function () { if (orden[0]) orden[0].focus(); },
          mostrarSolucion: function () {
            filasInp.forEach(function (f, ri) {
              var s = String(cfg.resultados[ri].valor);
              f.forEach(function (inp) { var ok = inp.value === s[inp._k]; inp.value = s[inp._k]; inp.readOnly = true; inp.classList.add(ok ? 'ov-bien' : 'ov-corregido'); });
            });
          },
          marcarBien: function () { orden.forEach(function (x) { x.readOnly = true; x.classList.add('ov-bien'); }); }
        };
      },
      correcto: function (v) {
        var ok = cfg.resultados.every(function (r, i) { return v[i] === r.valor; });
        if (ok) return { ok: true, tipoError: null };
        var fin = cfg.resultados[cfg.resultados.length - 1].valor, dado = v[v.length - 1];
        if (dado != null && soloLlevada() === dado && dado !== fin) return { ok: false, tipoError: 'llevada' };
        return { ok: false, tipoError: MM.adapt.tipoError(fin, dado) || 'otro' };
      }
    };
  }
  MM.act.vertical = vertical;

  // ================================================================ Sumas y restas en vertical
  function sinLlevar(a, b, op) {
    var x = cifras(a).reverse(), y = cifras(b).reverse();
    for (var i = 0; i < y.length; i++) { if (op === '+' ? x[i] + y[i] >= 10 : x[i] < y[i]) return false; }
    return true;
  }
  function conLlevar(a, b, op) { return !sinLlevar(a, b, op); }
  var NIVELES_SR = [
    { curso: 1, desc: 'Sumas de dos cifras sin llevar', op: '+', a: [10, 89], b: [10, 89], llevar: false },
    { curso: 1, desc: 'Restas de dos cifras sin llevar', op: '−', a: [20, 99], b: [10, 89], llevar: false },
    { curso: 1, desc: 'Sumas de dos cifras llevando', op: '+', a: [15, 79], b: [15, 79], llevar: true },
    { curso: 2, desc: 'Restas de dos cifras llevando', op: '−', a: [30, 99], b: [11, 89], llevar: true },
    { curso: 2, desc: 'Sumas de tres cifras llevando', op: '+', a: [120, 699], b: [110, 299], llevar: true },
    { curso: 2, desc: 'Restas de tres cifras llevando', op: '−', a: [300, 999], b: [101, 599], llevar: true },
    { curso: 3, desc: 'Sumas de tres números', op: '+3', a: [100, 499], b: [100, 399], llevar: true },
    { curso: 4, desc: 'Sumas y restas de 4 y 5 cifras', op: '±', a: [10000, 89999], b: [1000, 9999], llevar: true }
  ];
  MM.registrar({
    id: 'columna', bloque: 'calculo', titulo: 'Sumas y restas en vertical',
    temas: [{ c: 1, t: 7 }, { c: 1, t: 8 }, { c: 1, t: 10 }, { c: 1, t: 11 }, { c: 2, t: 4 }, { c: 2, t: 5 }, { c: 2, t: 6 }, { c: 3, t: 2 }, { c: 4, t: 2 }],
    niveles: NIVELES_SR,
    pista: function (nivel) {
      var L = NIVELES_SR[nivel - 1];
      return L.op === '−' ? 'Empieza por las unidades (a la derecha). Si arriba hay menos que abajo, pide 1 a la columna de la izquierda: tienes 10 más y la de la izquierda tiene 1 menos.'
        : 'Empieza por las unidades (a la derecha). Si la suma pasa de 9, escribe las unidades y lleva 1 a la columna de la izquierda: apúntalo en el cuadrito de arriba.';
    },
    generar: function (nivel, ctx) {
      var L = NIVELES_SR[nivel - 1], op = L.op === '±' ? MM.pick(['+', '−']) : L.op, a, b, c, guard = 0;
      if (op === '+3') {
        a = R(L.a[0], L.a[1]); b = R(L.b[0], L.b[1]); c = R(L.b[0], L.b[1]);
        var s3 = a + b + c;
        return {
          enunciado: 'Haz la suma en vertical. Empieza por las unidades.',
          leer: 'Suma ' + a + ' más ' + b + ' más ' + c + '.',
          respuesta: vertical({ filas: [{ n: a }, { n: b }, { n: c, signo: '+' }], resultados: [{ valor: s3 }], llevadas: true, etiquetas: true }),
          explicacion: a + ' + ' + b + ' + ' + c + ' = ' + s3 + '.'
        };
      }
      do {
        a = R(L.a[0], L.a[1]); b = R(L.b[0], L.b[1]);
        if (op === '−' && b > a) { var t = a; a = b; b = t; }
        guard++;
      } while (guard < 200 && (a === b || (op === '−' && nC(b) > nC(a)) || (op === '+' && L.a[1] < 100 && a + b > 99 && !L.llevar) ||
        (L.llevar ? sinLlevar(a, b, op) : conLlevar(a, b, op))));
      var res = op === '+' ? a + b : a - b;
      var verbo = op === '+' ? 'suma' : 'resta';
      return {
        enunciado: 'Haz la ' + verbo + ' en vertical. Empieza por las unidades.',
        leer: (op === '+' ? 'Suma ' + a + ' más ' + b : 'Resta ' + a + ' menos ' + b) + '.',
        respuesta: vertical({ filas: [{ n: a }, { n: b, signo: op }], resultados: [{ valor: res }], llevadas: L.llevar, etiquetas: true }),
        explicacion: a + ' ' + op + ' ' + b + ' = ' + res + '.' + (L.llevar ? (op === '+' ? ' Cuando una columna pasa de 9, se lleva 1 a la siguiente.' : ' Cuando arriba hay menos, se pide 1 a la columna de la izquierda.') : ''),
        pistaApoyo: ctx.apoyo
      };
    }
  });

  // ================================================================ Multiplicación en vertical
  var NIVELES_MUL = [
    { curso: 3, desc: 'Dos cifras por una, sin llevar' },
    { curso: 3, desc: 'Dos cifras por una, llevando' },
    { curso: 3, desc: 'Tres cifras por una' },
    { curso: 4, desc: 'Dos cifras por dos cifras' },
    { curso: 5, desc: 'Tres cifras por dos cifras' }
  ];
  MM.registrar({
    id: 'mult-columna', bloque: 'calculo', titulo: 'Multiplicar en vertical',
    temas: [{ c: 3, t: 4 }, { c: 3, t: 5 }, { c: 4, t: 3 }, { c: 5, t: 2 }],
    niveles: NIVELES_MUL,
    pista: function (nivel) {
      return nivel <= 3 ? 'Multiplica la cifra de abajo por cada cifra de arriba, empezando por las unidades. Si pasa de 9, apunta lo que te llevas y súmalo en la siguiente.'
        : 'Primero multiplica por las unidades (primera fila). Después por las decenas: esa fila empieza un lugar más a la izquierda. Al final suma las dos filas.';
    },
    generar: function (nivel) {
      var a, b, guard = 0;
      if (nivel === 1) { do { a = R(11, 44); b = R(2, 4); guard++; } while (guard < 100 && cifras(a).some(function (x) { return x * b >= 10; })); }
      else if (nivel === 2) { do { a = R(13, 98); b = R(3, 9); guard++; } while (guard < 100 && cifras(a).every(function (x) { return x * b < 10; })); }
      else if (nivel === 3) { a = R(102, 899); b = R(2, 9); }
      else if (nivel === 4) { a = R(12, 98); b = R(12, 49); }
      else { a = R(102, 799); b = R(12, 59); }
      var res = a * b, resultados;
      if (b < 10) resultados = [{ valor: res }];
      else resultados = [{ valor: a * (b % 10) }, { valor: a * Math.floor(b / 10), desplaz: 1 }, { valor: res }];
      return {
        enunciado: 'Haz la multiplicación en vertical.' + (b >= 10 ? ' Escribe las dos filas y después súmalas.' : ''),
        leer: 'Multiplica ' + a + ' por ' + b + '.',
        respuesta: vertical({ filas: [{ n: a }, { n: b, signo: '×' }], resultados: resultados, llevadas: true, etiquetas: true, texto: a + ' × ' + b + ' = ' + res }),
        explicacion: b >= 10 ? a + ' × ' + (b % 10) + ' = ' + a * (b % 10) + '; ' + a + ' × ' + Math.floor(b / 10) + ' decenas = ' + a * Math.floor(b / 10) + ' decenas; en total, ' + res + '.' : a + ' × ' + b + ' = ' + res + '.'
      };
    }
  });

  // ================================================================ División
  function galera(D, d, modo, conTabla) {
    var g = MM.el('div', { class: 'galera' }, [
      MM.el('span', { class: 'galera-dividendo', text: String(D) }),
      MM.el('span', { class: 'galera-divisor', text: String(d) }),
      MM.el('span', { class: 'galera-resto', text: modo === 'print' ? '' : 'resto' }),
      MM.el('span', { class: 'galera-cociente', text: modo === 'print' ? '' : 'cociente' })
    ]);
    if (!conTabla) return g;
    var t = MM.el('div', { class: 'tabla-ayuda' }, [MM.el('strong', { text: 'Tabla del ' + d })]);
    for (var i = 1; i <= 9; i++) t.appendChild(MM.el('span', { text: d + ' × ' + i + ' = ' + d * i }));
    return A.fila([g, t]);
  }
  var NIVELES_DIV = [
    { curso: 3, desc: 'Dos cifras entre una, exacta' },
    { curso: 3, desc: 'Dos cifras entre una, con resto' },
    { curso: 3, desc: 'Tres cifras entre una' },
    { curso: 3, desc: 'Con cero en el cociente' },
    { curso: 3, desc: 'La prueba de la división' },
    { curso: 4, desc: 'Entre dos cifras (cociente de una cifra)' },
    { curso: 5, desc: 'Entre dos cifras (cociente de dos cifras)' }
  ];
  MM.registrar({
    id: 'div-columna', bloque: 'calculo', titulo: 'Dividir (la división en caja)',
    temas: [{ c: 3, t: 6 }, { c: 3, t: 7 }, { c: 4, t: 4 }, { c: 5, t: 3 }],
    niveles: NIVELES_DIV,
    pista: function (nivel) {
      if (nivel === 5) return 'Para comprobar una división: divisor × cociente + resto tiene que dar el dividendo.';
      return 'Busca en la tabla del divisor el número más grande que no se pasa. El resto siempre tiene que ser más pequeño que el divisor.';
    },
    generar: function (nivel, ctx) {
      var d, c, r, D;
      switch (nivel) {
        case 1: d = R(2, 5); c = R(11, Math.floor(99 / d)); r = 0; break;
        case 2: d = R(3, 9); c = R(10, Math.floor(98 / d)); r = R(1, d - 1); break;
        case 3: d = R(2, 9); c = R(Math.ceil(100 / d), Math.floor(990 / d)); r = R(0, d - 1); break;
        case 4: d = R(2, 9); do { c = R(101, 309); } while (String(c).indexOf('0') < 0 || d * c > 999); r = R(0, d - 1); break;
        case 5: d = R(3, 9); c = R(12, 99); r = R(1, d - 1); break;
        case 6: d = R(12, 39); c = R(2, 9); r = R(0, d - 1); break;
        default: d = R(12, 49); c = R(11, 99); r = R(0, d - 1);
      }
      D = d * c + r;
      var explic = D + ' : ' + d + ' = ' + c + (r ? ', y sobran ' + r : '') + '. Prueba: ' + d + ' × ' + c + ' + ' + r + ' = ' + D + '.';
      if (nivel === 5) {
        return {
          enunciado: 'Comprueba la división: ' + D + ' : ' + d + ' da ' + c + ' y sobran ' + r + '. ¿Cuánto es divisor × cociente + resto?',
          leer: 'Comprueba la división. Multiplica ' + d + ' por ' + c + ' y suma ' + r + '.',
          escena: A.escena(function () { return A.grande(d + ' × ' + c + ' + ' + r, d + ' por ' + c + ' más ' + r); }),
          respuesta: { tipo: 'numeros', valores: [D], etiquetas: true },
          explicacion: d + ' × ' + c + ' = ' + d * c + '; ' + d * c + ' + ' + r + ' = ' + D + '. Sale el dividendo: la división está bien.'
        };
      }
      return {
        enunciado: 'Haz la división: ' + D + ' entre ' + d + '. Escribe el cociente y el resto.',
        leer: 'Divide ' + D + ' entre ' + d + '.',
        escena: function (cont, modo) { cont.appendChild(galera(D, d, modo, ctx.apoyo && d < 10)); },
        respuesta: { tipo: 'numeros', plantilla: ['Cociente:', { h: 0 }, '   Resto:', { h: 1 }], valores: [c, r], cifras: [nC(c), nC(d)], texto: 'cociente ' + c + ', resto ' + r },
        explicacion: explic
      };
    }
  });
})(window.MM);
