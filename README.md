# Estudio exámenes finales ASIR · 1º trimestre

Web interactiva para estudiar los exámenes finales de 1º ASIR. Explicaciones cortas, ejercicios que se corrigen solos y guías paso a paso.

## Asignaturas

La portada tiene una tarjeta por asignatura.

- Planificación y administración de redes (UD2): subnetting, VLSM y montar una red completa en Packet Tracer.
- Lenguajes de marcas (UD1 y UD2): XML, DTD y XML Schema (XSD), con un test de 15 preguntas por unidad.
- Fundamentos de hardware (UT1 y UT2): arquitectura, componentes, software, malware, mantenimiento, compresión y los 3 proyectos de investigación.
- Bases de datos: tarjeta preparada, pendiente de contenido.

## Cómo se usa

No hay que instalar nada. Se abre `index.html` con doble clic en cualquier navegador. El progreso se guarda en el propio navegador.

## Cuaderno

El botón «Cuaderno» de la cabecera abre una hoja al lado de la lección para hacer cuentas a mano con el ratón, el dedo o un lápiz. Tiene lápiz, goma, colores, grosores, deshacer, varias hojas, papel de cuadros y descarga en PNG. Se guarda en el navegador.

## Qué hay dentro

### Redes

| Sección | Qué hace |
|---|---|
| Guía de estudio | Ruta en 7 etapas con casillas y progreso |
| Lo básico, Subnetting y VLSM | Lecciones con interruptores de bits, calculadora explicada y asistente VLSM |
| Ejercicios | Generador infinito por niveles, ejercicios resueltos del tema y simulacro con cronómetro |
| Test | Subnetting y teoría, con la explicación de cada respuesta |
| Montar la red | Asistente de 9 pasos con la topología interactiva |
| Prácticas de repaso | Las dos prácticas resueltas (rutas por defecto, Wi-Fi y NAT) |
| Generador de red | Del enunciado a la tabla de direccionamiento y los comandos de cada router |
| Comandos y CLI | Chuleta con buscador y un router simulado con retos |
| Teoría y diagnóstico | Fichas, tarjetas de memoria, fallos típicos y checklist de entrega |

### Lenguajes de marcas

| Sección | Qué hace |
|---|---|
| Guía de estudio | Ruta en 7 etapas y el método en 6 pasos |
| XSD desde cero, Estructura y Tipos | Lecciones con selector de compositores, de cardinalidades y probador de patrones |
| Ejercicio tipo examen | XML Rent a Car resuelto en 11 pasos: árbol, palabras clave, XSD por piezas, XML y fallos para provocar |
| Del enunciado al código | Eliges la frase del enunciado y genera el XSD |
| Ejercicios resueltos | Tienda, biblioteca, academia y centro deportivo, y un revisor de despistes típicos |
| Chuleta, test y tarjetas | Tabla «el enunciado dice / se escribe» con buscador, 15 preguntas y 22 tarjetas |
| Tests por unidad | Test unidad 1 (lenguajes de marcas y XML) y Test unidad 2 (DTD y XML Schema): dos tandas de 15 preguntas cada uno, con un botón para pasar a otras 15 y las opciones barajadas |

### Fundamentos de hardware

| Sección | Qué hace |
|---|---|
| Guía de estudio | Ruta en 7 etapas y las ideas clave |
| Arquitectura del ordenador | UC, ALU, memoria y buses, con un simulador del ciclo de instrucción paso a paso |
| Componentes y conectores | Placa base, RAM, gráfica, discos y conectores, con calculadora de tiempos de transferencia |
| Software y sistemas operativos | Clasificación, licencias, sistemas operativos y virtualización |
| Malware y antivirus | Tipos de malware, técnicas de detección y casos para identificar |
| Mantenimiento y copias | Utilidades de Windows y Linux, y simulador de copias incrementales y diferenciales |
| Compresión | RLE y Huffman interactivos (árbol, códigos y bits), LZ77 y formatos |
| Los 3 proyectos | Qué pide cada parte y definiciones cortas de cada concepto |
| Test 1, tarjetas y autoevaluación | 20 preguntas generales, 40 tarjetas y la autoevaluación del tema resuelta |
| Tests mixtos A y B | 50 preguntas cada uno con todo el temario mezclado (10 de cada test); entre los dos salen las 100 |
| Tests 2 a 5 | 80 preguntas más por bloques (procesador y memoria, componentes, software y malware, mantenimiento y compresión), sin repetir ninguna |

### Bases de datos

| Sección | Qué hace |
|---|---|
| Guía de estudio y conceptos | Ruta en 8 etapas; SGBD, claves, NULL, ACID y diccionario de datos |
| Modelo entidad-relación | 5 páginas aparte: piezas, cardinalidades (con botón para ver el par junto al origen o al destino), débiles, jerarquías, agregación, paso a tablas y los ejercicios 6 a 10 resueltos |
| SQL | La base ventas, crear tablas, INSERT, UPDATE/DELETE, SELECT, JOIN, GROUP BY y subconsultas, con ejemplos cuyo resultado está comprobado en SQLite |
| Consejos para el tipo test | La cuenta de la penalización, cómo comparar opciones, trampas de NULL y pistas del enunciado |
| Los exámenes del profesor | Qué cae, las 20 preguntas repetidas y las respuestas del segundo parcial |
| Simulacro | 50 preguntas al azar de un banco de 84, modo examen (90 min, −1/3) o práctica, con lo que devuelve cada opción |
| Tarjetas y chuleta | 45 tarjetas y recetas de SQL |

## Estructura

```
index.html
css/estilos.css
js/nucleo/        motor de cálculo (ip.js), progreso, navegación y componentes
js/asignaturas.js índice de asignaturas (las tarjetas de la portada)
js/inicio.js      portada
js/redes/         páginas de redes
js/marcas/        páginas de lenguajes de marcas (datos.js: enunciados y soluciones)
js/hardware/      páginas de fundamentos de hardware (algoritmos.js: Huffman, RLE y copias)
js/bbdd/          páginas de bases de datos (datos.js: base ventas y ejemplos; banco.js: preguntas;
                  resultados.js: generado con node pruebas/bbdd.pruebas.js --generar)
pruebas/          comprobaciones automáticas
<asignatura>/material/   apuntes del profesor (no se suben al repositorio)
```

## Añadir otra asignatura

1. En `js/asignaturas.js`, rellenar sus `grupos` (el menú) y quitar `pronto: true`.
2. Crear `js/<id>/` con un archivo por página: `App.pagina('<id>/tema', { titulo, render })`.
3. Enlazar los archivos nuevos en `index.html`.

## Pruebas

```
node pruebas/ip.pruebas.js
node pruebas/marcas.pruebas.js
node pruebas/hardware.pruebas.js
node pruebas/bbdd.pruebas.js
```

La primera comprueba el motor de cálculo de redes con los ejercicios resueltos del temario. La segunda pasa cada XSD y cada XML de lenguajes de marcas por un validador de XML Schema (necesita Windows con PowerShell). La tercera comprueba Huffman, RLE y las copias de seguridad con los ejemplos resueltos de la UT2. La cuarta ejecuta en SQLite (incluido en Node 22) cada ejemplo de SQL y cada opción del banco de preguntas: la correcta tiene que dar el resultado esperado y las incorrectas, otro distinto.
