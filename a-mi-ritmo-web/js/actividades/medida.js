/* Medida: reloj, calendario, dinero, longitud, masa y capacidad (bloque 📏).
   Libro: 1º temas 4, 7, 8, 10–12; 2º temas 2–4, 10–12; 3º temas 9–11; 4º temas 7–9; 5º temas 7, 9; 6º tema 6.
   Dibujos propios en SVG. */
(function (MM) {
  'use strict';
  var R = MM.rand, A = MM.act, S = MM.svg;

  // ================================================================ Reloj
  var HORAS = ['doce', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
  function laHora(h) { h = ((h - 1) % 12 + 12) % 12 + 1; return (h === 1 ? 'la ' : 'las ') + HORAS[h]; }
  function fraseHora(h, m) {
    if (m === 0) return laHora(h) + ' en punto';
    if (m === 30) return laHora(h) + ' y media';
    if (m === 15) return laHora(h) + ' y cuarto';
    if (m === 45) return laHora(h + 1) + ' menos cuarto';
    if (m < 30) return laHora(h) + ' y ' + MM.enPalabras(m);
    return laHora(h + 1) + ' menos ' + MM.enPalabras(60 - m);
  }
  function digital(h, m) { return h + ':' + (m < 10 ? '0' : '') + m; }
  /** Reloj de agujas: la corta (horas) azul y la larga (minutos) roja. */
  function reloj(h, m, tam) {
    tam = tam || 170;
    var hijos = [S('circle', { cx: 100, cy: 100, r: 92, fill: '#fff', stroke: '#37474f', 'stroke-width': 6 })];
    for (var i = 0; i < 60; i++) {
      var a = i * 6 * Math.PI / 180, largo = i % 5 === 0 ? 10 : 4;
      hijos.push(S('line', { x1: 100 + Math.sin(a) * 86, y1: 100 - Math.cos(a) * 86, x2: 100 + Math.sin(a) * (86 - largo), y2: 100 - Math.cos(a) * (86 - largo), stroke: '#78909c', 'stroke-width': i % 5 === 0 ? 3 : 1.5 }));
    }
    for (var n = 1; n <= 12; n++) {
      var b = n * 30 * Math.PI / 180;
      hijos.push(S('text', { x: 100 + Math.sin(b) * 66, y: 100 - Math.cos(b) * 66 + 8, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 'bold', fill: '#263238', text: n }));
    }
    var ah = ((h % 12) + m / 60) * 30 * Math.PI / 180, am = m * 6 * Math.PI / 180;
    hijos.push(S('line', { x1: 100, y1: 100, x2: 100 + Math.sin(ah) * 44, y2: 100 - Math.cos(ah) * 44, stroke: '#1d5fc4', 'stroke-width': 9, 'stroke-linecap': 'round' }));
    hijos.push(S('line', { x1: 100, y1: 100, x2: 100 + Math.sin(am) * 74, y2: 100 - Math.cos(am) * 74, stroke: '#d64545', 'stroke-width': 5, 'stroke-linecap': 'round' }));
    hijos.push(S('circle', { cx: 100, cy: 100, r: 7, fill: '#263238' }));
    return S('svg', { viewBox: '0 0 200 200', width: tam, height: tam, class: 'reloj', role: 'img', 'aria-label': 'Reloj que marca ' + fraseHora(h, m) }, hijos);
  }
  function relojDigital(h, m) { return MM.el('span', { class: 'reloj-digital', text: digital(h, m) }); }
  MM.mat.reloj = reloj;

  var NIVELES_RELOJ = [
    { curso: 1, desc: 'Las horas en punto' },
    { curso: 1, desc: 'En punto y y media' },
    { curso: 2, desc: 'Y cuarto y menos cuarto' },
    { curso: 2, desc: 'Reloj digital y de agujas' },
    { curso: 3, desc: 'Leer la hora de 5 en 5 minutos' },
    { curso: 4, desc: '¿Cuánto tiempo pasa?' },
    { curso: 5, desc: 'Horas, minutos y segundos' }
  ];
  MM.registrar({
    id: 'reloj', bloque: 'medida', titulo: 'El reloj',
    temas: [{ c: 1, t: 12 }, { c: 2, t: 3 }, { c: 2, t: 4 }, { c: 3, t: 11 }, { c: 4, t: 9 }, { c: 5, t: 9 }],
    niveles: NIVELES_RELOJ,
    pista: function (nivel) {
      if (nivel >= 6) return 'Cuenta primero hasta la hora en punto siguiente y después lo que falta. Una hora tiene 60 minutos y un minuto, 60 segundos.';
      return 'La aguja corta (azul) marca la hora. La larga (roja) marca los minutos: arriba, en el 12, es «en punto»; abajo, en el 6, es «y media».';
    },
    generar: function (nivel, ctx) {
      var h = R(1, 12), m, ops, i;
      if (nivel <= 3) {
        m = nivel === 1 ? 0 : nivel === 2 ? MM.pick([0, 30]) : MM.pick([15, 45, 15, 45, 0, 30]);
        var cand = [[h, m]];
        function anadir(o) { if (!cand.some(function (c) { return c[0] === o[0] && c[1] === o[1]; })) cand.push(o); }
        // Distractores: otra hora, y la confusión típica (y cuarto / menos cuarto, en punto / y media).
        if (m === 0) anadir([12 - h || 12, 0]); else anadir([h, m === 15 ? 45 : m === 45 ? 15 : 0]);
        while (cand.length < (ctx.apoyo ? 2 : 3)) anadir([R(1, 12), m]);
        cand = cand.slice(0, ctx.apoyo ? 2 : 3);
        cand = MM.shuffle(cand);
        ops = cand.map(function (c) { return fraseHora(c[0], c[1]); });
        return {
          enunciado: '¿Qué hora marca el reloj?',
          escena: A.escena(function () { return reloj(h, m); }),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(fraseHora(h, m)), tipoError: 'hora' },
          explicacion: 'La aguja corta señala ' + (m === 45 ? 'casi las ' + HORAS[h % 12 + 1] : (m === 0 ? 'el ' : 'después del ') + h) + ' y la larga, ' + (m === 0 ? 'el 12: en punto' : m === 30 ? 'el 6: y media' : m === 15 ? 'el 3: y cuarto' : 'el 9: menos cuarto') + '. Son ' + fraseHora(h, m) + '.'
        };
      }
      if (nivel === 4) {
        m = MM.pick([0, 15, 30, 45]);
        var cs = [[h, m], [h, (m + 30) % 60], [h % 12 + 1, m]];
        cs = MM.shuffle(ctx.apoyo ? cs.slice(0, 2) : cs);   // la primera (la buena) siempre está
        var idx = -1; cs.forEach(function (c, k) { if (c[0] === h && c[1] === m) idx = k; });
        return {
          enunciado: '¿Qué reloj marca la misma hora que el reloj digital?',
          leer: '¿Qué reloj marca ' + fraseHora(h, m) + '?',
          escena: A.escena(function () { return relojDigital(h, m); }),
          respuesta: { tipo: 'opcion', opciones: cs.map(function (c) { return reloj(c[0], c[1], 110); }), correcta: idx, tipoError: 'hora', texto: digital(h, m) },
          explicacion: digital(h, m) + ' son ' + fraseHora(h, m) + '.'
        };
      }
      if (nivel === 5) {
        m = R(0, 11) * 5;
        return {
          enunciado: 'Escribe la hora que marca el reloj, como en un reloj digital.',
          leer: 'Escribe la hora que marca el reloj.',
          escena: A.escena(function () { return reloj(h, m); }),
          respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ':', { h: 1 }], valores: [h, m], cifras: [2, 2], tipoError: 'hora', texto: digital(h, m) },
          explicacion: 'Son ' + fraseHora(h, m) + ': ' + digital(h, m) + '. La aguja larga cuenta de 5 en 5: en el ' + (m / 5 || 12) + ' son ' + m + ' minutos.'
        };
      }
      if (nivel === 6) {
        var h1 = R(7, 18), m1 = R(0, 11) * 5, dur = R(3, ctx.apoyo ? 12 : 24) * 5, fin = h1 * 60 + m1 + dur;
        var h2 = Math.floor(fin / 60), m2 = fin % 60;
        return {
          enunciado: 'La actividad empieza a las ' + digital(h1, m1) + ' y termina a las ' + digital(h2, m2) + '. ¿Cuántos minutos dura?',
          escena: A.escena(function () { return A.fila([relojDigital(h1, m1), MM.el('span', { class: 'signo-grande', text: '➜' }), relojDigital(h2, m2)]); }),
          respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' minutos'], valores: [dur], cifras: [3] },
          explicacion: 'De ' + digital(h1, m1) + ' a ' + digital(h2, m2) + ' pasan ' + dur + ' minutos' + (dur >= 60 ? ' (' + Math.floor(dur / 60) + ' h y ' + dur % 60 + ' min)' : '') + '.'
        };
      }
      var tipo = R(1, 3);
      if (tipo === 1) { var hh = R(1, 4), mm = R(1, 11) * 5; return { enunciado: '¿Cuántos minutos son ' + hh + ' h y ' + mm + ' min?', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' min'], valores: [hh * 60 + mm], cifras: [3] }, explicacion: hh + ' h = ' + hh * 60 + ' min; ' + hh * 60 + ' + ' + mm + ' = ' + (hh * 60 + mm) + ' min.' }; }
      if (tipo === 2) { var mi = R(2, 9); return { enunciado: '¿Cuántos segundos son ' + mi + ' minutos?', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' s'], valores: [mi * 60], cifras: [3] }, explicacion: 'Cada minuto tiene 60 segundos: ' + mi + ' × 60 = ' + mi * 60 + ' s.' }; }
      var tot = R(61, 290);
      return { enunciado: '¿Cuántas horas y minutos son ' + tot + ' minutos?', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' h y ', { h: 1 }, ' min'], valores: [Math.floor(tot / 60), tot % 60], cifras: [1, 2] },
        explicacion: tot + ' min = ' + Math.floor(tot / 60) + ' × 60 + ' + tot % 60 + ': ' + Math.floor(tot / 60) + ' h y ' + tot % 60 + ' min.' };
    }
  });

  // ================================================================ Calendario
  var DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function calendario(mes, empieza, dias, marca) {
    var t = MM.el('table', { class: 'calendario' });
    t.appendChild(MM.el('caption', { text: MESES[mes] }));
    t.appendChild(MM.el('tr', {}, DIAS.map(function (d) { return MM.el('th', { text: d.slice(0, 2).toUpperCase(), title: d }); })));
    var tr = MM.el('tr'), col = 0;
    for (var i = 0; i < empieza; i++) { tr.appendChild(MM.el('td')); col++; }
    for (var d = 1; d <= dias; d++) {
      tr.appendChild(MM.el('td', { class: marca && marca.indexOf(d) >= 0 ? 'marcado' : '', text: d }));
      col++;
      if (col === 7) { t.appendChild(tr); tr = MM.el('tr'); col = 0; }
    }
    if (col) t.appendChild(tr);
    return t;
  }
  MM.registrar({
    id: 'calendario', bloque: 'medida', titulo: 'Días, meses y calendario',
    temas: [{ c: 1, t: 11 }, { c: 2, t: 2 }, { c: 4, t: 9 }, { c: 5, t: 9 }],
    niveles: [
      { curso: 1, desc: 'Ayer, hoy y mañana' },
      { curso: 1, desc: 'El orden de los días de la semana' },
      { curso: 2, desc: 'El orden de los meses' },
      { curso: 2, desc: 'Leer un calendario: ¿qué día de la semana es?' },
      { curso: 3, desc: '¿Cuántos días faltan? (con calendario)' },
      { curso: 4, desc: 'Semana, mes, año, década y siglo' }
    ],
    pista: function (nivel) { return nivel <= 2 ? 'Di los días de la semana en orden: lunes, martes, miércoles, jueves, viernes, sábado y domingo.' : nivel === 3 ? 'Di los meses en orden empezando por enero.' : 'Busca el número en el calendario y sube hasta la fila de arriba para ver el día de la semana.'; },
    generar: function (nivel, ctx) {
      var i, ops;
      if (nivel === 1) {
        i = R(0, 6); var cual = MM.pick(['mañana', 'ayer']), bueno = DIAS[(i + (cual === 'mañana' ? 1 : 6)) % 7];
        ops = MM.shuffle([bueno, DIAS[(i + (cual === 'mañana' ? 6 : 1)) % 7], DIAS[i]].slice(0, ctx.apoyo ? 2 : 3));
        if (ops.indexOf(bueno) < 0) ops[0] = bueno;
        return { enunciado: 'Hoy es ' + DIAS[i] + '. ¿Qué día ' + (cual === 'mañana' ? 'será mañana' : 'fue ayer') + '?',
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(bueno) }, explicacion: 'Si hoy es ' + DIAS[i] + ', ' + (cual === 'mañana' ? 'mañana será ' : 'ayer fue ') + bueno + '.' };
      }
      if (nivel === 2 || nivel === 3) {
        var lista = nivel === 2 ? DIAS : MESES, n = lista.length; i = R(0, n - 1);
        var desp = MM.pick([1, -1]), b = lista[(i + desp + n) % n];
        var cand = MM.shuffle(lista.filter(function (x) { return x !== b && x !== lista[i]; })).slice(0, ctx.apoyo ? 1 : 2);
        ops = MM.shuffle([b].concat(cand));
        return { enunciado: '¿Qué ' + (nivel === 2 ? 'día' : 'mes') + ' va justo ' + (desp === 1 ? 'después' : 'antes') + ' de ' + lista[i] + '?',
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(b) }, explicacion: 'En orden: …' + lista[(i - 1 + n) % n] + ', ' + lista[i] + ', ' + lista[(i + 1) % n] + '…' };
      }
      var mes = R(0, 11), dias = [31, 30, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mes], emp = R(0, 6);
      if (nivel === 4) {
        var d = R(1, dias), ds = DIAS[(emp + d - 1) % 7];
        ops = ctx.apoyo ? MM.shuffle([ds, DIAS[(emp + d) % 7]]) : DIAS.slice();
        return { enunciado: 'Mira el calendario de ' + MESES[mes] + '. ¿Qué día de la semana es el ' + d + '?',
          escena: A.escena(function () { return calendario(mes, emp, dias, [d]); }),
          respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(ds) }, explicacion: 'El ' + d + ' de ' + MESES[mes] + ' cae en ' + ds + '.' };
      }
      if (nivel === 5) {
        var a = R(1, dias - 12), b2 = a + R(3, 12);
        return { enunciado: 'Hoy es ' + a + ' de ' + MESES[mes] + '. La excursión es el ' + b2 + '. ¿Cuántos días faltan?',
          escena: A.escena(function () { return calendario(mes, emp, dias, [a, b2]); }),
          respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' días'], valores: [b2 - a], cifras: [2] }, explicacion: 'Del ' + a + ' al ' + b2 + ' faltan ' + b2 + ' − ' + a + ' = ' + (b2 - a) + ' días.' };
      }
      var P = MM.pick([['semanas', 'días', 7], ['años', 'meses', 12], ['décadas', 'años', 10], ['siglos', 'años', 100], ['lustros', 'años', 5]]), k = R(2, 6);
      return { enunciado: '¿Cuántos ' + P[1] + ' son ' + k + ' ' + P[0] + '?', respuesta: { tipo: 'numeros', valores: [k * P[2]] },
        explicacion: 'Cada ' + P[0].replace(/s$/, '').replace(/de$/, 'da').replace(/ño$/, 'ño') + ' tiene ' + P[2] + ' ' + P[1] + ': ' + k + ' × ' + P[2] + ' = ' + k * P[2] + '.' };
    }
  });

  // ================================================================ Dinero
  function moneda(c) {
    var t = c >= 100 ? (c / 100) + ' €' : c + ' c';
    var cl = c === 200 ? 'm-euro2' : c === 100 ? 'm-euro' : c >= 10 ? 'm-oro' : 'm-cobre';
    return MM.el('span', { class: 'moneda ' + cl, text: t });
  }
  function billete(e) { return MM.el('span', { class: 'billete b' + e, text: e + ' €' }); }
  function dinero(lista) { // lista en céntimos
    return MM.el('div', { class: 'monedas' }, lista.sort(function (a, b) { return b - a; }).map(function (c) { return c >= 500 ? billete(c / 100) : moneda(c); }));
  }
  function repartirEn(total, valores) { var out = []; valores.forEach(function (v) { while (total >= v) { out.push(v); total -= v; } }); return out; }
  var COSAS = [['🧸', 'un osito'], ['📚', 'un libro'], ['⚽', 'una pelota'], ['🍦', 'un helado'], ['🎈', 'un globo'], ['🧃', 'un zumo'], ['🪁', 'una cometa'], ['🎒', 'una mochila'], ['🖍️', 'unas ceras']];
  MM.registrar({
    id: 'dinero', bloque: 'medida', titulo: 'Monedas y billetes',
    temas: [{ c: 1, t: 10 }, { c: 2, t: 12 }, { c: 3, t: 11 }],
    niveles: [
      { curso: 1, desc: 'Contar euros (monedas de 1 y 2 € y billetes)' },
      { curso: 1, desc: 'Contar céntimos' },
      { curso: 2, desc: '¿Me llega para comprarlo?' },
      { curso: 2, desc: 'La vuelta (euros)' },
      { curso: 3, desc: 'Euros y céntimos, y la vuelta' }
    ],
    pista: function (nivel) { return nivel === 2 ? 'Empieza por las monedas más grandes y ve sumando.' : nivel >= 4 ? 'La vuelta es lo que pagas menos lo que cuesta. Puedes contar hacia delante desde el precio hasta lo que pagas.' : 'Cuenta primero los billetes, después las monedas de 2 € y al final las de 1 €.'; },
    generar: function (nivel, ctx) {
      var cosa = MM.pick(COSAS), total, lista;
      if (nivel === 1) {
        total = R(3, ctx.apoyo ? 12 : 25);
        lista = repartirEn(total * 100, MM.pick([[1000, 500, 200, 100], [500, 200, 100], [200, 100]]));
        return { enunciado: '¿Cuántos euros hay?', escena: A.escena(function () { return dinero(lista.slice()); }),
          respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' €'], valores: [total], cifras: [2] }, explicacion: 'En total hay ' + total + ' €.' };
      }
      if (nivel === 2) {
        total = R(8, ctx.apoyo ? 40 : 95);
        lista = repartirEn(total, [50, 20, 10, 5, 2, 1]);
        return { enunciado: '¿Cuántos céntimos hay?', escena: A.escena(function () { return dinero(lista.slice()); }),
          respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' céntimos'], valores: [total], cifras: [2] }, explicacion: 'En total hay ' + total + ' céntimos.' };
      }
      if (nivel === 3) {
        var tengo = R(4, 20), precio = Math.max(1, tengo + MM.pick([-3, -2, -1, 1, 2, 3]));
        lista = repartirEn(tengo * 100, [1000, 500, 200, 100]);
        return { enunciado: cosa[0] + ' ' + cosa[1].charAt(0).toUpperCase() + cosa[1].slice(1) + ' cuesta ' + precio + ' €. Con este dinero, ¿te llega para comprarlo?',
          escena: A.escena(function () { return dinero(lista.slice()); }),
          respuesta: { tipo: 'opcion', opciones: ['👍 Sí, me llega', '👎 No me llega'], correcta: tengo >= precio ? 0 : 1, leer: false },
          explicacion: 'Tienes ' + tengo + ' € y cuesta ' + precio + ' €: ' + (tengo >= precio ? 'te llega.' : 'te faltan ' + (precio - tengo) + ' €.') };
      }
      if (nivel === 4) {
        var paga = MM.pick([5, 10, 20, 50]), cuesta = R(1, paga - 1);
        return { enunciado: cosa[1].charAt(0).toUpperCase() + cosa[1].slice(1) + ' cuesta ' + cuesta + ' €. Pagas con un billete de ' + paga + ' €. ¿Cuánto te devuelven?',
          escena: A.escena(function () { return A.fila([MM.el('span', { class: 'tarjeta-emoji', text: cosa[0] }), billete(paga)]); }),
          respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' €'], valores: [paga - cuesta], cifras: [2] }, explicacion: paga + ' − ' + cuesta + ' = ' + (paga - cuesta) + ' €.' };
      }
      var pc = R(21, 359) * 5, con = Math.ceil(pc / 500) * 500 + (Math.random() < 0.5 ? 0 : 500);
      if (con === pc) con += 500;
      var v = con - pc;
      if (Math.random() < 0.5) {
        lista = repartirEn(pc, [1000, 500, 200, 100, 50, 20, 10, 5]);
        return { enunciado: '¿Cuánto dinero hay? Escribe los euros y los céntimos.', escena: A.escena(function () { return dinero(lista.slice()); }),
          respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ',', { h: 1 }, ' €'], valores: [Math.floor(pc / 100), pc % 100], cifras: [2, 2], texto: (pc / 100).toFixed(2).replace('.', ',') + ' €' },
          explicacion: 'Hay ' + Math.floor(pc / 100) + ' euros y ' + pc % 100 + ' céntimos: ' + (pc / 100).toFixed(2).replace('.', ',') + ' €.' };
      }
      return { enunciado: cosa[1].charAt(0).toUpperCase() + cosa[1].slice(1) + ' cuesta ' + (pc / 100).toFixed(2).replace('.', ',') + ' €. Pagas con ' + con / 100 + ' €. ¿Cuánto te devuelven?',
        respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ',', { h: 1 }, ' €'], valores: [Math.floor(v / 100), v % 100], cifras: [2, 2], texto: (v / 100).toFixed(2).replace('.', ',') + ' €' },
        explicacion: (con / 100) + ' € − ' + (pc / 100).toFixed(2).replace('.', ',') + ' € = ' + (v / 100).toFixed(2).replace('.', ',') + ' €.' };
    }
  });

  // ================================================================ Escalera de unidades (longitud, masa, capacidad)
  var ESCALERAS = {
    longitud: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'],
    masa: ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'],
    capacidad: ['kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL']
  };
  function escalera(lista, desde, hasta) {
    return MM.el('div', { class: 'escalera' }, lista.map(function (u, i) {
      return MM.el('span', { class: 'peldano' + (i === desde ? ' desde' : '') + (i === hasta ? ' hasta' : ''), style: { marginTop: (i * 0.5) + 'em' }, text: u });
    }).concat([MM.el('span', { class: 'escalera-nota', text: 'Cada escalón hacia abajo: × 10' })]));
  }
  /** Pasar de una unidad a otra de la escalera (solo resultados enteros). */
  function conversion(tipo, maxSaltos, ctx) {
    var L = ESCALERAS[tipo], i, j, v, res, guard = 0;
    do {
      i = R(0, L.length - 1); j = R(0, L.length - 1); guard++;
    } while (guard < 100 && (i === j || Math.abs(i - j) > maxSaltos));
    if (j > i) { v = R(2, 9) * (Math.random() < 0.3 ? 10 : 1); res = v * Math.pow(10, j - i); }
    else { res = R(2, 9); v = res * Math.pow(10, i - j); }
    return {
      enunciado: MM.conPuntos(v) + ' ' + L[i] + ' = ¿cuántos ' + L[j] + '?',
      leer: '¿Cuántos ' + L[j] + ' son ' + v + ' ' + L[i] + '?',
      escena: ctx.apoyo ? A.escena(function () { return escalera(L, i, j); }) : null,
      respuesta: { tipo: 'numeros', plantilla: [MM.conPuntos(v) + ' ' + L[i] + ' = ', { h: 0 }, ' ' + L[j]], valores: [res], tipoError: 'unidades', texto: MM.conPuntos(res) + ' ' + L[j] },
      explicacion: (j > i ? 'Bajas ' + (j - i) + ' escalón' + (j - i > 1 ? 'es' : '') + ': multiplicas por ' + MM.conPuntos(Math.pow(10, j - i)) : 'Subes ' + (i - j) + ' escalón' + (i - j > 1 ? 'es' : '') + ': divides entre ' + MM.conPuntos(Math.pow(10, i - j))) + '. ' + MM.conPuntos(v) + ' ' + L[i] + ' = ' + MM.conPuntos(res) + ' ' + L[j] + '.'
    };
  }
  function complejaAIncompleja(grande, pequena, factor, ctx) {
    var a = R(1, 9), b = R(1, factor - 1), tot = a * factor + b;
    if (Math.random() < 0.5) {
      return { enunciado: a + ' ' + grande + ' y ' + b + ' ' + pequena + ', ¿cuántos ' + pequena + ' son en total?',
        respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' ' + pequena], valores: [tot], tipoError: 'unidades', texto: MM.conPuntos(tot) + ' ' + pequena },
        explicacion: a + ' ' + grande + ' = ' + MM.conPuntos(a * factor) + ' ' + pequena + '; más ' + b + ': ' + MM.conPuntos(tot) + ' ' + pequena + '.' };
    }
    return { enunciado: 'Escribe ' + MM.conPuntos(tot) + ' ' + pequena + ' en ' + grande + ' y ' + pequena + '.',
      respuesta: { tipo: 'numeros', plantilla: [MM.conPuntos(tot) + ' ' + pequena + ' = ', { h: 0 }, ' ' + grande + ' y ', { h: 1 }, ' ' + pequena], valores: [a, b], cifras: [1, String(factor).length - 1], tipoError: 'unidades' },
      explicacion: 'En ' + MM.conPuntos(tot) + ' ' + pequena + ' caben ' + a + ' ' + grande + ' (' + MM.conPuntos(a * factor) + ' ' + pequena + ') y sobran ' + b + ' ' + pequena + '.' };
  }
  function elegirUnidad(lista, unidades, ctx) {
    var x = MM.pick(lista), ops = ctx.apoyo ? MM.shuffle([x[1], MM.pick(unidades.filter(function (u) { return u !== x[1]; }))]) : unidades.slice();
    return { enunciado: '¿Qué unidad usarías para medir ' + x[0] + '?', respuesta: { tipo: 'opcion', opciones: ops, correcta: ops.indexOf(x[1]), grandes: true, leer: false, tipoError: 'unidades' },
      explicacion: 'Para ' + x[0] + ' lo mejor es ' + x[1] + '.' };
  }

  // ================================================================ Longitud
  var MEDIR_LONG = [['el largo de un lápiz', 'cm'], ['la altura de una puerta', 'm'], ['la distancia entre dos ciudades', 'km'], ['el largo de un campo de fútbol', 'm'],
    ['el ancho de un libro', 'cm'], ['un viaje en coche', 'km'], ['la altura de un árbol', 'm'], ['el largo de una goma de borrar', 'cm'], ['una carrera de maratón', 'km'],
    ['el largo de una piscina', 'm'], ['el largo de un río', 'km'], ['el largo de un dedo', 'cm'], ['la altura de una casa', 'm'], ['el largo de una cuchara', 'cm']];
  function regla(largo, emoji) {
    var W = 34, hijos = [S('rect', { x: 10, y: 50, width: 16 * W + 10, height: 46, rx: 6, fill: '#fff3c4', stroke: '#b08900', 'stroke-width': 2 })];
    for (var i = 0; i <= 16 * 2; i++) {
      var x = 15 + i * W / 2, cm = i % 2 === 0;
      hijos.push(S('line', { x1: x, y1: 50, x2: x, y2: 50 + (cm ? 18 : 10), stroke: '#5d4037', 'stroke-width': cm ? 2 : 1 }));
      if (cm) hijos.push(S('text', { x: x, y: 88, 'text-anchor': 'middle', 'font-size': 14, fill: '#3e2723', text: i / 2 }));
    }
    hijos.push(S('rect', { x: 15, y: 18, width: largo * W, height: 22, rx: 11, fill: '#7e57c2', stroke: '#4527a0', 'stroke-width': 2 }));
    return S('svg', { viewBox: '0 0 ' + (16 * W + 30) + ' 100', class: 'mat regla', width: 16 * W + 30, role: 'img', 'aria-label': 'Regla en centímetros con un lápiz encima' }, hijos);
  }
  function clips(largo) {
    var obj = MM.el('div', { class: 'objeto-medir', style: { width: (largo * 2.4) + 'em' } });
    var fila = MM.el('div', { class: 'fila-clips' });
    for (var i = 0; i < largo; i++) fila.appendChild(MM.el('span', { class: 'clip', text: '📎' }));
    return MM.el('div', { class: 'medir-clips' }, [obj, fila]);
  }
  MM.registrar({
    id: 'longitud', bloque: 'medida', titulo: 'Medir longitudes',
    temas: [{ c: 1, t: 7 }, { c: 2, t: 10 }, { c: 3, t: 9 }, { c: 4, t: 7 }, { c: 5, t: 7 }, { c: 6, t: 6 }],
    niveles: [
      { curso: 1, desc: 'Medir con clips' },
      { curso: 2, desc: 'Medir con la regla (centímetros)' },
      { curso: 2, desc: '¿Qué unidad usarías? (cm, m, km)' },
      { curso: 3, desc: 'Metros, centímetros y kilómetros' },
      { curso: 4, desc: 'La escalera de unidades (km … mm)' },
      { curso: 4, desc: 'Formas complejas e incomplejas (2 m y 35 cm)' },
      { curso: 6, desc: 'Superficie y volumen (m², dm³…)' }
    ],
    pista: function (nivel) { return nivel <= 2 ? 'Mira dónde empieza (en el 0) y dónde acaba.' : nivel <= 4 ? '1 m = 100 cm. 1 km = 1.000 m. 1 cm = 10 mm.' : 'En la escalera, cada escalón hacia abajo multiplica por 10; hacia arriba, divide entre 10.'; },
    generar: function (nivel, ctx) {
      var n;
      if (nivel === 1) { n = R(2, ctx.apoyo ? 6 : 9); return { enunciado: '¿Cuántos clips mide la barra morada?', escena: A.escena(function () { return clips(n); }), respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' clips'], valores: [n] }, explicacion: 'Caben ' + n + ' clips de punta a punta.' }; }
      if (nivel === 2) { n = R(2, 15); return { enunciado: '¿Cuántos centímetros mide la barra morada?', escena: A.escena(function () { return regla(n); }), respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' cm'], valores: [n], cifras: [2] }, explicacion: 'Empieza en el 0 y acaba en el ' + n + ': mide ' + n + ' cm.' }; }
      if (nivel === 3) return elegirUnidad(MEDIR_LONG, ['cm', 'm', 'km'], ctx);
      if (nivel === 4) {
        var P = MM.pick([['m', 'cm', 100], ['km', 'm', 1000], ['cm', 'mm', 10]]), k = R(2, 9);
        if (Math.random() < 0.5) return { enunciado: k + ' ' + P[0] + ' = ¿cuántos ' + P[1] + '?', respuesta: { tipo: 'numeros', plantilla: [k + ' ' + P[0] + ' = ', { h: 0 }, ' ' + P[1]], valores: [k * P[2]], tipoError: 'unidades' }, explicacion: '1 ' + P[0] + ' = ' + MM.conPuntos(P[2]) + ' ' + P[1] + '; ' + k + ' ' + P[0] + ' = ' + MM.conPuntos(k * P[2]) + ' ' + P[1] + '.' };
        return { enunciado: MM.conPuntos(k * P[2]) + ' ' + P[1] + ' = ¿cuántos ' + P[0] + '?', respuesta: { tipo: 'numeros', plantilla: [MM.conPuntos(k * P[2]) + ' ' + P[1] + ' = ', { h: 0 }, ' ' + P[0]], valores: [k], tipoError: 'unidades' }, explicacion: '1 ' + P[0] + ' = ' + MM.conPuntos(P[2]) + ' ' + P[1] + ', así que ' + MM.conPuntos(k * P[2]) + ' ' + P[1] + ' son ' + k + ' ' + P[0] + '.' };
      }
      if (nivel === 5) return conversion('longitud', ctx.apoyo ? 2 : 3, ctx);
      if (nivel === 6) { var Q = MM.pick([['m', 'cm', 100], ['km', 'm', 1000]]); return complejaAIncompleja(Q[0], Q[1], Q[2], ctx); }
      var U = MM.pick([['m²', 'dm²', 100], ['dm²', 'cm²', 100], ['m³', 'dm³', 1000], ['dm³', 'cm³', 1000]]), k2 = R(2, 9);
      return { enunciado: k2 + ' ' + U[0] + ' = ¿cuántos ' + U[1] + '?', respuesta: { tipo: 'numeros', plantilla: [k2 + ' ' + U[0] + ' = ', { h: 0 }, ' ' + U[1]], valores: [k2 * U[2]], tipoError: 'unidades', texto: MM.conPuntos(k2 * U[2]) + ' ' + U[1] },
        explicacion: (U[2] === 100 ? 'En superficie, cada escalón multiplica por 100' : 'En volumen, cada escalón multiplica por 1.000') + ': ' + k2 + ' × ' + MM.conPuntos(U[2]) + ' = ' + MM.conPuntos(k2 * U[2]) + ' ' + U[1] + '.' };
    }
  });

  // ================================================================ Masa y capacidad
  var PESOS = [['🐘', 'el elefante', '🐭', 'el ratón'], ['🍉', 'la sandía', '🍒', 'la cereza'], ['🚗', 'el coche', '🚲', 'la bicicleta'], ['📚', 'los libros', '✏️', 'el lápiz'],
    ['🐮', 'la vaca', '🐔', 'la gallina'], ['🎃', 'la calabaza', '🍓', 'la fresa'], ['🛏️', 'la cama', '🪑', 'la silla'], ['🐻', 'el oso', '🐝', 'la abeja']];
  var RECIPIENTES = [['🥄', 'la cuchara'], ['☕', 'la taza'], ['🥛', 'el vaso'], ['🍾', 'la botella'], ['🛁', 'la bañera'], ['🏊', 'la piscina']];
  function balanza(izq, der, pesaIzq) {
    var g = pesaIzq ? -10 : 10;
    return S('svg', { viewBox: '0 0 300 170', width: 300, class: 'mat balanza', role: 'img', 'aria-label': 'Balanza' }, [
      S('polygon', { points: '135,160 165,160 150,80', fill: '#90a4ae' }),
      S('g', { transform: 'rotate(' + g + ' 150 80)' }, [
        S('line', { x1: 40, y1: 80, x2: 260, y2: 80, stroke: '#455a64', 'stroke-width': 6, 'stroke-linecap': 'round' }),
        S('path', { d: 'M15,80 Q40,120 65,80', fill: '#cfd8dc', stroke: '#455a64', 'stroke-width': 3 }),
        S('path', { d: 'M235,80 Q260,120 285,80', fill: '#cfd8dc', stroke: '#455a64', 'stroke-width': 3 }),
        S('text', { x: 40, y: 72, 'text-anchor': 'middle', 'font-size': 40, text: izq }),
        S('text', { x: 260, y: 72, 'text-anchor': 'middle', 'font-size': 40, text: der })
      ])
    ]);
  }
  var MEDIR_MASA = [['el peso de una manzana', 'g'], ['el peso de una sandía', 'kg'], ['el peso de un saco de patatas', 'kg'], ['el peso de un lápiz', 'g'], ['el peso de una persona', 'kg'],
    ['el peso de una galleta', 'g'], ['el peso de un perro', 'kg'], ['el agua de una bañera', 'L'], ['una cucharada de jarabe', 'mL'], ['el agua de una piscina', 'L'],
    ['el agua de un bidón', 'L'], ['un frasco de colonia', 'mL'], ['el agua de un cubo', 'L'], ['unas gotas para los ojos', 'mL']];
  var FRACCIONES_KL = [
    ['¿Cuántos medios kilos hacen un kilo?', 2], ['¿Cuántos cuartos de kilo hacen un kilo?', 4], ['¿Cuántos medios litros hacen un litro?', 2],
    ['¿Cuántos cuartos de litro hacen un litro?', 4], ['¿Cuántos cuartos de litro hacen medio litro?', 2], ['¿Cuántos cuartos de kilo hacen medio kilo?', 2],
    ['Medio kilo y medio kilo, ¿cuántos kilos son?', 1], ['Cuatro cuartos de litro, ¿cuántos litros son?', 1], ['¿Cuántos medios litros hay en 2 litros?', 4],
    ['¿Cuántos cuartos de kilo hay en 2 kilos?', 8]];
  MM.registrar({
    id: 'masa-capacidad', bloque: 'medida', titulo: 'Peso (masa) y capacidad',
    temas: [{ c: 1, t: 4 }, { c: 1, t: 8 }, { c: 2, t: 11 }, { c: 3, t: 10 }, { c: 4, t: 8 }, { c: 5, t: 7 }, { c: 6, t: 6 }],
    niveles: [
      { curso: 1, desc: '¿Qué pesa más? ¿Dónde cabe más?' },
      { curso: 2, desc: 'Kilo, medio y cuarto; litro, medio y cuarto' },
      { curso: 2, desc: '¿Qué unidad usarías? (kg, g, L, mL)' },
      { curso: 3, desc: 'Kilos y gramos; litros y mililitros' },
      { curso: 4, desc: 'La escalera de unidades (kg … mg, kL … mL)' },
      { curso: 5, desc: 'Formas complejas e incomplejas (2 kg y 300 g)' }
    ],
    pista: function (nivel) { return nivel === 1 ? 'En la balanza, el plato que baja es el que pesa más.' : nivel === 2 ? 'Un kilo son 2 medios kilos o 4 cuartos de kilo. Con el litro pasa igual.' : nivel >= 4 ? 'Cada escalón hacia abajo multiplica por 10. 1 kg = 1.000 g; 1 L = 1.000 mL.' : 'Las cosas ligeras se miden en gramos y las pesadas, en kilos.'; },
    generar: function (nivel, ctx) {
      if (nivel === 1) {
        if (Math.random() < 0.5) {
          var p = MM.pick(PESOS), izqPesa = Math.random() < 0.5;
          var izq = izqPesa ? [p[0], p[1]] : [p[2], p[3]], der = izqPesa ? [p[2], p[3]] : [p[0], p[1]];
          var ops = [izq[1], der[1]];
          return { enunciado: '¿Qué pesa más?', escena: A.escena(function () { return balanza(izq[0], der[0], izqPesa); }),
            respuesta: { tipo: 'opcion', opciones: ops, correcta: izqPesa ? 0 : 1 }, explicacion: 'El plato de ' + p[1] + ' baja: pesa más.' };
        }
        var ix = MM.shuffle([0, 1, 2, 3, 4, 5]).slice(0, 2), a = RECIPIENTES[ix[0]], b = RECIPIENTES[ix[1]];
        var ops2 = [a[0] + ' ' + a[1], b[0] + ' ' + b[1]];
        return { enunciado: '¿Dónde cabe más agua?', respuesta: { tipo: 'opcion', opciones: ops2, correcta: ix[0] > ix[1] ? 0 : 1, grandes: false },
          explicacion: 'En ' + (ix[0] > ix[1] ? a[1] : b[1]) + ' cabe más agua.' };
      }
      if (nivel === 2) { var f = MM.pick(FRACCIONES_KL), o = [1, 2, 3, 4, 8].filter(function (x) { return x !== f[1]; }); var ops3 = MM.shuffle([f[1]].concat(MM.shuffle(o).slice(0, 2))); return { enunciado: f[0], respuesta: { tipo: 'opcion', opciones: ops3, correcta: ops3.indexOf(f[1]), grandes: true }, explicacion: 'Un kilo (o un litro) son 2 medios o 4 cuartos. La respuesta es ' + f[1] + '.' }; }
      if (nivel === 3) return elegirUnidad(MEDIR_MASA, ['g', 'kg', 'mL', 'L'], ctx);
      if (nivel === 4) {
        var P = MM.pick([['kg', 'g'], ['L', 'mL']]), k = R(2, 9);
        var extra = MM.pick([['medio ' + (P[0] === 'kg' ? 'kilo' : 'litro'), 500], ['un cuarto de ' + (P[0] === 'kg' ? 'kilo' : 'litro'), 250], [null, 0]]);
        if (extra[0]) return { enunciado: '¿Cuántos ' + P[1] + ' son ' + extra[0] + '?', respuesta: { tipo: 'numeros', plantilla: [{ h: 0 }, ' ' + P[1]], valores: [extra[1]], tipoError: 'unidades' }, explicacion: '1 ' + P[0] + ' = 1.000 ' + P[1] + '; ' + extra[0] + ' = ' + extra[1] + ' ' + P[1] + '.' };
        if (Math.random() < 0.5) return { enunciado: k + ' ' + P[0] + ' = ¿cuántos ' + P[1] + '?', respuesta: { tipo: 'numeros', plantilla: [k + ' ' + P[0] + ' = ', { h: 0 }, ' ' + P[1]], valores: [k * 1000], tipoError: 'unidades' }, explicacion: '1 ' + P[0] + ' = 1.000 ' + P[1] + '; ' + k + ' ' + P[0] + ' = ' + MM.conPuntos(k * 1000) + ' ' + P[1] + '.' };
        return { enunciado: MM.conPuntos(k * 1000) + ' ' + P[1] + ' = ¿cuántos ' + P[0] + '?', respuesta: { tipo: 'numeros', plantilla: [MM.conPuntos(k * 1000) + ' ' + P[1] + ' = ', { h: 0 }, ' ' + P[0]], valores: [k], tipoError: 'unidades' }, explicacion: 'Cada 1.000 ' + P[1] + ' son 1 ' + P[0] + ': ' + k + ' ' + P[0] + '.' };
      }
      if (nivel === 5) return conversion(MM.pick(['masa', 'capacidad']), ctx.apoyo ? 2 : 3, ctx);
      var Q = MM.pick([['kg', 'g', 1000], ['L', 'mL', 1000]]);
      return complejaAIncompleja(Q[0], Q[1], Q[2], ctx);
    }
  });
})(window.MM);
