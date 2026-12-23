/* Lectura: herramientas comunes.
   - Separador de sílabas en castellano, sílaba tónica y rima.
   - Palabras con sílabas en colores, tarjetas con dibujo y audio.
   - Formas de responder: elegir varias, clasificar en grupos y escribir (teclado de pantalla o físico).
   - Clasificación de errores de escritura para el panel (omisión, inversión, letras que se confunden…). */
(function (MM) {
  'use strict';
  var L = MM.lec = {};

  // ================================================================ Letras y sílabas
  var VOCALES = 'aeiouáéíóúü';
  var FUERTES = 'aeoáéóíú';      // í y ú acentuadas rompen el diptongo (rí-o, pa-ís)
  var TILDES = { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'ü': 'u' };

  L.quitarTildes = function (s) { return String(s).replace(/[áéíóúü]/g, function (c) { return TILDES[c]; }).replace(/[ÁÉÍÓÚÜ]/g, function (c) { return TILDES[c.toLowerCase()].toUpperCase(); }); };
  L.esVocal = function (c) { return VOCALES.indexOf(String(c).toLowerCase()) >= 0; };

  /** Trocea la palabra en «unidades»: vocales y consonantes (ch, ll, rr, y qu/gu ante e/i cuentan como una). */
  function unidades(pal) {
    var w = pal.toLowerCase(), u = [], i = 0;
    while (i < w.length) {
      var c = w[i], d = w.slice(i, i + 2), sig = w[i + 2];
      if (d === 'ch' || d === 'll' || d === 'rr') { u.push({ t: pal.substr(i, 2), v: false }); i += 2; continue; }
      if ((c === 'q' || c === 'g') && w[i + 1] === 'u' && sig && 'eiéí'.indexOf(sig) >= 0) { u.push({ t: pal.substr(i, 2), v: false }); i += 2; continue; }
      if (c === 'y') {
        // «y» suena como vocal al final de palabra o ante consonante, detrás de vocal (rey, hoy, muy, Uruguay)
        var prevVocal = u.length && u[u.length - 1].v, sigVocal = i + 1 < w.length && L.esVocal(w[i + 1]);
        u.push({ t: pal[i], v: (prevVocal && !sigVocal) || w.length === 1, debil: true });
        i++; continue;
      }
      var esV = L.esVocal(c);
      u.push({ t: pal[i], v: esV, fuerte: esV && FUERTES.indexOf(c) >= 0 });
      i++;
    }
    return u;
  }
  var INSEPARABLES = /^(p|b|f|c|g|t|d|k)(l|r)$/;
  function inseparable(a, b) {
    var par = (a + b).toLowerCase();
    return INSEPARABLES.test(par) && par !== 'tl' && par !== 'dl';
  }

  /** Separa una palabra en sílabas: 'mariposa' → ['ma','ri','po','sa']. */
  L.silabas = function (pal) {
    var u = unidades(pal);
    // 1) núcleos: grupos de vocales seguidas; dos vocales «fuertes» seguidas se separan (hiato).
    var piezas = []; // {nucleo:true, t} o {nucleo:false, t}
    u.forEach(function (x) {
      var ult = piezas[piezas.length - 1];
      if (x.v) {
        if (ult && ult.nucleo && !(ult.fuerteFinal && x.fuerte)) { ult.t += x.t; ult.fuerteFinal = !!x.fuerte; }
        else piezas.push({ nucleo: true, t: x.t, fuerteFinal: !!x.fuerte });
      } else piezas.push({ nucleo: false, t: x.t });
    });
    // 2) reparto de consonantes entre núcleos
    var sil = [], actual = '', consPend = [];
    var vistoNucleo = false;
    piezas.forEach(function (p) {
      if (!p.nucleo) { consPend.push(p.t); return; }
      if (!vistoNucleo) { actual = consPend.join('') + p.t; consPend = []; vistoNucleo = true; return; }
      var c = consPend, n = c.length, antes = [], despues = [];
      if (n === 0) { despues = []; }
      else if (n === 1) { despues = c; }
      else if (n === 2) { if (inseparable(c[0], c[1])) despues = c; else { antes = [c[0]]; despues = [c[1]]; } }
      else if (n === 3) { if (inseparable(c[1], c[2])) { antes = [c[0]]; despues = [c[1], c[2]]; } else { antes = [c[0], c[1]]; despues = [c[2]]; } }
      else { antes = c.slice(0, n - 2); despues = c.slice(n - 2); }
      sil.push(actual + antes.join(''));
      actual = despues.join('') + p.t;
      consPend = [];
    });
    if (!vistoNucleo) return [pal];
    sil.push(actual + consPend.join(''));
    return sil;
  };

  /** Índice de la sílaba tónica (0 = primera). */
  L.tonica = function (pal, sil) {
    sil = sil || L.silabas(pal);
    for (var i = 0; i < sil.length; i++) if (/[áéíóú]/i.test(sil[i])) return i;
    if (sil.length === 1) return 0;
    return /[aeiouns]$/i.test(pal) ? sil.length - 2 : sil.length - 1;
  };
  /** Aguda, llana, esdrújula o sobresdrújula. */
  L.tipoAcento = function (pal) {
    var sil = L.silabas(pal), d = sil.length - 1 - L.tonica(pal, sil);
    return ['aguda', 'llana', 'esdrújula', 'sobresdrújula'][Math.min(d, 3)];
  };
  /** Terminación que rima (desde la vocal tónica): 'ratón' → 'on', 'zapato' → 'ato'. */
  L.rima = function (pal) {
    var sil = L.silabas(pal.toLowerCase()), k = L.tonica(pal, sil), s = sil[k];
    var pos = s.search(/[áéíóú]/);
    if (pos < 0) {
      // vocal fuerte del núcleo; si solo hay débiles (ui, iu), la segunda
      var m = s.match(/[aeo]/);
      if (m) pos = m.index;
      else { var debiles = []; for (var i = 0; i < s.length; i++) if ('iuü'.indexOf(s[i]) >= 0) debiles.push(i); pos = debiles.length ? debiles[debiles.length - 1] : 0; }
    }
    return L.quitarTildes(s.slice(pos) + sil.slice(k + 1).join(''));
  };

  /** Quita solo las tildes (no la diéresis): 'camión' → 'camion', 'pingüino' se queda igual. */
  L.sinTilde = function (s) { var T = { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U' }; return String(s).replace(/[áéíóúÁÉÍÓÚ]/g, function (c) { return T[c]; }); };
  /** Pone tilde en la vocal tónica de una palabra sin tilde, colocada en la sílaba `k` (por defecto, la tónica). */
  L.conTildeEn = function (pal, k) {
    var sil = L.silabas(pal);
    if (k == null) k = L.tonica(pal, sil);
    var s = sil[k], pos = s.search(/[aeo]/);
    if (pos < 0) { for (var i = s.length - 1; i >= 0; i--) if ('iu'.indexOf(s[i]) >= 0) { pos = i; break; } }
    if (pos < 0) return pal;
    var T = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
    sil[k] = s.slice(0, pos) + T[s[pos]] + s.slice(pos + 1);
    return sil.join('');
  };
  /** ¿Lleva tilde según las reglas generales? (no sirve para hiatos con í/ú ni para la tilde diacrítica) */
  L.llevaTilde = function (pal) {
    var t = L.tipoAcento(pal), fin = L.sinTilde(pal).slice(-1).toLowerCase();
    var vocalNS = 'aeiouns'.indexOf(fin) >= 0;
    if (t === 'aguda') return L.silabas(pal).length > 1 && vocalNS;
    if (t === 'llana') return !vocalNS;
    return true;
  };
  /** Explicación de la tilde de una palabra: «camión es aguda y acaba en n: lleva tilde». */
  L.explicarTilde = function (pal) {
    var t = L.tipoAcento(pal), fin = L.sinTilde(pal).slice(-1).toLowerCase(), lleva = L.llevaTilde(pal);
    var sil = L.silabas(pal), k = L.tonica(pal, sil);
    var base = pal + ' (' + sil.join('-') + ') es ' + t + ': suena más fuerte «' + sil[k] + '». ';
    if (t === 'aguda') return base + (sil.length === 1 ? 'Tiene una sola sílaba: no lleva tilde.' : 'Las agudas llevan tilde si acaban en vocal, n o s. Acaba en «' + fin + '»: ' + (lleva ? 'lleva tilde.' : 'no lleva tilde.'));
    if (t === 'llana') return base + 'Las llanas llevan tilde si NO acaban en vocal, n o s. Acaba en «' + fin + '»: ' + (lleva ? 'lleva tilde.' : 'no lleva tilde.');
    return base + 'Las esdrújulas llevan tilde siempre.';
  };

  // ================================================================ Dibujo de palabras
  /** Palabra con las sílabas en colores alternos (azul / rojo). opts.guiones: separa con «-». */
  L.palabraColores = function (pal, opts) {
    opts = opts || {};
    var sil = L.silabas(pal), k = opts.tonica ? L.tonica(pal, sil) : -1;
    var hijos = [];
    sil.forEach(function (s, i) {
      if (i && opts.guiones) hijos.push(MM.el('span', { class: 'sil-guion', text: '-' }));
      hijos.push(MM.el('span', { class: 'sil sil-' + (i % 2 ? 'b' : 'a') + (i === k ? ' sil-tonica' : ''), text: s }));
    });
    return MM.el('span', { class: 'palabra-colores ' + (opts.clase || '') }, hijos);
  };
  /** Tarjeta: dibujo (emoji) + palabra + botón de audio. opts.sinTexto: solo dibujo; opts.colores: sílabas en colores. */
  L.tarjeta = function (w, opts) {
    opts = opts || {};
    var texto = opts.sinTexto ? null : (opts.colores ? L.palabraColores(w.p) : MM.el('span', { class: 'tarjeta-palabra', text: w.p }));
    return MM.el('div', { class: 'tarjeta-lec ' + (opts.clase || '') }, [
      w.e ? MM.el('span', { class: 'tarjeta-emoji', 'aria-hidden': 'true', text: w.e }) : null,
      texto,
      opts.sinAudio ? null : MM.act.botonAudio(w.p)
    ]);
  };
  /** Contenido de una opción-tarjeta (sin botón de audio dentro de otro botón). */
  L.opcionTarjeta = function (w, sinTexto) {
    // Al tocarla se oye la palabra (además de quedar elegida).
    return MM.el('span', { class: 'opcion-lec', onclick: function () { MM.voz.decir(w.p); } }, [
      w.e ? MM.el('span', { class: 'tarjeta-emoji peq', 'aria-hidden': 'true', text: w.e }) : null,
      sinTexto ? MM.el('span', { class: 'solo-lector', text: w.p }) : MM.el('span', { text: w.p })
    ]);
  };
  /** Palabra con un trozo resaltado (para la corrección): ra[qu]eta. */
  L.resaltar = function (antes, trozo, despues, clase) {
    return MM.el('span', { class: 'palabra-resaltada ' + (clase || '') }, [antes, MM.el('mark', { text: trozo }), despues]);
  };

  // ================================================================ Formas de responder
  /** Elegir varias (tocar todas las que cumplen algo). fabricas: funciones que devuelven el contenido. */
  L.seleccion = function (fabricas, buenos, texto, tipoError) {
    var set = {}; buenos.forEach(function (i) { set[i] = true; });
    return {
      tipo: 'custom', texto: texto, valorCorrecto: buenos.slice().sort(function (a, b) { return a - b; }),
      montar: function (cont, modo) {
        var fila = MM.el('div', { class: 'sel-multiple' }), botones = [], bloqueado = false;
        fabricas.forEach(function (f) {
          var b = MM.el(modo === 'print' ? 'div' : 'button', { type: 'button', class: 'sel-item' }, [f()]);
          if (modo !== 'print') b.addEventListener('click', function () { if (!bloqueado) b.classList.toggle('sel'); });
          botones.push(b); fila.appendChild(b);
        });
        cont.appendChild(fila);
        if (modo === 'print') { cont.appendChild(MM.el('p', { class: 'pista', text: 'Rodea las que sean.' })); return null; }
        function elegidos() { var r = []; botones.forEach(function (b, i) { if (b.classList.contains('sel')) r.push(i); }); return r; }
        return {
          valor: elegidos,
          completo: function () { return elegidos().length > 0; },
          mensajeIncompleto: function () { return 'Toca al menos una.'; },
          mostrarSolucion: function () {
            bloqueado = true;
            botones.forEach(function (b, i) {
              b.disabled = true;
              if (set[i]) b.classList.add(b.classList.contains('sel') ? 'bien' : 'faltaba');
              else if (b.classList.contains('sel')) b.classList.add('mal');
            });
          },
          marcarBien: function () { bloqueado = true; botones.forEach(function (b, i) { b.disabled = true; if (set[i]) b.classList.add('bien'); }); }
        };
      },
      correcto: function (v) {
        var ok = v.length === buenos.length && v.every(function (i) { return set[i]; });
        return { ok: ok, tipoError: ok ? null : (tipoError || 'otro') };
      }
    };
  };

  /** Clasificar palabras en grupos: tocar la palabra y después su grupo.
      items: [{texto, grupo, leer?}]; grupos: [{id, etiqueta}] */
  L.clasificar = function (items, grupos, tipoError) {
    return {
      tipo: 'custom',
      valorCorrecto: items.map(function (x) { return grupos.findIndex(function (g) { return g.id === x.grupo; }); }),
      texto: grupos.map(function (g) { return g.etiqueta + ': ' + items.filter(function (x) { return x.grupo === g.id; }).map(function (x) { return x.texto; }).join(', '); }).join(' · '),
      montar: function (cont, modo) {
        var mesa = MM.el('div', { class: 'mesa-figuras mesa-palabras' }), cajas = [], sel = null, bloqueado = false, nodos = [];
        var filaG = MM.el('div', { class: 'grupos-clas' });
        grupos.forEach(function (g, gi) {
          var dentro = MM.el('div', { class: 'grupo-dentro' });
          var c = MM.el(modo === 'print' ? 'div' : 'button', { type: 'button', class: 'grupo-clas grupo-lec' }, [MM.el('span', { class: 'etiqueta-grupo', text: g.etiqueta }), dentro]);
          c._dentro = dentro;
          if (modo !== 'print') c.addEventListener('click', function () {
            if (bloqueado || sel == null) return;
            dentro.appendChild(nodos[sel]); nodos[sel].classList.remove('sel'); nodos[sel]._grupo = gi; sel = null;
          });
          cajas.push(c); filaG.appendChild(c);
        });
        items.forEach(function (it, i) {
          var b = MM.el(modo === 'print' ? 'span' : 'button', { type: 'button', class: 'fig-mov palabra-mov', text: it.texto });
          b._grupo = null;
          if (modo !== 'print') b.addEventListener('click', function (ev) {
            ev.stopPropagation();
            if (bloqueado) return;
            nodos.forEach(function (x) { x.classList.remove('sel'); });
            MM.voz.decir(it.leer || it.texto);
            if (sel === i) { sel = null; return; }
            sel = i; b.classList.add('sel');
          });
          nodos.push(b); mesa.appendChild(MM.el('span', { class: 'hueco-palabra' }, [b]));
        });
        cont.appendChild(mesa); cont.appendChild(filaG);
        if (modo === 'print') { cont.appendChild(MM.el('p', { class: 'pista', text: 'Une cada palabra con su grupo con una flecha.' })); return null; }
        cont.appendChild(MM.el('p', { class: 'pista', text: 'Toca una palabra y después el grupo donde va.' }));
        return {
          valor: function () { return nodos.map(function (n) { return n._grupo; }); },
          completo: function () { return nodos.every(function (n) { return n._grupo != null; }); },
          mensajeIncompleto: function () { return 'Todavía quedan palabras sin colocar.'; },
          mostrarSolucion: function () {
            bloqueado = true;
            nodos.forEach(function (n, i) {
              var bueno = grupos.findIndex(function (g) { return g.id === items[i].grupo; });
              if (n._grupo !== bueno) n.classList.add('mal-colocada');
              cajas[bueno]._dentro.appendChild(n);
            });
          },
          marcarBien: function () { bloqueado = true; cajas.forEach(function (c) { c.classList.add('bien'); }); }
        };
      },
      correcto: function (v) {
        var ok = v.every(function (g, i) { return g != null && !!grupos[g] && grupos[g].id === items[i].grupo; });
        return { ok: ok, tipoError: ok ? null : (tipoError || 'otro') };
      }
    };
  };

  /** Ordenar piezas (sílabas, letras, palabras o pasos): se tocan en orden y van ocupando los huecos.
      correctas: piezas en el orden bueno; extra: piezas de más que no se usan (trampas).
      opts: { junto: true → se escriben pegadas (sílabas, letras); vertical: true → una debajo de otra (pasos) } */
  L.ordenar = function (correctas, extra, opts) {
    opts = opts || {};
    var piezas = MM.shuffle(correctas.concat(extra || []));
    var sep = opts.junto ? '' : ' ';
    return {
      tipo: 'custom', texto: correctas.join(opts.vertical ? ' → ' : sep), valorCorrecto: correctas.slice(),
      montar: function (cont, modo) {
        var huecos = MM.el('div', { class: 'ordenar-huecos' + (opts.vertical ? ' vertical' : '') + (opts.junto ? ' junto' : '') });
        var banco = MM.el('div', { class: 'ordenar-banco' }), slots = [], fichas = [], bloqueado = false;
        correctas.forEach(function (x, i) {
          var s = MM.el(modo === 'print' ? 'span' : 'button', { type: 'button', class: 'ordenar-hueco', 'aria-label': 'Hueco ' + (i + 1) }, [opts.vertical ? MM.el('b', { text: (i + 1) + '. ' }) : null]);
          s._ficha = null; slots.push(s); huecos.appendChild(s);
          if (modo !== 'print') s.addEventListener('click', function () { if (bloqueado || !s._ficha) return; var f = s._ficha; s._ficha = null; s.removeChild(f); f._casa.appendChild(f); });
        });
        piezas.forEach(function (p) {
          var casa = MM.el('span', { class: 'ordenar-casa' });
          var f = MM.el(modo === 'print' ? 'span' : 'button', { type: 'button', class: 'ordenar-ficha', text: p });
          f._casa = casa; f._t = p;
          if (modo !== 'print') f.addEventListener('click', function () {
            if (bloqueado) return;
            MM.voz.decir(p);
            if (f.parentNode !== casa) return;   // ya colocada: se quita tocando el hueco
            var libre = slots.filter(function (s) { return !s._ficha; })[0];
            if (!libre) return;
            libre._ficha = f; libre.appendChild(f);
          });
          casa.appendChild(f); fichas.push(f); banco.appendChild(casa);
        });
        cont.appendChild(huecos); cont.appendChild(banco);
        if (modo === 'print') { cont.appendChild(MM.el('p', { class: 'pista', text: opts.vertical ? 'Numera los pasos en orden.' : 'Escribe las piezas en orden en los huecos.' })); return null; }
        cont.appendChild(MM.el('p', { class: 'pista', text: 'Toca las piezas en orden. Para quitar una, toca su hueco.' }));
        function valor() { return slots.map(function (s) { return s._ficha ? s._ficha._t : null; }); }
        return {
          valor: valor,
          completo: function () { return slots.every(function (s) { return s._ficha; }); },
          mensajeIncompleto: function () { return 'Todavía quedan huecos vacíos.'; },
          mostrarSolucion: function () {
            bloqueado = true;
            var dados = valor();
            slots.forEach(function (s, i) {
              if (s._ficha) { s.removeChild(s._ficha); }
              s.appendChild(MM.el('span', { class: 'ordenar-ficha ' + (dados[i] === correctas[i] ? 'bien' : 'corregida'), text: correctas[i] }));
            });
            banco.hidden = true;
          },
          marcarBien: function () { bloqueado = true; slots.forEach(function (s) { s.classList.add('bien'); }); banco.hidden = true; }
        };
      },
      correcto: function (v) {
        var ok = v.length === correctas.length && v.every(function (x, i) { return x === correctas[i]; });
        return { ok: ok, tipoError: ok ? null : (opts.tipoError || 'otro') };
      }
    };
  };

  // ---------------------------------------------------------------- Escribir
  var FILAS_TECLADO = ['qwertyuiop', 'asdfghjklñ', 'zxcvbnm', 'áéíóúü'];

  /** Escribir una palabra o frase. Sirve el teclado de la pantalla y el físico (Retroceso y Enter funcionan).
      opts: {esperado, alternativas: [...], grafias: {...} (para clasificar el error), sinTeclado} */
  L.escribir = function (opts) {
    var esperado = opts.esperado;
    function normal(s) { return String(s || '').trim().replace(/\s+/g, ' ').toLowerCase(); }
    return {
      tipo: 'custom', texto: esperado, valorCorrecto: esperado,
      montar: function (cont, modo) {
        if (modo === 'print') {
          cont.appendChild(MM.el('div', { class: 'linea-escribir', style: { width: Math.max(6, esperado.length * 1.1) + 'em' } }));
          return null;
        }
        var inp = MM.el('input', { class: 'campo-escribir', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false',
          inputmode: opts.tecladoSistema ? 'text' : 'none', 'aria-label': 'Escribe aquí', maxlength: esperado.length + 12 });
        var fijo = false;
        inp.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') { e.preventDefault(); var b = MM.qs('#btn-comprobar'); if (b && !b.hidden && !b.disabled) b.click(); }
        });
        var teclado = MM.el('div', { class: 'teclado-letras', 'aria-label': 'Teclado de letras' });
        function escribirTecla(t) {
          if (fijo) return;
          var a = inp.selectionStart == null ? inp.value.length : inp.selectionStart, b = inp.selectionEnd == null ? a : inp.selectionEnd;
          if (t === '⌫') {
            if (a === b && a > 0) a--;
            inp.value = inp.value.slice(0, a) + inp.value.slice(b);
          } else {
            inp.value = inp.value.slice(0, a) + t + inp.value.slice(b);
            a += t.length;
          }
          inp.focus(); inp.setSelectionRange(a, a);
        }
        if (!opts.sinTeclado) {
          FILAS_TECLADO.forEach(function (fila, fi) {
            var f = MM.el('div', { class: 'fila-teclado' + (fi === 3 ? ' fila-tildes' : '') });
            fila.split('').forEach(function (l) {
              f.appendChild(MM.el('button', { type: 'button', class: 'tecla tecla-letra', text: l, onmousedown: function (e) { e.preventDefault(); }, onclick: function () { escribirTecla(l); } }));
            });
            if (fi === 2) f.appendChild(MM.el('button', { type: 'button', class: 'tecla tecla-borrar', 'aria-label': 'Borrar', text: '⌫', onmousedown: function (e) { e.preventDefault(); }, onclick: function () { escribirTecla('⌫'); } }));
            if (fi === 3 && / /.test(esperado)) f.appendChild(MM.el('button', { type: 'button', class: 'tecla tecla-espacio', 'aria-label': 'Espacio', text: 'espacio', onmousedown: function (e) { e.preventDefault(); }, onclick: function () { escribirTecla(' '); } }));
            teclado.appendChild(f);
          });
        }
        var solucion = MM.el('div', { class: 'solucion-escrita', hidden: true });
        cont.appendChild(inp); cont.appendChild(solucion); cont.appendChild(teclado);
        return {
          valor: function () { return inp.value; },
          completo: function () { return normal(inp.value) !== ''; },
          mensajeIncompleto: function () { return 'Escribe la respuesta antes de comprobar.'; },
          enfocar: function () { setTimeout(function () { inp.focus(); }, 50); },
          mostrarSolucion: function () {
            fijo = true; inp.readOnly = true; inp.classList.add('corregido'); teclado.hidden = true;
            solucion.hidden = false; solucion.innerHTML = '';
            solucion.appendChild(MM.el('span', { class: 'suave', text: 'Se escribe: ' }));
            solucion.appendChild(opts.solucionNodo ? opts.solucionNodo() : MM.el('b', { text: esperado }));
          },
          marcarBien: function () { fijo = true; inp.readOnly = true; inp.classList.add('bien'); teclado.hidden = true; }
        };
      },
      correcto: function (v) {
        var dado = normal(v), validas = [esperado].concat(opts.alternativas || []).map(normal);
        if (validas.indexOf(dado) >= 0) return { ok: true, tipoError: null };
        return { ok: false, tipoError: L.tipoErrorEscritura(normal(esperado), dado, opts) };
      }
    };
  };

  var PARECIDAS = [['b', 'd'], ['p', 'q'], ['b', 'p'], ['d', 'q'], ['m', 'n'], ['n', 'u'], ['l', 'r'], ['f', 't'], ['a', 'e'], ['e', 'o']];
  function sonParecidas(a, b) { return PARECIDAS.some(function (p) { return (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a); }); }
  function esSubsecuencia(corta, larga) { var j = 0; for (var i = 0; i < larga.length && j < corta.length; i++) if (larga[i] === corta[j]) j++; return j === corta.length; }

  /** Clasifica un error de escritura. opts.errorOrtografico(dado) → true si el fallo es justo el de la regla. */
  L.tipoErrorEscritura = function (esp, dado, opts) {
    opts = opts || {};
    if (!dado) return 'otro';
    if (L.quitarTildes(esp) === L.quitarTildes(dado)) return 'tilde';
    if (opts.errorOrtografico && opts.errorOrtografico(dado)) return 'ortografia';
    if (dado.length < esp.length && esSubsecuencia(dado, esp)) return 'omision';
    if (dado.length > esp.length && esSubsecuencia(esp, dado)) return 'adicion';
    if (dado.length === esp.length) {
      var dif = [];
      for (var i = 0; i < esp.length; i++) if (esp[i] !== dado[i]) dif.push(i);
      if (dif.length === 2 && dif[1] === dif[0] + 1 && esp[dif[0]] === dado[dif[1]] && esp[dif[1]] === dado[dif[0]]) return 'inversion-letras';
      if (dif.length && dif.length <= 2 && dif.every(function (k) { return sonParecidas(esp[k], dado[k]); })) return 'confusion-letras';
      if (esp.split('').sort().join('') === dado.split('').sort().join('')) return 'inversion-letras';
    }
    return 'otro';
  };

  // ================================================================ Bancos de palabras
  /** Convierte 'ra(qu)eta:🏸' en {p:'raqueta', e:'🏸', antes:'ra', trozo:'qu', despues:'eta'}. */
  L.parsear = function (s) {
    var partes = s.split(':'), base = partes[0], e = partes[1] || '', pareja = /\*$/.test(base);
    base = base.replace(/\*$/, '');
    // El trozo puede estar vacío: '()oso' = aquí podría ir una letra y no va (reglas de la h).
    var m = base.match(/^(.*?)\((.*?)\)(.*)$/);
    if (!m) return { p: base, e: e, pareja: pareja };
    return { p: m[1] + m[2] + m[3], e: e, antes: m[1], trozo: m[2], despues: m[3], pareja: pareja };
  };
  /** Elige n elementos distintos al azar (sin repetir la palabra). */
  L.elegir = function (lista, n) { return MM.shuffle(lista).slice(0, n); };
})(window.MM);
