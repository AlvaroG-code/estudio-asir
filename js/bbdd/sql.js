/* SQL: la base ventas, crear tablas, INSERT, UPDATE/DELETE, SELECT, JOIN, GROUP BY y subconsultas. */
(function () {
  'use strict';
  var k = function (t) { return Bbdd.k(t); }, ej = function (id, t) { return Bbdd.ejemplo(id, t); };

  /* ───────── La base ventas ───────── */
  App.pagina('bbdd/ventas', {
    titulo: 'La base de datos ventas',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">SQL · 1 de 8</div><h1>La base de datos ventas</h1>' +
        '<p class="entrada">Todas las preguntas de SQL del examen usan estas tres tablas. Si te las conoces de memoria (sobre todo dónde hay NULL y quién no tiene pedidos), irás mucho más rápido.</p>' +
        UI.aviso('tip', 'Lo que hay que saber de memoria', '<ul>' +
          '<li>Un <b>pedido</b> tiene siempre un cliente y un comercial: ' + k('id_cliente') + ' e ' + k('id_comercial') + ' son NOT NULL.</li>' +
          '<li><b>Clientes sin pedidos</b>: el 9 (Guillermo) y el 10 (Daniel). <b>Comerciales sin pedidos</b>: el 4 (Marta) y el 8 (Alfredo).</li>' +
          '<li><b>NULL</b>: el cliente 3 no tiene categoría; los clientes 4 y 7 no tienen segundo apellido.</li>' +
          '<li>El pedido más caro es el 7 (5760). Hay pedidos de 2015, 2016, 2017 y 2019, ninguno de 2018.</li></ul>') +
        Bbdd.sql(BbddDatos.ESQUEMA, 'Esquema (MySQL 8.0)') +
        '<h2>cliente (10 filas)</h2>' + Bbdd.tablaVentas('cliente') +
        '<h2>comercial (8 filas)</h2>' + Bbdd.tablaVentas('comercial') +
        '<h2>pedido (16 filas)</h2>' + Bbdd.tablaVentas('pedido') +
        UI.aviso('ojo', 'Cada pregunta es independiente', '<p>En el examen, si una pregunta hace un INSERT o un DELETE, la siguiente vuelve a empezar con estos datos. Y a veces la pregunta trae sus propios «datos exclusivos»: úsalos solo para esa pregunta.</p>');
    }
  });

  /* ───────── Crear tablas ───────── */
  App.pagina('bbdd/tablas', {
    titulo: 'Crear tablas',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">SQL · 2 de 8</div><h1>Crear tablas</h1>' +
        '<p class="entrada">Con ' + k('CREATE TABLE') + ' decimos cómo es la tabla: sus columnas, el tipo de cada una y las reglas (restricciones).</p>' +
        '<h2>1. La plantilla</h2>' +
        Bbdd.sql('CREATE TABLE nombre_tabla (\n  columna1 TIPO [restricciones],\n  columna2 TIPO [restricciones],\n  ...\n  [restricciones de tabla]\n);') +
        '<h2>2. Tipos de datos más usados</h2>' +
        UI.tabla(['Tipo', 'Guarda', 'Ejemplo'], [
          [k('INT'), 'Números enteros', '25'], [k('INT UNSIGNED'), 'Enteros sin signo (desde 0)', 'id'],
          [k('DECIMAL(8,2)'), 'Números con decimales exactos: 8 cifras, 2 decimales', '150.50 (dinero)'],
          [k('FLOAT / DOUBLE'), 'Decimales aproximados', '0.15'],
          [k('VARCHAR(100)'), 'Texto de hasta 100 caracteres (ocupa lo que mide)', "'Sevilla'"],
          [k('CHAR(9)'), 'Texto de longitud fija', "'12345678A'"],
          [k('DATE'), 'Fecha con formato AAAA-MM-DD', "'2017-10-05'"],
          [k('DATETIME'), 'Fecha y hora', "'2017-10-05 18:30:00'"],
          [k('BOOLEAN'), 'Verdadero o falso (en MySQL es 1 o 0)', 'TRUE']
        ]) +
        '<h2>3. Las restricciones</h2>' +
        UI.tabla(['Restricción', 'Qué obliga'], [
          [k('PRIMARY KEY'), 'Única y no nula. Identifica la fila'], [k('NOT NULL'), 'Tiene que tener valor (pero se puede repetir)'],
          [k('UNIQUE'), 'No se repite (pero puede ser NULL)'], [k("DEFAULT 'x'"), 'Valor que se pone si no das ninguno'],
          [k('AUTO_INCREMENT'), 'El SGBD pone el número siguiente (1, 2, 3…)'], [k('CHECK (precio > 0)'), 'Una condición que siempre se cumple'],
          [k('FOREIGN KEY … REFERENCES'), 'El valor tiene que existir en la otra tabla']
        ]) +
        '<h2>4. Un ejemplo completo</h2>' +
        Bbdd.sql("CREATE TABLE articulo (\n  codigo VARCHAR(10),\n  nombre VARCHAR(60) NOT NULL,\n  precio DECIMAL(8,2) CHECK (precio >= 0),\n  stock INT DEFAULT 0,\n  id_proveedor INT,\n  CONSTRAINT pk_articulo PRIMARY KEY (codigo),\n  CONSTRAINT fk_art_prov FOREIGN KEY (id_proveedor)\n    REFERENCES proveedor(id)\n    ON DELETE CASCADE\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;") +
        UI.pasos([
          { t: 'CONSTRAINT nombre', d: 'Ponerle nombre a la restricción ayuda a leer los errores y a borrarla luego.' },
          { t: 'ON DELETE CASCADE', d: 'Si se borra el proveedor, se borran sus artículos. Sin esto, el SGBD no deja borrar un proveedor con artículos.' },
          { t: 'ENGINE=InnoDB', d: 'El motor de MySQL que permite claves foráneas y transacciones.' },
          { t: 'utf8mb4', d: 'Juego de caracteres que admite tildes, ñ y emojis.' }
        ]) +
        '<h2>5. Cambiar y borrar tablas</h2>' +
        Bbdd.sql('ALTER TABLE articulo ADD descripcion VARCHAR(200);   -- añadir columna\nALTER TABLE articulo MODIFY nombre VARCHAR(100);    -- cambiar el tipo\nALTER TABLE articulo DROP COLUMN descripcion;      -- quitar columna\nDROP TABLE articulo;                               -- borrar la tabla entera') +
        UI.aviso('ojo', 'Orden al crear y borrar', '<p>Primero se crean las tablas «padre» (cliente, comercial) y luego las «hijas» que apuntan a ellas (pedido). Para borrar, al revés.</p>');
    }
  });

  /* ───────── INSERT ───────── */
  App.pagina('bbdd/insert', {
    titulo: 'INSERT',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">SQL · 3 de 8</div><h1>INSERT: meter filas</h1>' +
        '<p class="entrada">' + k('INSERT') + ' añade filas nuevas a una tabla. Lo importante es saber qué pasa con las columnas que no nombras.</p>' +
        '<h2>1. Las formas de escribirlo</h2>' +
        Bbdd.sql("-- Nombrando las columnas (la forma buena)\nINSERT INTO cliente (nombre, apellido1, ciudad)\nVALUES ('Lucía', 'Navas', 'León');\n\n-- Sin nombrar columnas: hay que dar TODAS, en el orden de la tabla\nINSERT INTO cliente\nVALUES (12, 'Eva', 'Gil', NULL, 'Jaén', 100);\n\n-- Varias filas a la vez\nINSERT INTO comercial (nombre, apellido1, comision)\nVALUES ('Ana', 'Ruiz', 0.10),\n       ('Luis', 'Mora', 0.12);") +
        UI.pasos([
          { t: 'Los valores van en el orden de las columnas que nombras', d: 'No en el orden de CREATE TABLE.' },
          { t: 'Textos y fechas entre comillas simples', d: k("'Sevilla'") + ', ' + k("'2024-05-31'") + ' (fecha AAAA-MM-DD). Los números sin comillas.' },
          { t: 'Lo que no nombras', d: 'Coge su DEFAULT; si no tiene, queda a NULL. Si es NOT NULL sin DEFAULT, da error.' },
          { t: 'AUTO_INCREMENT', d: 'Si no das el id, el SGBD pone el siguiente.' }
        ]) +
        ej('dml_insert', 'Prueba en la base ventas') +

        '<h2>2. NULL, DEFAULT, \'\' y \'NULL\'</h2>' +
        UI.tabla(['Escribes', 'Se guarda', '¿IS NULL?'], [
          ['No nombras la columna (tiene DEFAULT)', 'El valor por defecto', 'No'],
          ['No nombras la columna (sin DEFAULT)', 'NULL', 'Sí'],
          [k('NULL') + ' (sin comillas)', 'NULL, aunque tenga DEFAULT', 'Sí'],
          [k('DEFAULT'), 'El valor por defecto', 'No'],
          [k("''"), 'Texto vacío', 'No'],
          [k("'NULL'"), 'El texto «NULL»', 'No']
        ]) +
        UI.aviso('ojo', 'La trampa favorita', '<p>DEFAULT solo se aplica si <b>no das valor</b>. Si escribes NULL a propósito, se guarda NULL. Y en una columna NOT NULL, ' + k("''") + ' sí se puede insertar: no es NULL.</p>') +

        '<h2>3. INSERT … SELECT: copiar filas</h2>' +
        Bbdd.sql("INSERT INTO cliente_sevilla (id, nombre)\nSELECT id, nombre\nFROM cliente\nWHERE ciudad = 'Sevilla';") +
        '<p>Inserta <b>tantas filas como devuelva el SELECT</b> (aquí 3). No lleva VALUES. Las columnas del SELECT tienen que encajar en número y tipo con las del INSERT.</p>' +

        '<h2>4. Errores típicos</h2>' +
        UI.tabla(['Error', 'Por qué'], [
          ['Duplicate entry for key PRIMARY', 'Ese id ya existe'],
          ["Column 'nombre' cannot be null", 'No has dado valor a una columna NOT NULL'],
          ['Cannot add or update a child row: a foreign key constraint fails', 'El cliente o comercial al que apuntas no existe. Inserta primero el padre'],
          ["Column count doesn't match value count", 'Hay más columnas que valores (o al revés)'],
          ['Incorrect date value', "La fecha no va como 'AAAA-MM-DD'"]
        ]) +
        '<h2>Comprueba</h2><div id="mini"></div>';
      Bbdd.mini(c.querySelector('#mini'), 'bbdd-insert', ['d1', 'd2', 'd3', 'd4', 'd7', 'd8', 'c15']);
    }
  });

  /* ───────── UPDATE, DELETE, TRUNCATE, DROP ───────── */
  App.pagina('bbdd/modificar', {
    titulo: 'UPDATE, DELETE, TRUNCATE y DROP',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">SQL · 4 de 8</div><h1>UPDATE, DELETE, TRUNCATE y DROP</h1>' +
        '<p class="entrada">Piensa en un archivador: UPDATE corrige una ficha, DELETE saca algunas fichas, TRUNCATE vacía el cajón y DROP tira el archivador entero.</p>' +
        '<h2>1. UPDATE: cambiar datos</h2>' +
        Bbdd.sql("UPDATE cliente\nSET categoria = 300, ciudad = 'Málaga'\nWHERE id = 4;\n\n-- Con una cuenta: subir un 10 % los pedidos de 2019\nUPDATE pedido\nSET total = total * 1.10\nWHERE YEAR(fecha) = 2019;") +
        UI.aviso('mal', 'Sin WHERE cambia TODAS las filas', '<p>' + k("UPDATE cliente SET ciudad = 'Madrid';") + ' no da error: pone Madrid a los 10 clientes. Antes de lanzar un UPDATE o un DELETE, prueba el WHERE con un SELECT.</p>') +
        '<p>Recuerda: si la columna vale NULL, ' + k('categoria + 100') + ' sigue siendo NULL.</p>' +
        '<h2>2. DELETE: borrar filas</h2>' +
        Bbdd.sql('DELETE FROM pedido\nWHERE id_cliente = 8;   -- borra los 3 pedidos del cliente 8') +
        '<p>Si una fila tiene «hijas» (un cliente con pedidos), la FK no deja borrarla, salvo que la FK tenga ' + k('ON DELETE CASCADE') + ' (borra también las hijas) o ' + k('ON DELETE SET NULL') + '.</p>' +
        '<h2>3. Comparación</h2>' +
        UI.tabla(['', 'DELETE', 'TRUNCATE', 'DROP'], [
          ['Qué borra', 'Las filas que cumplen el WHERE', 'Todas las filas', 'La tabla entera (datos y estructura)'],
          ['¿WHERE?', 'Sí', 'No', 'No'],
          ['¿La tabla sigue?', 'Sí', 'Sí, vacía', 'No'],
          ['AUTO_INCREMENT', 'Sigue por donde iba', 'Vuelve a empezar en 1', '—'],
          ['Tipo', 'DML', 'DDL', 'DDL'],
          ['¿ROLLBACK?', 'Sí, dentro de una transacción', 'No (confirma solo)', 'No'],
          ['Velocidad', 'Fila a fila: más lento', 'Muy rápido', 'Muy rápido']
        ]) +
        '<h2>4. Transacciones</h2>' +
        Bbdd.sql("START TRANSACTION;\nUPDATE cuenta SET saldo = saldo - 100 WHERE id = 1;\nUPDATE cuenta SET saldo = saldo + 100 WHERE id = 2;\nCOMMIT;      -- confirma las dos\n-- ROLLBACK; -- o deshace las dos") +
        '<h2>Comprueba</h2><div id="mini"></div>';
      Bbdd.mini(c.querySelector('#mini'), 'bbdd-modificar', ['d5', 'd6', 'c13', 'c14']);
    }
  });

  /* ───────── SELECT y WHERE ───────── */
  App.pagina('bbdd/select', {
    titulo: 'SELECT y WHERE',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">SQL · 5 de 8</div><h1>SELECT y WHERE</h1>' +
        '<p class="entrada">SELECT pide datos. Se lee así: «dame estas columnas (SELECT) de esta tabla (FROM) que cumplan esto (WHERE), ordenadas así (ORDER BY)».</p>' +
        Bbdd.sql('SELECT columnas\nFROM tabla\nWHERE condicion\nORDER BY columna [ASC | DESC]\nLIMIT n;', 'Plantilla') +
        ej('sel_where', 'Clientes de Sevilla') +
        '<h2>1. Ordenar y limitar</h2>' +
        ej('sel_order', 'Los 3 pedidos más caros') +
        '<p>' + k('ASC') + ' es de menor a mayor (por defecto) y ' + k('DESC') + ' al revés. Sin ORDER BY <b>no hay orden garantizado</b>.</p>' +
        '<h2>2. Quitar repetidos: DISTINCT</h2>' + ej('sel_distinct') +
        '<h2>3. Operadores de la condición</h2>' +
        UI.tabla(['Operador', 'Significa', 'Ejemplo'], [
          [k('= <> != < > <= >='), 'Comparar (<> y != son lo mismo)', k('total >= 500')],
          [k('AND / OR / NOT'), 'Unir condiciones (AND va antes que OR)', k("ciudad = 'Sevilla' AND categoria > 100")],
          [k('BETWEEN a AND b'), 'Entre a y b, <b>incluidos los dos</b>', k('total BETWEEN 100 AND 200')],
          [k('IN (…)'), 'Igual a alguno de la lista (varios OR)', k('id IN (1, 3, 5)')],
          [k('LIKE'), 'Se parece a un patrón', k("nombre LIKE 'A%'")],
          [k('IS NULL / IS NOT NULL'), 'Es (o no es) NULL', k('categoria IS NULL')]
        ]) +
        ej('sel_between', 'BETWEEN') + ej('sel_in', 'IN') +
        UI.aviso('ojo', 'Paréntesis con AND y OR', '<p>' + k("WHERE ciudad = 'Sevilla' OR ciudad = 'Granada' AND categoria > 150") + ' se lee como «Sevilla, o (Granada con categoría > 150)». Si quieres las dos ciudades con categoría > 150, pon paréntesis: ' + k("(ciudad = 'Sevilla' OR ciudad = 'Granada') AND …") + '.</p>') +
        '<h2>4. LIKE paso a paso</h2>' +
        UI.tabla(['Comodín', 'Significa', 'Patrón', 'Encaja con'], [
          [k('%'), 'Cualquier cantidad de caracteres (también ninguno)', k("'A%'"), 'Empieza por A: Ana, Aarón, A'],
          ['', '', k("'%a'"), 'Termina en a: María, Marta'],
          ['', '', k("'%ez%'"), 'Contiene ez: Gómez, Méndez'],
          [k('_'), 'Exactamente un carácter', k("'_a%'"), 'Segunda letra a: María, Daniel'],
          ['', '', k("'____'"), 'Exactamente 4 caracteres: Juan, Pepe']
        ]) +
        ej('sel_like', "Empieza por A y acaba en n") + ej('sel_like2', 'La segunda letra es a') +
        UI.pasos([
          { t: 'Con = no hay comodines', d: k("nombre = 'A%'") + ' busca un nombre que sea literalmente «A%».' },
          { t: 'MySQL no distingue mayúsculas por defecto', d: k("'a%'") + ' también saca Ana o Aarón.' },
          { t: 'Buscar un % o un _ de verdad', d: 'Se escapa: ' + k("LIKE '%50\\%%'") + ' o con ' + k("ESCAPE '!'") + '.' },
          { t: 'NULL LIKE … es desconocido', d: 'Las filas con NULL no salen nunca, ni con LIKE ni con NOT LIKE.' }
        ]) +
        '<h2>5. NULL en el WHERE</h2>' + ej('sel_null') +
        '<h2>6. Fechas</h2>' + ej('sel_year', 'Pedidos de 2019') +
        UI.tabla(['Función', 'Devuelve'], [
          [k('YEAR(fecha)'), 'El año: 2019'], [k('MONTH(fecha)'), 'El mes: 3'], [k('DAY(fecha)'), 'El día: 11'],
          [k('CURDATE()'), 'La fecha de hoy'], [k('DATEDIFF(f1, f2)'), 'Días entre dos fechas']
        ]) +
        UI.aviso('tip', 'Años con BETWEEN', '<p>Para «los de 2016» es más seguro ' + k('YEAR(fecha) = 2016') + ' o ' + k("fecha BETWEEN '2016-01-01' AND '2016-12-31'") + '. Si la opción pone ' + k("'2017-01-01'") + ' como final, ¡ya mete un día de 2017!</p>') +
        '<h2>7. Alias</h2>' +
        Bbdd.sql("SELECT nombre AS cliente, categoria * 2 AS doble\nFROM cliente AS c;") +
        '<p>AS da otro nombre a una columna o a una tabla. Es opcional escribir la palabra AS.</p>' +
        '<h2>Comprueba</h2><div id="mini"></div>';
      Bbdd.mini(c.querySelector('#mini'), 'bbdd-select', ['s6', 's7', 's8', 's20', 'c4', 'c16', 't1', 't2', 't3', 't4', 't8']);
    }
  });

  /* ───────── JOIN ───────── */
  App.pagina('bbdd/join', {
    titulo: 'JOIN: unir tablas',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">SQL · 6 de 8</div><h1>JOIN: unir tablas</h1>' +
        '<p class="entrada">Un JOIN pega filas de dos tablas que «encajan». Para cada pedido buscamos su cliente: la pareja se forma con ' + k('ON pedido.id_cliente = cliente.id') + '.</p>' +
        '<h2>1. Los tipos de JOIN</h2>' +
        UI.tabla(['JOIN', 'Qué saca', 'Para qué'], [
          ['<b>INNER JOIN</b> (o JOIN)', 'Solo las filas que tienen pareja en las dos tablas', 'Lo normal: pedidos con su cliente'],
          ['<b>LEFT JOIN</b>', 'Todas las de la izquierda; si no tienen pareja, NULL en la derecha', 'Incluir a los que no tienen nada'],
          ['<b>RIGHT JOIN</b>', 'Igual, pero conserva las de la derecha', 'Casi no se usa: se cambia el orden y se hace LEFT'],
          ['<b>FULL JOIN</b>', 'Todas las de las dos', 'MySQL no lo tiene: LEFT JOIN UNION RIGHT JOIN'],
          ['<b>CROSS JOIN</b>', 'Todas con todas (producto cartesiano)', '10 clientes × 8 comerciales = 80 filas'],
          ['<b>NATURAL JOIN</b>', 'Une solo por las columnas que se llaman igual', 'Peligroso: une por id, nombre, apellidos… a la vez'],
          ['<b>JOIN … USING (col)</b>', 'Une por una columna que se llama igual en las dos', 'Solo si se llaman igual']
        ]) +
        '<h2>2. INNER JOIN</h2>' + ej('join_inner', 'Pedidos de más de 2400 con el nombre del cliente') +
        '<p>Usa alias cortos (p, c) y pon siempre la tabla delante de la columna: ' + k('c.id') + ' no es lo mismo que ' + k('p.id') + '.</p>' +
        '<h2>3. LEFT JOIN y el truco del IS NULL (antijoin)</h2>' +
        ej('join_left', 'Clientes sin pedidos') +
        UI.aviso('ojo', 'Si usas JOIN normal, desaparecen', '<p>Con INNER JOIN los clientes 9 y 10 no salen nunca, porque no tienen pareja. Para «los que no tienen…» hace falta LEFT JOIN + IS NULL, NOT EXISTS o NOT IN.</p>') +
        '<h2>4. Contar con LEFT JOIN</h2>' + ej('join_contar', 'Pedidos de cada comercial, también los que no tienen') +
        '<h2>5. ON frente a WHERE en un LEFT JOIN</h2>' +
        UI.tabla(['Dónde pones la condición', 'Qué pasa'], [
          ['En el <b>ON</b>', 'Decide qué parejas se forman. Las filas de la izquierda siguen saliendo todas (con NULL si no hay pareja)'],
          ['En el <b>WHERE</b>', 'Filtra el resultado final. Una condición sobre la tabla de la derecha (' + k('p.total > 0') + ') quita las filas con NULL: el LEFT JOIN se convierte en un JOIN normal']
        ]) +
        Bbdd.sql("-- Comerciales con su número de pedidos de 2017 (también los que tienen 0)\nSELECT co.id, COUNT(p.id)\nFROM comercial co\nLEFT JOIN pedido p ON p.id_comercial = co.id AND YEAR(p.fecha) = 2017\nGROUP BY co.id;") +
        '<h2>6. Tres tablas</h2>' + ej('join_tres', 'Comerciales que han atendido a clientes de Sevilla') +
        '<h2>7. Unir una tabla consigo misma (self join)</h2>' + ej('join_self', 'Parejas de clientes de la misma ciudad') +
        '<h2>8. Operadores de conjuntos</h2>' +
        UI.tabla(['Operador', 'Qué hace'], [
          [k('UNION'), 'Junta dos consultas y quita repetidos'], [k('UNION ALL'), 'Junta sin quitar repetidos'],
          [k('INTERSECT'), 'Solo las filas que están en las dos (MySQL 8.0.31+)'], [k('EXCEPT'), 'Las de la primera que no están en la segunda (MySQL 8.0.31+)']
        ]) +
        Bbdd.sql("SELECT nombre FROM cliente\nUNION\nSELECT nombre FROM comercial;  -- Daniel sale una sola vez") +
        '<p>Las dos consultas tienen que devolver el mismo número de columnas, de tipos compatibles.</p>' +
        '<h2>Comprueba</h2><div id="mini"></div>';
      Bbdd.mini(c.querySelector('#mini'), 'bbdd-join', ['s1', 's2', 's3', 's19', 'c1', 'c2', 'c6', 'c7', 'c10']);
    }
  });

  /* ───────── GROUP BY y HAVING ───────── */
  App.pagina('bbdd/agrupar', {
    titulo: 'GROUP BY y HAVING',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">SQL · 7 de 8</div><h1>GROUP BY y HAVING</h1>' +
        '<p class="entrada">Agrupar es hacer montones: «los pedidos de cada comercial». Luego, de cada montón, sacamos un número: cuántos hay, cuánto suman, el mayor…</p>' +
        '<h2>1. El orden en que se ejecuta</h2>' +
        UI.pasos([
          { t: 'FROM (y los JOIN)', d: 'Coge las tablas.' }, { t: 'WHERE', d: 'Quita <b>filas</b> sueltas.' },
          { t: 'GROUP BY', d: 'Hace los montones.' }, { t: 'HAVING', d: 'Quita <b>montones</b> enteros.' },
          { t: 'SELECT', d: 'Elige las columnas.' }, { t: 'ORDER BY', d: 'Ordena el resultado.' }
        ]) +
        '<h2>2. Las funciones de grupo</h2>' +
        UI.tabla(['Función', 'Devuelve', 'Con NULL'], [
          [k('COUNT(*)'), 'Cuántas filas hay', 'Cuenta todas'], [k('COUNT(col)'), 'Cuántos valores no nulos', 'Se los salta'],
          [k('COUNT(DISTINCT col)'), 'Cuántos valores distintos', 'Se los salta'], [k('SUM(col)'), 'La suma', 'Se los salta'],
          [k('AVG(col)'), 'La media', 'Se los salta (no cuentan para dividir)'], [k('MAX / MIN'), 'El mayor / el menor', 'Se los salta']
        ]) + ej('agr_funciones') +
        UI.aviso('ojo', 'Sobre un conjunto vacío', '<p>Sin GROUP BY siempre sale <b>una fila</b>: ' + k('COUNT') + ' da <b>0</b>, pero ' + k('SUM, AVG, MAX y MIN') + ' dan <b>NULL</b>. Con GROUP BY y ninguna fila, no sale <b>ninguna fila</b>.</p>') +
        '<h2>3. GROUP BY</h2>' + ej('agr_group', 'Pedidos y suma por comercial') +
        UI.aviso('tip', 'Regla del SELECT', '<p>Con GROUP BY, en el SELECT solo puede haber las columnas del GROUP BY y funciones de grupo. MySQL 8 da error si pones otra columna suelta (ONLY_FULL_GROUP_BY).</p>') +
        ej('agr_anio', 'Agrupar por año') +
        '<h2>4. HAVING</h2>' + ej('agr_having', 'Clientes con 3 pedidos o más') +
        '<h2>5. WHERE y HAVING juntos</h2>' + ej('agr_where_having') +
        UI.tabla(['Si la condición…', 'Va en'], [
          ['es sobre una fila suelta (' + k('total > 500') + ', ' + k('YEAR(fecha) = 2017') + ')', '<b>WHERE</b>'],
          ['lleva COUNT, SUM, AVG, MAX o MIN', '<b>HAVING</b>']
        ]) +
        '<h2>Comprueba</h2><div id="mini"></div>';
      Bbdd.mini(c.querySelector('#mini'), 'bbdd-agrupar', ['s4', 's5', 's17', 'c3', 'c8', 'c9', 'c11', 'c12', 't5']);
    }
  });

  /* ───────── Subconsultas ───────── */
  App.pagina('bbdd/subconsultas', {
    titulo: 'Subconsultas',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">SQL · 8 de 8</div><h1>Subconsultas</h1>' +
        '<p class="entrada">Una subconsulta es un SELECT dentro de otro, entre paréntesis. Primero se resuelve la de dentro y su resultado se usa en la de fuera. Es lo que más cae en el examen.</p>' +
        '<h2>1. Tipos según lo que devuelven</h2>' +
        UI.tabla(['Devuelve', 'Se usa con', 'Ejemplo'], [
          ['<b>Un valor</b> (escalar)', k('= < > <= >= <>'), k('total > (SELECT AVG(total) FROM pedido)')],
          ['<b>Una lista</b> (una columna, varias filas)', k('IN, NOT IN, ANY, ALL'), k('id IN (SELECT id_cliente FROM pedido)')],
          ['<b>Filas o nada</b>', k('EXISTS, NOT EXISTS'), k('EXISTS (SELECT 1 FROM pedido p WHERE …)')],
          ['<b>Una tabla</b>', 'En el FROM, con alias', k('FROM (SELECT …) AS t')]
        ]) +
        '<h2>2. Escalar</h2>' + ej('sub_escalar', 'Pedidos por encima de la media') +
        UI.aviso('mal', 'Si devuelve varias filas, error', '<p>Con = la subconsulta solo puede devolver un valor. Si devuelve 8 filas (por ejemplo, con GROUP BY) da el error «Subquery returns more than 1 row». Si devuelve 0 filas, vale NULL y la comparación no se cumple nunca.</p>') +
        '<h2>3. IN y NOT IN</h2>' + ej('sub_in', 'Comerciales sin pedidos') +
        UI.aviso('mal', 'NOT IN con un NULL dentro = nada', '<p>Si la lista de un NOT IN tiene algún NULL, la consulta no devuelve <b>ninguna fila</b>. ' + k('3 NOT IN (1, NULL)') + ' es «3 <> 1 AND 3 <> NULL» = desconocido. Arreglo: ' + k('WHERE col IS NOT NULL') + ' dentro de la subconsulta, o usar NOT EXISTS.</p>') +
        '<p>Otra cosa: <b>IN no repite filas</b> (no es un JOIN), pero tampoco quita los repetidos que ya hubiera en la tabla de fuera.</p>' +
        '<h2>4. EXISTS y NOT EXISTS (correlacionadas)</h2>' +
        '<p>EXISTS pregunta: «¿hay al menos una fila?». La subconsulta se enlaza con la de fuera (' + k('p.id_cliente = c.id') + '): por eso se llama <b>correlacionada</b> y se repite para cada fila de fuera. Da igual lo que pongas en su SELECT (1, *, NULL).</p>' +
        ej('sub_exists', 'Clientes sin pedidos con NOT EXISTS') +
        ej('sub_correlada', 'El pedido más caro de cada comercial') +
        UI.aviso('ojo', 'Mira bien la correlación', '<p>En el examen las 4 opciones suelen ser iguales salvo en esta línea: ' + k('p.id_cliente = c.id') + ' frente a ' + k('p.id_comercial = c.id') + ', o que falte. Sin correlación, la subconsulta mira toda la tabla.</p>') +
        '<h2>5. ANY y ALL</h2>' +
        UI.tabla(['Escribes', 'Significa', 'Equivale a'], [
          [k('> ANY (…)'), 'Mayor que alguno', k('> (SELECT MIN …)')], [k('> ALL (…)'), 'Mayor que todos', k('> (SELECT MAX …)')],
          [k('= ANY (…)'), 'Igual a alguno', k('IN (…)')], [k('<> ALL (…)'), 'Distinto de todos', k('NOT IN (…)')]
        ]) + ej('sub_all') +
        '<p>Con NULL en la lista: ANY es verdadero si alguno cumple; ALL es falso si alguno no cumple. Si ninguno decide, el resultado es NULL.</p>' +
        '<h2>6. «Todos» = doble negación</h2>' +
        '<p>SQL no tiene «para todos». Se dice al revés: «no existe ninguno que no cumpla».</p>' +
        ej('sub_todos', 'Clientes con pedidos, todos de menos de 1000') +
        UI.pasos([
          { t: '«Con pedidos»', d: 'EXISTS de sus pedidos. Si no lo pones, se cuelan los que no tienen ninguno (no tienen ninguno que incumpla).' },
          { t: '«Todos cumplen X»', d: 'NOT EXISTS (un pedido suyo que NO cumpla X).' },
          { t: '«Ha atendido a todos los clientes de una lista»', d: 'NOT EXISTS (un cliente de la lista tal que NOT EXISTS un pedido suyo con ese comercial). Es la división relacional.' }
        ]) +
        '<h2>7. El segundo mayor (y el N-ésimo)</h2>' +
        Bbdd.sql('SELECT id FROM pedido\nWHERE total = (SELECT MAX(total) FROM pedido\n               WHERE total < (SELECT MAX(total) FROM pedido));') +
        '<p>El mayor de los que quedan por debajo del máximo. Con ' + k('<=') + ' vuelve a salir el primero. ' + k('ORDER BY … LIMIT') + ' no respeta los empates.</p>' +
        '<h2>8. Subconsulta en el FROM (tabla derivada)</h2>' +
        Bbdd.sql('SELECT MAX(r.numero)\nFROM (SELECT id_cliente, COUNT(*) AS numero\n      FROM pedido GROUP BY id_cliente) AS r;   -- 3') +
        '<p>Necesita alias (aquí r) y sus columnas se usan como r.numero.</p>' +
        '<h2>Comprueba</h2><div id="mini"></div>';
      Bbdd.mini(c.querySelector('#mini'), 'bbdd-sub', ['s9', 's10', 's11', 's12', 's13', 's14', 's15', 's16', 's18', 'c5', 't6', 't7', 't9', 't10']);
    }
  });
})();
