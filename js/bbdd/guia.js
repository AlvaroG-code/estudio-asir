/* Guía de estudio de Bases de datos. */
(function () {
  'use strict';

  var ETAPAS = [
    { t: 'Las ideas básicas', meta: 'Saber qué es una base de datos, un SGBD, una clave y un NULL.', items: [
      ['Leer «Conceptos básicos»', 'bbdd/conceptos'],
      ['Decir de memoria qué significa cada letra de ACID', 'bbdd/conceptos'],
      ['Explicar la diferencia entre NULL, \'\' y \'NULL\'', 'bbdd/conceptos']
    ] },
    { t: 'Modelo entidad-relación', meta: 'Dibujar un E-R a partir de un enunciado y leer sus cardinalidades.', items: [
      ['Leer «Entidades, atributos y relaciones»', 'bbdd/er-basico'],
      ['Leer «Cardinalidades» y probar los dos modos del diagrama', 'bbdd/er-cardinalidad'],
      ['Leer «E-R avanzado» (débiles, jerarquías y agregación)', 'bbdd/er-avanzado'],
      ['Saber pasar un E-R a tablas', 'bbdd/er-tablas'],
      ['Hacer al menos 2 ejercicios del 6 al 10 antes de mirar la solución', 'bbdd/er-ejercicios']
    ] },
    { t: 'Crear tablas y meter datos', meta: 'Escribir CREATE TABLE, INSERT, UPDATE y DELETE sin errores.', items: [
      ['Mirar la base ventas (sale en todas las preguntas del examen)', 'bbdd/ventas'],
      ['Leer «Crear tablas»', 'bbdd/tablas'],
      ['Leer «INSERT» y hacer sus preguntas', 'bbdd/insert'],
      ['Leer «UPDATE, DELETE, TRUNCATE y DROP»', 'bbdd/modificar']
    ] },
    { t: 'Consultas de una tabla', meta: 'Filtrar con WHERE, LIKE, BETWEEN, IN e IS NULL.', items: [
      ['Leer «SELECT y WHERE»', 'bbdd/select'],
      ['Acertar las preguntas de la página', 'bbdd/select']
    ] },
    { t: 'Unir tablas', meta: 'Elegir bien entre JOIN y LEFT JOIN y saber buscar «los que no tienen».', items: [
      ['Leer «JOIN»', 'bbdd/join'],
      ['Entender por qué COUNT(*) da 1 a los que no tienen nada', 'bbdd/join'],
      ['Acertar las preguntas de la página', 'bbdd/join']
    ] },
    { t: 'Agrupar', meta: 'Saber cuándo va WHERE y cuándo HAVING.', items: [
      ['Leer «GROUP BY y HAVING»', 'bbdd/agrupar'],
      ['Saberse el orden SELECT · FROM · WHERE · GROUP BY · HAVING · ORDER BY', 'bbdd/agrupar']
    ] },
    { t: 'Subconsultas', meta: 'IN, EXISTS, NOT EXISTS, ALL/ANY y el truco de «todos».', items: [
      ['Leer «Subconsultas»', 'bbdd/subconsultas'],
      ['Entender la trampa de NOT IN con NULL', 'bbdd/subconsultas'],
      ['Saber escribir «a todos» con doble NOT EXISTS', 'bbdd/subconsultas']
    ] },
    { t: 'Preparar el examen', meta: 'Pasar el tipo test con la penalización de −1/3.', items: [
      ['Leer «Consejos para el tipo test»', 'bbdd/consejos'],
      ['Repasar lo que cae en los exámenes del profesor', 'bbdd/examenes'],
      ['Hacer un simulacro de 50 preguntas (objetivo: más de 6)', 'bbdd/simulacro'],
      ['Hacer otro simulacro y repasar los fallos', 'bbdd/simulacro'],
      ['Pasar las tarjetas de memoria', 'bbdd/repaso']
    ] }
  ];

  App.pagina('bbdd', {
    titulo: 'Guía de estudio',
    render: function (c) {
      var total = 0, hechos = 0, abierta = false;
      var etapas = ETAPAS.map(function (e, i) {
        var items = e.items.map(function (it, j) {
          var id = 'guia:bbdd:' + i + ':' + j;
          total++; if (Almacen.hecho(id)) hechos++;
          return { id: id, html: UI.esc(it[0]).replace(/&#39;/g, "'") + ' · <a href="#/' + it[1] + '">ir</a>' };
        });
        var n = items.filter(function (x) { return Almacen.hecho(x.id); }).length;
        var abrir = n < items.length && !abierta;
        if (abrir) abierta = true;
        return '<details class="tarjeta etapa"' + (abrir ? ' open' : '') + '>' +
          '<summary><span class="num">' + (i + 1) + '</span><span>' + e.t + '</span><span class="cuenta">' + n + ' / ' + items.length + '</span></summary>' +
          '<p class="suave">Objetivo: ' + e.meta + '</p>' + UI.casillas(items) + '</details>';
      }).join('');

      c.innerHTML =
        '<div class="ceja">Bases de datos · 1º trimestre</div>' +
        '<h1>Guía de estudio</h1>' +
        '<p class="entrada">El examen es un tipo test de 50 preguntas mezcladas: la mayoría son consultas SQL sobre la base <b>ventas</b> y el resto es teoría y modelo entidad-relación. Cada fallo resta 1/3. Vamos por partes, de lo más fácil a lo más difícil.</p>' +
        '<div class="tarjeta"><b id="g-txt">Tu progreso: ' + hechos + ' de ' + total + ' tareas</b><div class="progreso" style="margin-top:.5rem"><span id="g-barra" style="width:' + Math.round(hechos * 100 / total) + '%"></span></div></div>' +
        UI.aviso('tip', 'Lo más rentable', '<p>Más de la mitad del examen son «¿qué consulta obtiene…?» con 4 opciones casi iguales. Si dominas JOIN, GROUP BY y subconsultas, y conoces las trampas de NULL, ya tienes el aprobado. Empieza por <a href="#/bbdd/consejos">los consejos</a> si te queda poco tiempo.</p>') +
        '<h2>Las 8 etapas</h2>' + etapas +
        '<h2>Si vas justo de tiempo</h2>' +
        UI.tabla(['Tiempo', 'Qué hacer'], [
          ['3 días', 'Día 1: conceptos, E-R y DML (etapas 1 a 3). Día 2: SELECT, JOIN, GROUP BY y subconsultas. Día 3: consejos y dos simulacros.'],
          ['1 día', 'Consejos, JOIN, GROUP BY, subconsultas, las trampas de NULL y un simulacro.'],
          ['1 hora', 'Los consejos para el tipo test, «lo que cae» de los exámenes del profesor y las tarjetas.']
        ]) +
        '<h2>Las ideas clave</h2><div class="tarjeta">' +
        UI.pasos([
          { t: 'NULL no es nada', d: 'NULL = no se sabe. Se pregunta con IS NULL, nunca con = NULL. Cualquier cuenta con NULL da NULL.' },
          { t: 'JOIN pierde, LEFT JOIN conserva', d: 'JOIN solo saca las filas con pareja. LEFT JOIN guarda todas las de la izquierda y pone NULL donde no hay pareja.' },
          { t: 'WHERE filas, HAVING grupos', d: 'Si la condición lleva COUNT, SUM, AVG, MAX o MIN, va en HAVING.' },
          { t: 'COUNT(*) frente a COUNT(columna)', d: 'COUNT(*) cuenta filas; COUNT(columna) se salta los NULL.' },
          { t: '«Ninguno» y «todos»', d: 'Ninguno = NOT EXISTS (o LEFT JOIN … IS NULL). Todos = no existe ninguno que no cumpla (doble NOT EXISTS).' },
          { t: 'E-R: rectángulo, elipse y rombo', d: 'Entidad, atributo y relación. Cardinalidad (mín,máx). En el examen el par va junto a la entidad de origen.' }
        ]) + '</div>';

      c.addEventListener('change', function () {
        var todas = c.querySelectorAll('[data-casilla]'), ok = c.querySelectorAll('[data-casilla]:checked').length;
        c.querySelector('#g-txt').textContent = 'Tu progreso: ' + ok + ' de ' + todas.length + ' tareas';
        c.querySelector('#g-barra').style.width = Math.round(ok * 100 / todas.length) + '%';
        c.querySelectorAll('.etapa').forEach(function (d) {
          d.querySelector('.cuenta').textContent = d.querySelectorAll('[data-casilla]:checked').length + ' / ' + d.querySelectorAll('[data-casilla]').length;
        });
      });
    }
  });

  /* ───────── Conceptos básicos ───────── */
  App.pagina('bbdd/conceptos', {
    titulo: 'Conceptos básicos',
    render: function (c) {
      var k = Bbdd.k;
      c.innerHTML =
        '<div class="ceja">Conceptos · 1 de 1</div><h1>Conceptos básicos</h1>' +
        '<p class="entrada">Antes de dibujar o escribir SQL, nos quedamos con 10 palabras. Salen en el examen como preguntas de teoría «fáciles» que no conviene regalar.</p>' +

        '<h2>1. Base de datos y SGBD</h2>' +
        UI.tabla(['Palabra', 'Qué es', 'Ejemplo'], [
          ['<b>Dato</b>', 'Un valor suelto, sin contexto', '150.50'],
          ['<b>Información</b>', 'Datos con significado', '«El pedido 1 costó 150,50 €»'],
          ['<b>Base de datos</b>', 'Datos relacionados, guardados de forma organizada y sin repetir', 'La base ventas: clientes, comerciales y pedidos'],
          ['<b>SGBD</b>', 'El programa que gestiona la base de datos: crea, guarda, consulta y protege', 'MySQL, MariaDB, Oracle, PostgreSQL'],
          ['<b>Diccionario de datos</b>', 'Los «datos sobre los datos» (metadatos): tablas, columnas, tipos, claves y restricciones', 'Saber que pedido.fecha es DATE y admite NULL']
        ]) +
        UI.aviso('tip', 'Para el examen', '<p>Si la pregunta habla de saber cómo está hecha una tabla (columnas, tipos, NULL, claves) <b>sin mirar las filas</b>, la respuesta es el <b>diccionario de datos</b>.</p>') +

        '<h2>2. Tabla, fila y columna</h2>' +
        '<p>En el modelo relacional todo son tablas. Una <b>tabla</b> (relación) guarda una cosa: clientes. Cada <b>fila</b> (tupla o registro) es un cliente. Cada <b>columna</b> (atributo o campo) es un dato del cliente.</p>' +
        UI.tabla(['Modelo relacional', 'En SQL', 'En el E-R'], [
          ['Relación', 'Tabla', 'Entidad'], ['Tupla', 'Fila / registro', 'Ocurrencia (un ejemplar)'], ['Atributo', 'Columna / campo', 'Atributo'], ['Dominio', 'Tipo de dato', 'Valores posibles']
        ]) +

        '<h2>3. Las claves</h2>' +
        UI.tabla(['Clave', 'Qué hace', 'En ventas'], [
          ['<b>Primaria (PK)</b>', 'Identifica cada fila. Única y nunca NULL. Solo hay una por tabla (puede tener varias columnas: compuesta).', k('cliente.id')],
          ['<b>Candidata / alternativa</b>', 'Otra columna que también podría ser clave (única). Se le pone UNIQUE.', 'Un DNI, si lo hubiera'],
          ['<b>Foránea (FK)</b>', 'Columna que apunta a la PK de otra tabla. Su valor tiene que existir allí. Sí puede repetirse.', k('pedido.id_cliente') + ' → ' + k('cliente.id')]
        ]) +
        UI.aviso('ojo', 'Trampa típica', '<p><b>NOT NULL no es UNIQUE.</b> Que nombre sea NOT NULL solo obliga a tener valor: dos clientes pueden llamarse igual. Lo que no se repite es la PK. Y una FK sí se repite: un cliente tiene muchos pedidos.</p>') +

        '<h2>4. NULL: «no se sabe»</h2>' +
        UI.tabla(['Valor', 'Qué es', '¿IS NULL?'], [
          [k('NULL'), 'Ausencia de valor: no se sabe o no aplica', 'Sí'],
          [k("''"), 'Un texto vacío: sí hay valor, pero no tiene letras', 'No'],
          [k("'NULL'"), 'El texto de 4 letras N-U-L-L', 'No'],
          [k('0'), 'El número cero', 'No']
        ]) +
        UI.pasos([
          { t: 'Se pregunta con IS NULL', d: k('WHERE apellido2 IS NULL') + '. Con ' + k('= NULL') + ' nunca sale nada.' },
          { t: 'Cualquier cuenta con NULL da NULL', d: k('NULL + 100') + ' = NULL. ' + k('NULL = NULL') + ' tampoco es verdadero: es desconocido.' },
          { t: 'WHERE solo deja pasar lo verdadero', d: 'Si la condición da desconocido (NULL), la fila no sale. Por eso ' + k('categoria <> 200') + ' no saca a los clientes con categoría NULL.' },
          { t: 'Las funciones de grupo se saltan los NULL', d: 'SUM, AVG, MAX, MIN y COUNT(columna) ignoran los NULL. COUNT(*) cuenta todas las filas.' }
        ]) +

        '<h2>5. Transacciones y ACID</h2>' +
        '<p>Una <b>transacción</b> es un grupo de operaciones que va junto: o se hacen todas o ninguna. Se confirma con ' + k('COMMIT') + ' y se deshace con ' + k('ROLLBACK') + '. Cumple 4 propiedades (ACID):</p>' +
        UI.tabla(['Letra', 'Propiedad', 'En una frase', 'Ejemplo'], [
          ['A', '<b>Atomicidad</b>', 'Todo o nada', 'Se va la luz a mitad de una transferencia: se deshace la resta'],
          ['C', '<b>Consistencia</b>', 'De un estado válido a otro válido: se cumplen las reglas', 'Se rechaza un pedido de un cliente que no existe'],
          ['I', '<b>Aislamiento</b>', 'Las transacciones a la vez no se molestan', 'Dos personas compran la última entrada y solo una la consigue'],
          ['D', '<b>Durabilidad</b>', 'Lo confirmado no se pierde', 'Tras el COMMIT se apaga el servidor y el cambio sigue ahí']
        ]) +

        '<h2>6. Las fases del diseño</h2>' +
        UI.pasos([
          { t: 'Diseño conceptual', d: 'Entender el problema y dibujarlo sin pensar en programas: el <b>modelo entidad-relación</b>.' },
          { t: 'Diseño lógico', d: 'Pasar el dibujo a <b>tablas</b> con sus claves: el modelo relacional.' },
          { t: 'Diseño físico', d: 'Crear las tablas en un SGBD concreto con <b>SQL</b> (CREATE TABLE).' }
        ]) +
        '<h2>7. Las partes de SQL</h2>' +
        UI.tabla(['Parte', 'Para qué', 'Sentencias'], [
          ['<b>DDL</b> (definición)', 'Crear y cambiar la estructura', 'CREATE, ALTER, DROP, TRUNCATE'],
          ['<b>DML</b> (manipulación)', 'Meter, cambiar, borrar y consultar datos', 'INSERT, UPDATE, DELETE, SELECT'],
          ['<b>DCL</b> (control)', 'Permisos', 'GRANT, REVOKE'],
          ['<b>TCL</b> (transacciones)', 'Confirmar o deshacer', 'COMMIT, ROLLBACK']
        ]) +
        '<h2>Comprueba</h2><div id="mini"></div>';
      Bbdd.mini(c.querySelector('#mini'), 'bbdd-conceptos', ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'e18']);
    }
  });
})();
