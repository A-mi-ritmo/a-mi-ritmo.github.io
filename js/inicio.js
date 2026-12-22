/* Pantallas de entrada: las dos puertas (Matemáticas / Lengua), «¿Quién eres?» y el PIN de la zona del docente.
   El PIN solo evita que el alumnado entre sin querer en la zona del docente: se guarda en este navegador. */
(function (MM) {
  'use strict';
  var el = MM.el, V = window.VISTA;
  var NOMBRE = { mates: '🔢 Matemáticas', lectura: '📚 Lengua' };

  if (V === 'inicio') {
    MM.qs('#logo-inicio').appendChild(MM.mascota('contento', 110));
    if (!MM.perfiles.lista().length) MM.qs('#aviso-sin-alumnos').hidden = false;
  }

  if (V === 'alumnos') {
    var materia = MM.param('materia') === 'lectura' ? 'lectura' : 'mates';
    MM.qs('#titulo-materia').textContent = NOMBRE[materia] + ' · ¿Quién eres?';
    var cont = MM.qs('#cuadricula-alumnos');
    var lista = MM.perfiles.lista().slice().sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); });
    if (!lista.length) cont.appendChild(el('p', { class: 'aviso-inicio', text: 'Todavía no hay alumnos. El docente puede crearlos en la zona del docente.' }));
    lista.forEach(function (p) {
      cont.appendChild(el('a', { class: 'tarjeta-alumno', href: 'index.html?vista=sesion&alumno=' + encodeURIComponent(p.id) + '&materia=' + materia,
        onclick: function () { MM.voz.decir(p.nombre); } }, [
        el('span', { class: 'tarjeta-alumno-avatar', 'aria-hidden': 'true', text: p.avatar }),
        el('span', { class: 'tarjeta-alumno-nombre', text: p.nombre })
      ]));
    });
    MM.voz.decir('¿Quién eres? Toca tu dibujo.');
  }

  if (V === 'pin') {
    var CLAVE = 'mm_pin', guardado = localStorage.getItem(CLAVE), destino = window.IR_TRAS_PIN || '?vista=panel';
    var p1 = MM.qs('#pin-1'), p2 = MM.qs('#pin-2'), err = MM.qs('#pin-error');
    function soloCifras(e) { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4); }
    p1.addEventListener('input', soloCifras); p2.addEventListener('input', soloCifras);
    if (!guardado) {
      MM.qs('#pin-texto').textContent = 'Primera vez: elige un PIN de 4 cifras para la zona del docente y escríbelo dos veces. Apúntalo en un lugar seguro.';
      p2.hidden = false; p2.required = true;
      MM.qs('#pin-olvido').hidden = true;
    } else MM.qs('#pin-texto').textContent = 'Escribe el PIN de 4 cifras.';
    function fallo(t) { err.textContent = t; err.hidden = false; p1.value = ''; p2.value = ''; p1.focus(); p1.classList.add('sacudir'); setTimeout(function () { p1.classList.remove('sacudir'); }, 450); }
    function entrar() { try { sessionStorage.setItem('mm_docente', '1'); } catch (e) {} location.replace('index.html' + destino); }
    MM.qs('#form-pin').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!/^\d{4}$/.test(p1.value)) return fallo('El PIN tiene que tener 4 cifras.');
      if (!guardado) {
        if (p1.value !== p2.value) return fallo('Los dos PIN no coinciden. Vuelve a escribirlos.');
        localStorage.setItem(CLAVE, p1.value);
        return entrar();
      }
      if (p1.value === guardado) return entrar();
      fallo('Ese no es el PIN.');
    });
    MM.qs('#btn-borrar-pin').addEventListener('click', function () {
      if (MM.qs('#pin-borrar').value.trim().toUpperCase() !== 'BORRAR PIN') { MM.qs('#pin-borrar').focus(); return; }
      localStorage.removeItem(CLAVE);
      location.reload();
    });
    setTimeout(function () { p1.focus(); }, 50);
  }
})(window.MM);
