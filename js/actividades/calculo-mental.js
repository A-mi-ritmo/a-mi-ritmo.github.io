/* Bloque 2: Cálculo mental (siempre con apoyo visual en los primeros niveles). */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act;

  function op(a, s, b, cif) {
    var res = s === '+' ? a + b : s === '−' ? a - b : s === '×' ? a * b : a / b;
    return { tipo: 'numeros', plantilla: [a, ' ' + s + ' ', b, ' = ', { h: 0 }], valores: [res], cifras: [Math.max(cif || 2, String(res).length)] };
  }
  function objetosTachados(n, quitar, e) {
    var o = MM.mat.objetos(n, e, { clase: 'grandes' });
    var objs = o.querySelectorAll('.obj');
    for (var i = n - quitar; i < n; i++) objs[i].classList.add('tachado');
    return o;
  }
  function bloquesDe(v, esc) { return MM.mat.bloques(Math.floor(v / 100), Math.floor(v / 10) % 10, v % 10, { escala: esc || 1.2 }); }

  // ---------------------------------------------------------------- 9. Sumas y restas
  MM.registrar({
    id: 'sumas-restas', bloque: 'calculo', titulo: 'Sumas y restas',
    niveles: [
      { curso: 1, desc: 'Sumas hasta 10 con el marco de 10' },
      { curso: 1, desc: 'Restas hasta 10 tachando objetos' },
      { curso: 1, desc: 'Sumas hasta 20 con el ábaco' },
      { curso: 2, desc: 'Restas hasta 20 con la recta numérica' },
      { curso: 2, desc: 'Sumas y restas hasta 20 sin dibujo' },
      { curso: 2, desc: 'Sumas de dos cifras sin llevar (bloques)' },
      { curso: 3, desc: 'Restas de dos cifras sin llevar' },
      { curso: 3, desc: 'Sumas llevando, hasta 100' },
      { curso: 3, desc: 'Restas llevando, hasta 100' }
    ],
    generar: function (nivel, ctx) {
      var a, b, e = MM.pick(MM.EMOJIS);
      switch (nivel) {
        case 1:
          a = R(1, 8); b = R(1, 10 - a);
          return { enunciado: 'Suma. Cuenta todas las fichas.', escena: A.escena(function () { return MM.mat.marcos(a, b); }), respuesta: op(a, '+', b) };
        case 2:
          a = R(4, 10); b = R(1, a - 1);
          return { enunciado: 'Resta. Los tachados se han ido. ¿Cuántos quedan?', escena: A.escena(function () { return objetosTachados(a, b, e); }), respuesta: op(a, '−', b) };
        case 3:
          a = R(3, 10); b = R(3, 10);
          return { enunciado: 'Suma con el ábaco. Recuerda: cada fila tiene 5 rojas y 5 blancas.', escena: A.escena(function () { return MM.mat.abaco([a, b]); }), respuesta: op(a, '+', b),
            explicacion: a + b > 10 ? 'Completa primero 10 y suma lo que sobra: ' + a + ' + ' + b + ' = ' + (a + b) + '.' : null };
        case 4:
          a = R(11, 20); b = R(2, 9);
          return { enunciado: 'Resta. Mira el salto hacia atrás en la recta.',
            escena: A.escena(function () { return MM.mat.recta({ min: 0, max: 20, paso: 1, grande: function (x) { return x % 5 === 0; }, etiqueta: function (x) { return x % 5 === 0 || x === a; }, saltos: [{ de: a, a: a - b, texto: '−' + b }] }); }),
            respuesta: op(a, '−', b) };
        case 5:
          if (Math.random() < 0.5) {
            a = R(4, 12); b = R(3, 20 - a);
            return { enunciado: 'Calcula.', escena: ctx.apoyo ? A.escena(function () { return MM.mat.abaco([Math.min(a, 10), Math.min(b, 10)]); }) : null, respuesta: op(a, '+', b) };
          }
          a = R(10, 20); b = R(2, 9);
          return { enunciado: 'Calcula.', escena: ctx.apoyo ? A.escena(function () { return MM.mat.recta({ min: 0, max: 20, saltos: [{ de: a, a: a - b, texto: '−' + b }], etiqueta: function (x) { return x % 5 === 0 || x === a; } }); }) : null, respuesta: op(a, '−', b) };
        case 6:
          a = R(1, 7) * 10 + R(1, 7); b = R(1, 9 - Math.floor(a / 10)) * 10 + R(1, 9 - a % 10);
          return { enunciado: 'Suma las decenas con las decenas y las unidades con las unidades.',
            escena: A.escena(function () { return A.fila([bloquesDe(a), MM.el('span', { class: 'signo-grande', text: '+' }), bloquesDe(b)], 'dos'); }),
            respuesta: op(a, '+', b), explicacion: Math.floor(a / 10) + ' + ' + Math.floor(b / 10) + ' decenas y ' + a % 10 + ' + ' + b % 10 + ' unidades: ' + (a + b) + '.' };
        case 7:
          a = R(3, 9) * 10 + R(3, 9); b = R(1, Math.floor(a / 10) - 1) * 10 + R(1, a % 10);
          return { enunciado: 'Resta: primero las unidades y después las decenas.',
            escena: A.escena(function () { return ctx.apoyo ? bloquesDe(a) : A.grande(a + ' − ' + b); }),
            respuesta: op(a, '−', b), explicacion: (a % 10) + ' − ' + (b % 10) + ' = ' + (a % 10 - b % 10) + ' unidades; ' + Math.floor(a / 10) + ' − ' + Math.floor(b / 10) + ' = ' + (Math.floor(a / 10) - Math.floor(b / 10)) + ' decenas.' };
        case 8: {
          do { a = R(15, 78); b = R(6, 29); } while ((a % 10) + (b % 10) < 10 || a + b > 99);
          var dB = Math.floor(b / 10) * 10, uB = b % 10;
          return { enunciado: 'Suma. Truco: suma primero las decenas y después las unidades.',
            escena: A.escena(function () {
              if (!ctx.apoyo && Math.random() < 0.5) return null;
              var saltos = []; if (dB) saltos.push({ de: a, a: a + dB, texto: '+' + dB }); saltos.push({ de: a + dB, a: a + b, texto: '+' + uB });
              return MM.mat.recta({ min: Math.floor(a / 10) * 10, max: Math.ceil((a + b + 1) / 10) * 10, paso: 1, grande: function (x) { return x % 10 === 0; }, etiqueta: function (x) { return x % 10 === 0 || x === a; }, fuente: 14, saltos: saltos });
            }),
            respuesta: op(a, '+', b), explicacion: a + ' + ' + (dB ? dB + ' = ' + (a + dB) + '; ' + (a + dB) + ' + ' : '') + uB + ' = ' + (a + b) + '.' };
        }
        default: {
          do { a = R(21, 95); b = R(6, 39); } while ((a % 10) >= (b % 10) || b >= a);
          var d = Math.floor(b / 10) * 10, u = b % 10;
          return { enunciado: 'Resta. Truco: quita primero las decenas y después las unidades.',
            escena: ctx.apoyo ? A.escena(function () {
              var saltos = []; if (d) saltos.push({ de: a, a: a - d, texto: '−' + d }); saltos.push({ de: a - d, a: a - b, texto: '−' + u });
              return MM.mat.recta({ min: Math.floor((a - b) / 10) * 10, max: Math.ceil((a + 1) / 10) * 10, grande: function (x) { return x % 10 === 0; }, etiqueta: function (x) { return x % 10 === 0 || x === a; }, fuente: 14, saltos: saltos });
            }) : null,
            respuesta: op(a, '−', b), explicacion: a + (d ? ' − ' + d + ' = ' + (a - d) + '; ' + (a - d) : '') + ' − ' + u + ' = ' + (a - b) + '.' };
        }
      }
    }
  });

  // ---------------------------------------------------------------- 10. Dobles y amigos del 10 / 100
  MM.registrar({
    id: 'dobles-amigos', bloque: 'calculo', titulo: 'Dobles y amigos del 10 y del 100',
    niveles: [
      { curso: 1, desc: 'Dobles hasta 10 (_ + _ = 8)' },
      { curso: 1, desc: 'Amigos del 10 (7 + _ = 10)' },
      { curso: 1, desc: 'Dobles hasta 20 (7 + 7)' },
      { curso: 2, desc: 'Casi dobles (6 + 7 = 6 + 6 + 1)' },
      { curso: 2, desc: 'Amigos del 100 con decenas (30 + _ = 100)' },
      { curso: 3, desc: 'Amigos del 100 (64 + _ = 100)' }
    ],
    generar: function (nivel, ctx) {
      var a;
      switch (nivel) {
        case 1: {
          var n = R(1, 5) * 2;
          return { enunciado: 'Completa la suma con dos números iguales.',
            escena: ctx.apoyo ? A.escena(function () { return MM.mat.marcos(n / 2, n / 2); }) : null,
            respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' + ', { h: 1 }, ' = ', n], valores: [n / 2, n / 2], cifras: [1, 1],
              validar: function (v) { return v[0] === v[1] && v[0] * 2 === n; } } };
        }
        case 2:
          a = R(1, 9);
          return { enunciado: '¿Cuánto le falta a ' + a + ' para llegar a 10?',
            escena: A.escena(function () {
              // Tira del 1 al 20: lo que ya tienes en morado y lo que falta hasta el 10 en naranja.
              return [MM.mat.tiraNumerica(20, [{ de: 1, a: a, color: '#8c6bd6' }, { de: a + 1, a: 10, color: '#f39c12' }], { marca: 10 }),
                ctx.apoyo ? MM.mat.marcos(a, 0) : null];
            }),
            pista: 'Cuenta las casillas naranjas: son las que faltan para llegar al 10.',
            respuesta: { tipo: 'numeros', plantilla: [a, ' + ', { h: 0 }, ' = 10'], valores: [10 - a], cifras: [1] } };
        case 3:
          a = R(3, 10);
          return { enunciado: 'Calcula el doble.', escena: a > 5 || ctx.apoyo ? A.escena(function () { return MM.mat.abaco([a, a]); }) : null, respuesta: op(a, '+', a) };
        case 4:
          a = R(3, 9);
          return { enunciado: 'Casi dobles: piensa en el doble y suma 1.',
            respuesta: ctx.apoyo || Math.random() < 0.5
              ? { tipo: 'numeros', plantilla: [a, ' + ', a + 1, ' = ', a, ' + ', a, ' + 1 = ', { h: 0 }], valores: [2 * a + 1], cifras: [2] }
              : op(a, '+', a + 1),
            explicacion: a + ' + ' + a + ' = ' + 2 * a + ', y uno más: ' + (2 * a + 1) + '.' };
        case 5:
          a = R(1, 9) * 10;
          return { enunciado: '¿Cuánto le falta a ' + a + ' para llegar a 100?',
            escena: A.escena(function () { return MM.mat.recta({ min: 0, max: 100, paso: 10, puntos: [{ v: a, texto: String(a) }], etiqueta: function (x) { return ctx.apoyo ? true : x === 0 || x === 100; } }); }),
            respuesta: { tipo: 'numeros', plantilla: [a, ' + ', { h: 0 }, ' = 100'], valores: [100 - a], cifras: [2] } };
        default: {
          do { a = R(11, 89); } while (a % 10 === 0);
          var sig = Math.ceil(a / 10) * 10;
          return { enunciado: '¿Cuánto le falta a ' + a + ' para llegar a 100?',
            escena: ctx.apoyo ? A.escena(function () { return MM.mat.recta({ min: Math.floor(a / 10) * 10, max: 100, paso: 10, puntos: [{ v: a, texto: String(a) }], saltos: [{ de: a, a: sig, texto: '+' + (sig - a) }, { de: sig, a: 100, texto: '+' + (100 - sig) }] }); }) : null,
            respuesta: { tipo: 'numeros', plantilla: [a, ' + ', { h: 0 }, ' = 100'], valores: [100 - a], cifras: [2] },
            explicacion: 'De ' + a + ' a ' + sig + ' van ' + (sig - a) + '; de ' + sig + ' a 100 van ' + (100 - sig) + '. En total, ' + (100 - a) + '.' };
        }
      }
    }
  });

  // ---------------------------------------------------------------- 10b. Descomposiciones con tarjetas
  /** Tarjetas que se colocan tocándolas: primero la tarjeta, se pone en el primer hueco libre (o en el hueco elegido). */
  function tarjetasDescomposicion(n, objetivo, distractores, todas) {
    var cartas = [];
    objetivo.forEach(function (p) { cartas.push(p[0], p[1]); });
    cartas = MM.shuffle(cartas.concat(distractores));
    var nHuecos = objetivo.length * 2;
    return {
      tipo: 'custom', texto: objetivo.map(function (p) { return n + ' = ' + p[0] + ' + ' + p[1]; }).join(' · '),
      montar: function (cont, modo) {
        var huecos = [], usado = [], elegido = 0, bloqueado = false;
        var filas = MM.el('div', { class: 'descomp-filas' });
        for (var i = 0; i < objetivo.length; i++) {
          var h1 = MM.el(modo === 'print' ? 'span' : 'button', { type: 'button', class: 'hueco-carta' });
          var h2 = MM.el(modo === 'print' ? 'span' : 'button', { type: 'button', class: 'hueco-carta' });
          huecos.push(h1, h2);
          filas.appendChild(MM.el('div', { class: 'descomp-fila' }, [MM.el('span', { class: 'descomp-n', text: n }), ' = ', h1, ' + ', h2]));
        }
        var pool = MM.el('div', { class: 'cartas' });
        var botones = cartas.map(function (v, k) {
          var b = MM.el(modo === 'print' ? 'span' : 'button', { type: 'button', class: 'carta', text: v });
          pool.appendChild(b);
          return b;
        });
        cont.appendChild(filas); cont.appendChild(pool);
        if (modo === 'print') return null;
        var contenido = huecos.map(function () { return null; }); // índice de carta en cada hueco
        function pintar() {
          huecos.forEach(function (h, i) {
            h.textContent = contenido[i] == null ? '' : cartas[contenido[i]];
            h.classList.toggle('lleno', contenido[i] != null);
            h.classList.toggle('elegido', i === elegido && !bloqueado);
          });
          botones.forEach(function (b, k) { b.classList.toggle('usada', contenido.indexOf(k) >= 0); });
        }
        function siguienteLibre() { var i = contenido.indexOf(null); return i < 0 ? elegido : i; }
        huecos.forEach(function (h, i) {
          h.addEventListener('click', function () {
            if (bloqueado) return;
            if (contenido[i] != null) contenido[i] = null; // devolver la carta
            elegido = i; pintar();
          });
        });
        botones.forEach(function (b, k) {
          b.addEventListener('click', function () {
            if (bloqueado || contenido.indexOf(k) >= 0) return;
            if (contenido[elegido] != null) elegido = siguienteLibre();
            contenido[elegido] = k;
            elegido = siguienteLibre();
            MM.voz.decir(String(cartas[k]));
            pintar();
          });
        });
        pintar();
        return {
          valor: function () {
            var pares = [];
            for (var i = 0; i < nHuecos; i += 2) pares.push([contenido[i] == null ? null : cartas[contenido[i]], contenido[i + 1] == null ? null : cartas[contenido[i + 1]]]);
            return pares;
          },
          completo: function () { return contenido.indexOf(null) < 0; },
          mostrarSolucion: function () {
            bloqueado = true;
            objetivo.forEach(function (p, i) { huecos[2 * i].textContent = p[0]; huecos[2 * i + 1].textContent = p[1]; });
            huecos.forEach(function (h) { h.classList.add('lleno', 'corregido'); h.classList.remove('elegido'); });
          },
          marcarBien: function () { bloqueado = true; huecos.forEach(function (h) { h.classList.add('bien'); h.classList.remove('elegido'); }); }
        };
      },
      correcto: function (pares) {
        if (pares.some(function (p) { return p[0] == null || p[1] == null || p[0] + p[1] !== n; })) return { ok: false, tipoError: 'otro' };
        var claves = pares.map(function (p) { return todas ? Math.min(p[0], p[1]) + '-' + Math.max(p[0], p[1]) : p[0] + '-' + p[1]; });
        var distintas = claves.filter(function (c, i) { return claves.indexOf(c) === i; }).length === claves.length;
        return { ok: distintas, tipoError: distintas ? null : 'otro' };
      }
    };
  }

  MM.registrar({
    id: 'descomposiciones', bloque: 'calculo', titulo: 'Descomponer un número (parejas)',
    niveles: [
      { curso: 1, desc: 'Dos formas de hacer el 5, 6 o 7 con tarjetas', n: [5, 7], todas: false },
      { curso: 1, desc: 'Todas las parejas del 5 y del 6', n: [5, 6], todas: true },
      { curso: 1, desc: 'Dos formas de hacer el 8, 9 o 10', n: [8, 10], todas: false },
      { curso: 2, desc: 'Todas las parejas del 8, 9 y 10', n: [8, 10], todas: true }
    ],
    generar: function (nivel) {
      var L = this.niveles[nivel - 1], n = R(L.n[0], L.n[1]);
      var pares = []; for (var x = 0; x <= n / 2; x++) pares.push([x, n - x]);
      var objetivo, distractores = [];
      if (L.todas) {
        objetivo = pares.map(function (p) { return Math.random() < 0.5 ? p : [p[1], p[0]]; });
      } else {
        objetivo = MM.shuffle(pares.filter(function (p) { return p[0] > 0; })).slice(0, 2);
        // Dos tarjetas "trampa": su pareja no está entre las tarjetas.
        var usados = {}; objetivo.forEach(function (p) { usados[p[0]] = usados[p[1]] = 1; });
        var cand = MM.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function (v) { return v < n && !usados[v] && !usados[n - v]; }));
        distractores = cand.slice(0, 2);
      }
      return {
        enunciado: L.todas ? 'Escribe todas las formas de hacer el ' + n + ' sumando dos números. Toca una tarjeta para ponerla en el hueco.'
          : 'Completa dos formas distintas de hacer el ' + n + '. Toca una tarjeta para ponerla en el hueco.',
        escena: A.escena(function () { return MM.mat.marcos(n, 0); }),
        respuesta: tarjetasDescomposicion(n, objetivo, distractores, L.todas),
        pista: 'Empieza por el más pequeño: 0 + ' + n + ', 1 + ' + (n - 1) + '... Cuando uno sube, el otro baja.',
        explicacion: 'Las parejas del ' + n + ' son: ' + pares.map(function (p) { return p[0] + ' + ' + p[1]; }).join(', ') + '.'
      };
    }
  });

  // ---------------------------------------------------------------- 10c. Estrategias para restar
  MM.registrar({
    id: 'estrategias-resta', bloque: 'calculo', titulo: 'Trucos para restar',
    niveles: [
      { curso: 1, desc: 'La resta es una suma al revés (hasta 10), en dos pasos' },
      { curso: 2, desc: 'Restar contando hacia delante, pasando por el 10 (hasta 20)' },
      { curso: 3, desc: 'Restar contando hacia delante, pasando por la decena (hasta 100)' },
      { curso: 3, desc: 'La resta es una suma al revés (hasta 100)' }
    ],
    generar: function (nivel) {
      var a, b;
      if (nivel === 1 || nivel === 4) {
        if (nivel === 1) { a = R(3, 10); b = R(1, a - 1); } else { a = R(30, 99); b = R(11, a - 11); }
        var c = a - b;
        var correcta = b + ' + ' + c + ' = ' + a;
        // Distractores: sumas parecidas pero con otro resultado (sin repetir la misma suma cambiada de orden).
        var otras = MM.shuffle([b + ' + ' + (c + 1) + ' = ' + (a + 1), (b + 1) + ' + ' + c + ' = ' + (a + 1), b > 1 ? (b - 1) + ' + ' + c + ' = ' + (a - 1) : c + ' + ' + a + ' = ' + (a + c)]);
        function clave(s) { return s.split(' = ')[0].split(' + ').map(Number).sort(function (x, y) { return x - y; }).join('+'); }
        var ops = [correcta];
        otras.forEach(function (o) { if (ops.length < 3 && ops.map(clave).indexOf(clave(o)) < 0) ops.push(o); });
        ops = MM.shuffle(ops);
        return {
          enunciado: 'Resta ' + a + ' − ' + b + '. Primero elige la suma que te ayuda y después calcula.',
          respuesta: MM.act.dosPasos(
            { respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(correcta), tipoError: 'operacion' } },
            { respuesta: { tipo: 'numeros', plantilla: [a, ' − ', b, ' = ', { h: 0 }], valores: [c], cifras: [String(a).length] } },
            '1. ¿Qué suma te ayuda?', '2. Calcula la resta', correcta + ', así que ' + a + ' − ' + b + ' = ' + c),
          pista: 'Piensa: ¿' + b + ' más cuánto da ' + a + '?',
          explicacion: 'Como ' + correcta + ', entonces ' + a + ' − ' + b + ' = ' + c + '.'
        };
      }
      // Niveles 2 y 3: contar hacia delante desde el número pequeño, pasando por la decena.
      if (nivel === 2) { b = R(3, 9); a = R(11, Math.min(19, b + 9)); }
      else { do { b = R(12, 68); } while (b % 10 === 0); var dd = Math.ceil(b / 10) * 10; do { a = R(dd + 1, dd + 35); } while (a % 10 === 0); }
      var D = Math.ceil(b / 10) * 10;
      return {
        enunciado: 'Resta ' + a + ' − ' + b + ' contando hacia delante: del ' + b + ' al ' + D + ', y del ' + D + ' al ' + a + '.',
        escena: A.escena(function () { return MM.act.rectaVacia([b, D, a], [{ de: b, a: D, texto: '+ ?' }, { de: D, a: a, texto: '+ ?' }, { de: b, a: a, texto: '+ ? en total', color: '#8c6bd6', alto: true }]); }),
        respuesta: { tipo: 'numeros', plantilla: ['Del ' + b + ' al ' + D + ': + ', { h: 0 }, { br: 1 }, 'Del ' + D + ' al ' + a + ': + ', { h: 1 }, { br: 1 }, a + ' − ' + b + ' = ', { h: 2 }],
          valores: [D - b, a - D, a - b], cifras: [1, 2, 2] },
        pista: 'Primero, ¿cuánto le falta al ' + b + ' para llegar al ' + D + '? Después suma lo que va del ' + D + ' al ' + a + '.',
        explicacion: (D - b) + ' + ' + (a - D) + ' = ' + (a - b) + '. Por eso ' + a + ' − ' + b + ' = ' + (a - b) + '.'
      };
    }
  });

  // ---------------------------------------------------------------- 11. Contar a partir de / saltos
  function opcionesUnicas(correcta, otras) {
    var lista = [correcta];
    otras.forEach(function (o) { if (lista.indexOf(o) < 0) lista.push(o); });
    lista = lista.slice(0, 4);
    var mezcla = MM.shuffle(lista);
    return { opciones: mezcla, correcta: mezcla.indexOf(correcta) };
  }

  MM.registrar({
    id: 'contar-desde', bloque: 'calculo', titulo: 'Contar a partir de un número',
    niveles: [
      { curso: 1, desc: 'Tito cuenta hacia delante: ¿qué suma ha hecho? (hasta 10)', max: 10 },
      { curso: 1, desc: 'Contar hacia delante hasta 20', max: 20 },
      { curso: 2, desc: 'Contar hacia atrás: ¿qué resta ha hecho?' },
      { curso: 2, desc: 'Saltos en la recta: ¿qué operación es? (hasta 20)' },
      { curso: 3, desc: 'Saltos en la recta hasta 100' }
    ],
    generar: function (nivel, ctx) {
      var a, k, seq = [], i, o;
      if (nivel <= 3) {
        var atras = nivel === 3;
        k = R(2, 4);
        a = atras ? R(8, 20) : nivel === 1 ? R(2, 10 - k) : R(8, 20 - k);
        for (i = 1; i <= k; i++) seq.push(atras ? a - i : a + i);
        var s = atras ? ' − ' : ' + ';
        o = opcionesUnicas(a + s + k, [a + s + (k + 1), (atras ? a - 1 : a + 1) + s + k, a + (atras ? ' + ' : ' − ') + k, a + s + (k - 1)]);
        return {
          enunciado: 'Tito empieza en el ' + a + ' y cuenta ' + (atras ? 'hacia atrás' : '') + ': ' + seq.join(', ') + '. ¿Qué ' + (atras ? 'resta' : 'suma') + ' ha hecho?',
          escena: A.escena(function () {
            return MM.el('div', { class: 'escena-tito' }, [MM.mascota('normal', 90), MM.el('div', { class: 'bocadillo' }, [
              MM.el('span', { class: 'inicio', text: a }), MM.el('span', { text: ' ' + seq.join(', ') })
            ])]);
          }),
          respuesta: { tipo: 'opcion', opciones: o.opciones, correcta: o.correcta, columnas: 2, tipoError: 'operacion' },
          explicacion: 'Ha contado ' + k + ' números desde el ' + a + ': ' + a + s + k + ' = ' + seq[k - 1] + '.'
        };
      }
      var max = nivel === 4 ? 20 : 100, b, c;
      if (nivel === 4) { a = R(1, 8); b = R(3, 8); c = R(1, 3); }
      else { a = R(1, 4) * 10 + R(1, 9); b = R(2, 4) * 10; c = R(1, 9); }
      o = opcionesUnicas(a + ' + ' + b + ' − ' + c, [a + ' − ' + b + ' + ' + c, (a + b - c) + ' + ' + b + ' − ' + c, a + ' + ' + c + ' − ' + b, a + ' + ' + b + ' + ' + c]);
      return {
        enunciado: '¿Qué operación está dibujada en la recta numérica?',
        escena: A.escena(function () {
          return MM.mat.recta({ min: 0, max: max, paso: nivel === 4 ? 1 : 10, fuente: nivel === 4 ? 16 : 15,
            etiqueta: function (x) { return x === a || x === a + b || x === a + b - c || (nivel === 5 && x % 50 === 0); },
            saltos: [{ de: a, a: a + b, texto: '+' + b }, { de: a + b, a: a + b - c, texto: '−' + c }],
            puntos: nivel === 5 ? [{ v: a, texto: String(a) }, { v: a + b - c, texto: String(a + b - c), color: '#c03a8a' }] : [] });
        }),
        respuesta: { tipo: 'opcion', opciones: o.opciones, correcta: o.correcta, columnas: 2, tipoError: 'operacion' },
        explicacion: 'Empieza en el ' + a + ', salta +' + b + ' hasta el ' + (a + b) + ' y vuelve −' + c + ' hasta el ' + (a + b - c) + '.'
      };
    }
  });

  // ---------------------------------------------------------------- 12. Multiplicar
  MM.registrar({
    id: 'multiplicar', bloque: 'calculo', titulo: 'Multiplicar',
    niveles: [
      { curso: 2, desc: 'Grupos iguales: suma repetida' },
      { curso: 2, desc: 'Grupos y multiplicación: tablas del 2, 5 y 10' },
      { curso: 3, desc: 'Filas y columnas: tablas del 3 y 4' },
      { curso: 3, desc: 'Filas y columnas: tablas del 6 al 9' },
      { curso: 3, desc: 'Tablas sin dibujo (del 2 al 10)' },
      { curso: 4, desc: 'Multiplicar por 10 y por 100' }
    ],
    generar: function (nivel, ctx) {
      var g, k, e = MM.pick(MM.EMOJIS);
      if (nivel === 1) {
        g = R(2, 4); k = R(2, 5);
        var pl = []; for (var i = 0; i < g; i++) { pl.push(k); pl.push(i < g - 1 ? ' + ' : ' = '); }
        pl.push({ h: 0 });
        return { enunciado: 'Hay ' + g + ' grupos de ' + k + '. ¿Cuántos hay en total?', escena: A.escena(function () { return MM.mat.grupos(g, k, e); }),
          respuesta: { tipo: 'numeros', plantilla: pl, valores: [g * k], cifras: [2] } };
      }
      if (nivel === 2) {
        k = MM.pick([2, 5, 10]); g = R(2, k === 10 ? 5 : 6);
        return { enunciado: g + ' grupos de ' + k + '. Multiplica.', escena: A.escena(function () { return MM.mat.grupos(g, k, e); }), respuesta: op(g, '×', k) };
      }
      if (nivel === 3 || nivel === 4) {
        k = nivel === 3 ? MM.pick([3, 4]) : R(6, 9); g = R(2, nivel === 3 ? 10 : 9);
        return { enunciado: 'Hay ' + g + ' filas de ' + k + '. Multiplica.', escena: A.escena(function () { return MM.mat.matriz(g, k); }), respuesta: op(g, '×', k),
          explicacion: 'Puedes contar de ' + k + ' en ' + k + ': ' + Array.apply(null, Array(g)).map(function (_, j) { return (j + 1) * k; }).join(', ') + '.' };
      }
      if (nivel === 5) {
        g = R(2, 10); k = R(2, 10);
        return { enunciado: 'Calcula.', escena: ctx.apoyo ? A.escena(function () { return MM.mat.matriz(g, k); }) : null, respuesta: op(g, '×', k) };
      }
      var por = Math.random() < 0.5 ? 10 : 100, a = por === 10 ? R(2, 99) : R(2, 9);
      return { enunciado: 'Multiplica. Truco: añade ' + (por === 10 ? 'un cero' : 'dos ceros') + '.', respuesta: op(a, '×', por, String(a * por).length) };
    }
  });

  // ---------------------------------------------------------------- 13. Repartir (división)
  function repartoTactil(k, q, e) {
    var total = k * q;
    return {
      tipo: 'custom', texto: q + ' en cada plato',
      montar: function (cont, modo) {
        var monton = MM.el('div', { class: 'zona-objetos' }), platos = [], bloqueado = false;
        for (var i = 0; i < total; i++) monton.appendChild(MM.el('span', { class: 'obj', text: e }));
        var filaPlatos = MM.el('div', { class: 'platos' });
        for (var p = 0; p < k; p++) (function () {
          var plato = MM.el(modo === 'print' ? 'div' : 'button', { type: 'button', class: 'plato', 'aria-label': 'plato' });
          if (modo !== 'print') plato.addEventListener('click', function (ev) {
            if (bloqueado) return;
            if (ev.target.classList.contains('obj')) { monton.appendChild(ev.target); return; }
            var o = monton.querySelector('.obj'); if (o) plato.appendChild(o);
          });
          platos.push(plato); filaPlatos.appendChild(plato);
        })();
        cont.appendChild(monton); cont.appendChild(filaPlatos);
        if (modo === 'print') { cont.appendChild(MM.el('p', { class: 'pista', text: 'Dibuja en cada plato los que le tocan.' })); return null; }
        function cuentas() { return platos.map(function (pl) { return pl.querySelectorAll('.obj').length; }); }
        return {
          valor: cuentas,
          completo: function () { return !monton.querySelector('.obj'); },
          mensajeIncompleto: function () { return 'Todavía quedan cosas por repartir.'; },
          mostrarSolucion: function () {
            bloqueado = true;
            platos.forEach(function (pl) { while (pl.querySelector('.obj')) monton.appendChild(pl.querySelector('.obj')); });
            platos.forEach(function (pl) { for (var j = 0; j < q; j++) pl.appendChild(monton.querySelector('.obj')); pl.classList.add('corregido'); });
          },
          marcarBien: function () { bloqueado = true; platos.forEach(function (pl) { pl.classList.add('bien'); }); }
        };
      },
      correcto: function (v) { return v.every(function (x) { return x === q; }); }
    };
  }

  MM.registrar({
    id: 'repartir', bloque: 'calculo', titulo: 'Repartir (dividir)',
    niveles: [
      { curso: 2, desc: 'Repartir en partes iguales tocando los platos' },
      { curso: 2, desc: 'Reparto con dibujo: 12 ÷ 3' },
      { curso: 3, desc: 'Divisiones de las tablas' },
      { curso: 3, desc: 'Repartos en los que sobra algo (resto)' }
    ],
    generar: function (nivel, ctx) {
      var k = R(2, 4), q = R(2, 4), e = MM.pick(MM.EMOJIS);
      if (nivel === 1) return { enunciado: 'Reparte los ' + k * q + ' ' + e + ' en los ' + k + ' platos: todos deben tener los mismos. Toca un plato para poner uno.', respuesta: repartoTactil(k, q, e) };
      if (nivel === 2) {
        k = R(2, 5); q = R(2, 5);
        return { enunciado: 'Se han repartido ' + k * q + ' ' + e + ' en ' + k + ' platos. ¿Cuántos hay en cada plato?',
          escena: A.escena(function () { return MM.mat.grupos(k, q, e); }),
          respuesta: { tipo: 'numeros', plantilla: [k * q, ' ÷ ', k, ' = ', { h: 0 }], valores: [q], cifras: [1] } };
      }
      if (nivel === 3) {
        k = R(2, 9); q = R(2, 9);
        return { enunciado: 'Divide. Piensa: ¿' + k + ' por cuánto da ' + k * q + '?', escena: ctx.apoyo ? A.escena(function () { return MM.mat.matriz(k, q); }) : null,
          respuesta: { tipo: 'numeros', plantilla: [k * q, ' ÷ ', k, ' = ', { h: 0 }], valores: [q], cifras: [1] } };
      }
      k = R(2, 5); q = R(2, 6);
      var r = R(1, k - 1), n = k * q + r, nombre = MM.pick(MM.NOMBRES);
      return { enunciado: nombre + ' reparte ' + n + ' ' + e + ' entre ' + k + ' amigos. ¿Cuántos da a cada uno? ¿Cuántos sobran?',
        escena: ctx.apoyo ? A.escena(function () { return [MM.mat.grupos(k, q, e), MM.mat.objetos(r, e, { clase: 'sueltos' })]; }) : null,
        respuesta: { tipo: 'numeros', plantilla: ['A cada uno: ', { h: 0 }, { br: 1 }, 'Sobran: ', { h: 1 }], valores: [q, r], cifras: [1, 1] } };
    }
  });
})(window.MM);
