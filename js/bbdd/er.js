/* Modelo entidad-relación: sección aparte con 5 páginas. */
(function () {
  'use strict';
  var k = function (t) { return Bbdd.k(t); };

  /* ───────── Diagramas ───────── */
  var VENTAS = { w: 760, h: 250, nodos: [
    { id: 'cl', tipo: 'e', t: 'CLIENTE', x: 80, y: 125 }, { id: 're', tipo: 'r', t: 'REALIZA', x: 240, y: 125 },
    { id: 'pe', tipo: 'e', t: 'PEDIDO', x: 390, y: 125 }, { id: 'at', tipo: 'r', t: 'ATIENDE', x: 540, y: 125 },
    { id: 'co', tipo: 'e', t: 'COMERCIAL', x: 690, y: 125 },
    { id: 'a1', tipo: 'a', t: 'id', clave: 1, x: 40, y: 40 }, { id: 'a2', tipo: 'a', t: 'nombre', x: 120, y: 40 },
    { id: 'a3', tipo: 'a', t: 'ciudad', x: 45, y: 210 }, { id: 'a4', tipo: 'a', t: 'categoria', x: 135, y: 215 },
    { id: 'b1', tipo: 'a', t: 'id', clave: 1, x: 340, y: 40 }, { id: 'b2', tipo: 'a', t: 'total', x: 440, y: 40 },
    { id: 'b3', tipo: 'a', t: 'fecha', x: 390, y: 215 },
    { id: 'c1', tipo: 'a', t: 'id', clave: 1, x: 650, y: 40 }, { id: 'c2', tipo: 'a', t: 'nombre', x: 730, y: 40 },
    { id: 'c3', tipo: 'a', t: 'comision', x: 690, y: 215 }
  ], enlaces: [
    { a: 'cl', b: 're', card: '(0,N)' }, { a: 'pe', b: 're', card: '(1,1)' },
    { a: 'pe', b: 'at', card: '(1,1)' }, { a: 'co', b: 'at', card: '(0,N)' },
    { a: 'a1', b: 'cl' }, { a: 'a2', b: 'cl' }, { a: 'a3', b: 'cl' }, { a: 'a4', b: 'cl' },
    { a: 'b1', b: 'pe' }, { a: 'b2', b: 'pe' }, { a: 'b3', b: 'pe' },
    { a: 'c1', b: 'co' }, { a: 'c2', b: 'co' }, { a: 'c3', b: 'co' }
  ] };

  var ATRIBUTOS = { w: 720, h: 310, nodos: [
    { id: 'p', tipo: 'e', t: 'PERSONA', x: 360, y: 180 },
    { id: 'dni', tipo: 'a', t: 'dni', clave: 1, x: 170, y: 100 },
    { id: 'em', tipo: 'a', t: 'email', alt: 1, x: 150, y: 250 },
    { id: 'nc', tipo: 'a', t: 'nombreCompleto', x: 380, y: 85 },
    { id: 'n1', tipo: 'a', t: 'nombre', x: 290, y: 25 }, { id: 'n2', tipo: 'a', t: 'apellido1', x: 470, y: 25 },
    { id: 'tel', tipo: 'a', t: 'telefono', multi: 1, x: 590, y: 120 },
    { id: 'fn', tipo: 'a', t: 'fechaNac', x: 590, y: 250 },
    { id: 'ed', tipo: 'a', t: 'edad', deriv: 1, x: 360, y: 280 }
  ], enlaces: [
    { a: 'dni', b: 'p' }, { a: 'em', b: 'p' }, { a: 'nc', b: 'p' }, { a: 'n1', b: 'nc' }, { a: 'n2', b: 'nc' },
    { a: 'tel', b: 'p' }, { a: 'fn', b: 'p' }, { a: 'ed', b: 'p' }
  ] };

  var MATRICULA = { w: 720, h: 200, nodos: [
    { id: 'al', tipo: 'e', t: 'ALUMNO', x: 110, y: 100 }, { id: 'ma', tipo: 'r', t: 'MATRICULA', x: 360, y: 100 },
    { id: 'as', tipo: 'e', t: 'ASIGNATURA', x: 610, y: 100 },
    { id: 'n', tipo: 'a', t: 'nota', x: 360, y: 180 },
    { id: 'a1', tipo: 'a', t: 'nia', clave: 1, x: 70, y: 25 }, { id: 'a2', tipo: 'a', t: 'nombre', x: 160, y: 25 },
    { id: 's1', tipo: 'a', t: 'codigo', clave: 1, x: 560, y: 25 }, { id: 's2', tipo: 'a', t: 'nombre', x: 660, y: 25 }
  ], enlaces: [
    { a: 'al', b: 'ma', card: '(0,N)' }, { a: 'as', b: 'ma', card: '(0,N)' }, { a: 'n', b: 'ma' },
    { a: 'a1', b: 'al' }, { a: 'a2', b: 'al' }, { a: 's1', b: 'as' }, { a: 's2', b: 'as' }
  ] };

  var DEBIL = { w: 720, h: 200, nodos: [
    { id: 'pe', tipo: 'e', t: 'PEDIDO', x: 110, y: 100 }, { id: 'ti', tipo: 'r', t: 'TIENE', debil: 1, x: 340, y: 100 },
    { id: 'li', tipo: 'e', t: 'LINEA_PEDIDO', debil: 1, x: 580, y: 100 },
    { id: 'p1', tipo: 'a', t: 'id', clave: 1, x: 70, y: 25 }, { id: 'p2', tipo: 'a', t: 'fecha', x: 160, y: 25 },
    { id: 'l1', tipo: 'a', t: 'numLinea', clave: 1, x: 500, y: 25 }, { id: 'l2', tipo: 'a', t: 'cantidad', x: 640, y: 25 },
    { id: 'l3', tipo: 'a', t: 'precio', x: 580, y: 180 }, { id: 'txt', tipo: 'txt', t: 'ID', x: 340, y: 150 }
  ], enlaces: [
    { a: 'pe', b: 'ti', card: '(1,N)' }, { a: 'li', b: 'ti', card: '(1,1)', doble: 1 },
    { a: 'p1', b: 'pe' }, { a: 'p2', b: 'pe' }, { a: 'l1', b: 'li' }, { a: 'l2', b: 'li' }, { a: 'l3', b: 'li' }
  ] };

  var REFLEXIVA = { w: 720, h: 280, nodos: [
    { id: 'em', tipo: 'e', t: 'EMPLEADO', x: 200, y: 140 }, { id: 'su', tipo: 'r', t: 'SUPERVISA', x: 520, y: 140 },
    { id: 'r1', tipo: 'txt', t: 'jefe', x: 360, y: 48 }, { id: 'r2', tipo: 'txt', t: 'subordinado', x: 360, y: 255 },
    { id: 'a1', tipo: 'a', t: 'id', clave: 1, x: 70, y: 140 }
  ], enlaces: [
    { a: 'em', b: 'su', card: '(0,N)', via: [[200, 60], [520, 60]] },
    { a: 'em', b: 'su', card: '(0,1)', via: [[200, 230], [520, 230]] },
    { a: 'a1', b: 'em' }
  ] };

  var JERARQUIA = { w: 720, h: 320, nodos: [
    { id: 'em', tipo: 'e', t: 'EMPLEADO', x: 360, y: 50 },
    { id: 'i', tipo: 'isa', t: 'd', x: 360, y: 135 },
    { id: 'di', tipo: 'e', t: 'DIRECTIVO', x: 150, y: 225 }, { id: 'te', tipo: 'e', t: 'TECNICO', x: 360, y: 225 }, { id: 'co', tipo: 'e', t: 'COMERCIAL', x: 570, y: 225 },
    { id: 'a1', tipo: 'a', t: 'id', clave: 1, x: 190, y: 50 }, { id: 'a2', tipo: 'a', t: 'nombre', x: 540, y: 50 },
    { id: 'd1', tipo: 'a', t: 'coche', x: 150, y: 295 }, { id: 't1', tipo: 'a', t: 'especialidad', x: 360, y: 295 }, { id: 'c1', tipo: 'a', t: 'comision', x: 570, y: 295 }
  ], enlaces: [
    { a: 'em', b: 'i', doble: 1 }, { a: 'i', b: 'di' }, { a: 'i', b: 'te' }, { a: 'i', b: 'co' },
    { a: 'a1', b: 'em' }, { a: 'a2', b: 'em' }, { a: 'd1', b: 'di' }, { a: 't1', b: 'te' }, { a: 'c1', b: 'co' }
  ] };

  var AGREGACION = { w: 720, h: 330, cajas: [{ x: 20, y: 20, w: 680, h: 130, t: 'SESION (agregación)' }], nodos: [
    { id: 'do', tipo: 'e', t: 'DOCENTE', x: 120, y: 90 }, { id: 'im', tipo: 'r', t: 'IMPARTIR', x: 360, y: 90 }, { id: 'au', tipo: 'e', t: 'AULA', x: 600, y: 90 },
    { id: 'p', tipo: 'p', t: '', x: 360, y: 150 },
    { id: 're', tipo: 'r', t: 'REGISTRA', x: 360, y: 210 }, { id: 'in', tipo: 'e', t: 'INCIDENCIA', x: 360, y: 295 }
  ], enlaces: [
    { a: 'do', b: 'im', card: '(0,N)' }, { a: 'au', b: 'im', card: '(0,N)' },
    { a: 'p', b: 're', card: '(0,N)' }, { a: 'in', b: 're', card: '(1,1)' }
  ] };

  /* ───────── 1. Entidades, atributos y relaciones ───────── */
  App.pagina('bbdd/er-basico', {
    titulo: 'Entidades, atributos y relaciones',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">Modelo E-R · 1 de 5</div><h1>Entidades, atributos y relaciones</h1>' +
        '<p class="entrada">El modelo entidad-relación (E-R) es un dibujo del problema antes de pensar en tablas. Lo inventó Peter Chen en 1976. Solo tiene tres piezas.</p>' +

        '<h2>1. Las tres piezas</h2>' +
        UI.tabla(['Pieza', 'Qué es', 'Se dibuja', 'Cómo se escribe', 'Ejemplo'], [
          ['<b>Entidad</b>', 'Una «cosa» de la que guardamos datos', 'Rectángulo', 'Singular y en MAYÚSCULAS', 'CLIENTE, PEDIDO'],
          ['<b>Atributo</b>', 'Un dato de la entidad', 'Elipse', 'minúsculas o camelCase', 'nombre, fechaNac'],
          ['<b>Relación</b>', 'Lo que une dos entidades', 'Rombo', 'Un verbo en MAYÚSCULAS', 'REALIZA, ATIENDE']
        ]) +
        UI.aviso('tip', 'El truco del enunciado', '<p>Lee el enunciado y subraya: los <b>sustantivos</b> importantes suelen ser entidades, los <b>verbos</b> que unen dos sustantivos son relaciones y los <b>datos</b> («de cada cliente se guarda…») son atributos. Sin espacios ni tildes: LINEA_PEDIDO.</p>') +
        '<p>Así queda la base <b>ventas</b>, la de todas las preguntas del examen:</p>' +
        Bbdd.erFijo(VENTAS, 'El atributo subrayado es el identificador. Los pares (mín,máx) se explican en la página siguiente.') +
        '<p><b>Ocurrencia</b> = un ejemplar concreto: «Adela Salas» es una ocurrencia de CLIENTE. La entidad es el molde y la ocurrencia es cada cliente.</p>' +

        '<h2>2. Tipos de atributo</h2>' +
        Bbdd.erFijo(ATRIBUTOS) +
        UI.tabla(['Tipo', 'Qué es', 'Se dibuja', 'Ejemplo'], [
          ['<b>Identificador</b> (clave)', 'Distingue cada ocurrencia', 'Nombre subrayado', 'dni'],
          ['<b>Alternativo</b>', 'También es único, pero no lo elegimos como clave', 'Subrayado discontinuo', 'email'],
          ['<b>Compuesto</b>', 'Se divide en partes', 'Elipse con elipses hijas', 'nombreCompleto = nombre + apellido1'],
          ['<b>Multivaluado</b>', 'Puede tener varios valores', 'Doble elipse', 'telefono (varios teléfonos)'],
          ['<b>Derivado</b>', 'Se calcula a partir de otro', 'Elipse discontinua', 'edad (sale de fechaNac)'],
          ['<b>Opcional</b>', 'Puede quedar vacío (NULL)', 'Se indica en el texto o con (0,1)', 'apellido2'],
          ['<b>De relación</b>', 'Depende de la pareja, no de una sola entidad', 'Elipse colgando del rombo', 'nota (alumno + asignatura)']
        ]) +
        '<h3>Qué es un buen identificador</h3>' +
        UI.pasos([
          { t: 'Único', d: 'No se repite nunca.' }, { t: 'Siempre tiene valor', d: 'Nunca vacío.' },
          { t: 'Estable', d: 'No cambia con el tiempo (el email puede cambiar; el dni no).' },
          { t: 'Simple', d: 'Corto. Si no hay ninguno bueno, nos inventamos un código: id.' }
        ]) +

        '<h2>3. Cómo hacer un E-R paso a paso</h2>' +
        UI.pasos([
          { t: 'Lee el enunciado entero', d: 'Sin dibujar todavía.' },
          { t: 'Saca las entidades', d: 'Sustantivos de los que se guardan datos. Si solo es un dato suelto (el color de un coche), es un atributo.' },
          { t: 'Pon los atributos y subraya la clave', d: 'Busca «se identifica por…» o «código único».' },
          { t: 'Saca las relaciones', d: 'Verbos que unen dos entidades. Dale nombre de verbo.' },
          { t: 'Pon las cardinalidades', d: 'Para cada lado, (mín,máx). Primero el máximo y luego el mínimo.' },
          { t: 'Busca casos especiales', d: 'Entidades débiles, jerarquías, atributos de relación, agregaciones.' },
          { t: 'Escribe la pérdida expresiva', d: 'Las reglas que el dibujo no puede contar, en notas PE: debajo del diagrama.' }
        ]) +
        '<h2>Comprueba</h2><div id="mini"></div>';
      Bbdd.mini(c.querySelector('#mini'), 'bbdd-er1', ['e1', 'e2', 'e3', 'e17', 'e18']);
    }
  });

  /* ───────── 2. Cardinalidades ───────── */
  var FRASES = [
    { p: 'Cada pedido lo hace <b>exactamente un</b> cliente. ¿Card(PEDIDO, REALIZA)?', ops: ['(0,1)', '(1,1)', '(0,N)', '(1,N)'], ok: 1, exp: 'Exactamente uno: mínimo 1 y máximo 1.' },
    { p: 'Un cliente puede estar dado de alta <b>sin pedidos</b> o tener muchos. ¿Card(CLIENTE, REALIZA)?', ops: ['(0,N)', '(1,N)', '(1,1)', '(0,1)'], ok: 0, exp: 'Puede no tener ninguno (mín 0) y puede tener muchos (máx N).' },
    { p: 'Cada edición de la vuelta tiene <b>una o más</b> etapas. ¿Card(EDICION, CONSTA)?', ops: ['(0,N)', '(1,1)', '(1,N)', '(0,1)'], ok: 2, exp: '«Una o más»: mínimo 1, máximo N.' },
    { p: 'Un ciclista puede correr como <b>independiente</b> o en un solo equipo. ¿Card(CICLISTA, INTEGRA)?', ops: ['(1,1)', '(0,1)', '(0,N)', '(1,N)'], ok: 1, exp: 'Independiente = 0 equipos. Como mucho uno: (0,1).' },
    { p: 'Un comercial atiende pedidos y un pedido lo atiende un comercial. ¿Qué tipo de relación es?', ops: ['1:1', '1:N', 'N:M', 'Reflexiva'], ok: 1, exp: 'Máximos: un comercial → N pedidos; un pedido → 1 comercial. Es 1:N.' },
    { p: 'En el examen pone «CLIENTE (0,N) — REALIZA — PEDIDO (1,1)» con el par junto a la entidad de origen. ¿Cuántos clientes tiene un pedido?', ops: ['Ninguno o muchos', 'Exactamente uno', 'Uno o muchos', 'Ninguno o uno'], ok: 1, exp: 'El par junto a PEDIDO es (1,1) y habla de cada pedido: tiene un solo cliente, obligatorio.' }
  ];
  App.pagina('bbdd/er-cardinalidad', {
    titulo: 'Cardinalidades',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">Modelo E-R · 2 de 5</div><h1>Cardinalidades</h1>' +
        '<p class="entrada">La cardinalidad dice cuántas veces puede participar cada ocurrencia en una relación. Se escribe con un par (mínimo, máximo).</p>' +

        '<h2>1. Los cuatro pares que vas a usar</h2>' +
        UI.tabla(['Par', 'Se lee', 'Mínimo', 'Máximo'], [
          ['<b>(0,1)</b>', 'Ninguno o uno', '0 = opcional', 'Uno'], ['<b>(1,1)</b>', 'Exactamente uno', '1 = obligatorio', 'Uno'],
          ['<b>(0,N)</b>', 'Ninguno o muchos', '0 = opcional', 'Muchos'], ['<b>(1,N)</b>', 'Uno o muchos', '1 = obligatorio', 'Muchos']
        ]) +
        '<p>También puede haber números exactos: (5,24) = entre 5 y 24 (por ejemplo, jugadores de un equipo).</p>' +

        '<h2>2. Método para sacarlas (sin liarse)</h2>' +
        UI.pasos([
          { t: 'Coge UNA ocurrencia concreta', d: 'Por ejemplo, «el cliente Adela».' },
          { t: 'Pregunta el máximo', d: '¿Cuántos pedidos puede tener Adela como mucho? Muchos → N.' },
          { t: 'Pregunta el mínimo', d: '¿Puede existir Adela sin ningún pedido? Sí → 0. Card(CLIENTE, REALIZA) = (0,N).' },
          { t: 'Repite desde el otro lado', d: '«El pedido 7»: ¿cuántos clientes tiene? Uno y siempre uno → (1,1).' },
          { t: 'Saca el tipo con los máximos', d: 'N por un lado y 1 por el otro → relación <b>1:N</b>.' }
        ]) +
        UI.tabla(['Máximos', 'Tipo', 'Ejemplo'], [
          ['1 y 1', '<b>1:1</b>', 'Un país tiene una capital; una capital es de un país'],
          ['N y 1', '<b>1:N</b>', 'Un cliente hace muchos pedidos; un pedido es de un cliente'],
          ['N y N', '<b>N:M</b>', 'Un alumno tiene muchas asignaturas; una asignatura tiene muchos alumnos']
        ]) +

        '<h2>3. ¡Ojo! ¿Dónde se escribe el par?</h2>' +
        UI.aviso('ojo', 'Los apuntes y el examen lo ponen en sitios distintos', '<p>En los <b>apuntes</b> (ejercicios 6 a 10) el par va <b>junto al destino</b>: desde una entidad, lees el par del otro extremo. En los <b>exámenes</b> el profesor pone «(mín,máx) junto a la entidad de origen»: el par que está al lado de CLIENTE habla de cada cliente. Mira siempre qué convenio dice la pregunta.</p>') +
        '<p>Pulsa los botones y mira cómo los pares cambian de lado. El significado es el mismo: cada cliente hace (0,N) pedidos y cada pedido es de (1,1) cliente.</p>' +
        Bbdd.erConModo(VENTAS) +
        UI.tabla(['Convenio', 'Junto a CLIENTE', 'Junto a PEDIDO (lado de REALIZA)', 'Cómo se lee'], [
          ['Origen (examen)', '(0,N)', '(1,1)', 'El par de tu lado habla de ti: «cada cliente, de 0 a N pedidos»'],
          ['Destino (apuntes)', '(1,1)', '(0,N)', 'El par del otro lado habla de ti: desde CLIENTE miras el (0,N) de PEDIDO']
        ]) +

        '<h2>4. Otra notación: pata de gallo</h2>' +
        '<p>Algunos programas dibujan las cardinalidades con símbolos en la punta de la línea (notación de Martin o «pata de gallo»):</p>' +
        UI.tabla(['Símbolo', 'Significa'], [['○ (círculo)', 'Cero: opcional'], ['| (raya)', 'Uno'], ['⋔ (pata de gallo)', 'Muchos']]) +
        '<p>Se combinan dos: ○| = (0,1), || = (1,1), ○⋔ = (0,N), |⋔ = (1,N).</p>' +

        '<h2>5. El problema del huevo y la gallina</h2>' +
        '<p>Si en una relación los dos mínimos son 1, para crear un A necesitas un B ya creado, y para crear el B necesitas el A. No puedes dar de alta ninguno. Por eso, salvo que el enunciado obligue, se deja a 0 el mínimo del lado que puede esperar.</p>' +
        '<h2>Practica</h2><div id="frases"></div><h2>Del examen</h2><div id="mini"></div>';
      Bbdd.test(c.querySelector('#frases'), { id: 'bbdd-card', preguntas: FRASES.map(function (q, i) { q.id = 'f' + i; return q; }), modo: 'practica' });
      Bbdd.mini(c.querySelector('#mini'), 'bbdd-er2', ['e4', 'e5', 'e13', 'e16']);
    }
  });

  /* ───────── 3. E-R avanzado ───────── */
  App.pagina('bbdd/er-avanzado', {
    titulo: 'E-R avanzado',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">Modelo E-R · 3 de 5</div><h1>E-R avanzado</h1>' +
        '<p class="entrada">Con lo básico se hace casi todo. Aquí van los casos especiales que más caen: entidades débiles, el grado, los atributos de relación, las jerarquías y la agregación.</p>' +

        '<h2>1. Entidades fuertes y débiles</h2>' +
        '<p>Una entidad <b>fuerte</b> existe por sí misma (CLIENTE). Una <b>débil</b> depende de otra y se dibuja con <b>doble rectángulo</b>. Hay dos tipos de dependencia:</p>' +
        UI.tabla(['Dependencia', 'Qué significa', 'Se dibuja', 'Ejemplo'], [
          ['<b>En existencia (E)</b>', 'No puede existir sin la otra, pero tiene su propia clave', 'Rombo normal con una E', 'Si se borra un empleado, se borran sus familiares (que tienen su dni)'],
          ['<b>En identificación (ID)</b>', 'Ni siquiera se puede identificar sola: su clave lleva la de la fuerte', 'Doble rombo con ID', 'La línea 1 del pedido 7 ≠ la línea 1 del pedido 8']
        ]) +
        Bbdd.erFijo(DEBIL, 'La clave de LINEA_PEDIDO es (id del pedido, numLinea). Toda dependencia en identificación lo es también en existencia.') +

        '<h2>2. El grado de una relación</h2>' +
        UI.tabla(['Grado', 'Cuántas entidades', 'Ejemplo'], [
          ['<b>Unaria o reflexiva</b>', '1 entidad consigo misma, con dos papeles (roles)', 'Un EMPLEADO supervisa a otros EMPLEADOS'],
          ['<b>Binaria</b>', '2 entidades (la más común)', 'CLIENTE realiza PEDIDO'],
          ['<b>Ternaria</b>', '3 entidades a la vez', 'PROFESOR imparte ASIGNATURA en un CURSO'],
          ['<b>N-aria</b>', 'Más de 3', 'Se evitan: casi siempre se pueden partir']
        ]) +
        Bbdd.erFijo(REFLEXIVA, 'Reflexiva: cada empleado tiene (0,1) jefe y un jefe supervisa a (0,N) empleados. Los roles (jefe, subordinado) se escriben en las líneas.') +

        '<h2>3. Atributos de una relación</h2>' +
        '<p>Si un dato depende de la <b>pareja</b> y no de una sola entidad, va en la relación. Ejemplo: la nota no es del alumno (tiene muchas) ni de la asignatura (tiene muchas): es del alumno <b>en</b> esa asignatura.</p>' +
        Bbdd.erFijo(MATRICULA) +
        UI.aviso('tip', 'Regla rápida', '<p>En una <b>N:M</b> el atributo tiene que ir en la relación. En una <b>1:N</b> se puede bajar al lado N (cada pedido tiene una sola fecha, así que la fecha va en PEDIDO).</p>') +

        '<h2>4. Generalización y especialización (jerarquías)</h2>' +
        '<p>Cuando varias entidades comparten datos, se crea un <b>supertipo</b> con lo común y <b>subtipos</b> con lo propio. Se dibuja con un triángulo (relación ES-UN, IS-A). Los subtipos <b>heredan</b> los atributos y las relaciones del supertipo.</p>' +
        UI.tabla(['Palabra', 'Qué significa'], [
          ['Generalización', 'De abajo arriba: tengo DIRECTIVO, TECNICO y COMERCIAL y saco lo común a EMPLEADO'],
          ['Especialización', 'De arriba abajo: tengo EMPLEADO y lo divido en tipos']
        ]) +
        Bbdd.erFijo(JERARQUIA, 'La línea doble indica jerarquía total; la «d» dentro del triángulo, disjunta.') +
        UI.tabla(['', 'Disjunta (d): solo un subtipo', 'Solapada (o): puede ser de varios'], [
          ['<b>Total</b> (línea doble): todos son de algún subtipo', 'Cada embarcación es o de motor o velero', 'Todo el personal es docente, investigador o ambas cosas'],
          ['<b>Parcial</b> (línea simple): puede no ser de ninguno', 'Un vehículo puede ser coche, moto o ninguno de los dos', 'Un colaborador puede ser fotógrafo, redactor, las dos cosas o ninguna']
        ]) +

        '<h2>5. Agregación</h2>' +
        '<p>A veces una relación necesita relacionarse con otra entidad. Ejemplo: un DOCENTE imparte en un AULA, y queremos apuntar las INCIDENCIAS de <b>esa sesión</b>. La incidencia no es del docente ni del aula: es de la pareja. Encerramos la relación en una caja (agregación) y la tratamos como una entidad.</p>' +
        Bbdd.erFijo(AGREGACION) +
        UI.aviso('tip', '¿Ternaria o agregación?', '<p>Usa una <b>ternaria</b> si las tres cosas se dan siempre a la vez. Usa una <b>agregación</b> si la pareja existe primero sola (la sesión) y la tercera se le añade después, o puede no estar (una sesión sin incidencias).</p>') +

        '<h2>6. Pérdida expresiva (PE)</h2>' +
        '<p>Hay reglas que ningún dibujo puede contar. Se escriben como notas debajo del diagrama:</p>' +
        UI.pasos([
          { t: 'Comparaciones', d: 'PE: la fecha de salida debe ser posterior a la de entrada.' },
          { t: 'Unicidades raras', d: 'PE: un ciclista solo puede inscribirse una vez por edición.' },
          { t: 'Coincidencias entre caminos', d: 'PE: la muestra y la lectura comparadas deben ser de la misma estación.' },
          { t: 'Límites', d: 'PE: la eslora del barco no puede superar la longitud del amarre.' }
        ]) +
        '<h2>Comprueba</h2><div id="mini"></div>';
      Bbdd.mini(c.querySelector('#mini'), 'bbdd-er3', ['e6', 'e7', 'e9', 'e10', 'e11', 'e12']);
    }
  });

  /* ───────── 4. Del E-R a tablas ───────── */
  App.pagina('bbdd/er-tablas', {
    titulo: 'Del E-R a tablas',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">Modelo E-R · 4 de 5</div><h1>Del E-R a tablas</h1>' +
        '<p class="entrada">Pasar el dibujo a tablas (modelo relacional) es seguir unas pocas reglas. Las subrayadas son las claves primarias y las de la flecha, las foráneas.</p>' +
        '<h2>Las reglas</h2>' +
        UI.tabla(['En el E-R', 'En tablas', 'Ejemplo'], [
          ['<b>Entidad</b>', 'Una tabla. El identificador es la clave primaria', 'CLIENTE → cliente(<u>id</u>, nombre, …)'],
          ['<b>Relación 1:N</b>', 'La clave del lado 1 viaja como FK al lado N. No hay tabla nueva', 'pedido(<u>id</u>, total, fecha, id_cliente → cliente)'],
          ['<b>Relación N:M</b>', 'Tabla nueva con las dos claves (juntas son la PK) y los atributos de la relación', 'matricula(<u>nia, codigo</u>, nota)'],
          ['<b>Relación 1:1</b>', 'La FK va a uno de los dos lados (mejor al que es obligatorio), con UNIQUE', 'pais(…, id_capital UNIQUE → ciudad)'],
          ['<b>Mínimo 1 en el lado N</b>', 'La FK es NOT NULL', 'pedido.id_cliente NOT NULL'],
          ['<b>Mínimo 0 en el lado N</b>', 'La FK admite NULL', 'ciclista.id_equipo (independiente = NULL)'],
          ['<b>Entidad débil (ID)</b>', 'Su PK es la clave de la fuerte + la suya, y la de la fuerte es también FK', 'linea_pedido(<u>id_pedido, numLinea</u>, cantidad)'],
          ['<b>Atributo multivaluado</b>', 'Tabla aparte con la clave de la entidad y el valor', 'telefono(<u>dni, numero</u>)'],
          ['<b>Atributo compuesto</b>', 'Se guardan sus partes', 'nombre, apellido1'],
          ['<b>Atributo derivado</b>', 'Normalmente no se guarda: se calcula al consultar', 'edad'],
          ['<b>Reflexiva 1:N</b>', 'FK a la propia tabla', 'empleado(<u>id</u>, …, id_jefe → empleado)']
        ]) +
        '<h3>Jerarquías: 3 opciones</h3>' +
        UI.tabla(['Opción', 'Cómo', 'Cuándo'], [
          ['Una tabla para todo', 'empleado con todas las columnas y una columna tipo', 'Los subtipos tienen pocos atributos propios'],
          ['Una tabla por subtipo', 'directivo, tecnico… cada una con lo común repetido', 'Jerarquía total y disjunta'],
          ['Supertipo + subtipos', 'empleado(<u>id</u>, …) y tecnico(<u>id</u> → empleado, especialidad)', 'La más general: sirve siempre']
        ]) +

        '<h2>Ejemplo 1: la base ventas</h2>' +
        Bbdd.erFijo(VENTAS) +
        '<p>Dos relaciones 1:N, así que no hay tablas nuevas: PEDIDO recibe dos FK. Los dos mínimos (1,1) de PEDIDO hacen que sean NOT NULL.</p>' +
        Bbdd.sql(BbddDatos.ESQUEMA, 'Resultado en MySQL') +

        '<h2>Ejemplo 2: una N:M con atributo</h2>' +
        Bbdd.erFijo(MATRICULA) +
        Bbdd.sql('CREATE TABLE alumno (\n  nia INT PRIMARY KEY,\n  nombre VARCHAR(60) NOT NULL\n);\nCREATE TABLE asignatura (\n  codigo VARCHAR(10) PRIMARY KEY,\n  nombre VARCHAR(60) NOT NULL\n);\nCREATE TABLE matricula (\n  nia INT,\n  codigo VARCHAR(10),\n  nota DECIMAL(4,2),\n  PRIMARY KEY (nia, codigo),\n  FOREIGN KEY (nia) REFERENCES alumno(nia),\n  FOREIGN KEY (codigo) REFERENCES asignatura(codigo)\n);') +
        UI.aviso('tip', 'Por qué la PK es la pareja', '<p>Así un alumno no puede matricularse dos veces en la misma asignatura. Si el enunciado dice que sí puede repetir (en meses distintos, por ejemplo), la relación se convierte en una entidad con su propio código, como la RESERVA del ejercicio 7.</p>') +
        '<h2>Comprueba</h2><div id="mini"></div>';
      Bbdd.mini(c.querySelector('#mini'), 'bbdd-er4', ['e8', 'e15', 'e14', 'g6']);
    }
  });

  /* ───────── 5. Ejercicios resueltos ───────── */
  /* rel: [nombre, entidad A, cuántos B por cada A, entidad B, cuántos A por cada B, atributos de la relación] */
  var EJ = [
    { n: 6, t: 'Una vuelta ciclista por etapas',
      resumen: 'Ediciones de una vuelta, equipos, ciclistas de un país, inscripciones con dorsal, chips, etapas con controles de paso y resultados por etapa.',
      pistas: ['La inscripción es una entidad (tiene número único y dorsal), no una simple relación entre ciclista y edición.', 'CONTROL se numera desde 1 dentro de cada etapa: es débil.', 'El tiempo del resultado puede quedar vacío: atributo opcional.'],
      ent: [['EDICION', 'codigo', 'año, nombreOficial'], ['EQUIPO', 'codigo', 'nombre'], ['CICLISTA', 'licencia', 'nombre, fechaNac'], ['PAIS', 'codigo', 'nombre'], ['INSCRIPCION', 'numero', 'dorsal'], ['CHIP', 'numSerie', 'marca'], ['ETAPA', 'codigo', 'nombre, distanciaKm'], ['CONTROL (débil)', 'codigo de etapa + numero', 'kilometro'], ['RESULTADO', 'codigo', 'estado, tiempo (opcional)']],
      rel: [['INTEGRA', 'EQUIPO', '(0,N)', 'CICLISTA', '(0,1)', ''], ['REPRESENTA', 'CICLISTA', '(1,1)', 'PAIS', '(0,N)', ''], ['FORMALIZA', 'CICLISTA', '(0,N)', 'INSCRIPCION', '(1,1)', ''], ['ADMITE', 'EDICION', '(0,N)', 'INSCRIPCION', '(1,1)', ''], ['UTILIZA', 'INSCRIPCION', '(0,1)', 'CHIP', '(0,N)', ''], ['CONSTA DE', 'EDICION', '(1,N)', 'ETAPA', '(1,1)', ''], ['CONTIENE (ID)', 'ETAPA', '(1,N)', 'CONTROL', '(1,1)', ''], ['OBTIENE', 'INSCRIPCION', '(0,N)', 'RESULTADO', '(1,1)', ''], ['PRODUCE', 'ETAPA', '(0,N)', 'RESULTADO', '(1,1)', '']],
      pe: ['Un ciclista solo tiene una inscripción por edición.', 'El dorsal y el chip son únicos dentro de cada edición.', 'Cada pareja inscripción–etapa da como mucho un resultado, y la etapa debe ser de la misma edición que la inscripción.'] },
    { n: 7, t: 'Reservas y revisiones en una red de puertos',
      resumen: 'Puertos con amarres, clientes que reservan un amarre para una embarcación, embarcaciones de motor o veleros hechas por un astillero e inspecciones de los amarres.',
      pistas: ['Un cliente puede reservar el mismo amarre para la misma embarcación varias veces: RESERVA tiene que ser una entidad con localizador.', 'Motor o velero, siempre uno de los dos y nunca los dos: jerarquía total y disjunta.', 'Las inspecciones sucesivas se guardan por separado: INSPECCION es una entidad.'],
      ent: [['PUERTO', 'codigo', 'nombre, localidad'], ['AMARRE', 'codigo', 'longitudUtil, tarifaDiaria'], ['CLIENTE', 'numCliente', 'nombre, correo'], ['RESERVA', 'localizador', 'fechaEntrada, fechaSalida'], ['EMBARCACION', 'matricula', 'nombre, eslora'], ['DE_MOTOR (subtipo)', 'matricula (heredada)', 'potenciaKw'], ['VELERO (subtipo)', 'matricula (heredada)', 'superficieVela'], ['ASTILLERO', 'codigo', 'nombre, pais'], ['INSPECCION', 'numActa', 'fecha, dictamen'], ['TECNICO', 'numEmpleado', 'nombre, acreditacion']],
      rel: [['DISPONE DE', 'PUERTO', '(1,N)', 'AMARRE', '(1,1)', ''], ['SOLICITA', 'CLIENTE', '(0,N)', 'RESERVA', '(1,1)', ''], ['SE OCUPA EN', 'AMARRE', '(0,N)', 'RESERVA', '(1,1)', ''], ['ALOJA', 'EMBARCACION', '(0,N)', 'RESERVA', '(1,1)', ''], ['CONSTRUYE', 'ASTILLERO', '(0,N)', 'EMBARCACION', '(1,1)', ''], ['SE REVISA EN', 'AMARRE', '(0,N)', 'INSPECCION', '(1,1)', ''], ['FIRMA', 'TECNICO', '(0,N)', 'INSPECCION', '(1,1)', ''], ['ES-UN (total, disjunta)', 'EMBARCACION', '—', 'DE_MOTOR / VELERO', '—', '']],
      pe: ['La fecha de salida es posterior a la de entrada.', 'Dos reservas del mismo amarre no pueden cubrir la misma noche.', 'La eslora del barco no puede superar la longitud útil del amarre.'] },
    { n: 8, t: 'Contratación para rodajes',
      resumen: 'Productoras con proyectos, puestos aprobados para cada proyecto con cupo y tarifa, contratos con profesionales (que pueden tener agencia), partes de jornada, facturas y pagos.',
      pistas: ['La aprobación proyecto–puesto tiene atributos propios (cupo y tarifa) y luego los contratos cuelgan de ella: agregación.', 'Una aprobación puede quedar vacante: el contrato no se puede unir solo al proyecto ni solo al puesto.'],
      ent: [['PRODUCTORA', 'nif', 'razonSocial, domicilio'], ['PROYECTO', 'codigo', 'titulo, presupuesto'], ['PUESTO', 'codigo', 'denominacion, categoria'], ['CONTRATO', 'numero', 'fechaFirma, importePactado'], ['PROFESIONAL', 'numFicha', 'nombreArtistico, correo'], ['AGENCIA', 'codigo', 'nombre'], ['JORNADA', 'numParte', 'fecha, horas'], ['FACTURA', 'codigoInterno', 'fecha, importe'], ['PAGO', 'referencia', 'fecha, importe']],
      rel: [['PRODUCE', 'PRODUCTORA', '(0,N)', 'PROYECTO', '(1,1)', ''], ['APRUEBA (agregación)', 'PROYECTO', '(0,N)', 'PUESTO', '(0,N)', 'cupoContratos, tarifaDiaria'], ['HABILITA', '[APRUEBA]', '(0,N)', 'CONTRATO', '(1,1)', ''], ['FIRMA', 'PROFESIONAL', '(0,N)', 'CONTRATO', '(1,1)', ''], ['REPRESENTA', 'AGENCIA', '(0,N)', 'PROFESIONAL', '(0,1)', ''], ['REGISTRA', 'CONTRATO', '(0,N)', 'JORNADA', '(1,1)', ''], ['SE FACTURA EN', 'CONTRATO', '(0,N)', 'FACTURA', '(1,1)', ''], ['RECIBE', 'FACTURA', '(0,N)', 'PAGO', '(1,1)', '']],
      pe: ['Cada contrato consume una plaza del cupo aprobado: no puede haber más contratos que el cupo.', 'Las jornadas van en fechas posteriores a la firma del contrato.'] },
    { n: 9, t: 'Seguimiento de la calidad del agua',
      resumen: 'Cuencas con estaciones, sensores que producen lecturas, muestras de agua que se contrastan con lecturas, laboratorios acreditados en técnicas y análisis firmados por técnicos.',
      pistas: ['Muestra–lectura es N:M opcional por los dos lados y guarda un comentario por pareja.', 'Laboratorio–técnica (acreditación) también es N:M, con la fecha de inicio.', 'El análisis es una entidad: una muestra se puede analizar varias veces incluso con la misma técnica.'],
      ent: [['CUENCA', 'codigo', 'nombre'], ['ESTACION', 'codigo', 'nombre, coordenadas'], ['SENSOR', 'numSerie', 'magnitud, unidad'], ['LECTURA', 'identificador', 'instante, valor'], ['MUESTRA', 'codigoMuestra', 'fechaHora'], ['LABORATORIO', 'codigo', 'nombre, direccion'], ['ANALISIS', 'numInforme', 'fecha, resultado'], ['TECNICA', 'codigo', 'nombre'], ['TECNICO', 'numColegiado', 'nombre']],
      rel: [['CONTIENE', 'CUENCA', '(0,N)', 'ESTACION', '(1,1)', ''], ['ALOJA', 'ESTACION', '(0,N)', 'SENSOR', '(1,1)', ''], ['GENERA', 'SENSOR', '(0,N)', 'LECTURA', '(1,1)', ''], ['APORTA', 'ESTACION', '(0,N)', 'MUESTRA', '(1,1)', ''], ['CONTRASTA', 'MUESTRA', '(0,N)', 'LECTURA', '(0,N)', 'comentario'], ['RECIBE', 'LABORATORIO', '(0,N)', 'MUESTRA', '(1,1)', ''], ['ACREDITA', 'LABORATORIO', '(0,N)', 'TECNICA', '(0,N)', 'fechaInicio'], ['SE ANALIZA EN', 'MUESTRA', '(0,N)', 'ANALISIS', '(1,1)', ''], ['SE USA EN', 'TECNICA', '(0,N)', 'ANALISIS', '(1,1)', ''], ['FIRMA', 'TECNICO', '(0,N)', 'ANALISIS', '(1,1)', '']],
      pe: ['La muestra y la lectura comparadas deben ser de la misma estación.', 'El análisis solo vale si el laboratorio receptor está acreditado en esa técnica en la fecha del análisis.'] },
    { n: 10, t: 'La hemeroteca de una editorial',
      resumen: 'Revistas con secciones, artículos, ediciones impresas por una imprenta, artículos incluidos en ediciones, entrevistas y colaboradores que pueden ser fotógrafos y/o redactores.',
      pistas: ['Una persona puede ser fotógrafo y redactor a la vez, o ninguna de las dos: jerarquía parcial y solapada.', 'Un artículo puede aparecer en varias ediciones, y se anota la página: N:M con atributo.'],
      ent: [['REVISTA', 'issn', 'cabecera, periodicidad'], ['SECCION', 'codigo', 'nombreVisible'], ['ARTICULO', 'codigo', 'titular, fechaEntrega'], ['EDICION', 'codigo', 'fechaPublicacion, tirada'], ['IMPRENTA', 'nif', 'razonSocial'], ['ENTREVISTA', 'codigo', 'fecha, personaEntrevistada'], ['PERSONA', 'numFicha', 'nombre, correo'], ['REDACTOR (subtipo)', 'numFicha (heredada)', 'areaTematica'], ['FOTOGRAFO (subtipo)', 'numFicha (heredada)', 'equipoPrincipal']],
      rel: [['PERTENECE A', 'REVISTA', '(1,N)', 'SECCION', '(1,1)', ''], ['AGRUPA', 'SECCION', '(0,N)', 'ARTICULO', '(1,1)', ''], ['PUBLICA', 'REVISTA', '(0,N)', 'EDICION', '(1,1)', ''], ['IMPRIME', 'IMPRENTA', '(0,N)', 'EDICION', '(1,1)', ''], ['SE INCLUYE EN', 'ARTICULO', '(0,N)', 'EDICION', '(0,N)', 'paginaInicial'], ['DOCUMENTA', 'ARTICULO', '(0,N)', 'ENTREVISTA', '(1,1)', ''], ['CONDUCE', 'REDACTOR', '(0,N)', 'ENTREVISTA', '(1,1)', ''], ['COLABORA', 'FOTOGRAFO', '(0,N)', 'REVISTA', '(0,N)', 'fechaInicio'], ['ES-UN (parcial, solapada)', 'PERSONA', '—', 'REDACTOR / FOTOGRAFO', '—', '']],
      pe: ['La revista de la sección del artículo debe ser la misma que publica la edición en la que se incluye.', 'Un mismo artículo solo aparece una vez por edición.'] }
  ];
  App.pagina('bbdd/er-ejercicios', {
    titulo: 'Ejercicios E-R resueltos',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">Modelo E-R · 5 de 5</div><h1>Ejercicios E-R resueltos</h1>' +
        '<p class="entrada">Los ejercicios 6 a 10 de clase, resumidos. Primero intenta hacerlos en papel con el enunciado completo, y luego compara con la solución.</p>' +
        UI.aviso('tip', 'Cómo leer las soluciones', '<p>Para no liarnos con el convenio, cada relación dice las dos cosas por separado: «cuántos B tiene cada A» y «cuántos A tiene cada B». Si dibujas con el convenio del examen (origen), el primer par va junto a A. Con el de los apuntes (destino), va junto a B.</p>') +
        '<h2>Plantilla para cualquier enunciado</h2>' +
        UI.pasos([
          { t: 'Lista de entidades', d: 'Busca «se identifica por…», «código único», «número de…». Cada una con su clave subrayada.' },
          { t: '¿Es entidad o relación?', d: 'Si algo tiene código propio o se puede repetir para la misma pareja (dos reservas iguales en meses distintos), es una <b>entidad</b>.' },
          { t: 'Cardinalidades con frases clave', d: '«puede no tener» o «antes de…» → mínimo 0. «uno o más», «consta de» → (1,N). «un solo», «un único» → máximo 1.' },
          { t: '¿Débil?', d: '«se numeran desde 1 dentro de cada…» → débil en identificación.' },
          { t: '¿Jerarquía?', d: '«puede ser X o Y», «las de motor declaran… los veleros…» → subtipos. ¿Todos son de alguno? (total/parcial) ¿Pueden ser de varios? (solapada/disjunta).' },
          { t: 'Pérdida expresiva', d: 'Fechas que deben ser posteriores, «solo uno por…», «debe coincidir con…».' }
        ]) +
        EJ.map(function (e) {
          return '<div class="tarjeta"><h2>' + e.n + '. ' + e.t + '</h2><p>' + e.resumen + '</p>' +
            '<details class="sol"><summary>Pistas</summary><ul>' + e.pistas.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></details>' +
            '<details class="sol"><summary>Ver la solución</summary>' +
            '<h3>Entidades</h3>' + UI.tabla(['Entidad', 'Identificador', 'Otros atributos'], e.ent.map(function (x) { return ['<b>' + x[0] + '</b>', '<u>' + x[1] + '</u>', x[2]]; })) +
            '<h3>Relaciones</h3>' + UI.tabla(['Relación', 'A', 'Cada A tiene … B', 'B', 'Cada B tiene … A', 'Atributos'], e.rel.map(function (r) {
              return ['<b>' + r[0] + '</b>', r[1], '<span class="mono">' + r[2] + '</span>', r[3], '<span class="mono">' + r[4] + '</span>', r[5] || '—'];
            })) +
            '<h3>Pérdida expresiva</h3><ul>' + e.pe.map(function (p) { return '<li>PE: ' + p + '</li>'; }).join('') + '</ul></details></div>';
        }).join('');
    }
  });
})();
