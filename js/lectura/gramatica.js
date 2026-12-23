/* Lengua · Gramática: clases de palabras; género, número y concordancia; la oración.
   Libro: 1º temas 5–11; 2º temas 2–12; 3º temas 1–11; 4º temas 1–11; 5º temas 3–11; 6º temas 3–12. Datos en datos/lengua.js. */
(function (MM) {
  'use strict';
  var L = MM.lec, A = MM.act, G = L.GRAM;
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function opcion(ops, bien, extra) { ops = MM.shuffle(ops); return Object.assign({ tipo: 'opcion', opciones: ops, correcta: ops.indexOf(bien), leer: false }, extra || {}); }
  function frase(t, resaltar) {
    if (!resaltar) return A.escena(function () { return MM.el('p', { class: 'frase-hueco' }, [A.botonAudio(t), ' ', t]); });
    var i = t.indexOf(resaltar);
    return A.escena(function () { return MM.el('p', { class: 'frase-hueco' }, [A.botonAudio(t), ' ', t.slice(0, i), MM.el('mark', { class: 'resalte', text: resaltar }), t.slice(i + resaltar.length)]); });
  }

  // ================================================================ Clases de palabras
  var CLASES = [['nombre', 'nombres'], ['adjetivo', 'adjetivos'], ['verbo', 'verbos']];
  MM.registrar({
    id: 'lec-clases-palabras', bloque: 'gramatica', titulo: 'Clases de palabras',
    temas: [{ c: 1, t: 6 }, { c: 1, t: 8 }, { c: 1, t: 11 }, { c: 2, t: 3 }, { c: 2, t: 5 }, { c: 2, t: 8 }, { c: 2, t: 9 }, { c: 3, t: 4 }, { c: 3, t: 5 }, { c: 3, t: 6 }, { c: 3, t: 7 }, { c: 3, t: 8 },
      { c: 4, t: 2 }, { c: 4, t: 3 }, { c: 4, t: 4 }, { c: 4, t: 5 }, { c: 4, t: 6 }, { c: 4, t: 9 }, { c: 5, t: 3 }, { c: 5, t: 4 }, { c: 5, t: 5 }, { c: 5, t: 6 }, { c: 5, t: 7 },
      { c: 6, t: 4 }, { c: 6, t: 5 }, { c: 6, t: 6 }, { c: 6, t: 7 }, { c: 6, t: 8 }],
    niveles: [
      { curso: 1, desc: '¿Cuál es un nombre?' },
      { curso: 2, desc: 'Nombre, adjetivo o verbo' },
      { curso: 3, desc: 'En la misma familia: ¿cuál es el verbo?' },
      { curso: 3, desc: 'Los determinantes' },
      { curso: 3, desc: 'Los pronombres personales' },
      { curso: 4, desc: 'Clases de nombres' },
      { curso: 5, desc: 'Adverbio, preposición, conjunción e interjección' }
    ],
    pista: function (nivel) {
      return ['', 'Un nombre dice cómo se llama una persona, un animal, una cosa o un lugar: perro, mesa, Lucía.',
        'Nombre: cómo se llama algo. Adjetivo: cómo es (grande, rojo). Verbo: lo que se hace (correr, come).', 'El verbo es la acción: lo que se hace. Prueba a ponerle «yo» delante.',
        'Artículo: el, la, un, una… Demostrativo: este, ese, aquel… Posesivo: mi, tu, su… Numeral: dos, tres, primero…', 'Los pronombres personales sustituyen al nombre de una persona: yo, tú, él, ella, nosotros…',
        'Común o propio (con mayúscula). Individual o colectivo (un grupo: rebaño). Concreto (se puede ver o tocar) o abstracto (no se puede tocar: alegría).',
        'Adverbio: dice cómo, cuándo o dónde (aquí, hoy, bien). Preposición: une palabras (a, con, de, en…). Conjunción: une palabras u oraciones (y, o, pero). Interjección: expresa una emoción (¡ay!).'][nivel];
    },
    generar: function (nivel, ctx) {
      var n = ctx.apoyo ? 2 : 3, ops, bien, w, tipo;
      if (nivel === 1) {
        bien = MM.pick(G.nombres);
        return { enunciado: '¿Cuál de estas palabras es un nombre?', respuesta: opcion([bien].concat(MM.shuffle(G.adjetivos.concat(G.verbos)).slice(0, n - 1)), bien, { grandes: true }), explicacion: bien + ' es un nombre: dice cómo se llama algo.' };
      }
      if (nivel === 2) {
        var c = MM.pick(CLASES); w = MM.pick(G[c[1]]);
        return { enunciado: '¿Qué clase de palabra es «' + w + '»?', escena: A.escena(function () { return A.grande(w, w); }),
          respuesta: { tipo: 'opcion', opciones: ['Nombre', 'Adjetivo', 'Verbo'], correcta: CLASES.indexOf(c), grandes: true, leer: false }, explicacion: w + ' es un ' + c[0] + '.' };
      }
      if (nivel === 3) {
        var fam = MM.pick(G.familias), k = R3(); tipo = ['nombre', 'verbo', 'adjetivo'][k];
        return { enunciado: '¿Cuál es un ' + tipo + '?', respuesta: opcion(fam.slice(), fam[k], { grandes: true }), explicacion: fam[0] + ' es un nombre, ' + fam[1] + ' es un verbo y ' + fam[2] + ' es un adjetivo.' };
      }
      if (nivel === 4) {
        tipo = MM.pick(Object.keys(G.determinantes)); w = MM.pick(G.determinantes[tipo]);
        ops = ['artículo', 'demostrativo', 'posesivo', 'numeral'];
        var nombre = MM.pick(['libro', 'casa', 'perros', 'flores', 'mesa', 'gatos']);
        return { enunciado: 'En «' + w + ' ' + nombre + '», ¿qué tipo de determinante es «' + w + '»?', respuesta: { tipo: 'opcion', opciones: ops.map(cap), correcta: ops.indexOf(tipo), leer: false }, explicacion: w + ' es un determinante ' + tipo + '.' };
      }
      if (nivel === 5) {
        bien = MM.pick(G.pronombres);
        return { enunciado: '¿Cuál es un pronombre personal?', respuesta: opcion([bien].concat(MM.shuffle(G.noPronombres.filter(function (x) { return L.quitarTildes(x) !== L.quitarTildes(bien); })).slice(0, n)), bien, { grandes: true }),
          explicacion: bien + ' es un pronombre personal. Ojo: «él» con tilde es pronombre; «el» sin tilde es artículo.' };
      }
      if (nivel === 6) {
        var par = MM.pick([['propio', 'común', G.propios, G.comunes], ['colectivo', 'individual', G.colectivos, G.individuales], ['abstracto', 'concreto', G.abstractos, G.concretos]]);
        var esPrimero = Math.random() < 0.5; w = MM.pick(esPrimero ? par[2] : par[3]);
        return { enunciado: '«' + w + '», ¿es un nombre ' + par[0] + ' o ' + par[1] + '?', respuesta: { tipo: 'opcion', opciones: [cap(par[0]), cap(par[1])], correcta: esPrimero ? 0 : 1, grandes: true, leer: false },
          explicacion: w + ' es un nombre ' + (esPrimero ? par[0] : par[1]) + '.' };
      }
      tipo = MM.pick(Object.keys(G.invariables)); w = MM.pick(G.invariables[tipo]); ops = ['adverbio', 'preposición', 'conjunción', 'interjección'];
      return { enunciado: '¿Qué clase de palabra es «' + w + '»?', escena: A.escena(function () { return A.grande(w, w); }), respuesta: { tipo: 'opcion', opciones: ops.map(cap), correcta: ops.indexOf(tipo), leer: false }, explicacion: w + ' es una ' + (tipo === 'adverbio' ? 'palabra invariable: un adverbio' : tipo) + '.' };
    }
  });
  function R3() { return MM.rand(0, 2); }

  // ================================================================ Género, número y concordancia
  var PERS = ['yo', 'tú', 'él/ella', 'nosotros', 'vosotros', 'ellos'];
  MM.registrar({
    id: 'lec-concordancia', bloque: 'gramatica', titulo: 'Género, número y concordancia',
    temas: [{ c: 1, t: 6 }, { c: 1, t: 9 }, { c: 1, t: 10 }, { c: 1, t: 11 }, { c: 2, t: 4 }, { c: 2, t: 6 }, { c: 2, t: 8 }, { c: 3, t: 3 }, { c: 3, t: 9 }, { c: 4, t: 7 }, { c: 4, t: 8 }, { c: 5, t: 8 }, { c: 6, t: 3 }, { c: 6, t: 9 }],
    niveles: [
      { curso: 1, desc: 'Masculino y femenino' },
      { curso: 1, desc: 'Singular y plural' },
      { curso: 2, desc: 'El artículo que va con el nombre' },
      { curso: 2, desc: 'Diminutivos y aumentativos' },
      { curso: 3, desc: 'El verbo que va con el sujeto' },
      { curso: 4, desc: 'Presente, pasado o futuro' }
    ],
    pista: function (nivel) {
      return ['', 'Algunas palabras cambian la -o por -a (niño, niña); otras cambian entera (caballo, yegua).', 'Si acaba en vocal, se añade -s; si acaba en consonante, -es. Si acaba en -z, se cambia por -c: lápiz, lápices.',
        'Fíjate en si el nombre es masculino o femenino, y si es uno o varios.', 'Diminutivo: más pequeño (-ito, -ita). Aumentativo: más grande (-ón, -azo, -ote). Ojo con la ortografía: taza → tacita.',
        'El verbo tiene que ir con la persona: yo canto, nosotros cantamos.', 'Pasado: ya ocurrió (ayer). Presente: ocurre ahora. Futuro: ocurrirá (mañana).'][nivel];
    },
    generar: function (nivel, ctx) {
      var x, ops, bien;
      if (nivel === 1) { x = MM.pick(G.femeninos); return { enunciado: '¿Cuál es el femenino de «' + x[0] + '»?', respuesta: opcion([x[1], x[2]].concat(ctx.apoyo ? [] : [x[0]]), x[1], { grandes: true }), explicacion: 'El femenino de ' + x[0] + ' es ' + x[1] + '.' }; }
      if (nivel === 2) { x = MM.pick(G.plurales); return { enunciado: '¿Cuál es el plural de «' + x[0] + '»?', respuesta: opcion([x[1]].concat(x[2].slice(0, ctx.apoyo ? 1 : 2)), x[1], { grandes: true }), explicacion: 'El plural de ' + x[0] + ' es ' + x[1] + '.' }; }
      if (nivel === 3) { x = MM.pick(G.articulos); return { enunciado: 'Elige el artículo: ___ ' + x[0], respuesta: opcion(ctx.apoyo ? [x[1], ({ el: 'la', la: 'el', los: 'las', las: 'los' })[x[1]]] : ['el', 'la', 'los', 'las'], x[1], { grandes: true }), explicacion: 'Se dice «' + x[1] + ' ' + x[0] + '».' }; }
      if (nivel === 4) {
        x = MM.pick(G.diminutivos); var dim = Math.random() < 0.5; bien = dim ? x[1] : x[2];
        return { enunciado: '¿Cuál es el ' + (dim ? 'diminutivo' : 'aumentativo') + ' de «' + x[0] + '»?', respuesta: opcion([bien, dim ? x[2] : x[1], x[3]].slice(0, ctx.apoyo ? 2 : 3), bien, { grandes: true }),
          explicacion: x[0] + ': diminutivo ' + x[1] + ', aumentativo ' + x[2] + '.' };
      }
      var v = MM.pick(G.verbosConj);
      if (nivel === 5) {
        var p = MM.rand(0, 5), suj = G.sujetos[p], correcto = v[1][p];
        ops = [correcto]; MM.shuffle([0, 1, 2, 3, 4, 5]).forEach(function (i) { if (ops.length < (ctx.apoyo ? 2 : 4) && ops.indexOf(v[1][i]) < 0) ops.push(v[1][i]); });
        return { enunciado: 'Completa: ' + suj + ' ___ ' + v[4] + '.', leer: 'Completa: ' + suj + ' hueco ' + v[4] + '.',
          respuesta: opcion(ops, correcto, { grandes: true, tipoError: 'otro' }), explicacion: 'Con «' + suj + '» (' + PERS[p] + ') el verbo ' + v[0] + ' es «' + correcto + '»: ' + suj + ' ' + correcto + ' ' + v[4] + '.' };
      }
      // Se evitan las formas que valen para presente y pasado («cantamos», «vivimos»): tendrían dos respuestas.
      var t = MM.rand(1, 3), q, nombres = ['', 'Presente', 'Pasado', 'Futuro'];
      do { q = MM.rand(0, 5); } while (v[1][q] === v[2][q]);
      var forma = v[t][q];
      return { enunciado: '¿En qué tiempo está el verbo «' + forma + '»?', escena: A.escena(function () { return A.grande(forma, forma); }),
        respuesta: { tipo: 'opcion', opciones: ['Pasado', 'Presente', 'Futuro'], correcta: ['Pasado', 'Presente', 'Futuro'].indexOf(nombres[t]), grandes: true, leer: false },
        explicacion: forma + ' es del verbo ' + v[0] + ', en ' + nombres[t].toLowerCase() + '.' };
    }
  });

  // ================================================================ La oración
  var TIPOS_CC = ['CD', 'CI', 'CC de lugar', 'CC de tiempo', 'CC de modo'];
  var NOMBRE_CC = { 'CD': 'complemento directo', 'CI': 'complemento indirecto', 'CC de lugar': 'complemento circunstancial de lugar', 'CC de tiempo': 'complemento circunstancial de tiempo', 'CC de modo': 'complemento circunstancial de modo' };
  MM.registrar({
    id: 'lec-oracion', bloque: 'gramatica', titulo: 'La oración: sujeto, predicado y complementos',
    temas: [{ c: 1, t: 5 }, { c: 2, t: 1 }, { c: 2, t: 10 }, { c: 2, t: 11 }, { c: 3, t: 1 }, { c: 3, t: 10 }, { c: 3, t: 11 }, { c: 4, t: 10 }, { c: 4, t: 11 }, { c: 5, t: 9 }, { c: 5, t: 10 }, { c: 6, t: 10 }, { c: 6, t: 11 }, { c: 6, t: 12 }],
    niveles: [
      { curso: 1, desc: 'Ordenar las palabras para formar una oración' },
      { curso: 2, desc: 'Sujeto y predicado' },
      { curso: 3, desc: 'Clases de oraciones' },
      { curso: 5, desc: '¿Quién? ¿A quién? ¿De quién?' },
      { curso: 6, desc: 'Complementos del verbo' }
    ],
    pista: function (nivel) {
      return ['', 'La primera palabra empieza con mayúscula y la última lleva el punto.', 'El sujeto es quien hace la acción: pregunta «¿quién…?» al verbo. El predicado es todo lo demás, con el verbo.',
        'Enunciativa: cuenta algo. Interrogativa: pregunta. Exclamativa: expresa emoción. Imperativa: da una orden o pide algo.', 'Busca el verbo y pregúntale «¿quién lo hace?». A veces la frase no lo dice: entonces «No se sabe».',
        'CD: lo que se hace (¿qué?). CI: a quién o para quién. CC: dónde (lugar), cuándo (tiempo) o cómo (modo).'][nivel];
    },
    generar: function (nivel, ctx) {
      var x, ops;
      if (nivel === 1) {
        var o = MM.pick(G.ordenar.filter(function (s) { return !ctx.apoyo || s.split(' ').length <= 4; }));
        var palabras = o.split(' ');
        return { enunciado: 'Ordena las palabras para formar una oración.', leer: 'Ordena las palabras para formar una oración.',
          respuesta: L.ordenar(palabras, [], { tipoError: 'otro' }), explicacion: 'La oración es: ' + o };
      }
      if (nivel === 2) {
        x = MM.pick(G.sujetoPredicado); var pideSujeto = Math.random() < 0.6;
        ops = pideSujeto ? [x[1], x[2], x[3]] : [x[2], x[1], x[3]];
        if (ctx.apoyo) ops = ops.slice(0, 2);
        return { enunciado: '¿Cuál es el ' + (pideSujeto ? 'sujeto' : 'predicado') + ' de esta oración?', escena: frase(x[0]),
          respuesta: opcion(ops, pideSujeto ? x[1] : x[2]), explicacion: 'Sujeto: «' + x[1] + '». Predicado: «' + x[2] + '».' };
      }
      if (nivel === 3) {
        x = MM.pick(G.clasesOracion); ops = ['enunciativa', 'interrogativa', 'exclamativa', 'imperativa'];
        return { enunciado: '¿Qué clase de oración es?', escena: frase(x[0]), respuesta: { tipo: 'opcion', opciones: ops.map(cap), correcta: ops.indexOf(x[1]), leer: false }, explicacion: '«' + x[0] + '» es ' + x[1] + '.' };
      }
      if (nivel === 4) {
        x = MM.pick(G.quien);
        return { enunciado: x[1], escena: frase(x[0]), respuesta: opcion([x[2]].concat(x[3].slice(0, ctx.apoyo ? 1 : 2)), x[2]),
          explicacion: x[2] === 'No se sabe' ? 'La oración no lo dice: no se sabe.' : 'En «' + x[0] + '», la respuesta es: ' + x[2] + '.' };
      }
      x = MM.pick(G.complementos);
      ops = ctx.apoyo ? [x[2], x[2] === 'CD' ? 'CI' : 'CD'] : TIPOS_CC.slice();
      return { enunciado: '¿Qué complemento es la parte marcada?', escena: frase(x[0], x[1]),
        respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(x[2]), leer: false }, explicacion: '«' + x[1] + '» es ' + NOMBRE_CC[x[2]] + '.' };
    }
  });
})(window.MM);
