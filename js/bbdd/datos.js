/* Bases de datos: la base «ventas» (la que usa el profesor en los exámenes) y los ejemplos de las lecciones.
   Cada ejemplo lleva su resultado escrito a mano; node pruebas/bbdd.pruebas.js los ejecuta en SQLite y comprueba que coinciden. */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else raiz.BbddDatos = fabrica();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ESQUEMA =
    'CREATE TABLE cliente (\n' +
    '  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n' +
    '  nombre VARCHAR(100) NOT NULL,\n' +
    '  apellido1 VARCHAR(100) NOT NULL,\n' +
    '  apellido2 VARCHAR(100),\n' +
    '  ciudad VARCHAR(100),\n' +
    '  categoria INT UNSIGNED\n' +
    ');\n\n' +
    'CREATE TABLE comercial (\n' +
    '  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n' +
    '  nombre VARCHAR(100) NOT NULL,\n' +
    '  apellido1 VARCHAR(100) NOT NULL,\n' +
    '  apellido2 VARCHAR(100),\n' +
    '  comision FLOAT\n' +
    ');\n\n' +
    'CREATE TABLE pedido (\n' +
    '  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,\n' +
    '  total DOUBLE NOT NULL,\n' +
    '  fecha DATE,\n' +
    '  id_cliente INT UNSIGNED NOT NULL,\n' +
    '  id_comercial INT UNSIGNED NOT NULL,\n' +
    '  FOREIGN KEY (id_cliente) REFERENCES cliente(id),\n' +
    '  FOREIGN KEY (id_comercial) REFERENCES comercial(id)\n' +
    ');';

  var cliente = [
    [1, 'Aarón', 'Rivero', 'Gómez', 'Almería', 100],
    [2, 'Adela', 'Salas', 'Díaz', 'Granada', 200],
    [3, 'Adolfo', 'Rubio', 'Flores', 'Sevilla', null],
    [4, 'Adrián', 'Suárez', null, 'Jaén', 300],
    [5, 'Marcos', 'Loyola', 'Méndez', 'Almería', 200],
    [6, 'María', 'Santana', 'Moreno', 'Cádiz', 100],
    [7, 'Pilar', 'Ruiz', null, 'Sevilla', 300],
    [8, 'Pepe', 'Ruiz', 'Santana', 'Huelva', 200],
    [9, 'Guillermo', 'López', 'Gómez', 'Granada', 225],
    [10, 'Daniel', 'Santana', 'Loyola', 'Sevilla', 125]
  ];
  var comercial = [
    [1, 'Daniel', 'Sáez', 'Vega', 0.15],
    [2, 'Juan', 'Gómez', 'López', 0.13],
    [3, 'Diego', 'Flores', 'Salas', 0.11],
    [4, 'Marta', 'Herrera', 'Gil', 0.14],
    [5, 'Antonio', 'Carretero', 'Ortega', 0.12],
    [6, 'Manuel', 'Domínguez', 'Hernández', 0.13],
    [7, 'Antonio', 'Vega', 'Hernández', 0.11],
    [8, 'Alfredo', 'Ruiz', 'Flores', 0.05]
  ];
  var pedido = [
    [1, 150.5, '2017-10-05', 5, 2],
    [2, 270.65, '2016-09-10', 1, 5],
    [3, 65.26, '2017-10-05', 2, 1],
    [4, 110.5, '2016-08-17', 8, 3],
    [5, 948.5, '2017-09-10', 5, 2],
    [6, 2400.6, '2016-07-27', 7, 1],
    [7, 5760, '2015-09-10', 2, 1],
    [8, 1983.43, '2017-10-10', 4, 6],
    [9, 2480.4, '2016-10-10', 8, 3],
    [10, 250.45, '2015-06-27', 8, 2],
    [11, 75.29, '2016-08-17', 3, 7],
    [12, 3045.6, '2017-04-25', 2, 1],
    [13, 545.75, '2019-01-25', 6, 1],
    [14, 145.82, '2017-02-02', 6, 1],
    [15, 370.85, '2019-03-11', 1, 5],
    [16, 2389.23, '2019-03-11', 1, 5]
  ];

  var TABLAS = {
    cliente: { cols: ['id', 'nombre', 'apellido1', 'apellido2', 'ciudad', 'categoria'], filas: cliente },
    comercial: { cols: ['id', 'nombre', 'apellido1', 'apellido2', 'comision'], filas: comercial },
    pedido: { cols: ['id', 'total', 'fecha', 'id_cliente', 'id_comercial'], filas: pedido }
  };

  /* Ejemplos de las lecciones: { sql, cab, filas, nota } */
  var EJEMPLOS = {
    // SELECT básico
    sel_where: { sql: "SELECT id, nombre, ciudad\nFROM cliente\nWHERE ciudad = 'Sevilla';", cab: ['id', 'nombre', 'ciudad'], filas: [[3, 'Adolfo', 'Sevilla'], [7, 'Pilar', 'Sevilla'], [10, 'Daniel', 'Sevilla']] },
    sel_order: { sql: 'SELECT id, total\nFROM pedido\nORDER BY total DESC\nLIMIT 3;', cab: ['id', 'total'], filas: [[7, 5760], [12, 3045.6], [9, 2480.4]] },
    sel_distinct: { sql: 'SELECT DISTINCT id_cliente\nFROM pedido\nORDER BY id_cliente;', cab: ['id_cliente'], filas: [[1], [2], [3], [4], [5], [6], [7], [8]], nota: 'Hay 16 pedidos, pero solo 8 clientes distintos. Los clientes 9 y 10 no tienen pedidos.' },
    sel_null: { sql: 'SELECT id, nombre, categoria\nFROM cliente\nWHERE categoria IS NULL;', cab: ['id', 'nombre', 'categoria'], filas: [[3, 'Adolfo', null]], nota: 'Con categoria = NULL no saldría nada: NULL nunca es igual a nada, ni siquiera a otro NULL.' },
    sel_between: { sql: 'SELECT id, total\nFROM pedido\nWHERE total BETWEEN 150.50 AND 270.65\nORDER BY id;', cab: ['id', 'total'], filas: [[1, 150.5], [2, 270.65], [10, 250.45]], nota: 'BETWEEN incluye los dos extremos: entran el 150.50 y el 270.65.' },
    sel_in: { sql: 'SELECT id, nombre\nFROM comercial\nWHERE id IN (1, 3, 5);', cab: ['id', 'nombre'], filas: [[1, 'Daniel'], [3, 'Diego'], [5, 'Antonio']] },
    sel_like: { sql: "SELECT id, nombre\nFROM cliente\nWHERE nombre LIKE 'A%n';", cab: ['id', 'nombre'], filas: [[1, 'Aarón'], [4, 'Adrián']], nota: '% = cualquier cantidad de letras (también ninguna). Empieza por A y acaba en n.' },
    sel_like2: { sql: "SELECT id, nombre\nFROM cliente\nWHERE nombre LIKE '_a%';", cab: ['id', 'nombre'], filas: [[1, 'Aarón'], [5, 'Marcos'], [6, 'María'], [10, 'Daniel']], nota: '_ = exactamente una letra. La segunda letra tiene que ser una a. Sale Aarón porque MySQL, por defecto, no distingue mayúsculas de minúsculas.' },
    sel_year: { sql: 'SELECT id, fecha, total\nFROM pedido\nWHERE YEAR(fecha) = 2019;', cab: ['id', 'fecha', 'total'], filas: [[13, '2019-01-25', 545.75], [15, '2019-03-11', 370.85], [16, '2019-03-11', 2389.23]] },
    // JOIN
    join_inner: { sql: 'SELECT p.id, c.nombre, p.total\nFROM pedido AS p\nJOIN cliente AS c ON c.id = p.id_cliente\nWHERE p.total > 2400;', cab: ['id', 'nombre', 'total'], filas: [[6, 'Pilar', 2400.6], [7, 'Adela', 5760], [9, 'Pepe', 2480.4], [12, 'Adela', 3045.6]] },
    join_left: { sql: 'SELECT c.id, c.nombre, p.id AS pedido\nFROM cliente AS c\nLEFT JOIN pedido AS p ON p.id_cliente = c.id\nWHERE p.id IS NULL;', cab: ['id', 'nombre', 'pedido'], filas: [[9, 'Guillermo', null], [10, 'Daniel', null]], nota: 'El truco del LEFT JOIN + IS NULL: los clientes que se quedan sin pareja son los que no tienen pedidos.' },
    join_tres: { sql: 'SELECT DISTINCT co.id, co.nombre\nFROM comercial AS co\nJOIN pedido AS p ON p.id_comercial = co.id\nJOIN cliente AS c ON c.id = p.id_cliente\nWHERE c.ciudad = \'Sevilla\';', cab: ['id', 'nombre'], filas: [[1, 'Daniel'], [7, 'Antonio']] },
    join_self: { sql: 'SELECT a.id AS id1, b.id AS id2\nFROM cliente AS a\nJOIN cliente AS b ON a.ciudad = b.ciudad AND a.id < b.id\nORDER BY a.id, b.id;', cab: ['id1', 'id2'], filas: [[1, 5], [2, 9], [3, 7], [3, 10], [7, 10]], nota: 'a.id < b.id hace que cada pareja salga una vez y nunca un cliente con él mismo.' },
    join_contar: { sql: 'SELECT co.id, COUNT(p.id) AS pedidos\nFROM comercial AS co\nLEFT JOIN pedido AS p ON p.id_comercial = co.id\nGROUP BY co.id\nORDER BY co.id;', cab: ['id', 'pedidos'], filas: [[1, 6], [2, 3], [3, 2], [4, 0], [5, 3], [6, 1], [7, 1], [8, 0]], nota: 'COUNT(p.id) da 0 a los comerciales sin pedidos. COUNT(*) les daría 1, porque contaría la fila con NULL.' },
    // Agrupar
    agr_funciones: { sql: 'SELECT COUNT(*), COUNT(categoria), COUNT(DISTINCT categoria),\n       MAX(categoria), MIN(categoria)\nFROM cliente;', cab: ['COUNT(*)', 'COUNT(categoria)', 'COUNT(DISTINCT)', 'MAX', 'MIN'], filas: [[10, 9, 5, 300, 100]], nota: 'COUNT(*) cuenta filas. COUNT(columna) se salta los NULL. DISTINCT quita repetidos.' },
    agr_group: { sql: 'SELECT id_comercial, COUNT(*) AS pedidos, SUM(total) AS suma\nFROM pedido\nGROUP BY id_comercial\nORDER BY id_comercial;', cab: ['id_comercial', 'pedidos', 'suma'], filas: [[1, 6, 11963.03], [2, 3, 1349.45], [3, 2, 2590.9], [5, 3, 3030.73], [6, 1, 1983.43], [7, 1, 75.29]] },
    agr_having: { sql: 'SELECT id_cliente, COUNT(*) AS pedidos\nFROM pedido\nGROUP BY id_cliente\nHAVING COUNT(*) >= 3\nORDER BY id_cliente;', cab: ['id_cliente', 'pedidos'], filas: [[1, 3], [2, 3], [8, 3]] },
    agr_where_having: { sql: 'SELECT id_comercial, SUM(total) AS suma\nFROM pedido\nWHERE YEAR(fecha) = 2017\nGROUP BY id_comercial\nHAVING SUM(total) > 1000\nORDER BY id_comercial;', cab: ['id_comercial', 'suma'], filas: [[1, 3256.68], [2, 1099], [6, 1983.43]], nota: 'WHERE quita filas antes de agrupar (solo 2017). HAVING quita grupos después (solo los que pasan de 1000).' },
    agr_anio: { sql: 'SELECT YEAR(fecha) AS anio, COUNT(*) AS pedidos, MAX(total) AS mayor\nFROM pedido\nGROUP BY YEAR(fecha)\nORDER BY anio;', cab: ['anio', 'pedidos', 'mayor'], filas: [[2015, 2, 5760], [2016, 5, 2480.4], [2017, 6, 3045.6], [2019, 3, 2389.23]] },
    // Subconsultas
    sub_escalar: { sql: 'SELECT id, total\nFROM pedido\nWHERE total > (SELECT AVG(total) FROM pedido)\nORDER BY id;', cab: ['id', 'total'], filas: [[6, 2400.6], [7, 5760], [8, 1983.43], [9, 2480.4], [12, 3045.6], [16, 2389.23]], nota: 'La media de todos los pedidos es 1312,05. Primero se calcula la subconsulta y luego se compara.' },
    sub_in: { sql: 'SELECT id, nombre\nFROM comercial\nWHERE id NOT IN (SELECT id_comercial FROM pedido);', cab: ['id', 'nombre'], filas: [[4, 'Marta'], [8, 'Alfredo']] },
    sub_exists: { sql: 'SELECT c.id, c.nombre\nFROM cliente AS c\nWHERE NOT EXISTS (\n  SELECT 1 FROM pedido AS p\n  WHERE p.id_cliente = c.id\n);', cab: ['id', 'nombre'], filas: [[9, 'Guillermo'], [10, 'Daniel']] },
    sub_correlada: { sql: 'SELECT p.id, p.id_comercial, p.total\nFROM pedido AS p\nWHERE p.total = (\n  SELECT MAX(p2.total) FROM pedido AS p2\n  WHERE p2.id_comercial = p.id_comercial\n)\nORDER BY p.id_comercial;', cab: ['id', 'id_comercial', 'total'], filas: [[7, 1, 5760], [5, 2, 948.5], [9, 3, 2480.4], [16, 5, 2389.23], [8, 6, 1983.43], [11, 7, 75.29]], nota: 'Correlada: la subconsulta se repite para cada pedido de fuera, con su comercial.' },
    sub_todos: { sql: 'SELECT c.id, c.nombre\nFROM cliente AS c\nWHERE EXISTS (SELECT 1 FROM pedido p WHERE p.id_cliente = c.id)\n  AND NOT EXISTS (\n    SELECT 1 FROM pedido p\n    WHERE p.id_cliente = c.id AND p.total >= 1000\n  );', cab: ['id', 'nombre'], filas: [[3, 'Adolfo'], [5, 'Marcos'], [6, 'María']], nota: '«Todos sus pedidos son de menos de 1000» = tiene pedidos Y no existe ninguno de 1000 o más.' },
    sub_all: { sql: 'SELECT id, total\nFROM pedido\nWHERE total > ALL (SELECT total FROM pedido WHERE id_cliente = 8);', prueba: 'SELECT id, total FROM pedido WHERE total > (SELECT MAX(total) FROM pedido WHERE id_cliente = 8);', cab: ['id', 'total'], filas: [[7, 5760], [12, 3045.6]], nota: 'El cliente 8 tiene 110.50, 2480.40 y 250.45. Mayor que todos = mayor que 2480.40.' },
    // DML
    dml_insert: { sql: "INSERT INTO cliente (nombre, apellido1, ciudad)\nVALUES ('Lucía', 'Navas', 'León');\n\nSELECT id, nombre, apellido2, ciudad, categoria\nFROM cliente WHERE id = 11;", cab: ['id', 'nombre', 'apellido2', 'ciudad', 'categoria'], filas: [[11, 'Lucía', null, 'León', null]], nota: 'El id lo pone AUTO_INCREMENT (11). Las columnas que no se nombran y no tienen DEFAULT quedan a NULL.' }
  };

  return { ESQUEMA: ESQUEMA, TABLAS: TABLAS, EJEMPLOS: EJEMPLOS };
});
