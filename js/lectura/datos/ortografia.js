/* Reglas de ortografía (datos). Cada regla es una habilidad de la app; el código está en js/lectura/ortografia.js.
   Formato de cada palabra: 'ra(qu)eta:🏸'  → entre paréntesis, el trozo que se trabaja; tras «:», el dibujo (opcional).
   '()oso' = trozo vacío (en la regla de la h: aquí no va h).
   Un «*» tras la palabra ('pe(r)a*:🍐') indica que, sin dibujo, la otra grafía también sería una palabra (pera / perra):
   esas palabras solo salen con su dibujo.
   cursos: curso de cada nivel (por defecto 5 niveles: dibujo, completar, elegir, clasificar, dictado).
   temas: curso y tema del libro donde aparece la regla (ver js/lectura/temas.js).
   El orden de la lista es el orden en que salen en el panel (más o menos, de 1º a 6º). */
(function (MM) {
  'use strict';
  var VOCAL = /[aeiouáéíóú]/;
  MM.lec.REGLAS = [
    {
      id: 'orto-mayuscula', titulo: 'Mayúscula en los nombres propios',
      regla: 'Los nombres de personas, ciudades, países, ríos y montañas se escriben con mayúscula (Lucía, Madrid, Ebro). Los demás nombres, con minúscula (mesa, perro).',
      pista: '¿Es el nombre de una persona o de un lugar concreto? Entonces va con mayúscula.',
      tipos: ['completar', 'elegir', 'clasificar'], cursos: [1, 2, 3],
      opciones: function (w) { return [w.trozo.toUpperCase(), w.trozo.toLowerCase()]; },
      grupo: function (w) { return /[A-ZÁÉÍÓÚÑ]/.test(w.trozo) ? 'mayus' : 'minus'; },
      grupos: [{ id: 'mayus', etiqueta: 'Mayúscula (nombre propio)' }, { id: 'minus', etiqueta: 'minúscula' }],
      temas: [{ c: 1, t: 5 }, { c: 1, t: 11 }, { c: 2, t: 1 }, { c: 3, t: 2 }],
      palabras: [
        '(M)adrid', '(L)ucía', '(E)spaña', '(T)oledo', '(B)urgos', '(E)bro', '(P)ablo', '(M)arta', '(S)alamanca', '(V)alladolid',
        '(A)na', '(J)uan', '(S)ofía', '(A)ndalucía', '(T)ajo', '(D)uero', '(P)irineos', '(C)anarias', '(L)uis', '(S)egovia', '(Á)vila', '(F)rancia',
        '(m)esa', '(p)erro', '(l)una', '(c)asa', '(g)ato', '(s)ol', '(t)ren', '(b)arco', '(r)ío', '(c)iudad', '(m)ontaña', '(p)ueblo',
        '(n)iño', '(á)rbol', '(l)ibro', '(c)ole', '(v)aca', '(p)laya', '(c)amino', '(f)lor'
      ]
    },
    {
      id: 'orto-c-qu', titulo: 'c / qu (sonido K)',
      regla: 'Con a, o, u se escribe c (casa, cola, cuna). Con e, i se escribe qu (queso, quince).',
      pista: 'Mira la vocal que va detrás del hueco.',
      grafias: ['c', 'qu'], extra: ['k'],
      grupos: [{ id: 'c', etiqueta: 'c → ca, co, cu' }, { id: 'qu', etiqueta: 'qu → que, qui' }],
      cursos: [1, 1, 2, 2, 3],
      temas: [{ c: 1, t: 2 }, { c: 2, t: 4 }, { c: 3, t: 8 }, { c: 4, t: 8 }],
      validar: function (w) { return w.trozo === 'c' ? /^[aouáóú]/.test(w.despues) : /^[eiéí]/.test(w.despues); },
      palabras: [
        '(c)asa:🏠', '(c)ama:🛏️', '(c)oche:🚗', '(c)onejo:🐰', '(c)ohete:🚀', '(c)aracol:🐌', '(c)amello:🐫', '(c)amión:🚚',
        '(c)ampana:🔔', '(c)orona:👑', '(c)orazón:❤️', '(c)ometa:🪁', '(c)uchara:🥄', '(c)uchillo:🔪', '(c)aramelo:🍬',
        '(c)aballo:🐴', '(c)abra:🐐', '(c)actus:🌵', 'va(c)a:🐮', 'bo(c)a:👄', 'es(c)oba:🧹', '(c)ámara:📷', 'bar(c)o:⛵',
        '(c)ola', '(c)opa', '(c)uento', '(c)uello', '(c)ueva', 'es(c)uela', 'pes(c)ado', 'músi(c)a', '(c)olor', '(c)ubo',
        '(qu)eso:🧀', 'pa(qu)ete:📦', 'ra(qu)eta:🏸', 'mos(qu)ito:🦟', 'es(qu)í:🎿', 'mante(qu)illa:🧈', 'bu(qu)e:🚢',
        '(qu)ince', 'má(qu)ina', 'eti(qu)eta', 'tran(qu)ilo', 'cha(qu)eta', '(qu)ieto', '(qu)into', '(qu)erer',
        'pe(qu)eño', 'par(qu)e', 'to(qu)e', 'ar(qu)ero', '(qu)iosco', 'bos(qu)e', 'es(qu)ina', '(qu)emar'
      ]
    },
    {
      id: 'orto-r-rr', titulo: 'r / rr',
      regla: 'Al principio de palabra y después de n, l, s, la r suena fuerte pero se escribe una sola (ratón, honrado). Entre dos vocales, si suena fuerte se escribe rr (perro); si suena suave, r (pera).',
      pista: 'Escucha si suena fuerte o suave, y mira qué hay antes del hueco.',
      grafias: ['r', 'rr'],
      grupos: [{ id: 'r', etiqueta: 'r' }, { id: 'rr', etiqueta: 'rr' }],
      cursos: [1, 1, 2, 3, 3],
      temas: [{ c: 1, t: 3 }, { c: 2, t: 12 }, { c: 3, t: 7 }, { c: 4, t: 7 }, { c: 5, t: 11 }],
      validar: function (w) {
        var antes = w.antes.slice(-1).toLowerCase(), despues = w.despues.slice(0, 1);
        if (w.trozo === 'rr') return VOCAL.test(antes) && VOCAL.test(despues);
        return antes === '' || /[nls]/.test(antes) || (VOCAL.test(antes) && VOCAL.test(despues));
      },
      palabras: [
        '(r)atón:🐭', '(r)osa:🌹', '(r)ana:🐸', '(r)eloj:⌚', '(r)egalo:🎁', '(r)ey:🤴', '(r)obot:🤖', '(r)ayo:⚡',
        '(r)ueda', '(r)ío', '(r)opa', '(r)isa', '(r)ama', '(r)ojo',
        'pe(rr)o*:🐶', 'zo(rr)o:🦊', 'go(rr)o:🧢', 'guita(rr)a:🎸', 'a(rr)oz:🍚', 'piza(rr)a', 'to(rr)e', 'bu(rr)o',
        'ba(rr)o', 'tie(rr)a', 'co(rr)er', 'ma(rr)ón', 'ga(rr)a', 'ca(rr)era', 'bo(rr)ar', 'a(rr)iba',
        'pe(r)a*:🍐', 'lo(r)o:🦜', 'to(r)o:🐂', 'ma(r)iposa:🦋', 'co(r)ona:👑', 'ca(r)amelo:🍬', 'o(r)eja:👂',
        'na(r)anja:🍊', 'ca(r)acol:🐌', 'tije(r)as:✂️', 'pi(r)ata', 'mo(r)eno', 'ma(r)ino', 'pa(r)aguas:☂️',
        'hon(r)ado', 'En(r)ique', 'al(r)ededor', 'son(r)isa', 'en(r)edo', 'Is(r)ael', 'hon(r)a'
      ]
    },
    {
      id: 'orto-g-gu', titulo: 'g / gu (sonido G suave)',
      regla: 'Con a, o, u se escribe g (gato, goma, gusano). Con e, i se escribe gu (guerra, guitarra); esa u no suena.',
      pista: 'Mira la vocal que va detrás del hueco.',
      grafias: ['g', 'gu'],
      grupos: [{ id: 'g', etiqueta: 'g → ga, go, gu' }, { id: 'gu', etiqueta: 'gu → gue, gui' }],
      cursos: [1, 1, 2, 2, 2],
      temas: [{ c: 1, t: 10 }, { c: 2, t: 6 }],
      validar: function (w) { return w.trozo === 'g' ? /^[aouáóúlr]/.test(w.despues) : /^[eiéí]/.test(w.despues); },
      palabras: [
        '(g)ato:🐱', '(g)orro:🧢', '(g)allina:🐔', 'tortu(g)a:🐢', 'hormi(g)a:🐜', '(g)orila:🦍', '(g)afas:👓', '(g)alleta:🍪',
        '(g)lobo:🎈', '(g)ota:💧', '(g)oma', '(g)usano', 'la(g)o', 'ami(g)o', 'ma(g)o', 'a(g)ua', '(g)aviota', 'tri(g)o', 'pe(g)amento', 'ju(g)ar',
        '(gu)itarra:🎸', 'hambur(gu)esa:🍔', '(gu)erra', '(gu)isante', 'ju(gu)ete', 'ho(gu)era', 'man(gu)era', 'Mi(gu)el',
        '(gu)iño', 'á(gu)ila', 'meren(gu)e', 'se(gu)ir', '(gu)iso', '(gu)irnalda', 'al(gu)ien', 'lle(gu)é'
      ]
    },
    {
      id: 'orto-m-p-b', titulo: 'm antes de p y b',
      regla: 'Antes de p y de b se escribe m (campo, hombre). Antes de v y de las demás letras, n (invierno, canción).',
      pista: 'Mira la letra que va detrás del hueco: ¿es una p o una b?',
      grafias: ['m', 'n'],
      grupos: [{ id: 'm', etiqueta: 'm → mp, mb' }, { id: 'n', etiqueta: 'n → nv, nt, nc…' }],
      cursos: [1, 1, 2, 3, 3],
      temas: [{ c: 1, t: 9 }, { c: 2, t: 11 }, { c: 3, t: 6 }, { c: 4, t: 7 }],
      validar: function (w) { return w.trozo === 'm' ? /^[pb]/.test(w.despues) : !/^[pb]/.test(w.despues); },
      palabras: [
        'tro(m)peta:🎺', 'ca(m)pana:🔔', 'ta(m)bor:🥁', 'bo(m)bero:👨‍🚒', 'a(m)bulancia:🚑', 'ha(m)burguesa:🍔', 'lá(m)para',
        'ca(m)po', 'tie(m)po', 'sie(m)pre', 'co(m)pra', 'e(m)pujar', 'eje(m)plo', 'li(m)pio', 'ho(m)bre', 'so(m)brero',
        'ca(m)bio', 'no(m)bre', 'ha(m)bre', 'e(m)budo', 'so(m)bra', 'ti(m)bre',
        'sa(n)día:🍉', 'ca(n)guro:🦘', 'pi(n)güino:🐧', 'ma(n)zana:🍎', 'mo(n)taña:⛰️', 'pa(n)da:🐼', 'i(n)vierno', 'e(n)viar',
        'i(n)vitar', 'co(n)versar', 'co(n)vencer', 'i(n)vento', 'e(n)vase', 'e(n)fermo', 'ca(n)ción', 'ce(n)tro'
      ]
    },
    {
      id: 'orto-z-c', titulo: 'z / c (za, zo, zu, ce, ci)',
      regla: 'Con a, o, u y al final de palabra se escribe z (zapato, pozo, luz). Con e, i se escribe c (cereza, cine).',
      pista: 'Mira la vocal que va detrás del hueco.',
      grafias: ['z', 'c'],
      grupos: [{ id: 'z', etiqueta: 'z → za, zo, zu, -z' }, { id: 'c', etiqueta: 'c → ce, ci' }],
      cursos: [1, 2, 2, 3, 4],
      temas: [{ c: 1, t: 3 }, { c: 2, t: 5 }, { c: 3, t: 8 }, { c: 4, t: 8 }, { c: 6, t: 11 }],
      validar: function (w) { return w.trozo === 'z' ? (w.despues === '' || /^[aouáóú]/.test(w.despues)) : /^[eiéí]/.test(w.despues); },
      palabras: [
        'ta(z)a:☕', '(z)apato:👞', '(z)orro:🦊', '(z)anahoria:🥕', 'cora(z)ón:❤️', 'man(z)ana:🍎', 'pe(z):🐟', 'lápi(z):✏️', 'nari(z):👃',
        'po(z)o', 'a(z)ul', '(z)umo', 'bu(z)ón', 'pi(z)arra', 'ca(z)o', '(z)ueco', '(z)ona', 'pere(z)oso', 'ra(z)ón', 'bra(z)o', 'tro(z)o', 'lan(z)a',
        '(c)ereza:🍒', '(c)ebra:🦓', '(c)ebolla:🧅', '(c)isne:🦢', '(c)erdo:🐷', 'bi(c)icleta:🚲', '(c)ine', '(c)inco', '(c)ielo', '(c)ena',
        'co(c)ina', 'dul(c)e', '(c)epillo', '(c)iruela', '(c)irco', '(c)ien', 'gra(c)ias', 'prin(c)esa', 'on(c)e', 'do(c)e', 'tre(c)e'
      ]
    },
    {
      id: 'orto-dieresis', titulo: 'güe, güi (la diéresis)',
      regla: 'En gue, gui la u no suena (guerra). Si la u tiene que sonar, se le ponen dos puntitos: ü (pingüino, cigüeña).',
      pista: 'Di la palabra despacio: ¿se oye la u?',
      grafias: ['gu', 'gü'],
      grupos: [{ id: 'gu', etiqueta: 'gu (la u no suena)' }, { id: 'gü', etiqueta: 'gü (la u suena)' }],
      cursos: [1, 3, 3, 5, 5],
      temas: [{ c: 1, t: 10 }, { c: 3, t: 9 }, { c: 5, t: 8 }],
      validar: function (w) { return /^[eiéí]/.test(w.despues); },
      palabras: [
        'pin(gü)ino:🐧', 'ci(gü)eña', 'para(gü)ero', 'a(gü)ita', 'bilin(gü)e', 'desa(gü)e', 'anti(gü)edad', 'ver(gü)enza',
        'pira(gü)ista', 'ye(gü)ita', 'len(gü)eta', 'un(gü)ento', 'averi(gü)é', 'nicara(gü)ense', 'pedi(gü)eño', 'a(gü)ero',
        '(gu)itarra:🎸', 'hambur(gu)esa:🍔', '(gu)erra', '(gu)isante', 'ju(gu)ete', 'ho(gu)era', 'man(gu)era', 'á(gu)ila',
        '(gu)iso', 'meren(gu)e', 'Mi(gu)el', '(gu)iño'
      ]
    },
    {
      id: 'orto-g-j', titulo: 'g / j (ge, gi, je, ji)',
      regla: 'Ge, gi y je, ji suenan igual. Pistas: los verbos en -ger y -gir van con g (coger, elegir), salvo tejer y crujir; las palabras en -aje van con j (viaje); las acabadas en -gía, -gio van con g (energía, colegio).',
      pista: 'Busca una palabra de la misma familia o mira cómo acaba.',
      grafias: ['g', 'j'],
      grupos: [{ id: 'g', etiqueta: 'g → ge, gi' }, { id: 'j', etiqueta: 'j → je, ji' }],
      cursos: [2, 2, 3, 3, 5],
      temas: [{ c: 2, t: 7 }, { c: 3, t: 9 }, { c: 5, t: 8 }, { c: 6, t: 11 }],
      validar: function (w) { return /^[eiéí]/.test(w.despues); },
      palabras: [
        '(g)irasol:🌻', '(g)ente', '(g)igante', '(g)imnasia', '(g)eneral', 'ima(g)en', 'pá(g)ina', 'má(g)ico', 'án(g)el', 'co(g)er',
        'reco(g)er', 'ele(g)ir', 'diri(g)ir', 'ener(g)ía', 'biolo(g)ía', 'cole(g)io', 're(g)ión', '(g)eografía', '(g)irar', 'refu(g)io', 'ma(g)ia',
        '(j)irafa:🦒', 'ti(j)eras:✂️', '(j)efe', '(j)inete', '(j)ersey', 'mu(j)er', 'te(j)er', 'cru(j)ir', 'via(j)e', 'gara(j)e',
        'paisa(j)e', 'equipa(j)e', 'pere(j)il', 'a(j)edrez', 'a(j)eno', '(j)eringuilla', 'o(j)era', 'ca(j)ita', '(j)ilguero'
      ]
    },
    {
      id: 'orto-d-z', titulo: 'Palabras terminadas en -d y en -z',
      regla: 'Para saber si acaba en d o en z, piensa en el plural: si hace -des, se escribe d (pared → paredes); si hace -ces, se escribe z (nariz → narices).',
      pista: 'Di la palabra en plural: ¿acaba en -des o en -ces?',
      grafias: ['d', 'z'],
      grupos: [{ id: 'd', etiqueta: '-d (plural -des)' }, { id: 'z', etiqueta: '-z (plural -ces)' }],
      cursos: [2, 2, 3, 3, 4],
      temas: [{ c: 2, t: 8 }, { c: 3, t: 11 }, { c: 4, t: 10 }, { c: 5, t: 10 }],
      validar: function (w) { return w.despues === ''; },
      palabras: [
        'pare(d):🧱', 'nari(z):👃', 'lápi(z):✏️', 'pe(z):🐟', 'lu(z):💡', 'maí(z):🌽', 'arro(z):🍚',
        're(d)', 'salu(d)', 'ciuda(d)', 'verda(d)', 'amista(d)', 'liberta(d)', 'se(d)', 'céspe(d)', 'uste(d)', 'Madri(d)',
        'bonda(d)', 'eda(d)', 'Navida(d)', 'mita(d)', 'volunta(d)',
        'vo(z)', 'cru(z)', 'feli(z)', 'actri(z)', 'perdi(z)', 'raí(z)', 'disfra(z)', 'codorni(z)', 'pa(z)', 'lombri(z)', 'avestru(z)', 'nue(z)'
      ]
    },
    {
      id: 'orto-ll-y', titulo: 'll / y',
      regla: 'Las palabras acabadas en -illo, -illa se escriben con ll (silla, martillo). Al final de palabra, si suena i, se escribe y (rey, hoy, muy).',
      pista: 'Mira cómo acaba la palabra. Si no hay pista, acuérdate de cómo la has visto escrita.',
      grafias: ['ll', 'y'],
      grupos: [{ id: 'll', etiqueta: 'll' }, { id: 'y', etiqueta: 'y' }],
      cursos: [3, 3, 4, 4, 5],
      temas: [{ c: 3, t: 10 }, { c: 4, t: 12 }, { c: 5, t: 12 }, { c: 6, t: 9 }],
      palabras: [
        '(ll)ave:🔑', '(ll)ama:🦙', 'po(ll)ito:🐤', 'estre(ll)a:⭐', 'caba(ll)o:🐴', 'si(ll)a:🪑', 'bote(ll)a:🍾', 'ardi(ll)a:🐿️',
        'cuchi(ll)o:🔪', 'ga(ll)ina:🐔', 'ani(ll)o:💍', 'marti(ll)o:🔨', 'cebo(ll)a:🧅', 'ba(ll)ena:🐳',
        'ca(ll)e', '(ll)uvia', 'pasi(ll)o', 'rodi(ll)a', 'me(ll)izo', '(ll)egar',
        'pa(y)aso:🤡', 'ra(y)o*:⚡', 're(y):🤴', '(y)ema', '(y)ogur', 'pla(y)a', '(y)ate', 'ma(y)o', 'jo(y)a', 'a(y)er', 'ho(y)',
        'mu(y)', 'le(y)', 'bue(y)', '(y)egua', 'ra(y)a', 'pro(y)ecto', 'a(y)uda', 'desa(y)uno', '(y)eso', 'ma(y)or'
      ]
    },
    {
      id: 'orto-h', titulo: 'Palabras con h',
      regla: 'La h no suena. Se escriben con h las palabras que empiezan por hue-, hie-, hum- (huevo, hielo, humo) y las de los verbos haber, hacer, hablar…; otras hay que aprenderlas (búho, zanahoria).',
      pista: '¿Empieza por hue-, hie- o hum-? ¿Es de la familia de hacer, haber o hablar?',
      grafias: ['h', ''],
      etiqueta: function (g) { return g === '' ? 'sin h' : g; },
      grupos: [{ id: 'h', etiqueta: 'con h' }, { id: '', etiqueta: 'sin h' }],
      cursos: [3, 3, 4, 4, 5],
      temas: [{ c: 3, t: 5 }, { c: 4, t: 9 }, { c: 5, t: 7 }, { c: 6, t: 10 }],
      palabras: [
        '(h)uevo:🥚', '(h)ueso:🦴', '(h)ormiga:🐜', '(h)oja:🍃', '(h)elado:🍦', 'bú(h)o:🦉', 'zana(h)oria:🥕',
        '(h)uella', '(h)ielo', '(h)ierba', '(h)iena', '(h)umo', '(h)umano', '(h)ora', '(h)ospital', '(h)ilo', '(h)arina',
        '(h)acha', 'a(h)ora', 'almo(h)ada', '(h)ijo', '(h)ermano', '(h)acer', '(h)ablar',
        '()oso:🐻', '()ojo:👁️', '()oreja:👂', '()uvas:🍇', '()abeja:🐝', '()árbol:🌳', '()oveja:🐑', '()avión:✈️', '()elefante:🐘',
        '()ola*:🌊', '()ala', '()isla', '()uña', '()agua', '()erizo', '()ombligo', '()iglesia', '()ensalada'
      ]
    },
    {
      id: 'orto-x', titulo: 'Palabras con x (y s / x)',
      regla: 'Se escribe x delante de pl y pr (explicar, expresar) y en ex- cuando significa «fuera» o «que ya no es» (exterior, expresidente). Otras hay que aprenderlas (examen, taxi).',
      pista: '¿Qué letras van detrás del hueco? Delante de pl, pr suele ir x.',
      grafias: ['x', 's'],
      grupos: [{ id: 'x', etiqueta: 'x' }, { id: 's', etiqueta: 's' }],
      cursos: [3, 3, 4, 5, 5],
      temas: [{ c: 3, t: 6 }, { c: 4, t: 11 }, { c: 5, t: 12 }, { c: 6, t: 10 }],
      palabras: [
        'e(x)tintor:🧯', 'sa(x)ofón:🎷', 'ta(x)i:🚕', 'e(x)amen', 'é(x)ito', 'bo(x)eo', 'te(x)to', 'o(x)ígeno', 'se(x)to', 'e(x)plicar',
        'e(x)traño', 'e(x)terior', 'e(x)cursión', 'e(x)perimento', 'e(x)presión', 'má(x)imo', 'pró(x)imo', 'e(x)acto', 'au(x)ilio',
        'fle(x)ible', 'e(x)plorar', 'e(x)tranjero', 'e(x)poner',
        'e(s)trella:⭐', 'e(s)coba:🧹', 'e(s)quí:🎿', 'e(s)tatua:🗽', 'e(s)palda', 'e(s)calera', 'e(s)perar', 'e(s)tómago', 'e(s)pejo',
        'e(s)tación', 'e(s)cuela', 'e(s)puma', 'e(s)cribir', 'e(s)tuche', 'e(s)pinaca'
      ]
    },
    {
      id: 'orto-b-v', titulo: 'b / v (y bl, br)',
      regla: 'Se escriben con b: bl y br (blanco, libro), delante de otra consonante (árbol), las terminaciones -aba (cantaba), las palabras que empiezan por bu-, bur-, bus- y las acabadas en -ble. Con v: después de n (invierno) y las terminaciones -ave, -eve, -ivo, -avo (llave, nieve, activo, octavo).',
      pista: '¿Hay una l o una r detrás? ¿Una n delante? ¿Cómo acaba la palabra?',
      grafias: ['b', 'v'],
      grupos: [{ id: 'b', etiqueta: 'b' }, { id: 'v', etiqueta: 'v' }],
      cursos: [3, 3, 4, 5, 5],
      temas: [{ c: 3, t: 12 }, { c: 5, t: 9 }, { c: 6, t: 9 }],
      palabras: [
        'li(b)ro:📖', 'ár(b)ol:🌳', '(b)allena:🐳', '(b)arco:⛵', '(b)ota:👢', '(b)icicleta:🚲', 'glo(b)o:🎈', '(b)ebé:👶', 'a(b)eja:🐝',
        '(b)lanco', '(b)lusa', 'ca(b)le', 'ta(b)la', '(b)razo', '(b)roma', 'a(b)razo', 'o(b)jeto', 'canta(b)a', 'juga(b)a', '(b)uscar',
        'bur(b)uja', '(b)urro', 'ama(b)le', 'posi(b)le', 'ha(b)ilidad', 'su(b)ir', 'escri(b)ir', 'be(b)er',
        'lla(v)e:🔑', 'nie(v)e:❄️', '(v)aso:🥤', '(v)ela:🕯️', '(v)aca*:🐮', '(v)olcán:🌋', 'u(v)as:🍇', 'pa(v)o:🦃', 'hue(v)o:🥚',
        'in(v)ierno', 'en(v)iar', 'con(v)encer', 'nue(v)e', 'nue(v)o', 'bre(v)e', 'acti(v)o', 'octa(v)o', 'sua(v)e', 'gra(v)e',
        'na(v)e', 'di(v)ertido', '(v)iento', '(v)erde'
      ]
    },
    {
      id: 'orto-c-cc', titulo: 'c / cc',
      regla: 'Se escribe cc si en la familia de la palabra aparece ct (director → dirección, actor → acción). Si no, una sola c (canción, emoción).',
      pista: 'Busca una palabra de la misma familia: ¿tiene ct?',
      grafias: ['cc', 'c'],
      grupos: [{ id: 'cc', etiqueta: 'cc (familia con ct)' }, { id: 'c', etiqueta: 'c' }],
      tipos: ['completar', 'elegir', 'clasificar', 'dictado'], cursos: [5, 5, 6, 6],
      temas: [{ c: 5, t: 11 }, { c: 6, t: 11 }],
      validar: function (w) { return /^i/.test(w.despues); },
      palabras: [
        'a(cc)ión', 'le(cc)ión', 'dire(cc)ión', 'prote(cc)ión', 'corre(cc)ión', 'cole(cc)ión', 'redu(cc)ión', 'perfe(cc)ión',
        'atra(cc)ión', 'constru(cc)ión', 'di(cc)ionario', 'a(cc)idente', 'se(cc)ión', 'infe(cc)ión', 'ele(cc)ión', 'produ(cc)ión',
        'fi(cc)ión', 'introdu(cc)ión', 'satisfa(cc)ión', 'di(cc)ión',
        'can(c)ión', 'emo(c)ión', 'educa(c)ión', 'aten(c)ión', 'informa(c)ión', 'rela(c)ión', 'esta(c)ión', 'na(c)ión', 'ora(c)ión',
        'posi(c)ión', 'solu(c)ión', 'pobla(c)ión', 'imagina(c)ión', 'observa(c)ión', 'vaca(c)iones', 'fun(c)ión', 'condi(c)ión', 'tradi(c)ión'
      ]
    }
  ];

  /* Frases en las que hay que elegir entre dos formas. n = nivel. */
  function F(n, t, ok, mal, porque) { return { n: n, t: t, ok: ok, mal: mal, porque: porque }; }
  MM.lec.FRASES_ORTOGRAFIA = [
    {
      id: 'orto-porque', titulo: 'por qué / porque',
      regla: '«Por qué» (separado y con tilde) sirve para preguntar. «Porque» (junto y sin tilde) sirve para responder o explicar la causa.',
      pista: '¿Estás preguntando o estás explicando por qué pasa algo?',
      niveles: [{ curso: 2, desc: 'Preguntas y respuestas' }, { curso: 4, desc: 'También preguntas dentro de una frase (no sé por qué…)' }],
      temas: [{ c: 2, t: 9 }, { c: 6, t: 4 }],
      frases: [
        F(1, '¿___ llegas tarde?', 'Por qué', 'Porque'), F(1, 'Llego tarde ___ había mucho tráfico.', 'porque', 'por qué'),
        F(1, '¿___ llora el bebé?', 'Por qué', 'Porque'), F(1, 'Llora ___ tiene hambre.', 'porque', 'por qué'),
        F(1, '¿___ no vienes al parque?', 'Por qué', 'Porque'), F(1, 'No voy ___ estoy cansado.', 'porque', 'por qué'),
        F(1, '¿___ el cielo es azul?', 'Por qué', 'Porque'), F(1, 'Me abrigo ___ hace frío.', 'porque', 'por qué'),
        F(1, '¿___ se caen las hojas en otoño?', 'Por qué', 'Porque'), F(1, 'Estudio ___ quiero aprender.', 'porque', 'por qué'),
        F(1, '¿___ hay que reciclar?', 'Por qué', 'Porque'), F(1, 'Reciclamos ___ queremos cuidar el planeta.', 'porque', 'por qué'),
        F(1, '¿___ corres tanto?', 'Por qué', 'Porque'), F(1, 'Corro ___ llego tarde al cole.', 'porque', 'por qué'),
        F(1, '¿___ te ríes?', 'Por qué', 'Porque'), F(1, 'Me río ___ el chiste es muy gracioso.', 'porque', 'por qué'),
        F(1, 'Riego las plantas ___ tienen sed.', 'porque', 'por qué'), F(1, 'Ha ganado ___ ha entrenado mucho.', 'porque', 'por qué'),
        F(2, '¿Sabes ___ brilla la luna?', 'por qué', 'porque', 'Aunque no empiece con «¿», es una pregunta: «¿por qué brilla la luna?».'),
        F(2, 'No sé ___ se ha ido tan pronto.', 'por qué', 'porque', 'Es una pregunta dentro de la frase: «¿por qué se ha ido?».'),
        F(2, 'Dime ___ estás triste.', 'por qué', 'porque', 'Es una pregunta dentro de la frase: «¿por qué estás triste?».'),
        F(2, 'Pregúntale ___ no ha venido.', 'por qué', 'porque', 'Es una pregunta dentro de la frase.'),
        F(2, 'Nadie entiende ___ ha llovido tanto.', 'por qué', 'porque', 'Es una pregunta dentro de la frase.'),
        F(2, 'No ha venido ___ estaba enfermo.', 'porque', 'por qué'),
        F(2, 'Se ha mojado ___ no llevaba paraguas.', 'porque', 'por qué'),
        F(2, 'Ya sé ___ no funciona: no tiene pilas.', 'por qué', 'porque', 'Es una pregunta dentro de la frase: «¿por qué no funciona?».')
      ]
    },
    {
      id: 'orto-diacritica', titulo: 'Tilde diacrítica (tú / tu, qué / que…)',
      regla: 'Algunas palabras llevan tilde para distinguirlas de otras que se escriben igual: tú (persona) / tu (de ti), él / el, mí / mi, sí / si, té / te, sé / se, dé / de. Qué, cuándo, dónde, cómo, quién, cuál, cuánto llevan tilde cuando preguntan o exclaman.',
      pista: '¿Es una persona (tú, él, mí)? ¿Pregunta o exclama? Entonces lleva tilde.',
      niveles: [
        { curso: 6, desc: 'Monosílabos: tú / tu, él / el, mí / mi, sí / si…' },
        { curso: 6, desc: 'Preguntas y exclamaciones: qué / que, dónde / donde…' },
        { curso: 6, desc: 'Preguntas dentro de una frase (no sé cuándo…)' }
      ],
      temas: [{ c: 6, t: 4 }],
      frases: [
        F(1, 'Hoy ___ eres el capitán del equipo.', 'tú', 'tu', '«Tú» es la persona.'), F(1, '¿Dónde está ___ mochila?', 'tu', 'tú', '«Tu» dice de quién es: de ti.'),
        F(1, '___ juega al fútbol todos los días.', 'Él', 'El', '«Él» es una persona.'), F(1, 'Me gusta ___ helado de fresa.', 'el', 'él', '«El» acompaña al nombre «helado».'),
        F(1, 'Este regalo es para ___.', 'mí', 'mi', '«Mí» es la persona: para mí.'), F(1, '___ hermano tiene ocho años.', 'Mi', 'Mí', '«Mi» dice de quién es.'),
        F(1, '___ quieres, vamos al cine.', 'Si', 'Sí', '«Si» pone una condición.'), F(1, 'Le pregunté y me dijo que ___.', 'sí', 'si', '«Sí» es afirmar.'),
        F(1, 'Mi abuela toma ___ con limón.', 'té', 'te', '«Té» es la bebida.'), F(1, '___ llamo mañana por la tarde.', 'Te', 'Té', '«Te» es un pronombre, no la bebida.'),
        F(1, 'Yo no ___ la respuesta.', 'sé', 'se', '«Sé» es del verbo saber.'), F(1, 'Marta ___ peina antes de salir.', 'se', 'sé', '«Se» es un pronombre.'),
        F(1, 'Dile que te ___ el libro.', 'dé', 'de', '«Dé» es del verbo dar.'), F(1, 'El vaso ___ agua está lleno.', 'de', 'dé', '«De» une palabras: vaso de agua.'),
        F(1, '¿Vienes ___ conmigo?', 'tú', 'tu', '«Tú» es la persona.'), F(1, 'A ___ me encanta leer.', 'mí', 'mi', '«Mí» es la persona: a mí.'),
        F(2, '¿___ quieres comer hoy?', 'Qué', 'Que', 'Pregunta: lleva tilde.'), F(2, 'El libro ___ me prestaste es genial.', 'que', 'qué', 'No pregunta: sin tilde.'),
        F(2, '¿___ empieza la película?', 'Cuándo', 'Cuando', 'Pregunta: lleva tilde.'), F(2, 'Te llamo ___ llegue a casa.', 'cuando', 'cuándo', 'No pregunta: sin tilde.'),
        F(2, '¿___ vives?', 'Dónde', 'Donde', 'Pregunta: lleva tilde.'), F(2, 'Esta es la casa ___ nací.', 'donde', 'dónde', 'No pregunta: sin tilde.'),
        F(2, '¿___ te llamas?', 'Cómo', 'Como', 'Pregunta: lleva tilde.'), F(2, 'Corre ___ un guepardo.', 'como', 'cómo', 'Compara, no pregunta: sin tilde.'),
        F(2, '¿___ ha llamado por teléfono?', 'Quién', 'Quien', 'Pregunta: lleva tilde.'), F(2, 'Fue Luis ___ ganó la carrera.', 'quien', 'quién', 'No pregunta: sin tilde.'),
        F(2, '¿___ es tu color favorito?', 'Cuál', 'Cual', 'Pregunta: lleva tilde.'), F(2, '¿___ cuesta el pan?', 'Cuánto', 'Cuanto', 'Pregunta: lleva tilde.'),
        F(2, '¡___ bonito es el mar!', 'Qué', 'Que', 'Exclamación: lleva tilde.'), F(2, '¡___ frío hace hoy!', 'Qué', 'Que', 'Exclamación: lleva tilde.'),
        F(3, 'No sé ___ vendrá tu primo.', 'cuándo', 'cuando', 'Es una pregunta dentro de la frase: «¿cuándo vendrá?».'),
        F(3, 'Dime ___ vives.', 'dónde', 'donde', 'Es una pregunta dentro de la frase: «¿dónde vives?».'),
        F(3, 'Me pregunto ___ habrá sido.', 'quién', 'quien', 'Es una pregunta dentro de la frase.'),
        F(3, 'No entiendo ___ funciona esta máquina.', 'cómo', 'como', 'Es una pregunta dentro de la frase.'),
        F(3, 'Explícame ___ ha pasado.', 'qué', 'que', 'Es una pregunta dentro de la frase: «¿qué ha pasado?».'),
        F(3, 'Ya sé ___ me vas a regalar.', 'qué', 'que', 'Es una pregunta dentro de la frase: «¿qué me vas a regalar?».'),
        F(3, 'Hazlo ___ te enseñé.', 'como', 'cómo', 'Aquí «como» no pregunta: significa «de la manera que».'),
        F(3, 'Avísame ___ termines.', 'cuando', 'cuándo', 'Aquí no hay pregunta: sin tilde.')
      ]
    }
  ];
})(window.MM);
