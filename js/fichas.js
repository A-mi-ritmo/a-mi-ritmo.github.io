/* Generador de fichas imprimibles: usa los mismos generadores de actividades que la app. */
(function (MM) {
  'use strict';
  var el = MM.el;
  var sel = {}; // habId -> {nivel, cantidad}

  var selAlumno = MM.qs('#sel-alumno'), selMateria = MM.qs('#sel-materia');
  MM.perfiles.lista().forEach(function (p) { selAlumno.appendChild(el('option', { value: p.id, text: p.avatar + ' ' + p.nombre + ' (' + p.curso + 'º)' })); });
  if (MM.param('alumno')) selAlumno.value = MM.param('alumno');
  if (MM.param('materia') && MM.MATERIAS[MM.param('materia')]) selMateria.value = MM.param('materia');
  function materia() { return selMateria.value; }
  function deMateria(id) { return MM.materiaDe(id) === materia(); }

  function valoresPorDefecto() {
    var p = selAlumno.value ? MM.perfiles.obtener(selAlumno.value) : null;
    MM.ORDEN_HABILIDADES.forEach(function (id) {
      if (p) {
        var st = MM.adapt.estado(p, id);
        sel[id] = { nivel: st.nivel, cantidad: deMateria(id) && st.activo !== false && p.config.bloques.indexOf(MM.HABILIDADES[id].bloque) >= 0 ? 1 : 0 };
      } else {
        sel[id] = { nivel: 1, cantidad: 0 };
      }
    });
    var porDefecto = materia() === 'lectura' ? ['lec-contar-silabas', 'lec-silaba-inicial', 'orto-c-qu', 'orto-r-rr'] : ['contar', 'series', 'sumas-restas', 'problemas'];
    if (!p) porDefecto.forEach(function (id) { if (sel[id]) sel[id].cantidad = 2; });
    MM.qs('#titulo').value = 'Ficha de ' + (materia() === 'lectura' ? 'lectura' : 'matemáticas') + (p ? ' · ' + p.nombre : '');
  }

  function pintarTabla() {
    var t = MM.qs('#tabla-sel');
    t.innerHTML = '';
    t.appendChild(el('tr', {}, ['Actividad', 'Nivel', 'Nº de ejercicios'].map(function (x) { return el('th', { text: x }); })));
    MM.bloquesDe(materia(), true).forEach(function (b) {
      t.appendChild(el('tr', { class: 'bloque-fila' }, [el('td', { colspan: 3, text: MM.BLOQUES[b].icono + ' ' + MM.BLOQUES[b].titulo })]));
      MM.habilidadesDeBloque(b).forEach(function (id) {
        var h = MM.HABILIDADES[id], s = sel[id];
        var nivel = el('select', { 'aria-label': 'Nivel de ' + h.titulo, onchange: function () { s.nivel = +this.value; } });
        h.niveles.forEach(function (n, i) { nivel.appendChild(el('option', { value: i + 1, selected: s.nivel === i + 1, text: (i + 1) + '. ' + n.desc })); });
        var cant = el('select', { 'aria-label': 'Ejercicios de ' + h.titulo, onchange: function () { s.cantidad = +this.value; } });
        [0, 1, 2, 3, 4, 6, 8].forEach(function (n) { cant.appendChild(el('option', { value: n, selected: s.cantidad === n, text: n })); });
        t.appendChild(el('tr', {}, [el('td', { text: h.titulo }), el('td', {}, [nivel]), el('td', {}, [cant])]));
      });
    });
  }

  function pintarAtajos() {
    var c = MM.qs('#atajos-bloque');
    c.innerHTML = '';
    MM.bloquesDe(materia(), true).forEach(function (b) {
      c.appendChild(el('button', { class: 'btn btn-peq btn-borde', type: 'button', text: '+ ' + MM.BLOQUES[b].icono + ' ' + MM.BLOQUES[b].titulo, onclick: function () {
        MM.habilidadesDeBloque(b).forEach(function (id) { if (!sel[id].cantidad) sel[id].cantidad = 2; });
        pintarTabla();
      } }));
    });
  }

  function generar() {
    var hojas = MM.qs('#hojas');
    hojas.innerHTML = '';
    hojas.classList.toggle('extra-grande', MM.qs('#chk-voz-txt').checked);
    var items = [];
    MM.ORDEN_HABILIDADES.forEach(function (id) {
      var s = sel[id], h = MM.HABILIDADES[id];
      if (!deMateria(id)) return;
      for (var i = 0; i < s.cantidad; i++) {
        try { var it = h.generar.call(h, s.nivel, { apoyo: false }); it.hab = id; items.push(it); }
        catch (e) { console.error(id, e); }
      }
    });
    if (!items.length) { hojas.appendChild(el('p', { class: 'ayuda no-print', style: { textAlign: 'center' }, text: 'Elige al menos un ejercicio.' })); return; }

    var hoja = el('section', { class: 'hoja' }, [
      el('header', { class: 'hoja-cabecera' }, [
        el('h1', { text: MM.qs('#titulo').value }),
        el('div', { class: 'hoja-datos' }, [el('span', { text: 'Nombre: ______________________' }), el('span', { text: 'Fecha: ____________' })])
      ])
    ]);
    hojas.appendChild(hoja);
    items.forEach(function (it, i) {
      var ej = el('article', { class: 'ejercicio' }, [el('div', { class: 'ej-num', text: i + 1 }), el('p', { class: 'ej-enunciado', text: it.enunciado })]);
      if (it.escena) { var esc = el('div', { class: 'escena' }); it.escena(esc, 'print'); if (esc.childNodes.length) ej.appendChild(esc); }
      var r = el('div', { class: 'respuesta' });
      MM.resp.montar(it, r, 'print');
      ej.appendChild(r);
      hoja.appendChild(ej);
    });
    if (MM.qs('#chk-soluciones').checked) {
      var sol = el('section', { class: 'hoja hoja-soluciones' }, [el('h2', { text: 'Soluciones · ' + MM.qs('#titulo').value })]);
      var ol = el('ol');
      items.forEach(function (it) { ol.appendChild(el('li', { text: MM.resp.texto(it) || '—' })); });
      sol.appendChild(ol);
      hojas.appendChild(sol);
    }
  }

  selAlumno.addEventListener('change', function () { valoresPorDefecto(); pintarTabla(); generar(); });
  selMateria.addEventListener('change', function () { valoresPorDefecto(); pintarAtajos(); pintarTabla(); generar(); });
  MM.qs('#btn-generar').addEventListener('click', generar);
  MM.qs('#btn-imprimir').addEventListener('click', function () { window.print(); });
  MM.qs('#btn-ninguna').addEventListener('click', function () { Object.keys(sel).forEach(function (k) { sel[k].cantidad = 0; }); pintarTabla(); });

  valoresPorDefecto();
  pintarAtajos();
  pintarTabla();
  generar();
})(window.MM);
