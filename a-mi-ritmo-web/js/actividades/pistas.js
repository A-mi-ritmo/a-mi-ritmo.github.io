/* Pistas (💡) por habilidad. Solo se usan si el ejercicio no trae su propia pista.
   Son consejos de estrategia, nunca la solución. */
(function (MM) {
  'use strict';
  var P = {
    'contar': function (n) { return n >= 4 ? 'Un marco lleno o un paquete son 10. Cuenta de 10 en 10 y después los sueltos.' : 'Toca cada objeto con el dedo mientras cuentas, sin saltarte ninguno.'; },
    'leer-escribir': function (n) { return n >= 4 ? 'Pulsa 🔊 para oír el número. Primero escribe las decenas (D) y después las unidades (U).' : 'Pulsa 🔊 para oír el número.'; },
    'tabla100': function () { return 'Cada fila empieza en un número acabado en 1: 1, 11, 21, 31… Busca primero la fila de la decena.'; },
    'comparar': function (n) { return n === 1 ? 'Empareja un objeto de arriba con uno de abajo. Gana la fila a la que le sobran.' : 'Compara primero las centenas, después las decenas y al final las unidades.'; },
    'valor-posicional': function (n) { return n === 1 ? 'Cuenta en voz alta cada vez que metas uno en la bolsa. Para al llegar a 10.' : 'Cada barra larga es una decena (10) y cada cubito suelto es una unidad (1).'; },
    'recta': function () { return 'Mira los números que sí están escritos y cuenta las rayitas que hay entre ellos.'; },
    'unir-puntos': function () { return 'Busca siempre el número siguiente. Si te pierdes, di la serie en voz alta.'; },
    'sumas-restas': function (n) { return n <= 2 ? 'Cuenta todas las fichas, o los que quedan sin tachar.' : n <= 5 ? 'Completa primero el 10 y luego suma lo que sobra.' : 'Separa decenas y unidades: suma o resta las decenas por un lado y las unidades por otro.'; },
    'dobles-amigos': function (n) { return n === 1 || n === 3 ? 'Un doble es sumar el mismo número dos veces, como 4 + 4.' : 'Piensa cuánto falta para llegar a la decena siguiente.'; },
    'contar-desde': function () { return 'Empieza en el primer número y cuenta los saltos con los dedos.'; },
    'multiplicar': function () { return 'Multiplicar es sumar varias veces el mismo número. Cuenta de tantos en tantos.'; },
    'repartir': function () { return 'Reparte de uno en uno, como cuando repartes cartas, hasta que no quede nada.'; },
    'problemas': function () { return 'Lee despacio. ¿Junta cosas (sumar), quita (restar), hace grupos iguales (multiplicar) o reparte (dividir)?'; },
    'fracciones': function () { return 'El número de abajo dice en cuántas partes iguales se parte. El de arriba, cuántas partes coges.'; },
    'decimales': function () { return 'Lo que va antes de la coma son unidades enteras. Lo de después son trocitos: décimas o céntimos.'; }
  };
  Object.keys(P).forEach(function (id) { if (MM.HABILIDADES[id] && !MM.HABILIDADES[id].pista) MM.HABILIDADES[id].pista = P[id]; });
})(window.MM);
