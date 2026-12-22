/* La calculadora (2º tema 10 y 3º tema 5). Por decisión del docente, SOLO sale cuando la clase va por esos temas
   («Desde el tema N» en el panel), o al probarla desde el panel. Ver soloEnTema en motor.js. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act;

  /** Calculadora sencilla en pantalla (opera de izquierda a derecha, como una calculadora básica). */
  function calculadora() {
    var pantalla = MM.el('div', { class: 'calc-pantalla', text: '0' }), actual = '0', acum = null, op = null, nuevo = true;
    function mostrar(t) { pantalla.textContent = String(t).replace('.', ','); }
    function aplicar() {
      var b = parseFloat(actual);
      if (op && acum != null) {
        acum = op === '+' ? acum + b : op === '−' ? acum - b : op === '×' ? acum * b : (b === 0 ? NaN : acum / b);
        acum = Math.round(acum * 1e6) / 1e6;
      } else acum = b;
    }
    function tecla(t) {
      if (/\d/.test(t)) { actual = nuevo || actual === '0' ? t : (actual.length < 10 ? actual + t : actual); nuevo = false; mostrar(actual); return; }
      if (t === 'C') { actual = '0'; acum = null; op = null; nuevo = true; mostrar('0'); return; }
      if (t === '=') { aplicar(); op = null; actual = String(acum); nuevo = true; mostrar(isNaN(acum) ? 'Error' : acum); return; }
      if (!nuevo || acum == null) aplicar();
      op = t; nuevo = true; mostrar(isNaN(acum) ? 'Error' : acum);
    }
    var teclas = MM.el('div', { class: 'calc-teclas' }, ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', 'C', '0', '=', '+'].map(function (t) {
      return MM.el('button', { type: 'button', class: 'calc-tecla' + (/\d/.test(t) ? '' : ' calc-op'), text: t, onclick: function () { tecla(t); } });
    }));
    return MM.el('div', { class: 'calculadora', role: 'group', 'aria-label': 'Calculadora' }, [pantalla, teclas]);
  }
  MM.mat.calculadora = calculadora;

  MM.registrar({
    id: 'calculadora', bloque: 'calculo', titulo: 'La calculadora',
    temas: [{ c: 2, t: 10 }, { c: 3, t: 5 }], soloEnTema: true,
    niveles: [
      { curso: 2, desc: 'Sumas y restas con la calculadora' },
      { curso: 3, desc: 'Multiplicaciones con la calculadora' },
      { curso: 3, desc: '¿Está bien la cuenta? Compruébalo' },
      { curso: 3, desc: 'Problemas de varias operaciones' }
    ],
    pista: function () { return 'Teclea el primer número, después el signo, después el segundo número y al final «=». Con «C» se borra todo.'; },
    generar: function (nivel) {
      var a, b, c, res, esc = A.escena(function (modo) { return modo === 'print' ? null : calculadora(); });
      if (nivel === 1) {
        a = R(120, 899); b = R(100, 699); var resta = Math.random() < 0.5 && a > b; res = resta ? a - b : a + b;
        return { enunciado: 'Usa la calculadora: ' + a + (resta ? ' − ' : ' + ') + b + ' = ?', escena: esc, respuesta: { tipo: 'numeros', valores: [res] }, explicacion: a + (resta ? ' − ' : ' + ') + b + ' = ' + res + '.' };
      }
      if (nivel === 2) { a = R(12, 99); b = R(11, 49); return { enunciado: 'Usa la calculadora: ' + a + ' × ' + b + ' = ?', escena: esc, respuesta: { tipo: 'numeros', valores: [a * b] }, explicacion: a + ' × ' + b + ' = ' + a * b + '.' }; }
      if (nivel === 3) {
        a = R(23, 99); b = R(3, 9); res = a * b; var bien = Math.random() < 0.5, mostrado = bien ? res : res + MM.pick([-10, 10, -1, 1, 9]);
        return { enunciado: 'Lucía dice que ' + a + ' × ' + b + ' = ' + mostrado + '. Compruébalo con la calculadora. ¿Tiene razón?', escena: esc,
          respuesta: { tipo: 'opcion', opciones: ['👍 Sí, está bien', '👎 No, está mal'], correcta: bien ? 0 : 1, leer: false }, explicacion: a + ' × ' + b + ' = ' + res + (bien ? ': está bien.' : ', no ' + mostrado + '.') };
      }
      a = R(3, 9); b = R(12, 25); c = R(10, 60); res = a * b + c;
      return { enunciado: 'Compramos ' + a + ' cajas de ' + b + ' lápices y además ' + c + ' lápices sueltos. ¿Cuántos lápices tenemos? Usa la calculadora.', escena: esc,
        respuesta: { tipo: 'numeros', valores: [res] }, explicacion: a + ' × ' + b + ' = ' + a * b + '; ' + a * b + ' + ' + c + ' = ' + res + ' lápices.' };
    }
  });
})(window.MM);
