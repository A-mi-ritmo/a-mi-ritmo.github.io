/* Datos de gramática y vocabulario (propios). El código está en js/lectura/gramatica.js y js/lectura/vocabulario.js. */
(function (MM) {
  'use strict';
  MM.lec.GRAM = {
    nombres: ['perro', 'mesa', 'árbol', 'niña', 'casa', 'libro', 'ciudad', 'montaña', 'pelota', 'amigo', 'flor', 'coche', 'río', 'escuela', 'manzana', 'ventana', 'cielo', 'gato', 'profesora', 'zapato'],
    adjetivos: ['grande', 'pequeño', 'rojo', 'alegre', 'alto', 'rápido', 'suave', 'bonito', 'simpático', 'valiente', 'frío', 'dulce', 'azul', 'redondo', 'tranquilo', 'divertido', 'limpio', 'fuerte', 'amable', 'oscuro'],
    verbos: ['correr', 'saltar', 'comer', 'leer', 'escribir', 'cantar', 'jugar', 'dormir', 'nadar', 'pintar', 'salta', 'come', 'lee', 'escribe', 'canta', 'juega', 'duerme', 'bailamos', 'corrió', 'dibujaré'],
    // Familias: [nombre, verbo, adjetivo]
    familias: [['pintura', 'pintar', 'pintado'], ['alegría', 'alegrar', 'alegre'], ['dulzura', 'endulzar', 'dulce'], ['limpieza', 'limpiar', 'limpio'], ['canción', 'cantar', 'cantarín'],
      ['salto', 'saltar', 'saltarín'], ['juego', 'jugar', 'juguetón'], ['nieve', 'nevar', 'nevado'], ['calor', 'calentar', 'caliente'], ['lluvia', 'llover', 'lluvioso'],
      ['tristeza', 'entristecer', 'triste'], ['belleza', 'embellecer', 'bello'], ['color', 'colorear', 'colorido'], ['risa', 'reír', 'risueño'], ['comida', 'comer', 'comilón']],
    determinantes: {
      'artículo': ['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas'],
      'demostrativo': ['este', 'esta', 'ese', 'esa', 'aquel', 'aquella', 'estos', 'esas', 'aquellos'],
      'posesivo': ['mi', 'tu', 'su', 'mis', 'nuestro', 'vuestra', 'sus', 'tus'],
      'numeral': ['dos', 'tres', 'diez', 'cien', 'primer', 'segundo', 'tercera', 'cinco']
    },
    pronombres: ['yo', 'tú', 'él', 'ella', 'nosotros', 'vosotras', 'ellos', 'ellas', 'usted'],
    noPronombres: ['mi', 'tu', 'el', 'casa', 'grande', 'come', 'este', 'muy'],
    invariables: {
      'adverbio': ['aquí', 'allí', 'hoy', 'mañana', 'siempre', 'nunca', 'muy', 'bien', 'mal', 'despacio', 'cerca', 'lejos', 'ayer', 'pronto'],
      'preposición': ['a', 'ante', 'bajo', 'con', 'contra', 'de', 'desde', 'en', 'entre', 'hacia', 'hasta', 'para', 'por', 'sin', 'sobre', 'tras'],
      'conjunción': ['y', 'e', 'ni', 'o', 'pero', 'aunque', 'porque'],
      'interjección': ['¡ay!', '¡oh!', '¡uf!', '¡olé!', '¡bravo!', '¡ojalá!', '¡hala!']
    },
    // Clases de nombres
    propios: ['Lucía', 'Madrid', 'Duero', 'España', 'Toby', 'Pirineos', 'Mateo', 'Burgos'],
    comunes: ['ciudad', 'río', 'perro', 'niño', 'montaña', 'país', 'mesa', 'calle'],
    colectivos: ['rebaño', 'enjambre', 'bosque', 'orquesta', 'ejército', 'flota', 'manada', 'arboleda', 'alumnado', 'banda'],
    individuales: ['oveja', 'abeja', 'árbol', 'músico', 'soldado', 'barco', 'lobo', 'alumno', 'flor', 'niña'],
    abstractos: ['alegría', 'miedo', 'amistad', 'bondad', 'belleza', 'libertad', 'paz', 'tristeza', 'valentía', 'idea'],
    concretos: ['mesa', 'perro', 'lápiz', 'casa', 'árbol', 'pelota', 'nube', 'zapato', 'manzana', 'coche'],
    // [masculino, femenino bueno, femenino mal]
    femeninos: [['niño', 'niña', 'niñe'], ['gato', 'gata', 'gate'], ['león', 'leona', 'leóna'], ['profesor', 'profesora', 'profesoresa'], ['actor', 'actriz', 'actora'],
      ['caballo', 'yegua', 'caballa'], ['toro', 'vaca', 'tora'], ['gallo', 'gallina', 'galla'], ['rey', 'reina', 'reya'], ['príncipe', 'princesa', 'príncipa'],
      ['padre', 'madre', 'padra'], ['hombre', 'mujer', 'hombra'], ['alcalde', 'alcaldesa', 'alcalda'], ['conde', 'condesa', 'conda'], ['héroe', 'heroína', 'heroa'],
      ['abuelo', 'abuela', 'abuele'], ['yerno', 'nuera', 'yerna'], ['panadero', 'panadera', 'panaderesa']],
    // [singular, plural bueno, plurales mal]
    plurales: [['lápiz', 'lápices', ['lápizes', 'lápizs']], ['pez', 'peces', ['pezes', 'pezs']], ['luz', 'luces', ['luzes', 'luzs']], ['flor', 'flores', ['flors', 'floreses']],
      ['árbol', 'árboles', ['árbols', 'arboles']], ['sofá', 'sofás', ['sofaes', 'sofases']], ['ratón', 'ratones', ['ratóns', 'ratónes']], ['camión', 'camiones', ['camións', 'camiónes']],
      ['papel', 'papeles', ['papels', 'papeleses']], ['reloj', 'relojes', ['relojs', 'reloges']], ['autobús', 'autobuses', ['autobús', 'autobúses']], ['tren', 'trenes', ['trens', 'trenses']],
      ['voz', 'voces', ['vozes', 'vozs']], ['rey', 'reyes', ['reys', 'reis']], ['menú', 'menús', ['menúes', 'menues']], ['lunes', 'lunes', ['luneses', 'lunés']],
      ['paraguas', 'paraguas', ['paraguases', 'paraguasas']], ['mes', 'meses', ['mess', 'mesés']], ['casa', 'casas', ['casaes', 'casases']], ['nariz', 'narices', ['narizes', 'narizs']]],
    // [nombre, artículo que le corresponde]
    articulos: [['mesas', 'las'], ['árboles', 'los'], ['mano', 'la'], ['día', 'el'], ['mapa', 'el'], ['flor', 'la'], ['sofá', 'el'], ['lápices', 'los'], ['nubes', 'las'],
      ['problema', 'el'], ['foto', 'la'], ['moto', 'la'], ['tema', 'el'], ['planeta', 'el'], ['manos', 'las'], ['mapas', 'los'], ['radio', 'la'], ['sol', 'el']],
    // [palabra, diminutivo, aumentativo, mal]
    diminutivos: [['casa', 'casita', 'casona', 'casaito'], ['perro', 'perrito', 'perrazo', 'perroito'], ['libro', 'librito', 'librote', 'libroito'], ['coche', 'cochecito', 'cochazo', 'cocheito'],
      ['taza', 'tacita', 'tazón', 'tazita'], ['boca', 'boquita', 'bocaza', 'bocita'], ['lago', 'laguito', 'lagazo', 'lagito'], ['zapato', 'zapatito', 'zapatón', 'zapatoito'],
      ['árbol', 'arbolito', 'arbolazo', 'árbolito'], ['pez', 'pececito', 'pezazo', 'pezito'], ['voz', 'vocecita', 'vozarrón', 'vozita'], ['cabeza', 'cabecita', 'cabezota', 'cabezita']],
    // Conjugaciones en presente, pasado y futuro: [infinitivo, presente (6 personas), pasado (6), futuro (6)]
    verbosConj: [
      ['cantar', ['canto', 'cantas', 'canta', 'cantamos', 'cantáis', 'cantan'], ['canté', 'cantaste', 'cantó', 'cantamos', 'cantasteis', 'cantaron'], ['cantaré', 'cantarás', 'cantará', 'cantaremos', 'cantaréis', 'cantarán'], 'en el coro'],
      ['comer', ['como', 'comes', 'come', 'comemos', 'coméis', 'comen'], ['comí', 'comiste', 'comió', 'comimos', 'comisteis', 'comieron'], ['comeré', 'comerás', 'comerá', 'comeremos', 'comeréis', 'comerán'], 'fruta todos los días'],
      ['vivir', ['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven'], ['viví', 'viviste', 'vivió', 'vivimos', 'vivisteis', 'vivieron'], ['viviré', 'vivirás', 'vivirá', 'viviremos', 'viviréis', 'vivirán'], 'cerca del colegio'],
      ['pasear', ['paseo', 'paseas', 'pasea', 'paseamos', 'paseáis', 'pasean'], ['paseé', 'paseaste', 'paseó', 'paseamos', 'paseasteis', 'pasearon'], ['pasearé', 'pasearás', 'paseará', 'pasearemos', 'pasearéis', 'pasearán'], 'por la montaña'],
      ['leer', ['leo', 'lees', 'lee', 'leemos', 'leéis', 'leen'], ['leí', 'leíste', 'leyó', 'leímos', 'leísteis', 'leyeron'], ['leeré', 'leerás', 'leerá', 'leeremos', 'leeréis', 'leerán'], 'un cuento'],
      ['jugar', ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'], ['jugué', 'jugaste', 'jugó', 'jugamos', 'jugasteis', 'jugaron'], ['jugaré', 'jugarás', 'jugará', 'jugaremos', 'jugaréis', 'jugarán'], 'en el patio']
    ],
    sujetos: ['Yo', 'Tú', 'Ana', 'Nosotros', 'Vosotros', 'Mis amigos'],
    // Ordenar palabras (oraciones cortas)
    ordenar: ['El gato duerme.', 'Mi hermana lee un libro.', 'Los niños juegan en el patio.', 'La abuela hace una tarta.', 'El perro come su comida.', 'Hoy llueve mucho.',
      'Leo pinta un dibujo.', 'Las flores son amarillas.', 'Mi padre conduce un camión.', 'El pájaro canta en el árbol.', 'Nosotros vamos al cine.', 'La luna brilla de noche.'],
    // [oración, sujeto, predicado, trampa]
    sujetoPredicado: [['Mi abuelo cultiva tomates en el huerto.', 'Mi abuelo', 'cultiva tomates en el huerto', 'tomates'], ['Los pájaros cantan por la mañana.', 'Los pájaros', 'cantan por la mañana', 'la mañana'],
      ['La profesora de música toca el piano.', 'La profesora de música', 'toca el piano', 'música'], ['Lucía y Mateo construyen un castillo de arena.', 'Lucía y Mateo', 'construyen un castillo de arena', 'un castillo'],
      ['El tren de las ocho llega tarde.', 'El tren de las ocho', 'llega tarde', 'las ocho'], ['Mis primos viven en Salamanca.', 'Mis primos', 'viven en Salamanca', 'Salamanca'],
      ['El perro de Ana ladra mucho.', 'El perro de Ana', 'ladra mucho', 'Ana'], ['Las hojas de los árboles caen en otoño.', 'Las hojas de los árboles', 'caen en otoño', 'los árboles'],
      ['Mi hermano pequeño come muchas galletas.', 'Mi hermano pequeño', 'come muchas galletas', 'muchas galletas'], ['El viento del norte sopla con fuerza.', 'El viento del norte', 'sopla con fuerza', 'el norte']],
    // [oración, clase]
    clasesOracion: [['Hoy hace mucho calor.', 'enunciativa'], ['Mañana no hay clase.', 'enunciativa'], ['Mi gato duerme en la cama.', 'enunciativa'], ['El tren llegó a las diez.', 'enunciativa'],
      ['¿Quieres un poco de agua?', 'interrogativa'], ['¿Dónde has dejado el abrigo?', 'interrogativa'], ['¿Cuántos hermanos tienes?', 'interrogativa'],
      ['¡Qué partido tan bonito!', 'exclamativa'], ['¡Qué susto!', 'exclamativa'], ['¡Hemos ganado!', 'exclamativa'],
      ['Cierra la puerta, por favor.', 'imperativa'], ['Recoged los juguetes.', 'imperativa'], ['Lávate las manos antes de comer.', 'imperativa'], ['No corras por el pasillo.', 'imperativa']],
    // ¿Quién…? [oración, pregunta, respuesta, trampas]
    quien: [['El conejo muerde al perro.', '¿Quién muerde?', 'el conejo', ['el perro', 'No se sabe']], ['Al gato lo persigue el ratón.', '¿Quién persigue?', 'el ratón', ['el gato', 'No se sabe']],
      ['La gacela es mirada por el león.', '¿Quién mira?', 'el león', ['la gacela', 'No se sabe']], ['Es el atún el que mira al delfín.', '¿Quién mira?', 'el atún', ['el delfín', 'No se sabe']],
      ['La vecina de Sofía toca el laúd.', '¿Quién toca el laúd?', 'la vecina de Sofía', ['Sofía', 'No se sabe']], ['El hermano de Pablo pinta la valla.', '¿Quién pinta la valla?', 'el hermano de Pablo', ['Pablo', 'No se sabe']],
      ['Al niño le regaló un libro su abuela.', '¿Quién regaló el libro?', 'su abuela', ['el niño', 'No se sabe']], ['Al niño le regaló un libro su abuela.', '¿A quién le regaló el libro?', 'al niño', ['a su abuela', 'No se sabe']],
      ['Fue Lucía la que encontró las llaves.', '¿Quién encontró las llaves?', 'Lucía', ['las llaves', 'No se sabe']], ['Alguien llamó a la puerta.', '¿Quién llamó a la puerta?', 'No se sabe', ['la puerta', 'alguien de la familia']],
      ['La perra de mi tía mordió la zapatilla de Omar.', '¿De quién es la zapatilla?', 'de Omar', ['de mi tía', 'No se sabe']], ['La perra de mi tía mordió la zapatilla de Omar.', '¿De quién es la perra?', 'de mi tía', ['de Omar', 'No se sabe']],
      ['Robaron la bicicleta del portal.', '¿Quién robó la bicicleta?', 'No se sabe', ['el portal', 'la bicicleta']]],
    // Complementos: [oración, trozo, tipo]
    complementos: [['Lucía compró pan en la tienda.', 'pan', 'CD'], ['Lucía compró pan en la tienda.', 'en la tienda', 'CC de lugar'], ['Mi padre regaló flores a mi madre.', 'a mi madre', 'CI'],
      ['Mi padre regaló flores a mi madre.', 'flores', 'CD'], ['Ayer vimos una película.', 'Ayer', 'CC de tiempo'], ['Ayer vimos una película.', 'una película', 'CD'],
      ['El niño come despacio.', 'despacio', 'CC de modo'], ['Escribí una carta a mi abuela.', 'a mi abuela', 'CI'], ['Los pájaros vuelan sobre el río.', 'sobre el río', 'CC de lugar'],
      ['Mañana iremos al cine.', 'Mañana', 'CC de tiempo'], ['Ana canta muy bien.', 'muy bien', 'CC de modo'], ['Leo prestó su bici a Marta.', 'su bici', 'CD'], ['Leo prestó su bici a Marta.', 'a Marta', 'CI'],
      ['Por la noche leemos cuentos.', 'Por la noche', 'CC de tiempo'], ['Los niños juegan en el parque.', 'en el parque', 'CC de lugar']]
  };

  MM.lec.VOC = {
    sinonimos: [['contento', 'alegre'], ['bonito', 'precioso'], ['empezar', 'comenzar'], ['terminar', 'acabar'], ['rápido', 'veloz'], ['hablar', 'conversar'], ['mirar', 'observar'],
      ['grande', 'enorme'], ['pequeño', 'diminuto'], ['cansado', 'agotado'], ['miedo', 'temor'], ['casa', 'hogar'], ['cara', 'rostro'], ['regalo', 'obsequio'], ['caminar', 'andar'],
      ['enfadado', 'enojado'], ['valiente', 'atrevido'], ['listo', 'inteligente'], ['delgado', 'flaco'], ['contestar', 'responder'], ['feliz', 'dichoso'], ['rico', 'sabroso'],
      ['alumno', 'estudiante'], ['coche', 'automóvil'], ['fácil', 'sencillo'], ['difícil', 'complicado'], ['bajar', 'descender'], ['subir', 'ascender']],
    antonimos: [['alto', 'bajo'], ['grande', 'pequeño'], ['día', 'noche'], ['frío', 'caliente'], ['abrir', 'cerrar'], ['subir', 'bajar'], ['entrar', 'salir'], ['lleno', 'vacío'],
      ['rápido', 'lento'], ['encender', 'apagar'], ['ganar', 'perder'], ['limpio', 'sucio'], ['alegre', 'triste'], ['dulce', 'salado'], ['nuevo', 'viejo'], ['cerca', 'lejos'],
      ['siempre', 'nunca'], ['mucho', 'poco'], ['ancho', 'estrecho'], ['valiente', 'cobarde'], ['verdad', 'mentira'], ['comprar', 'vender'], ['recordar', 'olvidar'],
      ['llorar', 'reír'], ['pesado', 'ligero'], ['delante', 'detrás'], ['fácil', 'difícil'], ['empezar', 'terminar']],
    // Sinónimo en una frase: [frase con *palabra*, sinónimo bueno, malos]
    enFrase: [['El examen fue muy *fácil*.', 'sencillo', ['difícil', 'largo']], ['Mi abuela está muy *contenta*.', 'alegre', ['triste', 'cansada']], ['El tren va muy *rápido*.', 'veloz', ['lento', 'lejos']],
      ['Hay que *terminar* los deberes.', 'acabar', ['empezar', 'olvidar']], ['Vimos un castillo *enorme*.', 'gigantesco', ['diminuto', 'antiguo']], ['La sopa está muy *rica*.', 'sabrosa', ['caliente', 'salada']],
      ['El perro estaba *asustado*.', 'atemorizado', ['valiente', 'dormido']], ['Ese cuadro es *precioso*.', 'bonito', ['feo', 'grande']], ['Tengo que *contestar* la carta.', 'responder', ['escribir', 'leer']]],
    // Campos semánticos (palabras del banco con dibujo)
    campos: { 'frutas': ['manzana', 'pera', 'plátano', 'fresa', 'uvas', 'cereza', 'naranja', 'sandía', 'piña', 'limón'],
      'animales': ['gato', 'perro', 'vaca', 'rana', 'león', 'mono', 'oso', 'jirafa', 'conejo', 'tortuga'],
      'transportes': ['coche', 'barco', 'avión', 'tren', 'bicicleta', 'moto', 'autobús', 'camión', 'tractor', 'helicóptero'],
      'instrumentos musicales': ['guitarra', 'trompeta', 'piano', 'tambor'],
      'cosas del cielo': ['sol', 'luna', 'estrella', 'nube', 'rayo', 'arcoíris'] },
    // Familias de palabras con trampas que se parecen pero no son de la familia
    familias: [['pan', ['panadero', 'panadería', 'panecillo'], ['pantalón', 'pantano', 'panda']], ['mar', ['marinero', 'marino', 'marea'], ['mariposa', 'martes', 'mármol']],
      ['flor', ['florero', 'floristería', 'florecer'], ['flotar', 'flojo', 'flauta']], ['zapato', ['zapatero', 'zapatería', 'zapatilla'], ['zarza', 'zanahoria', 'zafiro']],
      ['libro', ['librería', 'librero', 'libreta'], ['libre', 'libertad', 'libra']], ['casa', ['casita', 'caserío', 'casero'], ['casco', 'cascada', 'castaña']],
      ['sol', ['soleado', 'solar', 'girasol'], ['soldado', 'soltar', 'soledad']], ['agua', ['aguacero', 'aguado', 'desagüe'], ['aguacate', 'águila', 'aguja']],
      ['hielo', ['helado', 'heladería', 'helar'], ['hilo', 'hierro', 'hiena']], ['fruta', ['frutería', 'frutero', 'frutal'], ['frente', 'frío', 'freír']]],
    compuestas: [['sacapuntas', 'saca', 'puntas'], ['paraguas', 'para', 'aguas'], ['girasol', 'gira', 'sol'], ['abrelatas', 'abre', 'latas'], ['cumpleaños', 'cumple', 'años'],
      ['rompecabezas', 'rompe', 'cabezas'], ['pasatiempo', 'pasa', 'tiempo'], ['mediodía', 'medio', 'día'], ['lavavajillas', 'lava', 'vajillas'], ['salvavidas', 'salva', 'vidas'],
      ['bocacalle', 'boca', 'calle'], ['pelirrojo', 'pelo', 'rojo'], ['sacacorchos', 'saca', 'corchos'], ['parachoques', 'para', 'choques'], ['guardabosques', 'guarda', 'bosques']],
    lexemas: [['panadería', 'pan'], ['zapatero', 'zapat'], ['florero', 'flor'], ['librería', 'libr'], ['marinero', 'mar'], ['niñez', 'niñ'], ['lechero', 'lech'], ['frutal', 'frut'],
      ['jardinero', 'jardin'], ['casita', 'cas'], ['peluquería', 'peluqu'], ['heladería', 'helad']],
    primitivas: [['pan', 'panadero'], ['flor', 'florista'], ['mar', 'marino'], ['zapato', 'zapatilla'], ['libro', 'librería'], ['sol', 'soleado'], ['casa', 'caserío'], ['leche', 'lechero'],
      ['jardín', 'jardinero'], ['niño', 'niñez'], ['fruta', 'frutería'], ['papel', 'papelera']],
    // Polisemia: [frase, palabra, significado bueno, otros significados]
    polisemia: [['Me siento en el banco del parque.', 'banco', 'un asiento', ['un sitio donde se guarda dinero', 'un grupo de peces']],
      ['Guardo el dinero en el banco.', 'banco', 'un sitio donde se guarda dinero', ['un asiento', 'un grupo de peces']],
      ['El ratón del ordenador no funciona.', 'ratón', 'un aparato para mover la flecha', ['un animal pequeño', 'un juguete']],
      ['Me duele la muñeca de tanto escribir.', 'muñeca', 'una parte del brazo', ['un juguete', 'una niña pequeña']],
      ['La hoja del árbol se ha caído.', 'hoja', 'la parte verde de la planta', ['un trozo de papel', 'la parte que corta de un cuchillo']],
      ['Escribe tu nombre en la hoja.', 'hoja', 'un trozo de papel', ['la parte verde de la planta', 'la parte que corta de un cuchillo']],
      ['Corta la madera con la sierra.', 'sierra', 'una herramienta para cortar', ['un grupo de montañas', 'un pez']],
      ['Subimos a la sierra de excursión.', 'sierra', 'un grupo de montañas', ['una herramienta para cortar', 'un pez']],
      ['Vivo en la tercera planta.', 'planta', 'un piso de un edificio', ['un vegetal', 'la parte de abajo del pie']],
      ['Riega la planta del balcón.', 'planta', 'un vegetal', ['un piso de un edificio', 'la parte de abajo del pie']],
      ['El gato se subió a la copa del árbol.', 'copa', 'la parte de arriba del árbol', ['un vaso con pie', 'un premio']],
      ['Nuestro equipo ganó la copa.', 'copa', 'un premio', ['la parte de arriba del árbol', 'un vaso con pie']]],
    onomatopeyas: [['¡Guau, guau!', 'perro'], ['¡Miau!', 'gato'], ['¡Muuu!', 'vaca'], ['¡Cuac, cuac!', 'pato'], ['¡Croac!', 'rana'], ['¡Beee!', 'oveja'], ['¡Pío, pío!', 'pollito'],
      ['Tic, tac', 'reloj'], ['¡Ring, ring!', 'teléfono'], ['Toc, toc', 'puerta'], ['¡Brum, brum!', 'coche'], ['¡Bzzz!', 'abeja']],
    frasesHechas: [['estar en las nubes', 'estar distraído', ['estar volando', 'estar muy alto']], ['tomar el pelo', 'burlarse de alguien', ['peinar a alguien', 'cortar el pelo']],
      ['costar un ojo de la cara', 'ser muy caro', ['doler mucho un ojo', 'ser muy barato']], ['ponerse rojo como un tomate', 'sentir vergüenza', ['comer muchos tomates', 'quemarse con el sol']],
      ['llover a cántaros', 'llover muchísimo', ['llover un poco', 'regar las plantas']], ['dormir como un tronco', 'dormir profundamente', ['dormir en el bosque', 'no poder dormir']],
      ['meter la pata', 'equivocarse', ['tropezar', 'pisar algo']], ['echar una mano', 'ayudar', ['tirar algo', 'saludar']], ['ser pan comido', 'ser muy fácil', ['tener hambre', 'ser muy difícil']],
      ['quedarse en blanco', 'no recordar nada', ['pintarse de blanco', 'tener frío']], ['ser uña y carne', 'ser muy amigos', ['cortarse las uñas', 'estar enfadados']],
      ['tener la cabeza llena de pájaros', 'pensar en cosas poco serias', ['tener muchos pájaros', 'tener dolor de cabeza']]],
    refranes: [['Más vale tarde que nunca.', 'Es mejor hacer algo tarde que no hacerlo.', ['Hay que llegar siempre tarde.', 'Nunca hay que hacer nada.']],
      ['A quien madruga, Dios le ayuda.', 'Levantarse pronto y trabajar trae ventajas.', ['Hay que dormir mucho.', 'Por la mañana hace frío.']],
      ['Perro ladrador, poco mordedor.', 'Quien amenaza mucho, luego hace poco.', ['Los perros que ladran muerden.', 'Hay que tener un perro.']],
      ['En abril, aguas mil.', 'En abril suele llover mucho.', ['En abril hay que beber agua.', 'En abril hace mucho calor.']],
      ['Más vale pájaro en mano que ciento volando.', 'Es mejor algo seguro que mucho dudoso.', ['Hay que coger pájaros.', 'Los pájaros vuelan mucho.']],
      ['Dime con quién andas y te diré quién eres.', 'Tus amigos dicen mucho de cómo eres.', ['Hay que andar mucho.', 'Hay que decir siempre tu nombre.']],
      ['Al mal tiempo, buena cara.', 'Hay que ser positivo en los momentos difíciles.', ['Cuando llueve hay que lavarse la cara.', 'El mal tiempo pone la cara roja.']],
      ['No por mucho madrugar amanece más temprano.', 'Las cosas llegan a su tiempo aunque tengamos prisa.', ['Hay que madrugar siempre.', 'Por la mañana amanece pronto.']]],
    siglas: [['ONG', 'Organización No Gubernamental'], ['ONU', 'Organización de las Naciones Unidas'], ['DNI', 'Documento Nacional de Identidad'], ['UE', 'Unión Europea'],
      ['Sr.', 'señor'], ['Sra.', 'señora'], ['Dr.', 'doctor'], ['pág.', 'página'], ['km', 'kilómetro'], ['etc.', 'etcétera'], ['c/', 'calle'], ['avda.', 'avenida'], ['tel.', 'teléfono'], ['núm.', 'número']],
    gentilicios: [['Burgos', 'burgalés'], ['Valladolid', 'vallisoletano'], ['Salamanca', 'salmantino'], ['León', 'leonés'], ['Ávila', 'abulense'], ['Segovia', 'segoviano'], ['Soria', 'soriano'],
      ['Zamora', 'zamorano'], ['Palencia', 'palentino'], ['Madrid', 'madrileño'], ['Sevilla', 'sevillano'], ['Galicia', 'gallego'], ['Francia', 'francés'], ['Italia', 'italiano'],
      ['Portugal', 'portugués'], ['Alemania', 'alemán'], ['Japón', 'japonés'], ['Bilbao', 'bilbaíno'], ['Cádiz', 'gaditano'], ['Huelva', 'onubense']],
    // Homófonas: [frase con ___, buena, mala]
    homofonas: [['La ___ da leche.', 'vaca', 'baca'], ['Pusimos las maletas en la ___ del coche.', 'baca', 'vaca'], ['Una ___ enorme llegó a la playa.', 'ola', 'hola'], ['¡___, Marta! ¿Qué tal?', 'Hola', 'Ola'],
      ['Ayer ___ que ir al médico.', 'tuve', 'tubo'], ['El agua sale por un ___.', 'tubo', 'tuve'], ['No ___ nadie en casa.', 'hay', 'ay'], ['¡___, qué daño me he hecho!', 'Ay', 'Hay'],
      ['La ___ del jardín está muy verde.', 'hierba', 'hierva'], ['Espera a que el agua ___ para echar la pasta.', 'hierva', 'hierba'], ['Los mayores van a ___ en las elecciones.', 'votar', 'botar'],
      ['La pelota empieza a ___ por el suelo.', 'botar', 'votar'], ['El ___ de mis brazos es muy fino.', 'vello', 'bello'], ['¡Qué paisaje tan ___!', 'bello', 'vello']]
  };
})(window.MM);
