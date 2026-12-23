/* Lectura · Ortografía. Un mismo código para todas las reglas de letras de js/lectura/datos/ortografia.js.
   Tipos de ejercicio (O1–O4 de docs/secuencia-lectura.md); cada regla elige los suyos con `tipos`:
     dibujo     completar la palabra con dibujo (2 opciones)
     completar  completar la palabra sin dibujo
     elegir     elegir la palabra bien escrita
     clasificar clasificar palabras con hueco
     dictado    escribir la palabra que se oye (teclado de pantalla o físico)
   Además, `registrarFrases` sirve para elegir entre dos formas en una frase (por qué / porque, tú / tu…). */
(function (MM) {
  'use strict';
  var L = MM.lec, A = MM.act;

  var TIPOS = ['dibujo', 'completar', 'elegir', 'clasificar', 'dictado'];
  var DESC = {
    dibujo: 'Completar la palabra con dibujo (2 opciones)', completar: 'Completar la palabra sin dibujo',
    elegir: 'Elegir la palabra bien escrita', clasificar: 'Clasificar palabras', dictado: 'Dictado de palabras'
  };

  function huecoNodo(w) {
    var h = MM.el('span', { class: 'hueco-letra', text: '?' });
    return { nodo: MM.el('span', { class: 'palabra-hueco' }, [w.antes, h, w.despues]), hueco: h };
  }
  function dibujo(w) { return w.e ? MM.el('span', { class: 'tarjeta-emoji', 'aria-hidden': 'true', text: w.e }) : null; }
  function solucion(w) {
    return function (cont) { cont.appendChild(A.fila([dibujo(w), L.resaltar(w.antes, w.trozo || '·', w.despues, 'mediana')])); };
  }

  function registrarRegla(def) {
    var palabras = def.palabras.map(L.parsear);
    var tipos = def.tipos || TIPOS;
    // Qué grafía lleva cada palabra, qué opciones se ofrecen y cómo se enseñan.
    var valor = def.opciones ? function (w) { return w.trozo; } : function (w) { return w.trozo.toLowerCase(); };
    var grupo = def.grupo || valor;
    var etiqueta = def.etiqueta || function (g) { return g; };
    function opciones(w, conExtra) { return def.opciones ? def.opciones(w) : def.grafias.concat(conExtra ? def.extra || [] : []); }
    function malEscritas(w, conExtra) {
      return opciones(w, conExtra).filter(function (g) { return g !== valor(w); }).map(function (g) {
        var t = !def.opciones && /^[A-ZÁÉÍÓÚÑ]/.test(w.trozo) ? g.charAt(0).toUpperCase() + g.slice(1) : g;
        return w.antes + t + w.despues;
      });
    }
    palabras.forEach(function (w) { w.grupo = grupo(w); });
    var conDibujo = palabras.filter(function (w) { return w.e; });
    var sinAmbiguas = palabras.filter(function (w) { return !w.pareja; });

    var generadores = {
      dibujo: function (ctx) { return completar(MM.pick(conDibujo.length ? conDibujo : sinAmbiguas), true, false, ctx); },
      completar: function (ctx) { return completar(MM.pick(ctx.apoyo && conDibujo.length ? conDibujo : sinAmbiguas), ctx.apoyo, !ctx.apoyo, ctx); },
      elegir: function (ctx) {
        var w = MM.pick(palabras.filter(function (x) { return x.e || !x.pareja; }));
        var malas = MM.shuffle(malEscritas(w, !ctx.apoyo)).slice(0, ctx.apoyo ? 1 : 2);
        var ops = MM.shuffle([w.p].concat(malas));
        return {
          enunciado: '¿Cuál está bien escrita?',
          leer: '¿Cuál está bien escrita? ' + w.p + '.',
          escena: function (cont) { cont.appendChild(A.fila([dibujo(w), A.botonAudio(w.p)], 'fila-palabra')); },
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(w.p), leer: false, tipoError: 'ortografia', texto: w.p },
          explicacion: def.regla,
          dibujoSolucion: solucion(w)
        };
      },
      clasificar: function (ctx) {
        var n = ctx.apoyo ? 4 : 6, items = [];
        var porGrupo = def.grupos.map(function (g) { return MM.shuffle(sinAmbiguas.filter(function (x) { return x.grupo === g.id; })); });
        for (var i = 0; items.length < n && i < 40; i++) {
          var lista = porGrupo[i % porGrupo.length];
          if (lista.length) items.push(lista.shift());
        }
        items = MM.shuffle(items);
        return {
          enunciado: 'Lleva cada palabra a su grupo: ¿qué va en el hueco?',
          leer: 'Lleva cada palabra a su grupo. Toca una palabra para oírla.',
          respuesta: L.clasificar(items.map(function (x) { return { texto: x.antes + '_' + x.despues, leer: x.p, grupo: x.grupo }; }), def.grupos, 'ortografia'),
          explicacion: def.regla
        };
      },
      dictado: function () {
        var w = MM.pick(palabras);
        var errores = malEscritas(w, true).map(function (s) { return s.toLowerCase(); });
        return {
          enunciado: 'Escucha y escribe la palabra.',
          leer: 'Escribe: ' + w.p + '.',
          escena: function (cont, modo) {
            cont.appendChild(A.fila([dibujo(w), modo === 'print' ? null : MM.el('button', { type: 'button', class: 'btn btn-borde btn-oir', text: '🔊 Oír otra vez', onclick: function () { MM.voz.decir(w.p, true); } })], 'fila-palabra'));
          },
          respuesta: L.escribir({
            esperado: w.p,
            errorOrtografico: function (dado) { return errores.indexOf(dado) >= 0; },
            solucionNodo: function () { return L.resaltar(w.antes, w.trozo, w.despues); }
          }),
          explicacion: def.regla
        };
      }
    };
    function completar(w, verDibujo, conExtra) {
      var ops = opciones(w, conExtra), h;
      return {
        enunciado: 'Completa la palabra.',
        leer: 'Completa la palabra: ' + w.p + '.',
        escena: function (cont) {
          h = huecoNodo(w);
          cont.appendChild(A.fila([verDibujo ? dibujo(w) : null, h.nodo, A.botonAudio(w.p)], 'fila-palabra'));
        },
        respuesta: { tipo: 'opcion', opciones: ops.map(etiqueta), correcta: ops.indexOf(valor(w)), grandes: true, leer: false, tipoError: 'ortografia', texto: w.p },
        alCorregir: function () { if (h) { h.hueco.textContent = w.trozo || '·'; h.hueco.classList.add('lleno'); } },
        explicacion: def.regla,
        dibujoSolucion: solucion(w)
      };
    }

    MM.registrar({
      id: def.id, bloque: 'ortografia', titulo: def.titulo, temas: def.temas, regla: def.regla,
      niveles: tipos.map(function (t, i) { return { curso: def.cursos[i], desc: DESC[t], tipo: t }; }),
      pista: function () { return def.pista || def.regla; },
      palabras: palabras,   // para las pruebas de datos
      generar: function (nivel, ctx) { return generadores[tipos[nivel - 1]](ctx); }
    });
  }

  // ---------------------------------------------------------------- Elegir entre dos formas en una frase
  /** def.frases: [{t: 'texto con ___', ok: 'forma buena', mal: 'forma mala', n: nivel}] */
  L.registrarFrases = function (def) {
    MM.registrar({
      id: def.id, bloque: def.bloque || 'ortografia', titulo: def.titulo, temas: def.temas, regla: def.regla,
      niveles: def.niveles,
      pista: function () { return def.pista || def.regla; },
      frases: def.frases,
      generar: function (nivel, ctx) {
        var pool = def.frases.filter(function (f) { return f.n === nivel; });
        if (!pool.length) pool = def.frases.filter(function (f) { return f.n <= nivel; });
        // f.mal puede ser una forma o una lista de formas (p. ej. varios signos de puntuación).
        var f = MM.pick(pool), malas = [].concat(f.mal);
        if (ctx && ctx.apoyo) malas = malas.slice(0, 1);
        var ops = MM.shuffle([f.ok].concat(malas)), h;
        var partes = f.t.split('___');
        var completa = partes.join(f.ok);
        return {
          enunciado: 'Completa la frase con la palabra correcta.',
          leer: 'Completa la frase: ' + completa,
          escena: function (cont) {
            h = MM.el('span', { class: 'hueco-letra hueco-palabra-frase', text: '?' });
            cont.appendChild(MM.el('p', { class: 'frase-hueco' }, [A.botonAudio(completa), ' ', partes[0], h, partes[1]]));
          },
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(f.ok), grandes: true, leer: false, tipoError: 'ortografia', texto: completa },
          alCorregir: function () { if (h) { h.textContent = f.ok; h.classList.add('lleno'); } },
          explicacion: (f.porque ? f.porque + ' ' : '') + def.regla
        };
      }
    });
  };

  L.REGLAS.forEach(registrarRegla);
  (L.FRASES_ORTOGRAFIA || []).forEach(L.registrarFrases);
})(window.MM);
