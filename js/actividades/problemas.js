/* Bloque 3: Problemas verbales guiados (paso 1: elegir la operación; paso 2: calcular).
   Apoyo: dibujos con pocos números y esquema de barras. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act;

  var COSAS = [
    { p: 'canicas', f: true, e: '🔵' }, { p: 'cromos', f: false, e: '🃏' }, { p: 'caramelos', f: false, e: '🍬' },
    { p: 'globos', f: false, e: '🎈' }, { p: 'galletas', f: true, e: '🍪' }, { p: 'lápices', f: false, e: '✏️' },
    { p: 'manzanas', f: true, e: '🍎' }, { p: 'flores', f: true, e: '🌸' }, { p: 'pegatinas', f: true, e: '⭐' }
  ];
  var OPS = [{ s: '+', t: '+ Sumar' }, { s: '−', t: '− Restar' }, { s: '×', t: '× Multiplicar' }, { s: '÷', t: '÷ Dividir' }];
  function cuantos(c) { return c.f ? 'cuántas' : 'cuántos'; }
  function Cuantos(c) { return c.f ? 'Cuántas' : 'Cuántos'; }
  function dosNombres() { var a = MM.pick(MM.NOMBRES), b; do { b = MM.pick(MM.NOMBRES); } while (b === a); return [a, b]; }

  /** Respuesta en dos pasos: operación + resultado. */
  function respuestaGuiada(opCorrecta, resultado, unidad, nOps, textoSol) {
    var subOp = { respuesta: { tipo: 'opcion', opciones: OPS.slice(0, nOps).map(function (o) { return o.t; }), correcta: OPS.map(function (o) { return o.s; }).indexOf(opCorrecta), columnas: nOps > 2 ? 2 : null } };
    var subNum = { respuesta: { tipo: 'numeros', plantilla: ['Resultado: ', { h: 0 }, ' ' + unidad], valores: [resultado], cifras: [Math.max(2, String(resultado).length)] } };
    return {
      tipo: 'custom', texto: textoSol,
      montar: function (cont, modo) {
        var p1 = MM.el('div', { class: 'paso' }, [MM.el('div', { class: 'paso-titulo', text: '1. ¿Qué operación hay que hacer?' })]);
        var p2 = MM.el('div', { class: 'paso' }, [MM.el('div', { class: 'paso-titulo', text: '2. Calcula' })]);
        cont.appendChild(p1); cont.appendChild(p2);
        var c1 = MM.resp.montar(subOp, p1, modo), c2 = MM.resp.montar(subNum, p2, modo);
        if (modo === 'print') return null;
        return {
          inputs: c2.inputs,
          valor: function () { return [c1.valor(), c2.valor()]; },
          completo: function () { return c1.completo() && c2.completo(); },
          enfocar: function () {},
          mostrarSolucion: function () { c1.mostrarSolucion(); c2.mostrarSolucion(); },
          marcarBien: function () { c1.marcarBien(); c2.marcarBien(); }
        };
      },
      correcto: function (v) {
        var okOp = v[0] === subOp.respuesta.correcta, okNum = v[1][0] === resultado;
        return { ok: okOp && okNum, tipoError: !okOp ? 'operacion' : okNum ? null : MM.adapt.tipoError(resultado, v[1][0]) };
      }
    };
  }

  function dibujo(a, b, e, signo) {
    if (signo === '+') return A.fila([MM.mat.objetos(a, e), MM.el('span', { class: 'signo-grande', text: '+' }), MM.mat.objetos(b, e)], 'dos');
    var o = MM.mat.objetos(a, e), objs = o.querySelectorAll('.obj');
    for (var i = a - b; i < a; i++) objs[i].classList.add('tachado');
    return o;
  }

  MM.registrar({
    id: 'problemas', bloque: 'problemas', titulo: 'Problemas',
    niveles: [
      { curso: 1, desc: 'Juntar y quitar hasta 10 (con dibujo)', max: 10, tipos: ['juntar', 'quitar'], ops: 2 },
      { curso: 1, desc: 'Juntar y quitar hasta 20 (con barras)', max: 20, tipos: ['juntar', 'quitar'], ops: 2 },
      { curso: 2, desc: 'Comparar: ¿cuántos más? (hasta 20)', max: 20, tipos: ['comparar', 'masQue', 'juntar', 'quitar'], ops: 2 },
      { curso: 2, desc: 'Juntar, quitar y comparar hasta 100', max: 99, tipos: ['juntar', 'quitar', 'comparar', 'masQue'], ops: 2 },
      { curso: 3, desc: 'Grupos iguales y repartos', max: 50, tipos: ['grupos', 'reparto', 'juntar', 'quitar'], ops: 4 },
      { curso: 3, desc: 'Problemas de dos pasos (hasta 50)', max: 50, tipos: ['dosPasos'], ops: 0 },
      { curso: 4, desc: 'Problemas de dos pasos (hasta 1000)', max: 999, tipos: ['dosPasos', 'dosPasosX'], ops: 0 }
    ],
    generar: function (nivel, ctx) {
      var L = this.niveles[nivel - 1], tipo = MM.pick(L.tipos), c = MM.pick(COSAS), N = dosNombres();
      var barras = ctx.apoyo || nivel <= 4, max = L.max, a, b, k, g, txt, esc, res, signo;
      var min = Math.max(2, Math.floor(max / 5));
      switch (tipo) {
        case 'juntar':
          a = R(min, max - 2); b = R(1, Math.min(max - a, max > 20 ? 40 : 9)); res = a + b; signo = '+';
          txt = N[0] + ' tiene ' + a + ' ' + c.p + '. ' + N[1] + ' le da ' + b + ' más. ¿' + Cuantos(c) + ' ' + c.p + ' tiene ahora ' + N[0] + '?';
          esc = nivel === 1 ? function () { return dibujo(a, b, c.e, '+'); } : barras ? function () { return MM.mat.modeloBarras([{ etiqueta: N[0], partes: [{ v: a, texto: a }, { v: b, texto: b, color: '#c8e6c9' }] }], { total: { texto: '?' } }); } : null;
          break;
        case 'quitar':
          a = R(min + 2, max); b = R(1, a - 1); res = a - b; signo = '−';
          txt = N[0] + ' tenía ' + a + ' ' + c.p + ' y regala ' + b + ' a ' + N[1] + '. ¿' + Cuantos(c) + ' ' + c.p + ' le quedan?';
          esc = nivel === 1 ? function () { return dibujo(a, b, c.e, '−'); } : barras ? function () { return MM.mat.modeloBarras([{ etiqueta: N[0], partes: [{ v: a - b, texto: '?' }, { v: b, texto: b, color: '#ffcdd2', punteado: true }] }], { total: { texto: String(a) } }); } : null;
          break;
        case 'comparar':
          b = R(min, max - 3); a = R(b + 1, max); res = a - b; signo = '−';
          txt = N[0] + ' tiene ' + a + ' ' + c.p + ' y ' + N[1] + ' tiene ' + b + '. ¿' + Cuantos(c) + ' ' + c.p + ' más tiene ' + N[0] + '?';
          esc = barras ? function () { return MM.mat.modeloBarras([{ etiqueta: N[0], partes: [{ v: a, texto: a }] }, { etiqueta: N[1], partes: [{ v: b, texto: b, color: '#fff9c4' }, { v: a - b, texto: '?', color: '#fff', punteado: true }] }]); } : null;
          break;
        case 'masQue':
          a = R(min, max - 3); b = R(1, Math.min(max - a, 20)); res = a + b; signo = '+';
          txt = N[0] + ' tiene ' + a + ' ' + c.p + '. ' + N[1] + ' tiene ' + b + ' más que ' + N[0] + '. ¿' + Cuantos(c) + ' ' + c.p + ' tiene ' + N[1] + '?';
          esc = barras ? function () { return MM.mat.modeloBarras([{ etiqueta: N[0], partes: [{ v: a, texto: a }] }, { etiqueta: N[1], partes: [{ v: a, texto: a, color: '#fff9c4' }, { v: b, texto: b, color: '#c8e6c9' }] }], { total: { texto: '?', v: a + b } }); } : null;
          break;
        case 'grupos':
          g = R(2, 6); k = R(2, 9); res = g * k; signo = '×';
          txt = 'Hay ' + g + ' cajas y en cada caja hay ' + k + ' ' + c.p + '. ¿' + Cuantos(c) + ' ' + c.p + ' hay en total?';
          esc = barras ? function () { var p = []; for (var i = 0; i < g; i++) p.push({ v: k, texto: k, color: i % 2 ? '#bbdefb' : '#e3f2fd' }); return MM.mat.modeloBarras([{ etiqueta: 'Cajas', partes: p }], { total: { texto: '?' } }); } : null;
          break;
        case 'reparto':
          k = R(2, 6); g = R(2, 8); a = k * g; res = g; signo = '÷';
          txt = N[0] + ' reparte ' + a + ' ' + c.p + ' entre ' + k + ' amigos, a partes iguales. ¿' + Cuantos(c) + ' recibe cada uno?';
          esc = barras ? function () { var p = []; for (var i = 0; i < k; i++) p.push({ v: 1, texto: '?', color: i % 2 ? '#ffe0b2' : '#fff3e0' }); return MM.mat.modeloBarras([{ etiqueta: 'Amigos', partes: p }], { total: { texto: String(a) } }); } : null;
          break;
        case 'dosPasos': {
          a = R(min, Math.floor(max * 0.6)); b = R(2, Math.floor(max * 0.3)); var q = R(1, a + b - 1);
          var t = a + b;
          return {
            enunciado: N[0] + ' tiene ' + a + ' ' + c.p + '. Compra ' + b + ' más y después regala ' + q + ' a ' + N[1] + '. ¿' + Cuantos(c) + ' ' + c.p + ' tiene ahora?',
            escena: barras ? A.escena(function () { return MM.mat.modeloBarras([{ etiqueta: 'Tenía', partes: [{ v: a, texto: a }, { v: b, texto: '+' + b, color: '#c8e6c9' }] }, { etiqueta: 'Al final', partes: [{ v: t - q, texto: '?' }, { v: q, texto: '−' + q, color: '#ffcdd2', punteado: true }] }]); }) : null,
            respuesta: { tipo: 'numeros', plantilla: ['Paso 1: ', a, ' + ', b, ' = ', { h: 0 }, { br: 1 }, 'Paso 2: lo que tiene − ', q, ' = ', { h: 1 }], valores: [t, t - q], cifras: [String(t).length, String(t).length] },
            explicacion: 'Primero junta: ' + a + ' + ' + b + ' = ' + t + '. Después quita: ' + t + ' − ' + q + ' = ' + (t - q) + '.'
          };
        }
        default: { // dosPasosX
          g = R(3, 9); k = R(6, 25); var reg = R(2, g * k - 1);
          return {
            enunciado: N[0] + ' compra ' + g + ' paquetes de ' + k + ' ' + c.p + ' y regala ' + reg + '. ¿' + Cuantos(c) + ' ' + c.p + ' le quedan?',
            respuesta: { tipo: 'numeros', plantilla: ['Paso 1: ', g, ' × ', k, ' = ', { h: 0 }, { br: 1 }, 'Paso 2: lo que tiene − ', reg, ' = ', { h: 1 }], valores: [g * k, g * k - reg], cifras: [3, 3] },
            explicacion: g + ' × ' + k + ' = ' + g * k + '; ' + g * k + ' − ' + reg + ' = ' + (g * k - reg) + '.'
          };
        }
      }
      var nombreOp = { '+': 'Suma', '−': 'Resta', '×': 'Multiplicación', '÷': 'División' }[signo];
      var cuenta = tipo === 'grupos' ? g + ' × ' + k : tipo === 'reparto' ? a + ' ÷ ' + k : signo === '+' ? a + ' + ' + b : a + ' − ' + b;
      return {
        enunciado: txt,
        escena: esc ? A.escena(esc) : null,
        respuesta: respuestaGuiada(signo, res, c.p, L.ops, nombreOp + ': ' + cuenta + ' = ' + res),
        explicacion: nombreOp + ': ' + cuenta + ' = ' + res + ' ' + c.p + '.'
      };
    }
  });
})(window.MM);
