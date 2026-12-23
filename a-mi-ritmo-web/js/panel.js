/* Panel del docente: alumnado, niveles por habilidad y errores frecuentes. */
(function (MM) {
  'use strict';
  var el = MM.el;

  MM.qs('#logo').appendChild(MM.mascota('contento', 70));
  MM.AVATARES.forEach(function (a) { MM.qs('#sel-avatar').appendChild(el('option', { value: a, text: a })); });

  function pintarLista() {
    var cont = MM.qs('#lista-alumnos');
    cont.innerHTML = '';
    var lista = MM.perfiles.lista();
    if (!lista.length) {
      cont.appendChild(el('p', { class: 'ayuda', text: 'Todavía no hay alumnos. Crea el primero abajo.' }));
      return;
    }
    lista.forEach(function (p) {
      var practicar = el('div', { class: 'botones', hidden: true });
      Object.keys(MM.MATERIAS).forEach(function (m) {
        MM.bloquesDe(m, true).forEach(function (b) {
          practicar.appendChild(el('a', { class: 'btn btn-peq btn-borde', href: 'index.html?vista=sesion&alumno=' + p.id + '&materia=' + m + '&bloque=' + b, text: MM.BLOQUES[b].icono + ' ' + MM.BLOQUES[b].titulo }));
        });
      });
      var tema = p.config.temaLectura || 0;
      cont.appendChild(el('article', { class: 'alumno-tarjeta' }, [
        el('h2', {}, [el('span', { class: 'avatar', text: p.avatar }), p.nombre]),
        el('div', { class: 'datos', text: p.curso + 'º Primaria · ' + (p.sesiones || 0) + ' sesiones · ⭐ ' + (p.estrellas || 0) }),
        el('div', {}, [
          MM.necesitaApoyo(p, 'mates') ? el('span', { class: 'etiqueta-apoyo', text: '🤝 Apoyo en mates (discalculia)' }) : null,
          MM.necesitaApoyo(p, 'lectura') ? el('span', { class: 'etiqueta-apoyo lectura', text: '🤝 Apoyo en lectura (dislexia)' }) : null
        ]),
        el('div', { class: 'botones' }, [
          el('a', { class: 'btn btn-verde', href: 'index.html?vista=sesion&alumno=' + p.id + '&materia=mates', text: '▶ 🔢 Matemáticas' }),
          el('a', { class: 'btn btn-morado', href: 'index.html?vista=sesion&alumno=' + p.id + '&materia=lectura', text: '▶ 📚 Lengua' })
        ]),
        tema ? el('div', { class: 'datos', text: '📚 Lengua: desde el tema ' + tema + ' (' + (MM.TEMAS_LENGUA[p.curso] || [])[tema - 1] + ')' }) : null,
        p.config.temaMates ? el('div', { class: 'datos', text: '🔢 Mates: desde el tema ' + p.config.temaMates + ' (' + ((MM.TEMAS_MATES || {})[p.curso] || [])[p.config.temaMates - 1] + ')' }) : null,
        el('div', { class: 'botones' }, [
          el('button', { class: 'btn btn-borde btn-peq', type: 'button', text: '🎯 Practicar un bloque', onclick: function () { practicar.hidden = !practicar.hidden; } })
        ]),
        practicar,
        el('div', { class: 'botones' }, [
          el('button', { class: 'btn btn-borde btn-peq', type: 'button', text: '📊 Progreso y niveles', onclick: function () { pintarDetalle(p.id); } }),
          el('a', { class: 'btn btn-borde btn-peq', href: 'index.html?vista=fichas&alumno=' + p.id, text: '🖨 Fichas' }),
          el('button', { class: 'btn btn-peq btn-borrar', type: 'button', title: 'Borrar a ' + p.nombre, 'aria-label': 'Borrar a ' + p.nombre, text: '🗑', onclick: function () {
            if (!confirm('¿Borrar a ' + p.nombre + ' y todo su progreso? No se puede deshacer.')) return;
            MM.perfiles.borrar(p.id);
            var det = MM.qs('#detalle'); if (det) det.hidden = true;
            pintarLista();
          } })
        ])
      ]));
    });
  }

  function pintarDetalle(id) {
    var p = MM.perfiles.obtener(id);
    var caja = MM.qs('#detalle');
    caja.hidden = false; caja.innerHTML = '';
    if (!p) { caja.hidden = true; return; }
    function guardar() { MM.perfiles.guardar(p); }

    caja.appendChild(el('h2', { text: '📊 ' + p.avatar + ' ' + p.nombre + ' · progreso y niveles' }));

    // Configuración
    var minutos = el('select', { onchange: function () { p.config.minutos = +this.value; guardar(); } });
    [5, 8, 10, 12, 15, 20].forEach(function (m) { minutos.appendChild(el('option', { value: m, text: m + ' min', selected: p.config.minutos === m })); });
    // «¿Por dónde va la clase?»: un desplegable por materia con los temas del libro de su curso.
    function selectorTema(clave, temas) {
      var s = el('select', { onchange: function () { p.config[clave] = +this.value; guardar(); pintarLista(); } });
      s._pintar = function () {
        s.innerHTML = '';
        s.appendChild(el('option', { value: 0, text: 'Desde el principio (todo por niveles)', selected: !p.config[clave] }));
        (temas[p.curso] || []).forEach(function (t, i) {
          s.appendChild(el('option', { value: i + 1, text: 'Desde el tema ' + (i + 1) + ': ' + t, selected: p.config[clave] === i + 1 }));
        });
      };
      s._pintar();
      return s;
    }
    var tema = selectorTema('temaLectura', MM.TEMAS_LENGUA), temaMat = selectorTema('temaMates', MM.TEMAS_MATES || {});
    function pintaTemas() { tema._pintar(); temaMat._pintar(); }
    var curso = el('select', { onchange: function () { p.curso = +this.value; p.config.temaLectura = 0; p.config.temaMates = 0; guardar(); pintaTemas(); pintarLista(); } });
    for (var c = 1; c <= 6; c++) curso.appendChild(el('option', { value: c, text: c + 'º', selected: p.curso === c }));
    pintaTemas();
    function casillasBloques(materia) {
      var span = el('span', { class: 'modos' });
      MM.bloquesDe(materia, true).forEach(function (b) {
        span.appendChild(el('label', {}, [el('input', { type: 'checkbox', checked: p.config.bloques.indexOf(b) >= 0, onchange: function () {
          if (this.checked) p.config.bloques.push(b); else p.config.bloques = p.config.bloques.filter(function (x) { return x !== b; });
          guardar();
        } }), ' ' + MM.BLOQUES[b].icono + ' ' + MM.BLOQUES[b].titulo]));
      });
      return span;
    }
    var apoyo = el('input', { type: 'checkbox', checked: MM.necesitaApoyo(p, 'mates'), onchange: function () {
      p.config.apoyo = this.checked; guardar(); pintarLista(); pintaRegla();
    } });
    var apoyoLec = el('input', { type: 'checkbox', checked: MM.necesitaApoyo(p, 'lectura'), onchange: function () {
      p.config.apoyoLectura = this.checked; guardar(); pintarLista(); pintaRegla();
    } });
    caja.appendChild(el('div', { class: 'formulario' }, [el('label', {}, ['Duración de la sesión', minutos]), el('label', {}, ['Curso', curso])]));
    caja.appendChild(el('h3', { class: 'titulo-materia', text: '🔢 Matemáticas' }));
    caja.appendChild(el('div', { class: 'formulario' }, [
      el('label', { class: 'casilla-apoyo' }, [apoyo, ' Necesita apoyo en matemáticas (discalculia)']),
      el('label', {}, ['¿Por dónde va la clase? (libro de Matemáticas)', temaMat]),
      el('label', {}, ['Bloques en la sesión', casillasBloques('mates')])]));
    caja.appendChild(el('h3', { class: 'titulo-materia', text: '📚 Lengua (lectura y escritura)' }));
    caja.appendChild(el('div', { class: 'formulario' }, [
      el('label', { class: 'casilla-apoyo' }, [apoyoLec, ' Necesita apoyo en lectura (dislexia)']),
      el('label', {}, ['¿Por dónde va la clase? (libro de Lengua)', tema]),
      el('label', {}, ['Bloques en la sesión', casillasBloques('lectura')])]));
    caja.appendChild(el('p', { class: 'ayuda', text: 'Con un tema elegido, la sesión saca lo de ese tema y lo de los temas anteriores, y da el doble de ejercicios del tema elegido. Lo que no depende del libro (sonidos y sílabas) sale siempre. La calculadora solo sale cuando la clase va por su tema (2º tema 10 y 3º tema 5).' }));

    // Tabla de habilidades
    var tabla = el('table', { class: 'tabla-progreso' });
    tabla.appendChild(el('tr', {}, ['Activa', 'Habilidad', 'Nivel actual', 'Aciertos', 'Errores frecuentes', 'Fijar nivel', ''].map(function (t) { return el('th', { text: t }); })));
    Object.keys(MM.BLOQUES).filter(function (b) { return MM.habilidadesDeBloque(b).length; }).forEach(function (b, i, todos) {
      var m = MM.BLOQUES[b].materia;
      if (!i || MM.BLOQUES[todos[i - 1]].materia !== m) tabla.appendChild(el('tr', { class: 'materia-fila' }, [el('td', { colspan: 7, text: MM.MATERIAS[m].icono + ' ' + MM.MATERIAS[m].titulo })]));
      tabla.appendChild(el('tr', { class: 'bloque-fila' }, [el('td', { colspan: 7, text: MM.BLOQUES[b].icono + ' ' + MM.BLOQUES[b].titulo })]));
      MM.habilidadesDeBloque(b).forEach(function (hid) {
        var h = MM.HABILIDADES[hid], st = MM.adapt.estado(p, hid);
        var desc = el('div', { class: 'ayuda' });
        var num = el('b');
        function pintaNivel() { num.textContent = st.nivel + '/' + h.niveles.length; desc.textContent = h.niveles[st.nivel - 1].desc + ' (≈ ' + (h.niveles[st.nivel - 1].curso ? h.niveles[st.nivel - 1].curso + 'º' : 'Infantil') + ')'; }
        pintaNivel();
        var pct = st.total ? Math.round(st.aciertos / st.total * 100) : 0;
        var errores = el('td');
        Object.keys(st.errores || {}).sort(function (a, b2) { return st.errores[b2] - st.errores[a]; }).slice(0, 3).forEach(function (k) {
          errores.appendChild(el('span', { class: 'etiqueta-error', title: MM.NOMBRE_ERROR[k] || k, text: (MM.NOMBRE_ERROR[k] || k) + ' ×' + st.errores[k] }));
        });
        tabla.appendChild(el('tr', {}, [
          el('td', {}, [el('input', { type: 'checkbox', checked: st.activo !== false, 'aria-label': 'Activar ' + h.titulo, onchange: function () { st.activo = this.checked; guardar(); } })]),
          el('td', { text: h.titulo }),
          el('td', {}, [el('span', { class: 'nivel-ctrl' }, [
            el('button', { type: 'button', text: '−', 'aria-label': 'Bajar nivel', onclick: function () { if (st.nivel > 1) { st.nivel--; st.aciertosSeguidos = 0; st.ultimos = []; guardar(); pintaNivel(); } } }),
            num,
            el('button', { type: 'button', text: '+', 'aria-label': 'Subir nivel', onclick: function () { if (st.nivel < h.niveles.length) { st.nivel++; st.aciertosSeguidos = 0; st.ultimos = []; guardar(); pintaNivel(); } } })
          ]), desc]),
          el('td', {}, st.total ? [el('span', { class: 'barra-mini' }, [el('span', { style: { width: pct + '%' } })]), ' ' + pct + '% de ' + st.total] : [el('span', { class: 'ayuda', text: 'sin datos' })]),
          errores,
          el('td', {}, [el('input', { type: 'checkbox', checked: !!st.fijado, title: 'Si está marcado, el nivel no sube ni baja solo', 'aria-label': 'Fijar nivel de ' + h.titulo, onchange: function () { st.fijado = this.checked; guardar(); } })]),
          el('td', {}, [el('a', { class: 'btn btn-peq btn-borde', href: 'index.html?vista=sesion&prueba=1&hab=' + hid + '&nivel=' + st.nivel, target: '_blank', text: 'Probar' })])
        ]));
      });
    });
    caja.appendChild(tabla);
    var regla = el('p', { class: 'ayuda' });
    function pintaRegla() {
      function texto(m) {
        var P = MM.paramDe(p, m);
        return MM.MATERIAS[m].titulo + ' (' + (MM.necesitaApoyo(p, m) ? 'con apoyo' : 'ritmo general') + '): ' +
          (P.fallosParaBajar === 1 ? 'un fallo baja' : P.fallosParaBajar + ' fallos seguidos bajan') + ' un nivel; ' +
          P.fallosParaApoyoExtra + ' fallos seguidos activan el apoyo máximo; ' +
          P.aciertosParaSubir + ' aciertos seguidos (o ' + P.aciertosEnVentana + ' de ' + P.ventana + ') suben un nivel. ';
      }
      regla.textContent = 'Regla adaptativa. ' + texto('mates') + texto('lectura') +
        'Si cambias una opción de apoyo, los niveles actuales se mantienen; usa «Reiniciar progreso» si quieres que vuelva a empezar desde el nivel que le corresponde. ' +
        '«Probar» abre ese nivel sin guardar nada.';
    }
    pintaRegla();
    caja.appendChild(regla);
    caja.appendChild(el('div', { class: 'modos' }, [
      el('button', { class: 'btn btn-peq btn-gris', type: 'button', text: '↺ Reiniciar progreso', onclick: function () {
        if (!confirm('¿Reiniciar todos los niveles y estadísticas de ' + p.nombre + '?')) return;
        p.habilidades = {}; p.historial = []; guardar(); pintarDetalle(id);
      } }),
      el('button', { class: 'btn btn-peq btn-rojo', type: 'button', text: '🗑 Borrar alumno', onclick: function () {
        if (!confirm('¿Borrar a ' + p.nombre + ' y todo su progreso? No se puede deshacer.')) return;
        MM.perfiles.borrar(id); caja.hidden = true; pintarLista();
      } }),
      el('button', { class: 'btn btn-peq btn-borde', type: 'button', text: 'Cerrar', onclick: function () { caja.hidden = true; } })
    ]));
    guardar();
    caja.scrollIntoView({ behavior: 'smooth' });
  }

  MM.qs('#form-nuevo').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    MM.perfiles.crear(f.nombre.value.trim(), +f.curso.value, f.avatar.value, f.apoyo.checked, f.apoyoLectura.checked);
    f.reset();
    pintarLista();
  });
  MM.qs('#btn-cerrar-docente').addEventListener('click', function () {
    try { sessionStorage.removeItem('mm_docente'); } catch (e) {}
    location.href = 'index.html';
  });
  MM.qs('#btn-exportar').addEventListener('click', MM.perfiles.exportar);
  MM.qs('#inp-importar').addEventListener('change', function () {
    var file = this.files[0]; if (!file) return;
    var r = new FileReader();
    r.onload = function () {
      try { var n = MM.perfiles.importar(r.result); alert('Importados ' + n + ' alumnos.'); pintarLista(); }
      catch (err) { alert('No se pudo importar: ' + err.message); }
    };
    r.readAsText(file);
  });

  pintarLista();
  if (MM.param('ver')) pintarDetalle(MM.param('ver'));
})(window.MM);
