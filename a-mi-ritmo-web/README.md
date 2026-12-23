# A mi ritmo · Matemáticas y Lengua

Actividades adaptativas de **matemáticas** (pensadas para la **discalculia**) y de **lengua** (pensadas para la **dislexia**), de Infantil a 6º de Primaria. Sesiones cortas, un ejercicio por pantalla, material visual, audio y dificultad que se ajusta sola. Diseño, personajes y contenidos propios.

- Funciona en el navegador (Chrome, Edge, Firefox), en ordenador y tablet, **sin cuentas y sin enviar datos a ningún sitio**.
- Se puede usar abriendo `index.html` con doble clic o desde la web publicada.

## Cómo se usa

1. **⚙ Zona del docente** (abajo en la entrada):
   - la primera vez se elige un **PIN de 4 cifras** (solo evita que los niños entren sin querer);
   - se crean los alumnos: nombre o apodo, curso, avatar y si **necesitan apoyo** en matemáticas (discalculia) o en lengua (dislexia).
2. **En clase:** en la entrada, el alumno toca **🔢 Matemáticas** o **📚 Lengua** y después **su dibujo**. La sesión dura los minutos elegidos (12 por defecto).
3. **Seguimiento:** en la zona del docente, **📊 Progreso y niveles** muestra:
   - el nivel de cada habilidad;
   - el porcentaje de aciertos;
   - los errores frecuentes.

   Desde ahí se puede:
   - subir, bajar o fijar el nivel;
   - desactivar habilidades;
   - elegir **«¿Por dónde va la clase?»**: desde el principio o desde un tema del libro, en cada materia.
4. **🖨 Fichas:** fichas en A4 con los niveles del alumno, con hoja de soluciones. Se guardan en PDF desde la ventana de imprimir.
5. Dentro de la zona del docente, **❓ Cómo se usa** tiene esta misma guía.

## Qué trabaja

- **Matemáticas** (todo el libro de 1º a 6º):
  - sentido numérico, hasta los millones, con negativos, múltiplos, divisores y potencias;
  - cálculo mental, trucos y operaciones combinadas;
  - operaciones en vertical;
  - problemas;
  - fracciones, decimales y porcentajes;
  - medida: reloj, calendario, dinero, longitud, peso y capacidad;
  - geometría: orientación y coordenadas, ángulos, figuras, perímetro y área, cuerpos y volumen;
  - datos y gráficos;
  - probabilidad.
- **Lengua** (todo el libro de 1º a 6º):
  - sonidos y sílabas;
  - letras y palabras (letras que se confunden, formar palabras, pseudopalabras);
  - ortografía: todas las reglas de letras, por qué/porque, la tilde diacrítica y la acentuación;
  - puntuación;
  - gramática: clases de palabras, concordancia, la oración y sus complementos;
  - vocabulario: sinónimos, familias, compuestas, polisemia, frases hechas, refranes, siglas, gentilicios, diccionario;
  - comprensión: frase y dibujo, adivinanzas, textos propios de cada tipo, ordenar pasos y escuchar.
- Cada habilidad tiene niveles de 1º a 6º. **Con apoyo:** empieza un curso por debajo, baja con 1 fallo y sube con 3 aciertos seguidos. **Sin apoyo:** empieza en su curso, baja con 2 fallos y sube con 2 aciertos seguidos.
- Al fallar, se ve la solución explicada y llega otro ejercicio de lo mismo, más fácil.

## Los datos

- El progreso se guarda **solo en el navegador del equipo** donde se usa (localStorage).
- Para cambiar de equipo o hacer una copia: **💾 Exportar alumnado** y, en el otro equipo, **📂 Importar**.
- Si se borran los datos del navegador, el progreso se pierde: exporta de vez en cuando.
- Los datos de la versión abierta con doble clic y los de la versión web son distintos (son «sitios» distintos para el navegador). Se pasan de una a otra con Exportar/Importar.

## Voz

Los enunciados se leen con la voz del sistema. En Windows: Configuración → Hora e idioma → Voz. El botón 🔊 activa o desactiva la lectura automática.

## Para quien la mantiene

- **Toda la app está en `index.html`.** Las pantallas se eligen con `?vista=`:
  - sin `vista`: entrada;
  - `alumnos`, `sesion`, `panel`, `fichas`, `pin` y `ayuda`.
- No se separa en varios archivos porque Firefox, al abrir con doble clic, guarda por separado los datos de cada archivo. `sesion.html` y `fichas.html` solo redirigen.
- Las actividades están en `js/actividades/` (matemáticas) y `js/lectura/` (lengua).
- Los parámetros de la regla adaptativa están en `js/adaptativo.js`.
- **Publicar o actualizar la web (GitHub Pages):**
  1. Ejecuta `preparar-publicacion.ps1`. Crea al lado la carpeta `a-mi-ritmo-web` solo con los archivos de la app, sin `docs/`.
  2. En el repositorio de GitHub: *Add file → Upload files*.
  3. Arrastra el **contenido** de esa carpeta y pulsa *Commit changes*.
  4. En uno o dos minutos la web se actualiza. Hay que recargar con Ctrl + F5.
