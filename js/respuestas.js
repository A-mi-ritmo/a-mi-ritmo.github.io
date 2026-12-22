/* Formas de responder: casillas por cifra, opciones y respuestas a medida (arrastrar, pulsar...).
   item.respuesta:
     {tipo:'numeros', plantilla:[...], valores:[...], cifras:[...]}   plantilla: textos, {h:i} hueco, {fr:[a,b]} fracción, {br:1}
     {tipo:'opcion', opciones:[...], correcta:i}
     {tipo:'custom', montar(cont, modo) -> ctrl, correcto(valor) -> bool, texto: 'solución en texto'} */
(function (MM) {
  'use strict';
  MM.resp = { foco: null };

  function nCifras(v) { return String(Math.abs(v)).length; }

  /** Grupo de casillas por cifra (centenas|decenas|unidades) con colores. */
  function grupoCasillas(n, modo, etiquetas) {
    var g = MM.el('span', { class: 'hueco' + (etiquetas ? ' con-etiquetas' : '') });
    g._inputs = [];
    for (var i = 0; i < n; i++) {
      var lugar = MM.LUGARES[n - 1 - i];
      var caja = MM.el('span', { class: 'cifra-caja lugar-' + lugar });
      if (etiquetas) caja.appendChild(MM.el('span', { class: 'lugar-etiqueta', text: lugar }));
      if (modo === 'print') {
        caja.appendChild(MM.el('span', { class: 'cifra cifra-print' }));
      } else {
        var inp = MM.el('input', { class: 'cifra', type: 'text', inputmode: 'numeric', maxlength: 1, autocomplete: 'off', 'aria-label': 'cifra de las ' + (MM.NOMBRE_LUGAR[lugar] || lugar) });
        g._inputs.push(inp);
        caja.appendChild(inp);
      }
      g.appendChild(caja);
    }
    return g;
  }

  function enlazarNavegacion(inputs) {
    inputs.forEach(function (inp, i) {
      inp.addEventListener('focus', function () { MM.resp.foco = inp; inp.select(); });
      inp.addEventListener('input', function () {
        inp.value = inp.value.replace(/\D/g, '').slice(-1);
        if (inp.value && inputs[i + 1]) inputs[i + 1].focus();
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !inp.value && inputs[i - 1]) { inputs[i - 1].focus(); inputs[i - 1].value = ''; e.preventDefault(); }
        if (e.key === 'ArrowLeft' && inputs[i - 1]) inputs[i - 1].focus();
        if (e.key === 'ArrowRight' && inputs[i + 1]) inputs[i + 1].focus();
        if (e.key === 'Enter') { e.preventDefault(); var b = MM.qs('#btn-comprobar'); if (b && !b.hidden && !b.disabled) b.click(); }
      });
    });
  }

  function leerGrupo(g) {
    var s = g._inputs.map(function (i) { return i.value; }).join('');
    return s === '' ? null : parseInt(s, 10);
  }

  function montarNumeros(item, cont, modo) {
    var r = item.respuesta;
    var plantilla = r.plantilla || [{ h: 0 }];
    var grupos = [];
    var claseFila = 'plantilla' + (r.estilo ? ' ' + r.estilo : '');
    var fila = MM.el('div', { class: claseFila });
    cont.appendChild(fila);
    function token(t) {
      if (t && t.br) { fila = MM.el('div', { class: claseFila }); cont.appendChild(fila); return null; }
      if (t && t.h != null) {
        var v = r.valores[t.h];
        var n = (r.cifras && r.cifras[t.h]) || nCifras(v);
        var g = grupoCasillas(n, modo, r.etiquetas);
        grupos[t.h] = g;
        return g;
      }
      if (t && t.fr) {
        return MM.el('span', { class: 'fraccion-tpl' }, [
          MM.el('span', { class: 'num' }, [token(t.fr[0])]),
          MM.el('span', { class: 'den' }, [token(t.fr[1])])
        ]);
      }
      if (t && t.nodo) return t.nodo;
      return MM.el('span', { class: 'tpl-texto', text: String(t) });
    }
    plantilla.forEach(function (t) { var e = token(t); if (e) fila.appendChild(e); });
    if (modo === 'print') return null;
    var todos = [];
    grupos.forEach(function (g) { todos = todos.concat(g._inputs); });
    enlazarNavegacion(todos);
    return {
      inputs: todos,
      valor: function () { return grupos.map(leerGrupo); },
      completo: function () { return grupos.every(function (g) { return leerGrupo(g) != null; }); },
      enfocar: function () {
        // Se empieza por la cifra de las unidades si el hueco tiene varias casillas pero la respuesta tiene menos cifras.
        var g = grupos[0]; if (!g) return;
        var v = r.valores[0], n = g._inputs.length, k = n - nCifras(v);
        (g._inputs[k] || g._inputs[0]).focus();
      },
      mostrarSolucion: function () {
        grupos.forEach(function (g, i) {
          var dado = leerGrupo(g), ok = dado === r.valores[i];
          var s = String(r.valores[i]), n = g._inputs.length;
          while (s.length < n) s = ' ' + s;
          g._inputs.forEach(function (inp, k) { inp.value = s[k].trim(); inp.readOnly = true; });
          g.classList.add(ok ? 'bien' : 'corregido');
        });
      },
      marcarBien: function () { grupos.forEach(function (g) { g.classList.add('bien'); g._inputs.forEach(function (i) { i.readOnly = true; }); }); }
    };
  }

  function montarOpciones(item, cont, modo) {
    var r = item.respuesta, elegida = null, botones = [];
    var caja = MM.el('div', { class: 'opciones' + (r.grandes ? ' opciones-grandes' : '') + (r.columnas ? ' cols-' + r.columnas : '') });
    r.opciones.forEach(function (o, i) {
      var contenido = typeof o === 'object' && o.nodeType ? o : String(o);
      var b = MM.el(modo === 'print' ? 'div' : 'button', { class: 'opcion', type: 'button' }, [
        modo === 'print' ? MM.el('span', { class: 'circulo-print' }) : null, contenido]);
      if (modo !== 'print') {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          elegida = i;
          botones.forEach(function (x) { x.classList.toggle('sel', x === b); });
          if (r.leer !== false && typeof o !== 'object') MM.voz.decir(String(o));
        });
      }
      botones.push(b);
      caja.appendChild(b);
    });
    cont.appendChild(caja);
    if (modo === 'print') return null;
    return {
      valor: function () { return elegida; },
      completo: function () { return elegida != null; },
      enfocar: function () {},
      mostrarSolucion: function () {
        botones.forEach(function (b, i) {
          b.disabled = true;
          if (i === r.correcta) b.classList.add('bien');
          else if (i === elegida) b.classList.add('mal');
        });
      },
      marcarBien: function () { botones.forEach(function (b, i) { b.disabled = true; if (i === r.correcta) b.classList.add('bien'); }); }
    };
  }

  /** Monta la respuesta del item en `cont`. modo: 'app' | 'print'. */
  MM.resp.montar = function (item, cont, modo) {
    var t = item.respuesta.tipo;
    if (t === 'numeros') return montarNumeros(item, cont, modo);
    if (t === 'opcion') return montarOpciones(item, cont, modo);
    if (t === 'custom') return item.respuesta.montar(cont, modo);
    throw new Error('Tipo de respuesta desconocido: ' + t);
  };

  /** Devuelve {ok, tipoError}. */
  MM.resp.comprobar = function (item, valor) {
    var r = item.respuesta;
    if (r.tipo === 'numeros') {
      // r.validar permite varias respuestas válidas (p. ej. "un número entre 23 y 44").
      var ok = r.validar ? !!r.validar(valor) : r.valores.every(function (v, i) { return valor[i] === v; });
      if (ok && r.validar) return { ok: true, tipoError: null };
      var err = null;
      if (!ok) {
        for (var i = 0; i < r.valores.length; i++) if (valor[i] !== r.valores[i]) { err = MM.adapt.tipoError(r.valores[i], valor[i]); break; }
      }
      return { ok: ok, tipoError: ok ? null : (r.tipoError || err) };
    }
    if (r.tipo === 'opcion') {
      var bien = valor === r.correcta;
      if (bien) return { ok: true, tipoError: null };
      // Si las opciones son números, se clasifica el error (±1 al contar, inversión, ±10...).
      var esp = r.opciones[r.correcta], dado = r.opciones[valor];
      var tipoNum = typeof esp === 'number' && typeof dado === 'number' ? MM.adapt.tipoError(esp, dado) : null;
      return { ok: false, tipoError: r.tipoError || tipoNum || 'otro' };
    }
    var res = r.correcto(valor);
    if (typeof res === 'object') return res;
    return { ok: !!res, tipoError: res ? null : (r.tipoError || 'otro') };
  };

  /** Solución en texto para la hoja de soluciones de las fichas. */
  MM.resp.texto = function (item) {
    var r = item.respuesta;
    if (r.texto) return r.texto;
    if (r.tipo === 'numeros') return r.valores.join(' · ');
    if (r.tipo === 'opcion') {
      var o = r.opciones[r.correcta];
      return typeof o === 'object' ? 'opción ' + 'ABCDEFG'[r.correcta] : String(o);
    }
    return '';
  };

  /** Teclado numérico en pantalla: escribe en la última casilla con foco. */
  MM.resp.teclado = function () {
    var t = MM.el('div', { class: 'teclado', 'aria-label': 'Teclado numérico' });
    '1234567890'.split('').forEach(function (d) {
      t.appendChild(MM.el('button', { type: 'button', class: 'tecla', text: d, onmousedown: function (e) { e.preventDefault(); }, onclick: function () {
        var f = MM.resp.foco; if (!f || f.readOnly || !document.body.contains(f)) return;
        f.value = d; f.dispatchEvent(new Event('input'));
      } }));
    });
    t.appendChild(MM.el('button', { type: 'button', class: 'tecla tecla-borrar', 'aria-label': 'Borrar', text: '⌫', onmousedown: function (e) { e.preventDefault(); }, onclick: function () {
      var f = MM.resp.foco; if (!f || f.readOnly) return;
      if (f.value) f.value = '';
      else f.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace' }));
    } }));
    return t;
  };
})(window.MM);
