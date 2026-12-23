/* Registro de habilidades y regla adaptativa.
   Pensado para discalculia: se empieza por debajo del curso, se baja de nivel al fallar
   y se sube poco a poco cuando hay aciertos seguidos. */
(function (MM) {
  'use strict';

  // Parámetros configurables por el docente (si hace falta, cambiarlos aquí).
  MM.PARAM = {
    aciertosParaSubir: 3,       // aciertos seguidos para subir un nivel
    ventana: 5,                 // ...o bien X aciertos en los últimos `ventana` intentos
    aciertosEnVentana: 4,
    fallosParaBajar: 1,         // fallos seguidos para bajar un nivel
    fallosParaApoyoExtra: 2,    // fallos seguidos para activar el apoyo visual máximo
    cursosPorDebajo: 1          // el nivel inicial es el del curso del alumno menos este número
  };
  // Ritmo para alumnado SIN la opción «Necesita apoyo (discalculia)»:
  // empieza en su curso, baja tras 2 fallos seguidos y sube tras 2 aciertos seguidos.
  MM.PARAM_GENERAL = {
    aciertosParaSubir: 2,
    ventana: 4,
    aciertosEnVentana: 3,
    fallosParaBajar: 2,
    fallosParaApoyoExtra: 2,
    cursosPorDebajo: 0
  };
  /** Materias de la app. Cada bloque pertenece a una materia. */
  MM.MATERIAS = {
    mates:   { titulo: 'Matemáticas', icono: '🔢', apoyo: 'discalculia' },
    lectura: { titulo: 'Lengua', icono: '📚', apoyo: 'dislexia' }
  };
  /** true si el alumno tiene marcada la opción de apoyo de esa materia.
      Mates: los alumnos antiguos (sin la opción guardada) se consideran con apoyo.
      Lectura: solo si se ha marcado «Necesita apoyo en lectura (dislexia)». */
  MM.necesitaApoyo = function (perfil, materia) {
    if (materia === 'lectura') return !!(perfil && perfil.config && perfil.config.apoyoLectura);
    return !perfil || !perfil.config || perfil.config.apoyo !== false;
  };
  MM.paramDe = function (perfil, materia) { return MM.necesitaApoyo(perfil, materia) ? MM.PARAM : MM.PARAM_GENERAL; };

  MM.BLOQUES = {
    numeros:    { materia: 'mates', titulo: 'Sentido numérico', icono: '🔢', color: '#2a6fdb' },
    calculo:    { materia: 'mates', titulo: 'Cálculo mental',   icono: '🧠', color: '#2e9d55' },
    problemas:  { materia: 'mates', titulo: 'Problemas',        icono: '📖', color: '#e07b00' },
    fracciones: { materia: 'mates', titulo: 'Fracciones y decimales', icono: '🍕', color: '#c03a8a' },
    geometria:  { materia: 'mates', titulo: 'Geometría y probabilidad', icono: '📐', color: '#00897b' },
    medida:     { materia: 'mates', titulo: 'Medida (reloj, longitud, peso, dinero)', icono: '📏', color: '#8a4fd1' },
    datos:      { materia: 'mates', titulo: 'Datos y gráficos', icono: '📊', color: '#d64545' },
    sonidos:     { materia: 'lectura', titulo: 'Sonidos y sílabas', icono: '🔊', color: '#7b4fd1' },
    letras:      { materia: 'lectura', titulo: 'Letras y palabras', icono: '🔤', color: '#2a6fdb' },
    ortografia:  { materia: 'lectura', titulo: 'Ortografía', icono: '✏️', color: '#d64545' },
    puntuacion:  { materia: 'lectura', titulo: 'Puntuación y entonación', icono: '❗', color: '#e07b00' },
    gramatica:   { materia: 'lectura', titulo: 'Gramática', icono: '🧩', color: '#00897b' },
    vocabulario: { materia: 'lectura', titulo: 'Vocabulario', icono: '📚', color: '#c03a8a' },
    comprension: { materia: 'lectura', titulo: 'Comprensión', icono: '📖', color: '#2e9d55' }
  };
  /** Bloques de una materia; con `soloConActividades`, solo los que ya tienen habilidades. */
  MM.bloquesDe = function (materia, soloConActividades) {
    return Object.keys(MM.BLOQUES).filter(function (b) {
      return MM.BLOQUES[b].materia === materia && (!soloConActividades || MM.habilidadesDeBloque(b).length);
    });
  };
  MM.materiaDe = function (habId) { var h = MM.HABILIDADES[habId]; return h ? MM.BLOQUES[h.bloque].materia : 'mates'; };

  MM.HABILIDADES = {};
  MM.ORDEN_HABILIDADES = [];
  /** Cada archivo de actividades/ llama a MM.registrar({...}). */
  MM.registrar = function (h) {
    if (!h.id || !h.bloque || !h.niveles || !h.generar) throw new Error('Habilidad incompleta: ' + h.id);
    MM.HABILIDADES[h.id] = h;
    MM.ORDEN_HABILIDADES.push(h.id);
  };
  MM.habilidadesDeBloque = function (bloque) {
    return MM.ORDEN_HABILIDADES.filter(function (id) { return MM.HABILIDADES[id].bloque === bloque; });
  };

  MM.adapt = {
    nivelInicial: function (hab, curso, P) {
      var objetivo = Math.max(0, (curso || 1) - (P || MM.PARAM).cursosPorDebajo);
      // Primer nivel del curso objetivo (los niveles van de fácil a difícil). Así se empieza
      // por lo más sencillo de ese curso y la regla adaptativa sube desde ahí.
      for (var i = 0; i < hab.niveles.length; i++) {
        if (hab.niveles[i].curso >= objetivo) return i + 1;
      }
      return hab.niveles.length;
    },
    estado: function (perfil, habId) {
      var hab = MM.HABILIDADES[habId];
      if (!perfil.habilidades[habId]) {
        perfil.habilidades[habId] = {
          nivel: MM.adapt.nivelInicial(hab, perfil.curso, MM.paramDe(perfil, MM.materiaDe(habId))),
          aciertosSeguidos: 0, fallosSeguidos: 0, ultimos: [], apoyoExtra: false,
          total: 0, aciertos: 0, errores: {}, fijado: false,
          // Por defecto se activan las habilidades que empiezan en el curso del alumno o antes,
          // salvo las que acaban más de dos cursos por debajo (son demasiado fáciles para él).
          activo: hab.niveles[0].curso <= (perfil.curso || 1) &&
                  hab.niveles[hab.niveles.length - 1].curso >= (perfil.curso || 1) - 2
        };
      }
      var st = perfil.habilidades[habId];
      if (st.nivel > hab.niveles.length) st.nivel = hab.niveles.length;
      return st;
    },
    /** Registra un intento y devuelve {cambio: 'sube'|'baja'|null, nivel}. */
    registrar: function (perfil, habId, ok, tipoError) {
      var P = MM.paramDe(perfil, MM.materiaDe(habId)), hab = MM.HABILIDADES[habId], st = MM.adapt.estado(perfil, habId);
      var cambio = null, nivelAntes = st.nivel;
      st.total++;
      st.ultimos.push(!!ok);
      if (st.ultimos.length > P.ventana) st.ultimos.shift();
      if (ok) {
        st.aciertos++;
        st.aciertosSeguidos++;
        st.fallosSeguidos = 0;
        if (st.apoyoExtra && st.aciertosSeguidos >= 2) st.apoyoExtra = false;
        var enVentana = st.ultimos.filter(Boolean).length;
        if (!st.fijado && st.nivel < hab.niveles.length &&
            (st.aciertosSeguidos >= P.aciertosParaSubir || (st.ultimos.length >= P.ventana && enVentana >= P.aciertosEnVentana))) {
          st.nivel++; cambio = 'sube';
          st.aciertosSeguidos = 0; st.ultimos = []; st.apoyoExtra = false;
        }
      } else {
        st.fallosSeguidos++;
        st.aciertosSeguidos = 0;
        if (tipoError) st.errores[tipoError] = (st.errores[tipoError] || 0) + 1;
        if (!st.fijado && st.nivel > 1 && st.fallosSeguidos >= P.fallosParaBajar) {
          st.nivel--; cambio = 'baja'; st.ultimos = [];
        }
        if (st.fallosSeguidos >= P.fallosParaApoyoExtra) st.apoyoExtra = true;
      }
      perfil.historial.push({ t: Date.now(), h: habId, n: nivelAntes, ok: !!ok, e: tipoError || null });
      return { cambio: cambio, nivel: st.nivel };
    },
    /** Clasifica el error para el panel del docente. */
    tipoError: function (esperado, dado) {
      if (typeof esperado !== 'number' || dado == null || isNaN(dado)) return null;
      var se = String(esperado), sd = String(dado);
      if (se.length > 1 && sd === se.split('').reverse().join('')) return 'inversion';
      if (Math.abs(esperado - dado) === 1) return 'conteo±1';
      if (Math.abs(esperado - dado) === 10) return 'decena±10';
      return 'otro';
    }
  };

  MM.NOMBRE_ERROR = {
    'inversion': 'Inversión de cifras (16 → 61)',
    'conteo±1': 'Se pasa o se queda corto por 1',
    'decena±10': 'Error en la decena (±10)',
    'operacion': 'Elige la operación equivocada',
    'llevada': 'Se olvida de la llevada',
    'unidades': 'Se equivoca al pasar de una unidad a otra',
    'hora': 'Confunde la aguja de las horas y la de los minutos',
    // Lectura
    'ortografia': 'Error de la regla de ortografía',
    'omision': 'Se come letras',
    'adicion': 'Añade letras que no van',
    'inversion-letras': 'Cambia el orden de las letras (al / la)',
    'confusion-letras': 'Confunde letras parecidas (b/d, p/q, m/n…)',
    'tilde': 'Error en la tilde',
    'silabas': 'Cuenta mal las sílabas',
    'sonido': 'No distingue el sonido',
    'otro': 'Otros errores'
  };
})(window.MM);
