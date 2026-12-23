/* Perfiles de alumnado guardados en el navegador (localStorage). */
(function (MM) {
  'use strict';
  var CLAVE = 'mm_perfiles_v1';

  function cargarTodos() {
    var l;
    try { l = JSON.parse(localStorage.getItem(CLAVE)) || []; } catch (e) { return []; }
    // Alumnos creados antes de que existiera el bloque de geometría y probabilidad: se les activa.
    l.forEach(function (p) {
      if (p.config && !p.config.versionBloques) {
        if (p.config.bloques.indexOf('geometria') < 0) p.config.bloques.push('geometria');
        p.config.versionBloques = 2;
      }
      // Alumnos creados antes de que existiera Lectura: se activan sus bloques (sin apoyo en lectura).
      if (p.config && p.config.versionBloques < 3) {
        BLOQUES_LECTURA.forEach(function (b) { if (p.config.bloques.indexOf(b) < 0) p.config.bloques.push(b); });
        if (p.config.temaLectura == null) p.config.temaLectura = 0;
        p.config.versionBloques = 3;
      }
      // Bloques de mates nuevos (medida, datos): se activan.
      if (p.config && p.config.versionBloques < 4) {
        ['medida', 'datos'].forEach(function (b) { if (p.config.bloques.indexOf(b) < 0) p.config.bloques.push(b); });
        if (p.config.temaMates == null) p.config.temaMates = 0;
        p.config.versionBloques = 4;
      }
    });
    return l;
  }
  var BLOQUES_MATES = ['numeros', 'calculo', 'problemas', 'fracciones', 'geometria', 'medida', 'datos'];
  var BLOQUES_LECTURA = ['sonidos', 'letras', 'ortografia', 'puntuacion', 'gramatica', 'vocabulario', 'comprension'];
  function guardarTodos(lista) { localStorage.setItem(CLAVE, JSON.stringify(lista)); }

  MM.AVATARES = ['🦊', '🐼', '🐸', '🐯', '🐨', '🦁', '🐵', '🐧', '🐢', '🦄', '🐙', '🐶'];

  MM.perfiles = {
    lista: cargarTodos,
    obtener: function (id) { return cargarTodos().filter(function (p) { return p.id === id; })[0] || null; },
    crear: function (nombre, curso, avatar, apoyo, apoyoLectura) {
      var p = {
        id: 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        nombre: nombre, curso: curso, avatar: avatar || MM.pick(MM.AVATARES),
        creado: new Date().toISOString(),
        config: { minutos: 12, bloques: BLOQUES_MATES.concat(BLOQUES_LECTURA), versionBloques: 4, tiempoLimite: false,
          apoyo: apoyo !== false, apoyoLectura: !!apoyoLectura, temaLectura: 0, temaMates: 0 },
        habilidades: {},   // estado adaptativo por habilidad (ver adaptativo.js)
        historial: [],     // últimos intentos
        estrellas: 0, sesiones: 0
      };
      var l = cargarTodos(); l.push(p); guardarTodos(l);
      return p;
    },
    guardar: function (p) {
      var l = cargarTodos();
      var i = l.findIndex(function (x) { return x.id === p.id; });
      if (p.historial.length > 2000) p.historial = p.historial.slice(-2000);
      if (i >= 0) l[i] = p; else l.push(p);
      guardarTodos(l);
    },
    borrar: function (id) { guardarTodos(cargarTodos().filter(function (p) { return p.id !== id; })); },
    exportar: function () {
      var blob = new Blob([JSON.stringify(cargarTodos(), null, 2)], { type: 'application/json' });
      var a = MM.el('a', { href: URL.createObjectURL(blob), download: 'a-mi-ritmo-alumnado-' + new Date().toISOString().slice(0, 10) + '.json' });
      document.body.appendChild(a); a.click(); a.remove();
    },
    /** Importa un JSON exportado. Los perfiles con el mismo id se sustituyen. */
    importar: function (texto) {
      var nuevos = JSON.parse(texto);
      if (!Array.isArray(nuevos)) throw new Error('El archivo no contiene una lista de alumnos.');
      var l = cargarTodos();
      nuevos.forEach(function (n) {
        if (!n || !n.id || !n.nombre) return;
        var i = l.findIndex(function (x) { return x.id === n.id; });
        if (i >= 0) l[i] = n; else l.push(n);
      });
      guardarTodos(l);
      return nuevos.length;
    }
  };
})(window.MM);
