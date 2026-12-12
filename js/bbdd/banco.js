/* Banco de preguntas tipo test de Bases de datos, con el estilo de los exámenes del profesor:
   cuatro opciones, una sola correcta, muchas con la base «ventas» y trampas con NULL, JOIN y subconsultas.
   tipo 'sql': las opciones son consultas (la prueba las ejecuta todas en SQLite).
   consulta: se enseña una consulta y las opciones son lo que devuelve (la prueba lo comprueba).
   mismas: opciones incorrectas que hoy dan lo mismo que la correcta, pero fallarían con otros datos. */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else raiz.BbddBanco = fabrica();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var P = [
    /* ───────────── SQL: elegir la consulta ───────────── */
    { id: 's1', tema: 'sql', tipo: 'sql', trampa: 'LEFT JOIN + IS NULL',
      p: '¿Qué consulta obtiene los clientes que no han realizado ningún pedido?',
      ops: [
        'SELECT c.id\nFROM cliente AS c\nJOIN pedido AS p ON p.id_cliente = c.id\nWHERE p.id IS NULL;',
        'SELECT c.id\nFROM cliente AS c\nLEFT JOIN pedido AS p ON p.id_cliente = c.id\nWHERE p.id IS NULL;',
        'SELECT DISTINCT c.id\nFROM cliente AS c\nLEFT JOIN pedido AS p ON p.id_cliente = c.id\nWHERE p.id IS NOT NULL;',
        'SELECT c.id\nFROM cliente AS c\nLEFT JOIN pedido AS p ON p.id_cliente = c.id\nWHERE p.id = NULL;'
      ], ok: 1, esperado: [[9], [10]],
      exp: 'El LEFT JOIN conserva a todos los clientes. Los que no tienen pareja llevan NULL en las columnas de pedido, y eso se pregunta con IS NULL. Con JOIN normal esos clientes desaparecen, y con = NULL nunca sale nada.' },

    { id: 's2', tema: 'sql', tipo: 'sql', trampa: 'Repeticiones sin DISTINCT',
      p: '¿Qué consulta devuelve, sin repeticiones, los id de los comerciales que han atendido algún pedido de un cliente de Granada?',
      ops: [
        "SELECT co.id\nFROM comercial co\nJOIN pedido p ON p.id_comercial = co.id\nJOIN cliente c ON c.id = p.id_cliente\nWHERE c.ciudad = 'Granada';",
        "SELECT DISTINCT co.id\nFROM comercial co\nJOIN pedido p ON p.id_comercial = co.id\nJOIN cliente c ON c.id = p.id_comercial\nWHERE c.ciudad = 'Granada';",
        "SELECT DISTINCT co.id\nFROM comercial co\nJOIN pedido p ON p.id_comercial = co.id\nJOIN cliente c ON c.id = p.id_cliente\nWHERE c.ciudad = 'Granada';",
        "SELECT DISTINCT co.id\nFROM comercial co\nJOIN pedido p ON p.id_comercial = co.id\nJOIN cliente c ON c.id = p.id_cliente\nWHERE c.ciudad <> 'Granada';"
      ], ok: 2, esperado: [[1]],
      exp: 'Adela (Granada) tiene 3 pedidos y los 3 son del comercial 1. Sin DISTINCT el 1 sale 3 veces. La opción con c.id = p.id_comercial une el cliente con el id del comercial: está mal unida.' },

    { id: 's3', tema: 'sql', tipo: 'sql', trampa: 'COUNT(*) con LEFT JOIN',
      p: '¿Qué consulta devuelve el id de todos los comerciales y su número de pedidos, con 0 cuando no tengan ninguno?',
      ops: [
        'SELECT co.id, COUNT(*)\nFROM comercial co\nLEFT JOIN pedido p ON p.id_comercial = co.id\nGROUP BY co.id;',
        'SELECT co.id, COUNT(p.id)\nFROM comercial co\nJOIN pedido p ON p.id_comercial = co.id\nGROUP BY co.id;',
        'SELECT co.id, COUNT(p.id)\nFROM comercial co\nLEFT JOIN pedido p ON p.id_comercial = co.id\nGROUP BY co.id;',
        'SELECT co.id, COUNT(p.id)\nFROM comercial co\nLEFT JOIN pedido p ON p.id_comercial = co.id\nWHERE p.total > 0\nGROUP BY co.id;'
      ], ok: 2, esperado: [[1, 6], [2, 3], [3, 2], [4, 0], [5, 3], [6, 1], [7, 1], [8, 0]],
      exp: 'Hace falta LEFT JOIN para no perder a los comerciales 4 y 8, y COUNT(p.id) para que cuenten 0. COUNT(*) cuenta la fila con NULL y les daría 1. Un WHERE sobre la tabla de la derecha anula el LEFT JOIN.' },

    { id: 's4', tema: 'sql', tipo: 'sql', trampa: 'WHERE frente a HAVING',
      p: '¿Qué consulta obtiene los clientes que han hecho más de dos pedidos?',
      ops: [
        'SELECT id_cliente\nFROM pedido\nWHERE COUNT(*) > 2\nGROUP BY id_cliente;',
        'SELECT id_cliente\nFROM pedido\nGROUP BY id_cliente\nHAVING COUNT(*) >= 2;',
        'SELECT id_cliente\nFROM pedido\nGROUP BY id_cliente\nHAVING COUNT(*) > 2;',
        'SELECT id_cliente\nFROM pedido\nGROUP BY id_cliente\nHAVING SUM(total) > 2;'
      ], ok: 2, esperado: [[1], [2], [8]],
      exp: 'Las condiciones con COUNT, SUM, AVG… van en HAVING, nunca en WHERE (da error). «Más de dos» es > 2, no >= 2.' },

    { id: 's5', tema: 'sql', tipo: 'sql', trampa: 'WHERE frente a HAVING',
      p: '¿Qué consulta devuelve los años cuya facturación total supera los 5000 euros?',
      ops: [
        'SELECT YEAR(fecha)\nFROM pedido\nGROUP BY YEAR(fecha)\nHAVING SUM(total) > 5000;',
        'SELECT YEAR(fecha)\nFROM pedido\nWHERE total > 5000\nGROUP BY YEAR(fecha);',
        'SELECT YEAR(fecha)\nFROM pedido\nGROUP BY YEAR(fecha)\nHAVING MAX(total) > 5000;',
        'SELECT YEAR(fecha)\nFROM pedido\nGROUP BY YEAR(fecha)\nHAVING COUNT(*) > 5000;'
      ], ok: 0, esperado: [[2015], [2016], [2017]],
      exp: 'Facturación total = SUM(total) de cada año, y se filtra en HAVING. Con WHERE total > 5000 solo miras pedidos sueltos de más de 5000 (solo hay uno, de 2015).' },

    { id: 's6', tema: 'sql', tipo: 'sql', trampa: 'NULL con =',
      p: '¿Qué consulta obtiene los clientes cuyo segundo apellido es desconocido?',
      ops: [
        'SELECT id FROM cliente WHERE apellido2 = NULL;',
        "SELECT id FROM cliente WHERE apellido2 = 'NULL';",
        'SELECT id FROM cliente WHERE apellido2 IS NULL;',
        'SELECT id FROM cliente WHERE apellido2 IS NOT NULL;'
      ], ok: 2, esperado: [[4], [7]],
      exp: 'Desconocido = NULL, y NULL solo se pregunta con IS NULL. = NULL nunca es verdadero y \'NULL\' entre comillas es un texto de 4 letras.' },

    { id: 's7', tema: 'sql', tipo: 'sql', trampa: 'Válida para cualquier dato',
      p: '¿Qué consulta obtiene los pedidos de 2016 con un importe superior a 500?',
      ops: [
        'SELECT id FROM pedido\nWHERE YEAR(fecha) = 2016 OR total > 500;',
        "SELECT id FROM pedido\nWHERE fecha BETWEEN '2016-01-01' AND '2017-01-01'\n  AND total > 500;",
        'SELECT id FROM pedido\nWHERE total > 500;',
        'SELECT id FROM pedido\nWHERE YEAR(fecha) = 2016 AND total > 500;'
      ], ok: 3, esperado: [[6], [9]], mismas: { 1: true },
      exp: 'Las dos condiciones a la vez: AND. La opción con BETWEEN hoy da lo mismo, pero incluye el 1 de enero de 2017: con otro pedido ese día fallaría. El profe pide consultas válidas para cualquier dato.' },

    { id: 's8', tema: 'sql', tipo: 'sql', trampa: 'Comodines de LIKE',
      p: '¿Qué consulta obtiene los comerciales cuyo nombre empieza por «A»?',
      ops: [
        "SELECT id, nombre FROM comercial WHERE nombre LIKE '%A';",
        "SELECT id, nombre FROM comercial WHERE nombre LIKE 'A%';",
        "SELECT id, nombre FROM comercial WHERE nombre LIKE '%A%';",
        "SELECT id, nombre FROM comercial WHERE nombre = 'A%';"
      ], ok: 1, esperado: [[5, 'Antonio'], [7, 'Antonio'], [8, 'Alfredo']],
      exp: "Empieza por A: 'A%' (cualquier cosa detrás). '%A' es «termina en a» (sale Marta, porque MySQL no distingue mayúsculas) y '%A%' es «contiene una a». Con = los comodines no funcionan." },

    { id: 's9', tema: 'sql', tipo: 'sql', trampa: 'Subconsulta escalar',
      p: '¿Qué consulta muestra los pedidos cuyo importe supera la media de todos los pedidos?',
      ops: [
        'SELECT id FROM pedido\nWHERE total > AVG(total);',
        'SELECT id FROM pedido\nWHERE total > (SELECT AVG(total) FROM pedido);',
        'SELECT id FROM pedido\nWHERE total > (SELECT MAX(total) FROM pedido);',
        'SELECT id FROM pedido\nWHERE total < (SELECT AVG(total) FROM pedido);'
      ], ok: 1, esperado: [[6], [7], [8], [9], [12], [16]],
      exp: 'La media hay que calcularla aparte, en una subconsulta entre paréntesis. AVG(total) directamente en el WHERE da error.' },

    { id: 's10', tema: 'sql', tipo: 'sql', trampa: '«Todos» = doble NOT EXISTS',
      p: '¿Qué consulta obtiene los comerciales que han atendido al menos un pedido de cada uno de los clientes 5 y 8?',
      ops: [
        'SELECT co.id FROM comercial co\nWHERE EXISTS (\n  SELECT 1 FROM cliente c WHERE c.id IN (5, 8)\n  AND EXISTS (SELECT 1 FROM pedido p\n    WHERE p.id_cliente = c.id AND p.id_comercial = co.id));',
        'SELECT co.id FROM comercial co\nWHERE NOT EXISTS (\n  SELECT 1 FROM cliente c WHERE c.id IN (5, 8)\n  AND NOT EXISTS (SELECT 1 FROM pedido p\n    WHERE p.id_cliente = c.id AND p.id_comercial = co.id));',
        'SELECT co.id FROM comercial co\nWHERE NOT EXISTS (\n  SELECT 1 FROM cliente c WHERE c.id IN (5, 8)\n  AND EXISTS (SELECT 1 FROM pedido p\n    WHERE p.id_cliente = c.id AND p.id_comercial = co.id));',
        'SELECT co.id FROM comercial co\nWHERE EXISTS (\n  SELECT 1 FROM cliente c WHERE c.id IN (5, 8)\n  AND NOT EXISTS (SELECT 1 FROM pedido p\n    WHERE p.id_cliente = c.id AND p.id_comercial = co.id));'
      ], ok: 1, esperado: [[2]],
      exp: '«A todos» se escribe con doble negación: no existe ningún cliente de la lista al que no haya atendido. EXISTS…EXISTS es «a alguno». El comercial 3 solo atiende al 8.' },

    { id: 's11', tema: 'sql', tipo: 'sql', trampa: 'AND frente a OR en EXISTS',
      p: '¿Qué consulta obtiene los clientes con algún pedido de 2015 y algún pedido de 2017?',
      ops: [
        'SELECT c.id FROM cliente c\nWHERE EXISTS (SELECT 1 FROM pedido p\n  WHERE p.id_cliente = c.id AND YEAR(p.fecha) = 2015)\nAND EXISTS (SELECT 1 FROM pedido p\n  WHERE p.id_cliente = c.id AND YEAR(p.fecha) = 2017);',
        'SELECT c.id FROM cliente c\nWHERE EXISTS (SELECT 1 FROM pedido p\n  WHERE p.id_cliente = c.id AND YEAR(p.fecha) = 2015)\nOR EXISTS (SELECT 1 FROM pedido p\n  WHERE p.id_cliente = c.id AND YEAR(p.fecha) = 2017);',
        'SELECT c.id FROM cliente c\nWHERE EXISTS (SELECT 1 FROM pedido p\n  WHERE p.id_cliente = c.id\n  AND YEAR(p.fecha) = 2015 AND YEAR(p.fecha) = 2017);',
        'SELECT c.id FROM cliente c\nWHERE EXISTS (SELECT 1 FROM pedido p\n  WHERE p.id_cliente = c.id AND YEAR(p.fecha) = 2015)\nAND NOT EXISTS (SELECT 1 FROM pedido p\n  WHERE p.id_cliente = c.id AND YEAR(p.fecha) = 2017);'
      ], ok: 0, esperado: [[2]],
      exp: 'Dos pedidos distintos, uno de cada año: dos EXISTS unidos con AND. Poner los dos años en el mismo pedido es imposible (un pedido no puede ser de dos años).' },

    { id: 's12', tema: 'sql', tipo: 'sql', trampa: 'LIMIT pierde empates',
      p: '¿Qué consulta devuelve todos los pedidos de mayor importe, conservando posibles empates?',
      ops: [
        'SELECT id FROM pedido\nORDER BY total DESC\nLIMIT 1;',
        'SELECT id FROM pedido\nWHERE total = (SELECT MAX(total) FROM pedido);',
        'SELECT id FROM pedido\nWHERE total > (SELECT MAX(total) FROM pedido);',
        'SELECT id FROM pedido\nWHERE total = MAX(total);'
      ], ok: 1, esperado: [[7]], mismas: { 0: true },
      exp: 'LIMIT 1 hoy da lo mismo, pero si dos pedidos empataran en el máximo solo sacaría uno. «Conservando empates» = comparar con = (SELECT MAX…).' },

    { id: 's13', tema: 'sql', tipo: 'sql', trampa: '< frente a <=',
      p: '¿Qué consulta obtiene el pedido o pedidos con el segundo importe distinto más alto?',
      ops: [
        'SELECT id FROM pedido\nWHERE total = (SELECT MAX(total) FROM pedido\n  WHERE total <= (SELECT MAX(total) FROM pedido));',
        'SELECT id FROM pedido\nORDER BY total DESC\nLIMIT 2;',
        'SELECT id FROM pedido\nWHERE total = (SELECT MAX(total) FROM pedido\n  WHERE total < (SELECT MAX(total) FROM pedido));',
        'SELECT id FROM pedido\nWHERE total = (SELECT MIN(total) FROM pedido\n  WHERE total < (SELECT MAX(total) FROM pedido));'
      ], ok: 2, esperado: [[12]],
      exp: 'El mayor de los que están por debajo del máximo. Con <= el máximo vuelve a entrar y sale otra vez el primero.' },

    { id: 's14', tema: 'sql', tipo: 'sql', trampa: 'Subconsulta correlacionada',
      p: '¿Qué consulta obtiene los clientes cuya categoría es menor que la media de las categorías conocidas de su propia ciudad?',
      ops: [
        'SELECT c.id FROM cliente c\nWHERE c.categoria < (SELECT AVG(c2.categoria) FROM cliente c2);',
        'SELECT c.id FROM cliente c\nWHERE c.categoria < (SELECT AVG(c2.categoria) FROM cliente c2\n  WHERE c2.ciudad = c.ciudad);',
        'SELECT c.id FROM cliente c\nWHERE c.categoria > (SELECT AVG(c2.categoria) FROM cliente c2\n  WHERE c2.ciudad = c.ciudad);',
        'SELECT c.id FROM cliente c\nWHERE c.categoria < (SELECT MIN(c2.categoria) FROM cliente c2\n  WHERE c2.ciudad = c.ciudad);'
      ], ok: 1, esperado: [[1], [2], [10]],
      exp: '«De su propia ciudad» obliga a enlazar la subconsulta con la de fuera: c2.ciudad = c.ciudad. Sin eso es la media de todos. AVG ya ignora los NULL.' },

    { id: 's15', tema: 'sql', tipo: 'sql', trampa: 'Subconsulta con IN',
      p: '¿Qué consulta obtiene los pedidos de clientes que viven en Almería?',
      ops: [
        "SELECT id FROM pedido\nWHERE id_comercial IN (SELECT id FROM cliente WHERE ciudad = 'Almería');",
        "SELECT id FROM pedido\nWHERE id IN (SELECT id FROM cliente WHERE ciudad = 'Almería');",
        "SELECT id FROM pedido\nWHERE id_cliente NOT IN (SELECT id FROM cliente WHERE ciudad = 'Almería');",
        "SELECT id FROM pedido\nWHERE id_cliente IN (SELECT id FROM cliente WHERE ciudad = 'Almería');"
      ], ok: 3, esperado: [[1], [2], [5], [15], [16]],
      exp: 'Hay que comparar la columna que apunta al cliente (id_cliente) con los id de los clientes de Almería. Las otras comparan columnas que no tienen nada que ver.' },

    { id: 's16', tema: 'sql', tipo: 'sql', trampa: 'IN y NOT IN',
      p: 'pedido.id_comercial es NOT NULL. ¿Qué consulta obtiene los comerciales con algún pedido, pero sin ningún pedido en 2016?',
      ops: [
        'SELECT id FROM comercial\nWHERE id NOT IN (SELECT id_comercial FROM pedido WHERE YEAR(fecha) = 2016);',
        'SELECT id FROM comercial\nWHERE id IN (SELECT id_comercial FROM pedido)\nAND id NOT IN (SELECT id_comercial FROM pedido WHERE YEAR(fecha) = 2016);',
        'SELECT id FROM comercial\nWHERE id IN (SELECT id_comercial FROM pedido)\nOR id NOT IN (SELECT id_comercial FROM pedido WHERE YEAR(fecha) = 2016);',
        'SELECT id FROM comercial\nWHERE id IN (SELECT id_comercial FROM pedido)\nAND id IN (SELECT id_comercial FROM pedido WHERE YEAR(fecha) = 2016);'
      ], ok: 1, esperado: [[2], [6]],
      exp: 'Son dos condiciones: «con algún pedido» (IN) y «ninguno en 2016» (NOT IN). Solo con NOT IN también salen los comerciales 4 y 8, que no tienen ningún pedido.' },

    { id: 's17', tema: 'sql', tipo: 'sql', trampa: 'DISTINCT dentro de COUNT',
      p: '¿Qué consulta obtiene los comerciales que han atendido a al menos dos clientes distintos?',
      ops: [
        'SELECT id_comercial FROM pedido\nGROUP BY id_comercial\nHAVING COUNT(*) >= 2;',
        'SELECT id_comercial FROM pedido\nGROUP BY id_comercial\nHAVING COUNT(DISTINCT id_cliente) > 2;',
        'SELECT id_comercial FROM pedido\nGROUP BY id_comercial\nHAVING COUNT(DISTINCT id_cliente) >= 2;',
        'SELECT id_comercial FROM pedido\nGROUP BY id_comercial\nHAVING COUNT(DISTINCT id_comercial) >= 2;'
      ], ok: 2, esperado: [[1], [2]],
      exp: 'COUNT(*) cuenta pedidos, no clientes: el comercial 5 tiene 3 pedidos, pero todos del cliente 1. Para contar clientes distintos, COUNT(DISTINCT id_cliente).' },

    { id: 's18', tema: 'sql', tipo: 'sql', trampa: 'Todos = existe y no existe lo contrario',
      p: '¿Qué consulta obtiene los clientes con pedidos cuyos importes son todos inferiores a 500 euros?',
      ops: [
        'SELECT c.id FROM cliente c\nWHERE NOT EXISTS (SELECT 1 FROM pedido p\n  WHERE p.id_cliente = c.id AND p.total >= 500);',
        'SELECT c.id FROM cliente c\nWHERE EXISTS (SELECT 1 FROM pedido p WHERE p.id_cliente = c.id)\nAND NOT EXISTS (SELECT 1 FROM pedido p\n  WHERE p.id_cliente = c.id AND p.total >= 500);',
        'SELECT c.id FROM cliente c\nWHERE EXISTS (SELECT 1 FROM pedido p WHERE p.id_cliente = c.id)\nAND NOT EXISTS (SELECT 1 FROM pedido p\n  WHERE p.id_cliente = c.id AND p.total < 500);',
        'SELECT c.id FROM cliente c\nWHERE EXISTS (SELECT 1 FROM pedido p\n  WHERE p.id_cliente = c.id AND p.total < 500);'
      ], ok: 1, esperado: [[3]],
      exp: '«Con pedidos» = EXISTS. «Todos menores de 500» = NOT EXISTS uno de 500 o más. Sin el EXISTS se cuelan los clientes 9 y 10, que no tienen pedidos.' },

    { id: 's19', tema: 'sql', tipo: 'sql', trampa: 'Unir una tabla consigo misma',
      p: '¿Qué consulta obtiene las parejas de clientes de la misma ciudad, una sola vez por pareja y con el menor id primero?',
      ops: [
        'SELECT a.id AS id1, b.id AS id2 FROM cliente a\nJOIN cliente b ON a.ciudad = b.ciudad AND a.id <> b.id;',
        'SELECT a.id AS id1, b.id AS id2 FROM cliente a\nJOIN cliente b ON a.ciudad = b.ciudad AND a.id <= b.id;',
        'SELECT a.id AS id1, b.id AS id2 FROM cliente a\nJOIN cliente b ON a.id < b.id;',
        'SELECT a.id AS id1, b.id AS id2 FROM cliente a\nJOIN cliente b ON a.ciudad = b.ciudad AND a.id < b.id;'
      ], ok: 3, esperado: [[1, 5], [2, 9], [3, 7], [3, 10], [7, 10]],
      exp: 'a.id < b.id hace las dos cosas: no empareja a nadie consigo mismo y cada pareja sale una vez. Con <> sale cada pareja dos veces y con <= cada cliente sale con él mismo.' },

    { id: 's20', tema: 'sql', tipo: 'sql', trampa: 'Paréntesis con AND y OR',
      p: '¿Qué consulta obtiene los clientes de Sevilla o de Granada que tienen categoría mayor que 150?',
      ops: [
        "SELECT id FROM cliente\nWHERE ciudad = 'Sevilla' OR ciudad = 'Granada' AND categoria > 150;",
        "SELECT id FROM cliente\nWHERE (ciudad = 'Sevilla' OR ciudad = 'Granada') AND categoria > 150;",
        "SELECT id FROM cliente\nWHERE ciudad = 'Sevilla' AND ciudad = 'Granada' AND categoria > 150;",
        "SELECT id FROM cliente\nWHERE ciudad IN ('Sevilla', 'Granada') OR categoria > 150;"
      ], ok: 1, esperado: [[2], [7], [9]],
      exp: 'AND se evalúa antes que OR. Sin paréntesis, la condición de categoría solo afecta a Granada y se cuelan todos los de Sevilla.' },

    { id: 's21', tema: 'sql', tipo: 'sql', trampa: 'COUNT(DISTINCT) de una expresión',
      p: '¿Qué consulta obtiene los clientes que tienen pedidos en exactamente dos años distintos, sin importar cuántos pedidos hicieron cada año?',
      ops: [
        'SELECT id_cliente FROM pedido\nGROUP BY id_cliente\nHAVING COUNT(*) = 2;',
        'SELECT id_cliente FROM pedido\nGROUP BY id_cliente\nHAVING COUNT(DISTINCT YEAR(fecha)) >= 2;',
        'SELECT id_cliente FROM pedido\nGROUP BY id_cliente\nHAVING COUNT(YEAR(fecha)) = 2;',
        'SELECT id_cliente FROM pedido\nGROUP BY id_cliente\nHAVING COUNT(DISTINCT YEAR(fecha)) = 2;'
      ], ok: 3, esperado: [[1], [2], [6], [8]], mismas: { 1: true },
      exp: 'Años distintos = COUNT(DISTINCT YEAR(fecha)). «Exactamente» es = 2: hoy ningún cliente tiene 3 años y >= 2 coincide, pero con otros datos fallaría. COUNT(*) cuenta pedidos, no años.' },

    { id: 's22', tema: 'sql', tipo: 'sql', trampa: 'Dos condiciones en el HAVING',
      p: '¿Qué consulta obtiene los clientes con al menos dos pedidos, todos atendidos por el mismo comercial?',
      ops: [
        'SELECT id_cliente FROM pedido\nGROUP BY id_cliente\nHAVING COUNT(DISTINCT id_comercial) = 1;',
        'SELECT id_cliente FROM pedido\nGROUP BY id_cliente\nHAVING COUNT(*) >= 2 AND COUNT(DISTINCT id_comercial) = 1;',
        'SELECT id_cliente FROM pedido\nGROUP BY id_cliente\nHAVING COUNT(*) >= 2 OR COUNT(DISTINCT id_comercial) = 1;',
        'SELECT id_cliente FROM pedido\nGROUP BY id_cliente\nHAVING COUNT(*) >= 2 AND COUNT(id_comercial) = 1;'
      ], ok: 1, esperado: [[1], [2], [5], [6]],
      exp: 'Hacen falta las dos cosas a la vez: al menos dos pedidos (COUNT(*) >= 2) y un solo comercial distinto (COUNT(DISTINCT id_comercial) = 1). Sin la primera se cuelan los clientes de un único pedido.' },

    { id: 's23', tema: 'sql', tipo: 'sql', trampa: '> frente a >=',
      p: '¿Qué consulta obtiene los pedidos posteriores a la fecha del último pedido del cliente 2? Los pedidos de esa misma fecha no deben salir.',
      ops: [
        'SELECT id FROM pedido\nWHERE fecha >= (SELECT MAX(fecha) FROM pedido WHERE id_cliente = 2);',
        'SELECT id FROM pedido\nWHERE fecha > (SELECT MIN(fecha) FROM pedido WHERE id_cliente = 2);',
        'SELECT id FROM pedido\nWHERE fecha > (SELECT MAX(fecha) FROM pedido WHERE id_cliente = 2);',
        'SELECT id FROM pedido\nWHERE fecha > (SELECT MAX(fecha) FROM pedido);'
      ], ok: 2, esperado: [[8], [13], [15], [16]],
      exp: 'Último pedido = MAX(fecha) de ese cliente (2017-10-05). «Esa misma fecha no» = estrictamente mayor, >. Con >= salen también los pedidos 1 y 3 de ese mismo día.' },

    { id: 's24', tema: 'sql', tipo: 'sql', trampa: 'Correlacionar por la expresión correcta',
      p: '¿Qué consulta devuelve los pedidos hechos en la última fecha con pedidos de cada año? Si hay varios ese día, salen todos.',
      ops: [
        'SELECT p.id FROM pedido p\nWHERE p.fecha = (SELECT MAX(p2.fecha) FROM pedido p2)\nORDER BY p.id;',
        'SELECT p.id FROM pedido p\nWHERE p.fecha = (SELECT MAX(p2.fecha) FROM pedido p2\n  WHERE p2.id_cliente = p.id_cliente)\nORDER BY p.id;',
        'SELECT p.id FROM pedido p\nWHERE p.fecha = (SELECT MIN(p2.fecha) FROM pedido p2\n  WHERE YEAR(p2.fecha) = YEAR(p.fecha))\nORDER BY p.id;',
        'SELECT p.id FROM pedido p\nWHERE p.fecha = (SELECT MAX(p2.fecha) FROM pedido p2\n  WHERE YEAR(p2.fecha) = YEAR(p.fecha))\nORDER BY p.id;'
      ], ok: 3, esperado: [[7], [8], [9], [15], [16]],
      exp: '«De cada año» obliga a enlazar por el año: YEAR(p2.fecha) = YEAR(p.fecha). Sin enlace sale solo la última fecha de todas; enlazando por cliente sale la última de cada cliente.' },

    { id: 's25', tema: 'sql', tipo: 'sql', trampa: 'Subconsulta con GROUP BY dentro de IN',
      p: '¿Qué consulta calcula la suma de los importes de todos los pedidos de los clientes que tienen exactamente dos pedidos?',
      ops: [
        'SELECT SUM(total) FROM pedido\nWHERE id_cliente IN (SELECT id_cliente FROM pedido\n  GROUP BY id_cliente HAVING COUNT(*) = 2);',
        'SELECT SUM(total) FROM pedido\nGROUP BY id_cliente\nHAVING COUNT(*) = 2;',
        'SELECT SUM(total) FROM pedido\nWHERE id IN (SELECT id_cliente FROM pedido\n  GROUP BY id_cliente HAVING COUNT(*) = 2);',
        'SELECT SUM(total) FROM pedido\nWHERE id_cliente IN (SELECT id_cliente FROM pedido\n  GROUP BY id_cliente HAVING COUNT(*) >= 2);'
      ], ok: 0, esperado: [[1790.57]],
      exp: 'Primero se buscan los clientes con 2 pedidos (5 y 6) y luego se suman todos sus pedidos en un solo número. Con GROUP BY fuera sale una suma por cliente, no una. Comparar id (del pedido) con id_cliente mezcla cosas distintas.' },

    { id: 's26', tema: 'sql', tipo: 'sql', trampa: 'SUM de nada es NULL: COALESCE',
      p: '¿Qué consulta obtiene los comerciales cuyo importe total de 2017 supera su importe total de 2016? Un comercial sin pedidos en un año cuenta como 0 en ese año.',
      ops: [
        'SELECT co.id FROM comercial co\nWHERE (SELECT SUM(p.total) FROM pedido p\n       WHERE p.id_comercial = co.id AND YEAR(p.fecha) = 2017)\n    > (SELECT SUM(p.total) FROM pedido p\n       WHERE p.id_comercial = co.id AND YEAR(p.fecha) = 2016);',
        'SELECT co.id FROM comercial co\nWHERE COALESCE((SELECT SUM(p.total) FROM pedido p\n       WHERE p.id_comercial = co.id AND YEAR(p.fecha) = 2017), 0)\n    > COALESCE((SELECT SUM(p.total) FROM pedido p\n       WHERE p.id_comercial = co.id AND YEAR(p.fecha) = 2016), 0);',
        'SELECT co.id FROM comercial co\nWHERE COALESCE((SELECT AVG(p.total) FROM pedido p\n       WHERE p.id_comercial = co.id AND YEAR(p.fecha) = 2017), 0)\n    > COALESCE((SELECT AVG(p.total) FROM pedido p\n       WHERE p.id_comercial = co.id AND YEAR(p.fecha) = 2016), 0);',
        'SELECT co.id FROM comercial co\nWHERE COALESCE((SELECT SUM(p.total) FROM pedido p\n       WHERE p.id_comercial = co.id AND YEAR(p.fecha) = 2016), 0)\n    > COALESCE((SELECT SUM(p.total) FROM pedido p\n       WHERE p.id_comercial = co.id AND YEAR(p.fecha) = 2017), 0);'
      ], ok: 1, esperado: [[1], [2], [6]],
      exp: 'Si un comercial no tiene pedidos en 2016, ese SUM da NULL y «algo > NULL» no es verdadero: los comerciales 2 y 6 se perderían. COALESCE(…, 0) convierte ese NULL en 0, como pide el enunciado.' },

    /* ───────────── SQL: ¿qué devuelve? ───────────── */
    { id: 'c1', tema: 'sql', trampa: 'LEFT JOIN cuenta los que no tienen pareja',
      p: '¿Cuántas filas devuelve esta consulta?',
      consulta: 'SELECT COUNT(*) FROM (\n  SELECT c.id, p.id FROM cliente c\n  LEFT JOIN pedido p ON p.id_cliente = c.id\n) AS t;',
      ops: ['16', '10', '18', '20'], ok: 2,
      exp: 'Los 16 pedidos tienen su cliente (16 filas) y los clientes 9 y 10, sin pedidos, salen una vez cada uno con NULL: 18.' },

    { id: 'c2', tema: 'sql', trampa: 'COUNT(*) frente a COUNT(columna)',
      p: '¿Qué tupla (filas, pedidos) devuelve la consulta?',
      consulta: 'SELECT COUNT(*), COUNT(p.id)\nFROM cliente c\nLEFT JOIN pedido p ON p.id_cliente = c.id;',
      ops: ['(18, 18)', '(18, 16)', '(16, 16)', '(10, 8)'], ok: 1,
      exp: 'COUNT(*) cuenta las 18 filas. COUNT(p.id) se salta las 2 filas con NULL de los clientes sin pedidos: 16.' },

    { id: 'c3', tema: 'sql', trampa: 'COUNT y NULL',
      p: '¿Qué valores devuelve la consulta?',
      consulta: 'SELECT COUNT(*), COUNT(apellido2), COUNT(DISTINCT ciudad)\nFROM cliente;',
      ops: ['(10, 10, 10)', '(10, 8, 10)', '(10, 8, 6)', '(8, 8, 6)'], ok: 2,
      exp: '10 clientes. Dos tienen apellido2 a NULL y COUNT(columna) no los cuenta: 8. Ciudades distintas: Almería, Granada, Sevilla, Jaén, Cádiz y Huelva: 6.' },

    { id: 'c4', tema: 'sql', trampa: 'NULL con <>',
      p: '¿Cuántos clientes cuenta esta consulta? Recuerda que el cliente 3 tiene categoría NULL.',
      consulta: 'SELECT COUNT(*) FROM cliente\nWHERE categoria <> 200;',
      ops: ['7', '6', '10', '3'], ok: 1,
      exp: 'Hay 3 clientes con categoría 200 y uno con NULL. NULL <> 200 no es verdadero (es desconocido), así que ese tampoco sale: 10 − 3 − 1 = 6.' },

    { id: 'c5', tema: 'sql', trampa: 'NOT IN con un NULL dentro',
      p: 'En Sevilla las categorías son NULL, 300 y 125. ¿Cuántos clientes cuenta esta consulta?',
      consulta: "SELECT COUNT(*) FROM cliente\nWHERE categoria NOT IN (\n  SELECT categoria FROM cliente WHERE ciudad = 'Sevilla'\n);",
      ops: ['6', '7', '0', '9'], ok: 2,
      exp: 'Si la lista de un NOT IN tiene un NULL, ninguna comparación puede ser verdadera: la consulta no devuelve nada. Es la trampa favorita del examen. Se arregla con «AND categoria IS NOT NULL» dentro de la subconsulta.' },

    { id: 'c6', tema: 'sql', trampa: 'CROSS JOIN',
      p: '¿Cuántas filas devuelve la consulta?',
      consulta: 'SELECT COUNT(*) FROM cliente CROSS JOIN comercial;',
      ops: ['18', '80', '10', '8'], ok: 1,
      exp: 'CROSS JOIN junta cada fila con todas las de la otra tabla: 10 clientes × 8 comerciales = 80.' },

    { id: 'c7', tema: 'sql', trampa: 'NATURAL JOIN',
      p: 'cliente y comercial comparten las columnas id, nombre, apellido1 y apellido2. ¿Cuántas filas devuelve la consulta?',
      consulta: 'SELECT COUNT(*) FROM cliente NATURAL JOIN comercial;',
      ops: ['8', '10', '80', '0'], ok: 3,
      exp: 'NATURAL JOIN une por todas las columnas que se llaman igual. Ningún cliente coincide a la vez en id, nombre y apellidos con un comercial: 0 filas.' },

    { id: 'c8', tema: 'sql', trampa: 'SUM de nada es NULL',
      p: 'El cliente 9 no tiene pedidos. ¿Qué devuelve la consulta?',
      consulta: 'SELECT SUM(total) FROM pedido WHERE id_cliente = 9;',
      ops: ['0', 'NULL', 'ninguna fila', 'error de SQL'], ok: 1,
      exp: 'Sin GROUP BY siempre sale una fila. SUM, AVG, MAX y MIN de un conjunto vacío dan NULL. Solo COUNT da 0.' },

    { id: 'c9', tema: 'sql', trampa: 'COUNT de nada es 0',
      p: 'El cliente 9 no tiene pedidos. ¿Qué devuelve la consulta?',
      consulta: 'SELECT COUNT(*) FROM pedido WHERE id_cliente = 9;',
      ops: ['NULL', 'ninguna fila', '0', '1'], ok: 2,
      exp: 'COUNT de un conjunto vacío es 0 (no NULL). Ojo: si además hubiera GROUP BY id_cliente, no saldría ninguna fila.' },

    { id: 'c10', tema: 'sql', trampa: 'Unir una tabla consigo misma',
      p: '¿Cuántas filas devuelve la consulta?',
      consulta: 'SELECT COUNT(*) FROM cliente a\nJOIN cliente b ON a.ciudad = b.ciudad AND a.id < b.id;',
      ops: ['5', '10', '3', '7'], ok: 0,
      exp: 'Parejas de la misma ciudad, una vez cada una: Almería (1,5), Granada (2,9) y Sevilla (3,7), (3,10) y (7,10). Son 5.' },

    { id: 'c11', tema: 'sql', trampa: 'GROUP BY: una fila por grupo',
      p: '¿Cuántas filas devuelve la consulta?',
      consulta: 'SELECT COUNT(*) FROM (\n  SELECT ciudad, COUNT(*) FROM cliente GROUP BY ciudad\n) AS t;',
      ops: ['10', '6', '3', '1'], ok: 1,
      exp: 'GROUP BY da una fila por cada valor distinto: 6 ciudades, 6 filas.' },

    { id: 'c12', tema: 'sql', trampa: 'COUNT(DISTINCT)',
      p: '¿Qué devuelve la consulta?',
      consulta: 'SELECT COUNT(DISTINCT id_comercial) FROM pedido;',
      ops: ['8', '16', '6', '7'], ok: 2,
      exp: 'Hay 16 pedidos, pero solo 6 comerciales distintos los han atendido (el 4 y el 8 no tienen pedidos).' },

    { id: 'c13', tema: 'dml', trampa: 'NULL + número = NULL',
      p: 'Se ejecutan estas dos sentencias. En Sevilla las categorías eran NULL, 300 y 125. ¿Qué devuelve el SELECT?',
      consulta: "UPDATE cliente SET categoria = categoria + 100\nWHERE ciudad = 'Sevilla';\n\nSELECT SUM(categoria) FROM cliente\nWHERE ciudad = 'Sevilla';",
      ops: ['725', '625', '425', 'NULL'], ok: 1,
      exp: 'NULL + 100 sigue siendo NULL. Quedan NULL, 400 y 225, y SUM se salta el NULL: 625.' },

    { id: 'c14', tema: 'dml', trampa: 'DELETE con WHERE',
      p: 'Se ejecutan estas dos sentencias. El cliente 8 tenía 3 pedidos. ¿Qué devuelve el SELECT?',
      consulta: 'DELETE FROM pedido WHERE id_cliente = 8;\n\nSELECT COUNT(*) FROM pedido;',
      ops: ['16', '0', '15', '13'], ok: 3,
      exp: 'DELETE borra solo las filas que cumplen el WHERE: 16 − 3 = 13. La tabla sigue existiendo.' },

    { id: 'c15', tema: 'dml', trampa: 'Columnas omitidas = NULL',
      p: 'Se ejecutan estas dos sentencias. ¿Qué devuelve el SELECT?',
      consulta: "INSERT INTO cliente (nombre, apellido1)\nVALUES ('Eva', 'Gil');\n\nSELECT COUNT(*) FROM cliente WHERE ciudad IS NULL;",
      ops: ['0', '1', '11', 'error de SQL'], ok: 1,
      exp: 'El id lo pone AUTO_INCREMENT y las columnas que no nombras (y no tienen DEFAULT) quedan a NULL. Antes nadie tenía ciudad NULL; ahora Eva: 1.' },

    { id: 'c16', tema: 'sql', trampa: 'BETWEEN incluye los extremos',
      p: '¿Qué pedidos devuelve la consulta?',
      consulta: 'SELECT id FROM pedido\nWHERE total BETWEEN 145.82 AND 250.45\nORDER BY id;',
      ops: ['1, 10, 14', '1', '1, 14', '1, 10'], ok: 0,
      exp: 'BETWEEN incluye los dos extremos: entran el 145.82 (pedido 14) y el 250.45 (pedido 10). Equivale a >= y <= unidos con AND.' },

    /* ───────────── Teoría de SQL ───────────── */
    { id: 't1', tema: 'teoria', trampa: 'IN = varios OR',
      p: '¿A qué equivale la condición <code>WHERE id_cliente IN (2, 4, 6)</code>?',
      ops: ['WHERE id_cliente = 2 AND id_cliente = 4 AND id_cliente = 6', 'WHERE id_cliente BETWEEN 2 AND 6', 'WHERE id_cliente = 2 OR id_cliente = 4 OR id_cliente = 6', 'WHERE id_cliente = 2 OR 4 OR 6'], ok: 2,
      exp: 'IN es una lista de igualdades unidas con OR. Con AND un mismo valor tendría que ser 2, 4 y 6 a la vez. «= 2 OR 4 OR 6» está mal escrito: cada OR necesita su comparación.' },

    { id: 't2', tema: 'teoria', trampa: 'NOT IN = varios <> con AND',
      p: '¿A qué equivale <code>WHERE ciudad NOT IN (\'Jaén\', \'Cádiz\')</code> cuando ciudad no es NULL?',
      ops: ["WHERE ciudad <> 'Jaén' OR ciudad <> 'Cádiz'", "WHERE ciudad <> 'Jaén' AND ciudad <> 'Cádiz'", "WHERE NOT ciudad = 'Jaén' OR 'Cádiz'", "WHERE ciudad != 'Jaén' OR ciudad = 'Cádiz'"], ok: 1,
      exp: 'NOT IN = distinto de cada uno, a la vez: AND. Con OR sería siempre verdadero (Jaén es distinto de Cádiz).' },

    { id: 't3', tema: 'teoria', trampa: '!= y <> son lo mismo',
      p: '¿Qué condición es equivalente en MySQL a <code>WHERE ciudad != \'Sevilla\'</code>?',
      ops: ["WHERE ciudad IS NOT 'Sevilla'", "WHERE ciudad NOT LIKE '%Sevilla%'", "WHERE ciudad <> 'Sevilla'", "WHERE NOT (ciudad <=> 'Sevilla')"], ok: 2,
      exp: '!= y <> son el mismo operador. Las otras se comportan distinto con NULL o con textos que contienen Sevilla.' },

    { id: 't4', tema: 'teoria', trampa: 'Comodín _',
      p: '¿Qué nombres cumplen <code>nombre LIKE \'_a%\'</code>?',
      ops: ['Los que empiezan por a', 'Los que tienen una a en la segunda posición', 'Los que tienen exactamente dos letras', 'Los que terminan en a'], ok: 1,
      exp: '_ es exactamente un carácter y % es cualquier cantidad. Primero una letra cualquiera, luego una a, y después lo que sea: María, Marcos, Daniel…' },

    { id: 't5', tema: 'teoria', trampa: 'WHERE frente a HAVING',
      p: '¿Qué diferencia hay entre WHERE y HAVING?',
      ops: ['Ninguna, se pueden intercambiar', 'WHERE filtra filas antes de agrupar y HAVING filtra grupos después', 'HAVING filtra filas antes de agrupar y WHERE grupos después', 'HAVING solo se puede usar sin GROUP BY'], ok: 1,
      exp: 'Orden: FROM → WHERE (filas) → GROUP BY → HAVING (grupos) → SELECT → ORDER BY. Las funciones de grupo (COUNT, SUM…) van en HAVING.' },

    { id: 't6', tema: 'teoria', trampa: 'Subconsulta escalar con varias filas',
      p: 'En MySQL, ¿qué pasa con <code>WHERE total = (SELECT MAX(total) FROM pedido GROUP BY id_cliente)</code>?',
      ops: ['Devuelve el pedido más caro de cada cliente', 'Devuelve solo el pedido más caro de todos', 'Da error: la subconsulta devuelve varias filas y con = solo vale una', 'Devuelve todos los pedidos'], ok: 2,
      exp: 'Con GROUP BY la subconsulta devuelve un máximo por cliente (8 filas). Con = solo se admite un valor: error «Subquery returns more than 1 row». Para varias filas se usa IN.' },

    { id: 't7', tema: 'teoria', trampa: 'ANY y ALL',
      p: 'En Sevilla las categorías son NULL, 300 y 125. ¿Qué devuelven <code>250 &gt; ANY (…)</code> y <code>250 &gt; ALL (…)</code> sobre esas categorías?',
      ops: ['ANY = 1 y ALL = 0', 'ANY = NULL y ALL = 0', 'ANY = 1 y ALL = NULL', 'ANY = NULL y ALL = NULL'], ok: 0,
      exp: 'ANY es «con alguno»: 250 > 125 es verdadero, ya vale 1. ALL es «con todos»: 250 > 300 es falso, así que ya es 0 aunque haya un NULL.' },

    { id: 't8', tema: 'teoria', trampa: 'Sin ORDER BY no hay orden',
      p: 'Una consulta no tiene ORDER BY. ¿En qué orden salen las filas?',
      ops: ['Siempre por la clave primaria', 'Siempre en el orden en que se insertaron', 'Sin orden garantizado: puede cambiar', 'Por orden alfabético'], ok: 2,
      exp: 'Sin ORDER BY el SGBD puede devolverlas en cualquier orden. Si la pregunta pide un orden, la consulta correcta lleva ORDER BY.' },

    { id: 't9', tema: 'teoria', trampa: 'EXISTS no mira las columnas',
      p: 'En <code>WHERE EXISTS (SELECT NULL FROM pedido p WHERE p.id_comercial = co.id)</code>, ¿qué importa que la subconsulta seleccione NULL?',
      ops: ['Nada: EXISTS solo mira si hay alguna fila', 'Hace que EXISTS sea siempre falso', 'Da error', 'Hace que EXISTS sea siempre verdadero'], ok: 0,
      exp: 'EXISTS solo comprueba si la subconsulta devuelve alguna fila. Da igual SELECT 1, SELECT NULL o SELECT *.' },

    { id: 't10', tema: 'teoria', trampa: 'Tabla derivada',
      p: 'En <code>SELECT r.numero FROM (SELECT id_cliente, COUNT(*) AS numero FROM pedido GROUP BY id_cliente) AS r</code>, ¿qué es r.numero?',
      ops: ['Una columna nueva de la tabla pedido', 'La columna numero de la tabla derivada r: el COUNT(*) de cada cliente', 'El número total de pedidos', 'Un error: no se puede poner un SELECT en el FROM'], ok: 1,
      exp: 'Una subconsulta en el FROM es una tabla temporal (necesita alias, aquí r). Sus columnas se usan con ese alias.' },

    /* ───────────── INSERT, UPDATE, DELETE ───────────── */
    { id: 'd1', tema: 'dml', trampa: 'DEFAULT frente a NULL',
      p: 'La columna estado es <code>VARCHAR(20) DEFAULT \'nuevo\'</code> y admite NULL. Se insertan la fila 1 sin nombrar estado y la fila 2 con estado = NULL. ¿Qué queda?',
      ops: ["Fila 1: 'nuevo'; fila 2: 'nuevo'", "Fila 1: NULL; fila 2: NULL", "Fila 1: 'nuevo'; fila 2: NULL", "Fila 1: NULL; fila 2: 'nuevo'"], ok: 2,
      exp: 'DEFAULT solo se usa cuando no das valor. Si escribes NULL a propósito, se guarda NULL.' },

    { id: 'd2', tema: 'dml', trampa: "'NULL' es texto",
      p: "Se inserta un cliente con apellido2 = <code>'NULL'</code> (entre comillas). ¿Qué dan <code>apellido2 IS NULL</code> y <code>apellido2 = 'NULL'</code>?",
      ops: ['1 y 1', '1 y 0', '0 y 1', '0 y 0'], ok: 2,
      exp: "Con comillas no es un NULL: es el texto de 4 letras N-U-L-L. Por eso IS NULL es falso (0) y la comparación con 'NULL' verdadera (1)." },

    { id: 'd3', tema: 'dml', trampa: 'Cadena vacía no es NULL',
      p: "nombre es <code>VARCHAR(100) NOT NULL</code>. ¿Qué pasa con <code>INSERT INTO cliente (nombre, apellido1) VALUES ('', 'Navas')</code>?",
      ops: ['Error: NOT NULL prohíbe las cadenas vacías', 'Se inserta y MySQL convierte la cadena vacía en NULL', 'Se inserta y nombre guarda una cadena vacía, que no es NULL', 'Error: falta el id'], ok: 2,
      exp: "'' es un texto vacío, no la ausencia de valor. NOT NULL solo prohíbe NULL. El id lo pone AUTO_INCREMENT." },

    { id: 'd4', tema: 'dml', trampa: 'INSERT … SELECT',
      p: "Se ejecuta <code>INSERT INTO copia (id, nombre) SELECT id, nombre FROM cliente WHERE ciudad = 'Sevilla'</code> sobre una tabla copia vacía. Hay 3 clientes de Sevilla. ¿Cuántas filas quedan en copia?",
      ops: ['1, porque un INSERT inserta una sola fila', '3, una por cada fila que devuelve el SELECT', '10, porque el WHERE no se aplica en un INSERT', 'Ninguna: todo INSERT necesita VALUES'], ok: 1,
      exp: 'INSERT … SELECT inserta todas las filas que devuelve el SELECT, con su WHERE incluido.' },

    { id: 'd5', tema: 'dml', trampa: 'DELETE, TRUNCATE y DROP',
      p: 'Quieres vaciar la tabla pedido entera pero seguir usándola después. ¿Qué sentencia usas?',
      ops: ['DROP TABLE pedido;', 'TRUNCATE TABLE pedido;', 'DELETE TABLE pedido;', 'UPDATE pedido SET total = NULL;'], ok: 1,
      exp: 'TRUNCATE vacía la tabla y la deja creada. DROP la elimina entera (datos y estructura). DELETE TABLE no existe: es DELETE FROM.' },

    { id: 'd6', tema: 'dml', trampa: 'UPDATE sin WHERE',
      p: '¿Qué hace <code>UPDATE cliente SET ciudad = \'Madrid\';</code>?',
      ops: ['Da error porque falta el WHERE', 'Cambia solo el primer cliente', 'Cambia la ciudad de todos los clientes', 'Crea un cliente nuevo de Madrid'], ok: 2,
      exp: 'Sin WHERE, UPDATE y DELETE afectan a todas las filas. No da error: por eso es tan peligroso.' },

    { id: 'd7', tema: 'dml', trampa: 'Orden de las columnas',
      p: "Se ejecuta <code>INSERT INTO cliente (apellido1, nombre, ciudad) VALUES ('Navas', 'Lucía', 'León')</code>. ¿Qué valores reciben nombre y apellido2?",
      ops: ["nombre = 'Navas'; apellido2 = NULL", "nombre = 'Lucía'; apellido2 = NULL", "nombre = 'Lucía'; apellido2 = ''", 'Error: las columnas no están en el orden de la tabla'], ok: 1,
      exp: 'Cuando nombras las columnas, los valores van en ese orden, no en el de CREATE TABLE. apellido2 no se nombra: queda a NULL.' },

    { id: 'd8', tema: 'dml', trampa: 'Clave foránea',
      p: 'Se intenta insertar un pedido con id_cliente = 99 y no existe el cliente 99. ¿Qué ocurre?',
      ops: ['Se inserta y se crea el cliente 99 vacío', 'Se rechaza por la clave foránea', 'Se inserta con id_cliente a NULL', 'Se inserta sin problema'], ok: 1,
      exp: 'La FOREIGN KEY obliga a que el valor exista en la tabla padre. Por eso se insertan primero los padres (cliente) y luego los hijos (pedido).' },

    /* ───────────── Bases de datos y SGBD ───────────── */
    { id: 'g1', tema: 'teoria', trampa: 'Diccionario de datos',
      p: 'Un administrador quiere saber qué columnas de pedido admiten NULL y a qué tablas apuntan sus claves foráneas, sin mirar las filas. ¿Dónde lo consulta?',
      ops: ['En las filas de la tabla pedido', 'En el diccionario de datos', 'En la copia de seguridad', 'En el registro de transacciones'], ok: 1,
      exp: 'El diccionario de datos guarda los metadatos: «datos sobre los datos» (tablas, columnas, tipos y restricciones). Existe aunque la tabla esté vacía.' },

    { id: 'g2', tema: 'teoria', trampa: 'ACID: consistencia',
      p: 'El SGBD rechaza un pedido de un cliente que no existe para que los datos sigan cumpliendo las reglas. ¿Qué propiedad ACID es?',
      ops: ['Atomicidad', 'Consistencia', 'Aislamiento', 'Durabilidad'], ok: 1,
      exp: 'Consistencia: la base de datos pasa siempre de un estado válido a otro válido, cumpliendo las reglas de integridad.' },

    { id: 'g3', tema: 'teoria', trampa: 'ACID: atomicidad',
      p: 'En una transferencia se resta dinero de una cuenta y, antes de sumarlo a la otra, se va la luz. El SGBD deshace la resta. ¿Qué propiedad ACID es?',
      ops: ['Atomicidad', 'Consistencia', 'Aislamiento', 'Durabilidad'], ok: 0,
      exp: 'Atomicidad: una transacción se hace entera o no se hace nada.' },

    { id: 'g4', tema: 'teoria', trampa: 'ACID: durabilidad',
      p: 'Una vez confirmada una transacción (COMMIT), sus cambios no se pierden aunque el servidor se apague. ¿Qué propiedad ACID es?',
      ops: ['Aislamiento', 'Atomicidad', 'Consistencia', 'Durabilidad'], ok: 3,
      exp: 'Durabilidad: lo confirmado queda guardado para siempre. Aislamiento es que dos transacciones a la vez no se molesten.' },

    { id: 'g5', tema: 'teoria', trampa: 'Clave primaria',
      p: 'En el modelo Ventas, ¿qué afirmación sobre la identidad de CLIENTE es correcta?',
      ops: ['Dos clientes no pueden llamarse igual porque nombre es NOT NULL', 'La ciudad identifica a cada cliente', 'El identificador es id; nombre y apellidos pueden repetirse', 'El identificador es nombre + apellido1 + apellido2'], ok: 2,
      exp: 'La clave primaria (id) es única y no nula. NOT NULL solo obliga a tener valor: no impide repetir.' },

    { id: 'g6', tema: 'teoria', trampa: 'Clave foránea',
      p: '¿Permite el modelo Ventas dos pedidos del mismo cliente atendidos por el mismo comercial?',
      ops: ['No: una FK solo puede aparecer una vez', 'No: (id_cliente, id_comercial) es la clave primaria de pedido', 'Sí, siempre que cada pedido tenga un id distinto', 'Sí, pero los dos pedidos deben tener el mismo id'], ok: 2,
      exp: 'La clave primaria de pedido es id. Las claves foráneas sí se pueden repetir: un cliente puede hacer muchos pedidos con el mismo comercial.' },

    /* ───────────── Modelo entidad-relación ───────────── */
    { id: 'e1', tema: 'er', trampa: 'Símbolos',
      p: 'En el modelo E-R, ¿con qué figura se representa una relación?',
      ops: ['Un rectángulo', 'Una elipse', 'Un rombo', 'Un rectángulo doble'], ok: 2,
      exp: 'Entidad = rectángulo. Atributo = elipse. Relación = rombo. Entidad débil = rectángulo doble.' },

    { id: 'e2', tema: 'er', trampa: 'Tipos de atributo',
      p: 'Un cliente puede tener varios teléfonos. ¿Qué tipo de atributo es telefono?',
      ops: ['Derivado', 'Compuesto', 'Multivaluado', 'Identificador'], ok: 2,
      exp: 'Multivaluado: puede tener varios valores. Se dibuja con doble elipse.' },

    { id: 'e3', tema: 'er', trampa: 'Tipos de atributo',
      p: 'La edad se calcula a partir de la fecha de nacimiento. ¿Qué tipo de atributo es edad y cómo se dibuja?',
      ops: ['Derivado: elipse discontinua', 'Multivaluado: doble elipse', 'Compuesto: elipse con elipses hijas', 'Identificador: nombre subrayado'], ok: 0,
      exp: 'Derivado = se calcula a partir de otro. Se dibuja con elipse discontinua.' },

    { id: 'e4', tema: 'er', trampa: 'Cardinalidad',
      p: '¿Qué significa la cardinalidad (1,N)?',
      ops: ['Cero o una', 'Exactamente una', 'Cero o muchas', 'Una o muchas'], ok: 3,
      exp: 'El primer número es el mínimo (0 = opcional, 1 = obligatorio) y el segundo el máximo (1 o N = muchos).' },

    { id: 'e5', tema: 'er', trampa: 'Tipo de relación',
      p: 'Un ALUMNO se matricula en varias ASIGNATURAS y en una ASIGNATURA hay muchos alumnos. ¿Qué tipo de relación es?',
      ops: ['1:1', '1:N', 'N:M', 'Reflexiva'], ok: 2,
      exp: 'Se miran solo los máximos de los dos lados: muchos y muchos → N:M.' },

    { id: 'e6', tema: 'er', trampa: 'Atributo de relación',
      p: 'Un EMPLEADO trabaja en varios PROYECTOS y en cada uno dedica unas horas a la semana. ¿Dónde va horasSemanales?',
      ops: ['En EMPLEADO', 'En PROYECTO', 'En la relación DEDICAR', 'En una entidad HORAS'], ok: 2,
      exp: 'Depende de la pareja empleado + proyecto. En una N:M, ese atributo solo puede ir en la relación.' },

    { id: 'e7', tema: 'er', trampa: 'Entidad débil',
      p: 'LINEA_PEDIDO se numera 1, 2, 3… dentro de cada pedido. ¿Qué es?',
      ops: ['Una entidad fuerte', 'Una entidad débil con dependencia en identificación', 'Un atributo multivaluado de PEDIDO', 'Una relación reflexiva'], ok: 1,
      exp: 'No se puede identificar sola: la línea 1 del pedido A ≠ la línea 1 del pedido B. Se identifica con el id del pedido + numLinea.' },

    { id: 'e8', tema: 'er', trampa: 'De E-R a tablas',
      p: 'LINEA_PEDIDO es débil de PEDIDO y su clave es (id_pedido, numLinea). ¿Qué papel tiene id_pedido en la tabla?',
      ops: ['Es un atributo normal que admite NULL', 'Es una FK hacia CLIENTE', 'Es la única clave primaria', 'Es parte de la clave primaria y a la vez FK hacia PEDIDO'], ok: 3,
      exp: 'En una débil por identificación, la clave de la fuerte entra en la clave primaria de la débil y además apunta a ella (FK).' },

    { id: 'e9', tema: 'er', trampa: 'Generalización',
      p: 'Todos los empleados son DIRECTIVO, TECNICO o COMERCIAL, y cada uno solo de un tipo. ¿Qué jerarquía es?',
      ops: ['Total y disjunta', 'Total y solapada', 'Parcial y disjunta', 'Parcial y solapada'], ok: 0,
      exp: 'Total: todos tienen algún tipo (línea doble). Disjunta: solo uno (d). Si pudieran ser de varios, sería solapada (o).' },

    { id: 'e10', tema: 'er', trampa: 'Agregación',
      p: 'Un docente imparte clase en un aula y queremos registrar las incidencias de esa clase concreta. ¿Qué se usa?',
      ops: ['Unir INCIDENCIA con DOCENTE', 'Unir INCIDENCIA con AULA', 'Una agregación de DOCENTE–IMPARTIR–AULA relacionada con INCIDENCIA', 'Un atributo multivaluado en AULA'], ok: 2,
      exp: 'La incidencia depende de la pareja docente + aula. La agregación trata esa relación como una entidad para relacionarla con INCIDENCIA.' },

    { id: 'e11', tema: 'er', trampa: 'Pérdida expresiva',
      p: '«Un empleado no puede ser jefe de su propio departamento». ¿Cómo se recoge en el modelo E-R?',
      ops: ['Con una cardinalidad (0,1)', 'Con un rombo doble', 'Con una nota de pérdida expresiva (PE) al pie del diagrama', 'Con un atributo derivado'], ok: 2,
      exp: 'Hay reglas que el dibujo no puede expresar. Se escriben aparte como notas de pérdida expresiva.' },

    { id: 'e12', tema: 'er', trampa: 'Relación reflexiva',
      p: 'Un EMPLEADO supervisa a otros EMPLEADOS. ¿Qué tipo de relación es?',
      ops: ['Binaria', 'Reflexiva o unaria', 'Ternaria', 'Agregación'], ok: 1,
      exp: 'La misma entidad participa dos veces con roles distintos (jefe y subordinado): reflexiva, grado 1.' },

    { id: 'e13', tema: 'er', trampa: 'Leer el diagrama',
      p: 'CLIENTE (0,N) — REALIZA — PEDIDO (1,1), con el par junto a la entidad de origen. ¿Es válido que la tabla pedido esté vacía si ya hay clientes?',
      ops: ['No: todo cliente debe tener un pedido', 'Sí: un cliente puede tener cero pedidos', 'No: una FK obliga a que todo cliente tenga pedidos', 'Solo si los clientes tienen la PK a NULL'], ok: 1,
      exp: 'El par de CLIENTE es (0,N): mínimo 0 pedidos. Lo obligatorio es al revés: cada pedido tiene exactamente un cliente (1,1).' },

    { id: 'e14', tema: 'er', trampa: 'Ampliar el modelo',
      p: 'Hay que guardar la comisión pactada en cada pedido, que puede ser distinta entre pedidos del mismo comercial. ¿Qué haces?',
      ops: ['Dejar solo comercial.comision', 'Añadir un atributo comisionPactada a PEDIDO', 'Guardarla en cliente.categoria', 'Crear una entidad COMISION sin relaciones'], ok: 1,
      exp: 'Cambia en cada pedido, así que es un dato del pedido. comercial.comision solo guarda un valor por comercial.' },

    { id: 'e15', tema: 'er', trampa: 'De E-R a tablas',
      p: 'Al pasar a tablas una relación N:M entre ALUMNO y ASIGNATURA con el atributo nota, ¿qué se hace?',
      ops: ['Se pone una FK en ALUMNO', 'Se pone una FK en ASIGNATURA', 'Se crea una tabla nueva con las dos claves (clave primaria compuesta) y la nota', 'Se borra la nota'], ok: 2,
      exp: 'Una N:M siempre da una tabla nueva. En una 1:N basta con poner la FK en el lado N.' },

    { id: 'e16', tema: 'er', trampa: 'El huevo y la gallina',
      p: '¿Por qué no conviene poner (1,1) en los dos lados de una relación 1:1?',
      ops: ['Porque no se puede dibujar', 'Porque para crear A necesitas B y para crear B necesitas A: no podrías dar de alta ninguno', 'Porque se convierte en N:M', 'Porque las relaciones 1:1 no existen'], ok: 1,
      exp: 'Si los dos mínimos son 1, ninguno puede existir antes que el otro. Se deja a 0 el mínimo menos importante.' },

    { id: 'e17', tema: 'er', trampa: 'Buen identificador',
      p: 'Para identificar a un USUARIO, ¿cuál es mejor identificador?',
      ops: ['email, porque el usuario lo puede cambiar', 'login: único, siempre tiene valor y no cambia', 'nombre', 'telefono'], ok: 1,
      exp: 'Un identificador debe ser único, tener siempre valor, ser estable y sencillo. El email es único pero puede cambiar.' },

    { id: 'e18', tema: 'er', trampa: 'Fases del diseño',
      p: '¿En qué orden se diseña una base de datos?',
      ops: ['Físico → lógico → conceptual', 'Conceptual (E-R) → lógico (tablas) → físico (SQL)', 'Lógico → conceptual → físico', 'Solo se hace el diseño físico'], ok: 1,
      exp: 'Primero el problema sin pensar en programas (E-R), luego tablas (modelo relacional) y por último SQL en un SGBD.' }
  ];

  return { PREGUNTAS: P };
});
