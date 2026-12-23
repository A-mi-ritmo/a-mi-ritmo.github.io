/* Lengua · Vocabulario: sinónimos y antónimos; familias, compuestas y lexemas; significados (polisemia, onomatopeyas,
   frases hechas, refranes, siglas, gentilicios, homófonas); orden alfabético y diccionario. Datos en datos/lengua.js. */
(function (MM) {
  'use strict';
  var L = MM.lec, A = MM.act, V = L.VOC;
  function opcion(ops, bien, extra) { ops = MM.shuffle(ops); return Object.assign({ tipo: 'opcion', opciones: ops, correcta: ops.indexOf(bien), leer: false }, extra || {}); }
  function otros(lista, excluir, n) { return MM.shuffle(lista.filter(function (x) { return excluir.indexOf(x) < 0; })).slice(0, n); }
  var EMOJI = {}; L.PALABRAS.forEach(function (w) { EMOJI[w.p] = w.e; });

  // ================================================================ Sinónimos y antónimos
  MM.registrar({
    id: 'lec-sinonimos', bloque: 'vocabulario', titulo: 'Sinónimos y antónimos',
    temas: [{ c: 1, t: 8 }, { c: 1, t: 9 }, { c: 2, t: 2 }, { c: 2, t: 3 }, { c: 3, t: 4 }, { c: 3, t: 5 }, { c: 4, t: 3 }, { c: 4, t: 5 }, { c: 5, t: 4 }, { c: 6, t: 6 }],
    niveles: [
      { curso: 1, desc: 'Antónimos: lo contrario' },
      { curso: 2, desc: 'Sinónimos: significan lo mismo' },
      { curso: 3, desc: 'Sinónimos y antónimos mezclados' },
      { curso: 5, desc: 'Sinónimo dentro de una frase' }
    ],
    pista: function () { return 'Sinónimos: significan lo mismo (contento, alegre). Antónimos: significan lo contrario (alto, bajo).'; },
    generar: function (nivel, ctx) {
      var n = ctx.apoyo ? 1 : 2, par, ant;
      if (nivel === 4) {
        var f = MM.pick(V.enFrase), partes = f[0].split('*');
        return { enunciado: '¿Qué palabra significa lo mismo que la marcada?', escena: A.escena(function () { return MM.el('p', { class: 'frase-hueco' }, [A.botonAudio(partes.join('')), ' ', partes[0], MM.el('mark', { class: 'resalte', text: partes[1] }), partes[2]]); }),
          respuesta: opcion([f[1]].concat(f[2].slice(0, n)), f[1], { grandes: true }), explicacion: partes[1] + ' y ' + f[1] + ' son sinónimos.' };
      }
      ant = nivel === 1 || (nivel === 3 && Math.random() < 0.5);
      par = MM.pick(ant ? V.antonimos : V.sinonimos);
      if (Math.random() < 0.5) par = [par[1], par[0]];
      function pareja(lista, w) { var r = []; lista.forEach(function (p) { if (p[0] === w) r.push(p[1]); if (p[1] === w) r.push(p[0]); }); return r; }
      // Todo lo que también sería correcto (otros sinónimos u antónimos) no puede salir como trampa.
      var validas = ant ? pareja(V.antonimos, par[0]) : pareja(V.sinonimos, par[0]);
      validas.slice().forEach(function (v) { validas = validas.concat(pareja(V.sinonimos, v)); });
      var prohibidas = validas.concat([par[0]]);
      // La trampa más útil: lo contrario (si se pide un sinónimo) o un sinónimo (si se pide lo contrario).
      var primeras = ant ? pareja(V.sinonimos, par[0]) : pareja(V.antonimos, par[0]);
      var resto = MM.shuffle([].concat.apply([], V.sinonimos.concat(V.antonimos)));
      var malas = primeras.concat(resto).filter(function (x, i, a) { return a.indexOf(x) === i && prohibidas.indexOf(x) < 0; }).slice(0, n + (nivel === 1 ? 0 : 1));
      return { enunciado: '¿Cuál es ' + (ant ? 'lo contrario' : 'un sinónimo') + ' de «' + par[0] + '»?', leer: '¿Cuál es ' + (ant ? 'lo contrario' : 'un sinónimo') + ' de ' + par[0] + '?',
        respuesta: opcion([par[1]].concat(malas), par[1], { grandes: true }),
        explicacion: par[0] + ' y ' + par[1] + ' son ' + (ant ? 'antónimos: significan lo contrario.' : 'sinónimos: significan lo mismo.') };
    }
  });

  // ================================================================ Familias, campo semántico y formación de palabras
  MM.registrar({
    id: 'lec-familias', bloque: 'vocabulario', titulo: 'Familias de palabras y formación',
    temas: [{ c: 1, t: 5 }, { c: 1, t: 10 }, { c: 1, t: 11 }, { c: 2, t: 5 }, { c: 2, t: 8 }, { c: 2, t: 9 }, { c: 2, t: 10 }, { c: 3, t: 2 }, { c: 3, t: 3 }, { c: 3, t: 10 }, { c: 3, t: 12 },
      { c: 4, t: 1 }, { c: 4, t: 2 }, { c: 4, t: 8 }, { c: 5, t: 9 }, { c: 5, t: 11 }, { c: 5, t: 12 }, { c: 6, t: 3 }, { c: 6, t: 4 }, { c: 6, t: 5 }],
    niveles: [
      { curso: 1, desc: 'Campo semántico: ¿cuál no es del grupo?' },
      { curso: 2, desc: 'Familia de palabras (cuidado con las que se parecen)' },
      { curso: 2, desc: 'Palabras compuestas' },
      { curso: 5, desc: 'Primitivas y derivadas' },
      { curso: 5, desc: 'El lexema (la raíz)' }
    ],
    pista: function (nivel) {
      return ['', 'Piensa a qué grupo pertenecen casi todas: frutas, animales, transportes… Busca la que no encaja.',
        'Las palabras de una familia comparten la raíz y tienen que ver con lo mismo: pan, panadero, panadería. «Pantalón» se parece, pero no tiene nada que ver con el pan.',
        'Una palabra compuesta se forma uniendo dos palabras: saca + puntas = sacapuntas.', 'Primitiva: no viene de otra (pan). Derivada: se forma a partir de otra (panadero).',
        'El lexema es la parte que comparten todas las palabras de la familia: PAN-adero, PAN-adería.'][nivel];
    },
    generar: function (nivel, ctx) {
      var n = ctx.apoyo ? 2 : 3, x;
      if (nivel === 1) {
        var claves = Object.keys(V.campos), c = MM.pick(claves), c2 = MM.pick(claves.filter(function (k) { return k !== c; }));
        var grupo = MM.shuffle(V.campos[c]).slice(0, n), intruso = MM.pick(V.campos[c2]), lista = MM.shuffle(grupo.concat([intruso]));
        return { enunciado: '¿Qué palabra no es del grupo?', respuesta: { tipo: 'opcion', opciones: lista.map(function (p) { return MM.el('span', { class: 'opcion-lec' }, [EMOJI[p] ? MM.el('span', { class: 'tarjeta-emoji peq', text: EMOJI[p] }) : null, MM.el('span', { text: p })]); }), correcta: lista.indexOf(intruso), texto: intruso },
          explicacion: grupo.join(', ') + ' son ' + c + '; ' + intruso + ' no.' };
      }
      if (nivel === 2) {
        x = MM.pick(V.familias); var buena = MM.pick(x[1]);
        return { enunciado: '¿Qué palabra es de la familia de «' + x[0] + '»?', respuesta: opcion([buena].concat(MM.shuffle(x[2]).slice(0, n - 1)), buena, { grandes: true }),
          explicacion: 'Familia de ' + x[0] + ': ' + x[1].join(', ') + '. ' + x[2].join(', ') + ' se parecen, pero no tienen que ver con «' + x[0] + '».' };
      }
      if (nivel === 3) {
        x = MM.pick(V.compuestas);
        if (Math.random() < 0.5) {
          var malas = otros(V.compuestas.map(function (c) { return c[0]; }), [x[0]], n - 1);
          return { enunciado: '¿Qué palabra se forma con «' + x[1] + '» + «' + x[2] + '»?', respuesta: opcion([x[0]].concat(malas), x[0], { grandes: true }), explicacion: x[1] + ' + ' + x[2] + ' = ' + x[0] + '.' };
        }
        var bien = x[1] + ' + ' + x[2], cortes = [];
        for (var i = 2; i < x[0].length - 1 && cortes.length < 3; i++) { var c3 = x[0].slice(0, i) + ' + ' + x[0].slice(i); if (c3 !== bien && Math.abs(i - x[1].length) <= 2) cortes.push(c3); }
        return { enunciado: '¿Qué dos palabras forman «' + x[0] + '»?', respuesta: opcion([bien].concat(cortes.slice(0, n - 1)), bien, { grandes: true }), explicacion: x[0] + ' = ' + bien + '.' };
      }
      if (nivel === 4) {
        x = MM.pick(V.primitivas); var prim = Math.random() < 0.5, w = prim ? x[0] : x[1];
        return { enunciado: '«' + w + '», ¿es una palabra primitiva o derivada?', respuesta: { tipo: 'opcion', opciones: ['Primitiva', 'Derivada'], correcta: prim ? 0 : 1, grandes: true, leer: false },
          explicacion: x[0] + ' es primitiva; ' + x[1] + ' es derivada (viene de ' + x[0] + ').' };
      }
      x = MM.pick(V.lexemas);
      var cand = [x[1]]; [x[1].length - 1, x[1].length + 1, x[1].length + 2].forEach(function (k) { var s = x[0].slice(0, k); if (k > 1 && cand.indexOf(s) < 0 && s !== x[0]) cand.push(s); });
      return { enunciado: '¿Cuál es el lexema de «' + x[0] + '»?', respuesta: opcion(cand.slice(0, n), x[1], { grandes: true }), explicacion: 'El lexema de ' + x[0] + ' es «' + x[1] + '»: es la parte que comparte con su familia.' };
    }
  });

  // ================================================================ Significados
  MM.registrar({
    id: 'lec-significados', bloque: 'vocabulario', titulo: 'Significados: polisemia, frases hechas, siglas…',
    temas: [{ c: 1, t: 7 }, { c: 1, t: 8 }, { c: 2, t: 4 }, { c: 2, t: 7 }, { c: 2, t: 9 }, { c: 2, t: 11 }, { c: 3, t: 2 }, { c: 3, t: 3 }, { c: 3, t: 6 }, { c: 3, t: 7 }, { c: 3, t: 8 }, { c: 3, t: 9 },
      { c: 4, t: 7 }, { c: 4, t: 9 }, { c: 4, t: 10 }, { c: 4, t: 11 }, { c: 4, t: 12 }, { c: 5, t: 3 }, { c: 5, t: 5 }, { c: 5, t: 6 }, { c: 5, t: 7 }, { c: 5, t: 10 }, { c: 5, t: 11 },
      { c: 6, t: 1 }, { c: 6, t: 2 }, { c: 6, t: 7 }, { c: 6, t: 8 }, { c: 6, t: 10 }, { c: 6, t: 11 }],
    niveles: [
      { curso: 1, desc: 'Onomatopeyas: ¿quién hace este ruido?' },
      { curso: 2, desc: 'Palabras con varios significados' },
      { curso: 3, desc: 'Frases hechas' },
      { curso: 3, desc: 'Refranes' },
      { curso: 3, desc: 'Siglas y abreviaturas' },
      { curso: 3, desc: 'Gentilicios' },
      { curso: 5, desc: 'Palabras que suenan igual (homófonas)' }
    ],
    pista: function (nivel) {
      return ['', 'Haz el ruido en voz alta: ¿a qué animal o cosa te recuerda?', 'Lee la frase entera: el resto de palabras te dice qué significa aquí.',
        'Las frases hechas no significan lo que dicen las palabras: piensa cuándo las dirías.', 'Un refrán da un consejo o una enseñanza. Piensa en qué situación se diría.',
        'Las siglas se forman con las primeras letras de varias palabras; las abreviaturas, acortando una palabra.', 'El gentilicio dice de dónde es una persona: de Burgos, burgalés.',
        'Suenan igual pero se escriben distinto y significan cosas distintas: piensa qué significa la frase.'][nivel];
    },
    generar: function (nivel, ctx) {
      var n = ctx.apoyo ? 1 : 2, x, ops;
      if (nivel === 1) {
        x = MM.pick(V.onomatopeyas); var lista = [x[1]].concat(otros(V.onomatopeyas.map(function (o) { return o[1]; }), [x[1]], n + 1)); lista = MM.shuffle(lista);
        return { enunciado: '¿Quién hace este ruido? ' + x[0], leer: '¿Quién hace este ruido? ' + x[0],
          respuesta: { tipo: 'opcion', opciones: lista.map(function (p) { return MM.el('span', { class: 'opcion-lec' }, [MM.el('span', { class: 'tarjeta-emoji peq', text: EMOJI[p] || '' }), MM.el('span', { text: p })]); }), correcta: lista.indexOf(x[1]), texto: x[1] },
          explicacion: x[0] + ' es el ruido del ' + x[1] + '.' };
      }
      if (nivel === 2) {
        x = MM.pick(V.polisemia); var i = x[0].indexOf(x[1]);
        return { enunciado: 'En esta frase, ¿qué significa «' + x[1] + '»?', escena: A.escena(function () { return MM.el('p', { class: 'frase-hueco' }, [A.botonAudio(x[0]), ' ', x[0].slice(0, i), MM.el('mark', { class: 'resalte', text: x[1] }), x[0].slice(i + x[1].length)]); }),
          respuesta: opcion([x[2]].concat(x[3].slice(0, n)), x[2]), explicacion: 'Aquí, «' + x[1] + '» es ' + x[2] + '.' };
      }
      if (nivel === 3) { x = MM.pick(V.frasesHechas); return { enunciado: '¿Qué significa «' + x[0] + '»?', respuesta: opcion([x[1]].concat(x[2].slice(0, n)), x[1]), explicacion: '«' + x[0] + '» significa ' + x[1] + '.' }; }
      if (nivel === 4) { x = MM.pick(V.refranes); return { enunciado: '¿Qué quiere decir el refrán?', escena: A.escena(function () { return MM.el('p', { class: 'frase-hueco' }, [A.botonAudio(x[0]), ' «' + x[0] + '»']); }), respuesta: opcion([x[1]].concat(x[2].slice(0, n)), x[1]), explicacion: x[1] }; }
      if (nivel === 5) {
        x = MM.pick(V.siglas); ops = [x[1]].concat(otros(V.siglas.map(function (s) { return s[1]; }), [x[1]], n));
        return { enunciado: '¿Qué significa «' + x[0] + '»?', leer: '¿Qué significa ' + x[0].split('').join(' ') + '?', respuesta: opcion(ops, x[1]), explicacion: x[0] + ' significa «' + x[1] + '».' };
      }
      if (nivel === 6) {
        x = MM.pick(V.gentilicios); ops = [x[1]].concat(otros(V.gentilicios.map(function (s) { return s[1]; }), [x[1]], n));
        return { enunciado: 'Una persona de ' + x[0] + ' es…', respuesta: opcion(ops, x[1], { grandes: true }), explicacion: 'Una persona de ' + x[0] + ' es ' + x[1] + '.' };
      }
      x = MM.pick(V.homofonas);
      var partes = x[0].split('___'), h;
      return { enunciado: 'Completa con la palabra correcta.', leer: 'Completa: ' + partes.join(x[1]),
        escena: function (cont) { h = MM.el('span', { class: 'hueco-letra hueco-palabra-frase', text: '?' }); cont.appendChild(MM.el('p', { class: 'frase-hueco' }, [partes[0], h, partes[1]])); },
        respuesta: opcion([x[1], x[2]], x[1], { grandes: true, tipoError: 'ortografia' }), alCorregir: function () { if (h) { h.textContent = x[1]; h.classList.add('lleno'); } },
        explicacion: x[1] + ' y ' + x[2] + ' suenan igual, pero significan cosas distintas. Aquí va «' + x[1] + '».' };
    }
  });

  // ================================================================ Orden alfabético y diccionario
  var ABC = 'abcdefghijklmnñopqrstuvwxyz'.split('');
  function compara(a, b) { return a.localeCompare(b, 'es', { sensitivity: 'base' }); }
  MM.registrar({
    id: 'lec-diccionario', bloque: 'vocabulario', titulo: 'Orden alfabético y diccionario',
    temas: [{ c: 1, t: 12 }, { c: 2, t: 1 }, { c: 2, t: 12 }, { c: 3, t: 1 }, { c: 4, t: 1 }, { c: 5, t: 1 }],
    niveles: [
      { curso: 1, desc: '¿Qué letra va después?' },
      { curso: 2, desc: '¿Qué palabra va antes en el diccionario?' },
      { curso: 3, desc: 'Palabras que empiezan por la misma letra' },
      { curso: 3, desc: 'Ordenar palabras alfabéticamente' }
    ],
    pista: function (nivel) { return nivel === 1 ? 'Di el abecedario en voz alta: a, b, c, d…' : 'Mira la primera letra; si es igual, mira la segunda, y así hasta que cambien.'; },
    generar: function (nivel, ctx) {
      var pal = L.PALABRAS.map(function (w) { return w.p; }).filter(function (p) { return /^[a-zñ]/.test(L.quitarTildes(p)); });
      if (nivel === 1) {
        var i = MM.rand(0, ABC.length - 2), antes = Math.random() < 0.3 && i > 0, bien = antes ? ABC[i - 1] : ABC[i + 1];
        var ops = [bien]; while (ops.length < (ctx.apoyo ? 2 : 3)) { var o = MM.pick(ABC); if (ops.indexOf(o) < 0 && o !== ABC[i]) ops.push(o); }
        return { enunciado: '¿Qué letra va justo ' + (antes ? 'antes' : 'después') + ' de la «' + ABC[i] + '»?', respuesta: opcion(ops, bien, { grandes: true }), explicacion: '… ' + (ABC[i - 1] || '') + ', ' + ABC[i] + ', ' + ABC[i + 1] + ' …' };
      }
      var lista, guard = 0;
      do {
        if (nivel === 3) { var l = MM.pick(['c', 'p', 'm', 'b', 'g', 't', 's', 'l']); lista = MM.shuffle(pal.filter(function (p) { return L.quitarTildes(p)[0] === l; })).slice(0, nivel === 4 ? 4 : 2); }
        else lista = MM.shuffle(pal).slice(0, nivel === 4 ? (ctx.apoyo ? 3 : 4) : 2);
        guard++;
      } while (guard < 50 && (lista.length < 2 || new Set(lista.map(function (p) { return L.quitarTildes(p)[0]; })).size < (nivel === 2 ? 2 : 1)));
      var ord = lista.slice().sort(compara);
      if (nivel === 4) return { enunciado: 'Ordena las palabras como en el diccionario.', respuesta: L.ordenar(ord, [], { tipoError: 'otro' }), explicacion: 'En orden alfabético: ' + ord.join(', ') + '.' };
      return { enunciado: '¿Qué palabra va antes en el diccionario?', respuesta: opcion(lista, ord[0], { grandes: true }), explicacion: ord[0] + ' va antes que ' + ord[1] + '.' };
    }
  });
})(window.MM);
