/* Lectura en voz alta con la voz del sistema (sin conexión si el sistema tiene voz en español). */
(function (MM) {
  'use strict';
  var voz = null;
  var activa = localStorage.getItem('mm_voz') !== 'off';

  function elegirVoz() {
    if (!('speechSynthesis' in window)) return;
    var voces = speechSynthesis.getVoices();
    voz = voces.filter(function (v) { return /^es[-_]ES/i.test(v.lang); })[0] ||
          voces.filter(function (v) { return /^es/i.test(v.lang); })[0] || null;
  }
  if ('speechSynthesis' in window) {
    elegirVoz();
    speechSynthesis.onvoiceschanged = elegirVoz;
  }

  MM.voz = {
    disponible: function () { return 'speechSynthesis' in window; },
    activa: function () { return activa; },
    alternar: function () {
      activa = !activa;
      localStorage.setItem('mm_voz', activa ? 'on' : 'off');
      if (!activa) this.callar();
      return activa;
    },
    /** Lee un texto. Los signos se pronuncian como palabras para que se entiendan. */
    decir: function (texto, forzar) {
      if (!this.disponible() || (!activa && !forzar) || !texto) return;
      speechSynthesis.cancel();
      function palabras(n) { n = +n; return n <= 1000 && MM.enPalabras ? MM.enPalabras(n) : String(n); }
      var t = String(texto)
        // «de 10 en 10» se dice en palabras: la voz del sistema lo leía como una fecha («10 de enero»).
        .replace(/\b(de|De) (\d{1,4}) en (\d{1,4})\b/g, function (m, de, a, b) { return de + ' ' + palabras(a) + ' en ' + palabras(b); })
        .replace(/_+|□/g, ' hueco ')
        .replace(/\s\+\s/g, ' más ')
        .replace(/\s[−-]\s/g, ' menos ')
        .replace(/\s[×x]\s/g, ' por ')
        .replace(/\s÷\s/g, ' entre ')
        .replace(/\s=\s/g, ' igual a ')
        .replace(/(\d+)\/(\d+)/g, '$1 partido por $2');
      var u = new SpeechSynthesisUtterance(t);
      u.lang = 'es-ES';
      if (voz) u.voice = voz;
      u.rate = 0.9;
      speechSynthesis.speak(u);
    },
    callar: function () { if (this.disponible()) speechSynthesis.cancel(); }
  };
})(window.MM);
