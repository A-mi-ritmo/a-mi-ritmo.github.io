/* Motor de la sesión: elige la actividad, la muestra, corrige y adapta el nivel.
   URL: index.html?vista=sesion&alumno=ID&materia=mates|lectura  [&bloque=numeros] [&hab=series] [&nivel=3&prueba=1 → vista previa sin guardar] */
(function (MM) {
  'use strict';

  /* URL: … [&materia=mates|lectura] (por defecto, mates) */
  var POR_BLOQUE = 4, MAX_BLOQUE = 6;
  var S = {};   // estado de la sesión

  function habilitada(perfil, id) {
    var st = MM.adapt.estado(perfil, id);
    return st.activo !== false;
  }

  function listaHabilidades() {
    var hab = MM.param('hab'), bloque = MM.param('bloque');
    if (hab && MM.HABILIDADES[hab]) return [hab];
    var curso = S.perfil.curso || 1;
    var tema = S.prueba ? 0 : (S.materia === 'lectura' ? S.perfil.config.temaLectura : S.perfil.config.temaMates) || 0;
    var lista = MM.ORDEN_HABILIDADES.filter(function (id) {
      var h = MM.HABILIDADES[id];
      if (MM.BLOQUES[h.bloque].materia !== S.materia) return false;
      // Algunas actividades (la calculadora) solo salen cuando la clase va justo por su tema.
      if (h.soloEnTema && !(tema && MM.habDelTema(h, curso, tema))) return false;
      if (tema && MM.habEnTema && !MM.habEnTema(h, curso, tema)) return false;
      if (bloque) return h.bloque === bloque && habilitada(S.perfil, id);
      return S.perfil.config.bloques.indexOf(h.bloque) >= 0 && habilitada(S.perfil, id);
    });
    // Las habilidades del tema por el que va la clase salen el doble de veces.
    if (tema) lista = lista.concat(lista.filter(function (id) { return MM.habDelTema(MM.HABILIDADES[id], curso, tema); }));
    return lista;
  }

  function siguienteHabilidad() {
    if (S.bloque && S.bloque.restantes > 0) return S.bloque.hab;
    if (!S.cola.length) S.cola = MM.shuffle(S.habs);
    var h = S.cola.shift();
    if (S.habs.length > 1 && S.bloque && h === S.bloque.hab && S.cola.length) { S.cola.push(h); h = S.cola.shift(); }
    S.bloque = { hab: h, restantes: POR_BLOQUE, extra: 0 };
    return h;
  }

  function generar() {
    for (var intento = 0; intento < 5; intento++) {
      var id = siguienteHabilidad(), hab = MM.HABILIDADES[id];
      var st = MM.adapt.estado(S.perfil, id);
      var nivel = S.prueba && MM.param('nivel') ? Math.min(+MM.param('nivel'), hab.niveles.length) : st.nivel;
      try {
        var item = hab.generar.call(hab, nivel, { apoyo: !!st.apoyoExtra || MM.param('apoyo') === '1' });
        item.hab = id; item.nivel = nivel;
        return item;
      } catch (e) {
        console.error('Error generando', id, nivel, e);
        S.bloque.restantes = 0;
      }
    }
    throw new Error('No se pudo generar ninguna actividad.');
  }

  // ---------- Pintar ----------
  function pintarCabecera() {
    MM.qs('#alumno-nombre').textContent = S.perfil.avatar + ' ' + S.perfil.nombre;
    MM.qs('#estrellas').textContent = S.estrellas;
    var b = MM.qs('#btn-voz');
    b.textContent = MM.voz.activa() ? '🔊' : '🔈';
    b.setAttribute('aria-label', MM.voz.activa() ? 'Desactivar la voz' : 'Activar la voz');
  }

  function actualizarTiempo() {
    if (!S.duracion) return;
    var frac = Math.min(1, (Date.now() - S.inicio) / S.duracion);
    MM.qs('#barra-tiempo span').style.width = (frac * 100) + '%';
  }

  function mostrarItem() {
    S.item = generar();
    S.respondido = false;
    var hab = MM.HABILIDADES[S.item.hab];
    var zona = MM.qs('#zona');
    zona.innerHTML = '';
    MM.qs('#feedback').hidden = true;
    MM.qs('#feedback').innerHTML = '';
    var btn = MM.qs('#btn-comprobar');
    btn.hidden = false; btn.disabled = false;
    MM.qs('#btn-siguiente').hidden = true;

    var bloque = MM.BLOQUES[hab.bloque];
    MM.qs('#etiqueta-hab').textContent = bloque.icono + ' ' + hab.titulo + ' · nivel ' + S.item.nivel;
    MM.qs('#etiqueta-hab').style.color = bloque.color;

    var leer = S.item.leer || S.item.enunciado;
    var pista = S.item.pista || (hab.pista ? hab.pista(S.item.nivel, S.item) : null);
    var burbuja = null;
    zona.appendChild(MM.el('div', { class: 'enunciado' }, [
      MM.act.botonAudio(leer, 'grande'),
      MM.el('p', { text: S.item.enunciado }),
      pista ? MM.el('button', { type: 'button', class: 'btn-pista', title: 'Ver una pista', 'aria-label': 'Ver una pista', text: '💡', onclick: function () {
        if (burbuja) { burbuja.remove(); burbuja = null; return; }
        burbuja = MM.el('div', { class: 'burbuja-pista', role: 'note' }, [MM.el('strong', { text: '💡 Pista: ' }), pista]);
        this.parentNode.after(burbuja);
        MM.voz.decir('Pista: ' + pista, true);
        S.pistasUsadas = (S.pistasUsadas || 0) + 1;
      } }) : null
    ]));
    if (S.item.escena) {
      var esc = MM.el('div', { class: 'escena' });
      S.item.escena(esc, 'app');
      if (esc.childNodes.length) zona.appendChild(esc);
    }
    var rc = MM.el('div', { class: 'respuesta' });
    zona.appendChild(rc);
    S.ctrl = MM.resp.montar(S.item, rc, 'app');
    S.ctrl.alCompletar = function () { if (!S.respondido) comprobar(true); };
    var teclado = MM.qs('#teclado');
    teclado.hidden = !(S.ctrl.inputs && S.ctrl.inputs.length);
    if (S.ctrl.enfocar) S.ctrl.enfocar();
    else if (S.ctrl.inputs && S.ctrl.inputs[0]) S.ctrl.inputs[0].focus();
    MM.voz.decir(leer);
  }

  function modal(texto, botones) {
    var fondo = MM.el('div', { class: 'modal-fondo' });
    var caja = MM.el('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' }, [MM.mascota('normal', 70), MM.el('p', { text: texto })]);
    var fila = MM.el('div', { class: 'modal-botones' });
    botones.forEach(function (b) {
      fila.appendChild(MM.el('button', { type: 'button', class: 'btn ' + (b.clase || ''), text: b.texto, onclick: function () { fondo.remove(); if (b.accion) b.accion(); } }));
    });
    caja.appendChild(fila); fondo.appendChild(caja);
    document.body.appendChild(fondo);
    fila.firstChild.focus();
    MM.voz.decir(texto);
  }

  function comprobar(forzar) {
    if (S.respondido) return;
    if (!forzar && !S.ctrl.completo()) {
      var msg = S.ctrl.mensajeIncompleto ? S.ctrl.mensajeIncompleto() : 'Te falta alguna respuesta por dar.';
      modal(msg, [{ texto: '↩ Volver', clase: 'btn-verde' }, { texto: 'Enviarlo así', clase: 'btn-gris', accion: function () { comprobar(true); } }]);
      return;
    }
    S.respondido = true;
    var res = MM.resp.comprobar(S.item, S.ctrl.valor());
    var cambio = null;
    if (!S.prueba) {
      cambio = MM.adapt.registrar(S.perfil, S.item.hab, res.ok, res.tipoError).cambio;
    }
    S.total++;
    var fb = MM.qs('#feedback');
    fb.innerHTML = '';
    fb.className = 'feedback ' + (res.ok ? 'ok' : 'fallo');
    MM.qs('#btn-comprobar').hidden = true;
    MM.qs('#teclado').hidden = true;
    var texto;
    if (res.ok) {
      S.aciertos++; S.estrellas++; S.perfil.estrellas = (S.perfil.estrellas || 0) + 1;
      S.ctrl.marcarBien();
      texto = MM.pick(MM.ESTIMULOS_OK);
      fb.appendChild(MM.el('div', { class: 'estrella-anim', text: '⭐' }));
      fb.appendChild(MM.mascota('contento', 70));
      fb.appendChild(MM.el('div', { class: 'fb-texto' }, [MM.el('strong', { text: texto }), cambio === 'sube' ? MM.el('p', { text: '🚀 ¡Subes de nivel!' }) : null]));
      S.bloque.restantes--;
    } else {
      S.ctrl.mostrarSolucion();
      texto = MM.pick(MM.ESTIMULOS_FALLO);
      fb.appendChild(MM.mascota('normal', 70));
      fb.appendChild(MM.el('div', { class: 'fb-texto' }, [MM.el('strong', { text: texto }),
        S.item.explicacion ? MM.el('p', { text: S.item.explicacion }) : null,
        cambio === 'baja' ? MM.el('p', { class: 'suave', text: 'Ahora practicamos uno un poco más fácil.' }) : null]));
      // Refuerzo: el bloque se alarga para repetir la misma habilidad con un ejercicio más sencillo.
      if (S.bloque.extra < MAX_BLOQUE - POR_BLOQUE) { S.bloque.extra++; } else { S.bloque.restantes--; }
    }
    // Algunas escenas cambian al corregir (p. ej. se destapa el «?» de los cuentos animados).
    if (S.item.alCorregir) S.item.alCorregir(res.ok);
    // Dibujo que ayuda a entender la solución (se muestra siempre tras responder, como refuerzo).
    if (S.item.dibujoSolucion) {
      var dib = MM.el('div', { class: 'dibujo-solucion' });
      S.item.dibujoSolucion(dib);
      fb.appendChild(dib);
    }
    fb.hidden = false;
    MM.voz.decir(texto + (res.ok ? '' : ' ' + (S.item.explicacion || '')));
    pintarCabecera();
    if (!S.prueba) MM.perfiles.guardar(S.perfil);
    var sig = MM.qs('#btn-siguiente');
    sig.hidden = false;
    S.momentoRespuesta = Date.now();
    setTimeout(function () { sig.focus(); }, 400);
    fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function siguiente() {
    // Evita saltarse la corrección por una doble pulsación.
    if (Date.now() - (S.momentoRespuesta || 0) < 600) return;
    MM.voz.callar();
    if (S.duracion && Date.now() - S.inicio >= S.duracion) return terminar();
    mostrarItem();
  }

  function terminar() {
    clearInterval(S.reloj);
    if (!S.prueba) { S.perfil.sesiones = (S.perfil.sesiones || 0) + 1; MM.perfiles.guardar(S.perfil); }
    var zona = MM.qs('#zona');
    zona.innerHTML = '';
    MM.qs('#feedback').hidden = true;
    MM.qs('#btn-comprobar').hidden = true;
    MM.qs('#btn-siguiente').hidden = true;
    MM.qs('#teclado').hidden = true;
    MM.qs('#etiqueta-hab').textContent = '';
    var msg = '¡Has terminado la sesión de hoy!';
    zona.appendChild(MM.el('div', { class: 'final' }, [
      MM.mascota('contento', 130),
      MM.el('h2', { text: msg }),
      MM.el('p', { class: 'final-estrellas', text: '⭐ ' + S.estrellas + ' estrellas' }),
      MM.el('p', { text: 'Has hecho ' + S.total + ' ejercicios. ¡Muy buen trabajo!' }),
      MM.el('a', { class: 'btn btn-verde', href: S.prueba ? 'index.html?vista=panel' : 'index.html?vista=alumnos&materia=' + S.materia, text: S.prueba ? '⚙ Volver a la zona del docente' : '🏠 Volver' })
    ]));
    MM.voz.decir(msg + ' Has conseguido ' + S.estrellas + ' estrellas.');
  }

  // ---------- Herramientas siempre disponibles: ábaco y cuaderno ----------
  function cuaderno() {
    var W = 640, H = 300;
    var canvas = MM.el('canvas', { width: W, height: H, class: 'cuaderno-lienzo', 'aria-label': 'Cuaderno para hacer cuentas' });
    var ctx = canvas.getContext('2d'), dibujando = false, ult = null;
    function fondo() {
      ctx.fillStyle = '#fffef6'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#dbe6f3'; ctx.lineWidth = 1;
      for (var x = 0; x < W; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (var y = 0; y < H; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    }
    function pos(e) { var r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
    canvas.addEventListener('pointerdown', function (e) { dibujando = true; ult = pos(e); canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', function (e) {
      if (!dibujando) return;
      var p = pos(e);
      ctx.strokeStyle = '#1f2a37'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(ult.x, ult.y); ctx.lineTo(p.x, p.y); ctx.stroke(); ult = p;
    });
    canvas.addEventListener('pointerup', function () { dibujando = false; });
    fondo();
    return MM.el('div', { class: 'cuaderno' }, [canvas, MM.el('button', { type: 'button', class: 'btn btn-peq btn-gris', text: '🧽 Borrar todo', onclick: fondo })]);
  }

  function montarHerramientas() {
    var panel = MM.qs('#panel-herramienta');
    var abierta = null;
    function abrir(tipo) {
      if (abierta === tipo) { panel.hidden = true; abierta = null; return; }
      abierta = tipo;
      panel.innerHTML = '';
      panel.appendChild(MM.el('div', { class: 'panel-herr-cab' }, [
        MM.el('strong', { text: tipo === 'abaco' ? '🧮 Ábaco: toca las bolas para moverlas' : '📝 Cuaderno: haz aquí tus cuentas' }),
        MM.el('button', { type: 'button', class: 'btn-icono', 'aria-label': 'Cerrar', text: '✖', onclick: function () { panel.hidden = true; abierta = null; } })
      ]));
      panel.appendChild(tipo === 'abaco' ? MM.mat.abacoInteractivo() : cuaderno());
      panel.hidden = false;
    }
    MM.qs('#btn-abaco').addEventListener('click', function () { abrir('abaco'); });
    MM.qs('#btn-cuaderno').addEventListener('click', function () { abrir('cuaderno'); });
  }

  MM.iniciarSesion = function () {
    var id = MM.param('alumno');
    S.prueba = MM.param('prueba') === '1';
    S.perfil = id ? MM.perfiles.obtener(id) : null;
    if (!S.perfil && S.prueba) S.perfil = { id: 'prueba', nombre: 'Vista previa', avatar: '👀', curso: 6, config: { minutos: 0, bloques: Object.keys(MM.BLOQUES) }, habilidades: {}, historial: [] };
    if (!S.perfil) {
      // No se vuelve a la portada sin avisar: se explica qué pasa (ayuda a encontrar el problema).
      var guardados = [];
      try { guardados = MM.perfiles.lista(); } catch (e) { guardados = null; }
      MM.qs('#btn-comprobar').hidden = true;
      MM.qs('#zona').appendChild(MM.el('div', { class: 'final' }, [
        MM.mascota('normal', 110),
        MM.el('p', { class: 'aviso-vacio', text: id
          ? 'No encuentro a este alumno en este navegador (código «' + id + '»). Alumnos guardados aquí: ' +
            (guardados === null ? 'no se pueden leer' : guardados.length ? guardados.map(function (p) { return p.nombre + ' («' + p.id + '»)'; }).join(', ') : 'ninguno') + '.'
          : 'Falta elegir un alumno.' }),
        MM.el('p', { class: 'ayuda', text: 'Dirección de esta página: ' + location.href }),
        MM.el('a', { class: 'btn btn-borde', href: 'index.html', text: '🏠 Volver al inicio' })
      ]));
      return;
    }
    // Materia: la de la URL, o la de la habilidad o bloque pedidos; por defecto, matemáticas.
    S.materia = MM.param('materia') ||
      (MM.param('hab') && MM.HABILIDADES[MM.param('hab')] ? MM.materiaDe(MM.param('hab')) : null) ||
      (MM.param('bloque') && MM.BLOQUES[MM.param('bloque')] ? MM.BLOQUES[MM.param('bloque')].materia : null) || 'mates';
    if (!MM.MATERIAS[S.materia]) S.materia = 'mates';
    document.body.classList.add('materia-' + S.materia);
    document.title = 'Sesión de ' + MM.MATERIAS[S.materia].titulo.toLowerCase() + ' · A mi ritmo';
    // El ábaco y el cuaderno de cuentas son solo de matemáticas.
    MM.qs('#btn-abaco').hidden = S.materia !== 'mates';
    MM.qs('#btn-cuaderno').hidden = S.materia !== 'mates';
    S.habs = listaHabilidades();
    if (!S.habs.length) {
      var hayDeMateria = MM.ORDEN_HABILIDADES.some(function (hid) { return MM.materiaDe(hid) === S.materia; });
      var aviso = S.materia === 'lectura'
        ? 'Todavía no hay actividades de lectura para ' + S.perfil.curso + 'º. Por ahora la app tiene Sonidos y sílabas y las reglas c/qu y r/rr, que son de 1º a 5º; el resto de contenidos se está preparando. Si quieres que ' + S.perfil.nombre + ' las practique igualmente, actívalas en «📊 Progreso y niveles».'
        : 'No hay actividades activadas para este alumno. Actívalas en «📊 Progreso y niveles».';
      if (!hayDeMateria) aviso = 'Todavía no hay actividades de esta materia.';
      MM.qs('#zona').appendChild(MM.el('div', { class: 'final' }, [
        MM.mascota('normal', 110),
        MM.el('p', { class: 'aviso-vacio', text: aviso }),
        MM.el('div', { class: 'modos' }, [
          MM.el('a', { class: 'btn btn-verde', href: 'index.html?vista=panel&ver=' + S.perfil.id, text: '📊 Ir a Progreso y niveles' }),
          MM.el('a', { class: 'btn btn-borde', href: 'index.html', text: '🏠 Volver al inicio' })
        ])
      ]));
      MM.qs('#btn-comprobar').hidden = true;
      pintarCabecera();
      MM.voz.decir(aviso);
      return;
    }
    S.cola = []; S.bloque = null; S.estrellas = 0; S.total = 0; S.aciertos = 0;
    S.inicio = Date.now();
    var min = MM.param('min') ? +MM.param('min') : S.perfil.config.minutos;
    S.duracion = S.prueba ? 0 : (min || 0) * 60000;
    MM.qs('#barra-tiempo').hidden = !S.duracion;
    S.reloj = setInterval(actualizarTiempo, 1000);

    MM.qs('#btn-comprobar').addEventListener('click', function () { comprobar(false); });
    MM.qs('#btn-siguiente').addEventListener('click', siguiente);
    MM.qs('#btn-voz').addEventListener('click', function () { MM.voz.alternar(); pintarCabecera(); });
    MM.qs('#btn-terminar').addEventListener('click', function () {
      modal('¿Quieres terminar la sesión?', [{ texto: 'Seguir practicando', clase: 'btn-verde' }, { texto: 'Terminar', clase: 'btn-gris', accion: terminar }]);
    });
    MM.qs('#teclado').appendChild(MM.resp.teclado());
    montarHerramientas();
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.tagName !== 'INPUT' && !MM.qs('#btn-siguiente').hidden && !document.querySelector('.modal-fondo')) { e.preventDefault(); siguiente(); }
    });
    pintarCabecera();
    mostrarItem();
  };
})(window.MM);
