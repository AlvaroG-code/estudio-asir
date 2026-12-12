/* Bases de datos: consejos para el tipo test, análisis de los exámenes del profesor, simulacro y repaso. */
(function () {
  'use strict';
  var k = function (t) { return Bbdd.k(t); };

  /* ───────── Consejos para el tipo test ───────── */
  App.pagina('bbdd/consejos', {
    titulo: 'Consejos para el tipo test',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">Examen · 1 de 4</div><h1>Consejos para el tipo test</h1>' +
        '<p class="entrada">He analizado los dos parciales: 50 preguntas, una sola correcta, +1 si aciertas, −1/3 si fallas y 0 en blanco. Están generados con IA, y eso se nota: siguen patrones muy fijos. Aquí van las reglas que más puntos dan.</p>' +

        '<h2>1. La cuenta de la penalización</h2>' +
        UI.tabla(['Situación', 'Lo que ganas de media al contestar', '¿Contestar?'], [
          ['No sabes nada (4 opciones posibles)', '1/4 − 3/4 · 1/3 = <b>0</b>', 'Da igual: deja en blanco'],
          ['Descartas 1 opción (quedan 3)', '1/3 − 2/3 · 1/3 = <b>+0,11</b>', '<b>Sí</b>'],
          ['Descartas 2 opciones (quedan 2)', '1/2 − 1/2 · 1/3 = <b>+0,33</b>', '<b>Sí, siempre</b>'],
          ['Lo tienes claro', '+1', 'Sí']
        ]) +
        UI.aviso('tip', 'Regla de oro', '<p>Si puedes tachar <b>al menos una</b> opción con seguridad, contesta. En el segundo parcial dejaste 12 en blanco: tachando dos opciones en cada una habrías ganado unos 4 puntos de media.</p>') +

        '<h2>2. Cómo leer una pregunta «¿Qué consulta obtiene…?»</h2>' +
        '<p>Más de la mitad del examen son así. Las 4 opciones son la misma consulta con un detalle cambiado. No las leas enteras cuatro veces:</p>' +
        UI.pasos([
          { t: 'Subraya las palabras de precisión del enunciado', d: 'Cada una elimina opciones: «estrictamente» (> y no >=), «inclusive» (>=), «conservando empates» (nada de LIMIT), «sin repeticiones» (DISTINCT), «con cero» (LEFT JOIN + COUNT(col)), «incluidos los que no tienen…» (LEFT JOIN o NOT EXISTS), «una sola vez por pareja» (a.id < b.id), «conocida» (IS NOT NULL).' },
          { t: 'Busca las líneas que cambian', d: 'Compara las opciones de dos en dos y quédate solo con lo distinto. En el simulacro tienes un botón que lo resalta por ti.' },
          { t: 'Decide cada diferencia por separado', d: '¿EXISTS o NOT EXISTS? ¿AND u OR? ¿id_cliente o id_comercial? ¿MAX o AVG? ¿> o >=? ¿WHERE o HAVING? Cada respuesta tacha opciones.' },
          { t: 'Usa los datos para confirmar', d: 'Si dudas entre dos, piensa en un cliente concreto de la base ventas (el 9, sin pedidos; el 3, con categoría NULL) y mira qué haría cada una.' }
        ]) +

        '<h2>3. Los cambios que usa el profesor para fabricar las opciones malas</h2>' +
        UI.tabla(['Cambio', 'La buena', 'La trampa'], [
          ['Negación', 'NOT EXISTS / NOT IN', 'EXISTS / IN (o al revés)'],
          ['Conector', 'AND', 'OR (o al revés), o falta un paréntesis'],
          ['Correlación', k('p.id_cliente = c.id'), k('p.id_comercial = c.id') + ' o que falte'],
          ['Función', 'MAX', 'MIN, AVG o SUM'],
          ['Comparación', '>', '>= (o al revés), o el año siguiente en un BETWEEN'],
          ['Contar', 'COUNT(DISTINCT col) / COUNT(col)', 'COUNT(*)'],
          ['Unión', 'LEFT JOIN', 'JOIN (pierde a los que no tienen pareja)'],
          ['Filtro', 'HAVING para grupos', 'WHERE con COUNT/SUM (da error)'],
          ['Repetidos', 'DISTINCT', 'Sin DISTINCT'],
          ['Empates', 'Comparar con = (SELECT MAX …)', 'ORDER BY … LIMIT 1'],
          ['«Todos»', 'EXISTS + NOT EXISTS de lo contrario', 'Solo NOT EXISTS (se cuelan los que no tienen nada)']
        ]) +

        '<h2>4. Si no sabes cuál es: la opción «central»</h2>' +
        '<p>Como las tres malas se fabrican cambiando un detalle de la buena, la correcta suele ser <b>la que más se parece a todas las demás</b>: cada mala se diferencia de ella en una cosa, y entre sí en dos. Lo he comprobado con tus exámenes, en las preguntas de consultas:</p>' +
        UI.tabla(['Examen', 'Aciertos eligiendo la opción central', 'Al azar'], [['Primer parcial', '10 de 20 (50 %)', '25 %'], ['Segundo parcial', '29 de 29 (casi siempre)', '25 %']]) +
        UI.aviso('ojo', 'Úsalo solo para desempatar', '<p>No sustituye a entender la consulta, pero con un 50 % de acierto contestar ya compensa la penalización (+0,33 de media). Y no te fíes de la letra: en el primer parcial las correctas estaban repartidas entre a, b, c y d.</p>') +

        '<h2>5. Las pistas que da el propio enunciado</h2>' +
        '<p>Cuando el enunciado te «regala» un dato, es porque la pregunta va de eso:</p>' +
        UI.tabla(['Si el enunciado dice…', 'Está preguntando por…'], [
          ['«pedido.id_comercial es NOT NULL»', 'Que NOT IN es seguro aquí (no hay NULL en la lista)'],
          ['«En Sevilla las categorías son NULL, 300 y 125»', 'NOT IN / ALL / ANY con un NULL dentro'],
          ['«MySQL representa verdadero como 1»', 'Que calcules una expresión lógica: 1, 0 o NULL'],
          ['«El cliente 9 no tiene pedidos»', 'SUM/AVG/MAX dan NULL y COUNT da 0 sobre un conjunto vacío'],
          ['«Considera las fechas no nulas»', 'Agrupar por YEAR(fecha) y empates'],
          ['«revision admite NULL y tiene DEFAULT»', 'DEFAULT solo si omites la columna; NULL explícito se queda NULL'],
          ['«No se exige orden»', 'Que no elijas por el ORDER BY: mira el resto'],
          ['«Los pares (mín,máx) se sitúan junto a la entidad de origen»', 'El par al lado de CLIENTE habla de cada cliente']
        ]) +

        '<h2>6. Las trampas de NULL (caen siempre)</h2>' +
        UI.tabla(['Expresión', 'Resultado'], [
          [k('x = NULL') + ' / ' + k('x <> NULL'), 'Desconocido: la fila no sale. Usa IS NULL'],
          [k('NULL + 100'), 'NULL'],
          [k('x NOT IN (1, NULL)'), 'Nunca verdadero: 0 filas'],
          [k('SUM / AVG / MAX') + ' de 0 filas', 'NULL (y la comparación con NULL falla)'],
          [k('COUNT(*)') + ' de 0 filas', '0 sin GROUP BY; sin filas con GROUP BY'],
          [k('COUNT(col)'), 'No cuenta los NULL'],
          [k('250 > ANY (NULL, 300, 125)'), '1 (basta con el 125)'],
          [k('250 > ALL (NULL, 300, 125)'), '0 (falla con el 300)'],
          [k("''") + ' y ' + k("'NULL'"), 'Son textos, no NULL'],
          ['Subconsulta escalar sin filas', 'NULL']
        ]) +

        '<h2>7. Preguntas de datos exclusivos</h2>' +
        UI.pasos([
          { t: 'Copia la tablita en el papel', d: 'Las preguntas que traen sus propios datos se resuelven a mano. Marca en rojo los NULL.' },
          { t: 'Ejecuta la consulta en orden', d: 'FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT. Tacha filas a medida que caen.' },
          { t: 'Cuenta dos veces', d: 'Las opciones suelen diferir en una fila (la del NULL o la del empate).' }
        ]) +

        '<h2>8. Teoría y E-R: puntos fáciles</h2>' +
        UI.pasos([
          { t: 'La opción buena usa el vocabulario de los apuntes', d: '«diccionario de datos, que contiene metadatos…», «consistencia». Las malas suelen decir algo absurdo con mucha seguridad («determinan automáticamente…», «como si cada pedido fuese…»).' },
          { t: 'Desconfía de los absolutos', d: '«siempre», «nunca», «obliga a», «cualquier»… suelen ser falsos.' },
          { t: 'E-R: lee el convenio', d: 'En el examen el (mín,máx) va junto al origen: el par que está al lado de CLIENTE dice cuántos pedidos tiene cada cliente.' }
        ]) +

        '<h2>9. El plan para el día del examen</h2>' +
        UI.pasos([
          { t: 'Primera vuelta (unos 45 min)', d: 'Contesta lo que sepas seguro: teoría, E-R, NULL, equivalencias (IN, BETWEEN, !=) y las preguntas que se repiten.' },
          { t: 'Segunda vuelta (unos 35 min)', d: 'Consultas largas: palabras de precisión, líneas que cambian y tachar.' },
          { t: 'Últimos 10 minutos', d: 'Las que quedan en blanco: si puedes tachar una opción, contesta. Si no, la opción central o en blanco.' },
          { t: 'Repasa las preguntas que el profesor repite', d: 'En el segundo parcial, 20 de las 50 preguntas eran del primero con las opciones cambiadas de sitio. Mira <a href="#/bbdd/examenes">el análisis</a>.' }
        ]);
    }
  });

  /* ───────── Análisis de los dos parciales ───────── */
  var REPETIDAS = [
    ['Clientes que viven en una ciudad donde hay alguno con categoría ≥ 225', 'EXISTS correlacionado por ciudad. El propio cliente también cuenta', '−', '+'],
    ['Algún pedido con el comercial 2 y algún pedido con el comercial 3', 'Dos EXISTS unidos con AND (no un solo pedido con los dos)', '+', '+'],
    ['Algún pedido antes de 2019 y ninguno en 2019', 'EXISTS + NOT EXISTS', '+', '+'],
    ['Su pedido mayor supera la media de los pedidos del comercial 1', 'MAX del cliente frente a AVG del comercial', '+', '+'],
    ['Pedidos con al menos dos comerciales distintos', 'HAVING COUNT(DISTINCT id_comercial) >= 2', '−', '−'],
    ['Total de 2017 mayor que el de 2016 por comercial', 'SUM de un año sin pedidos es NULL', '+', '+'],
    ['Pedidos en exactamente dos años distintos', 'COUNT(DISTINCT YEAR(fecha)) = 2', '+', '+'],
    ['Ningún pedido por encima de la media de su comercial', 'NOT EXISTS + AVG correlacionado con p.id_comercial', '0', '+'],
    ['Pedido mayor que todos los demás de su cliente (y tiene otro)', '> ALL excluyendo el propio pedido + EXISTS otro', '0', '0'],
    ['Comerciales con algún pedido pero ninguno en 2017', 'IN + NOT IN (seguro porque id_comercial es NOT NULL)', '+', '+'],
    ['Todos sus clientes con categoría conocida ≥ 200', 'EXISTS + NOT EXISTS (… < 200 OR … IS NULL)', '−', '0'],
    ['Al menos dos pedidos y un único comercial', 'COUNT(*) >= 2 AND COUNT(DISTINCT id_comercial) = 1', '+', '+'],
    ['Acumulado de 2017 mayor que la media de todos los pedidos', 'SUM con filtro de año frente a AVG global', '+', '+'],
    ['Pedidos posteriores al último pedido del cliente 5', '> (SELECT MAX(fecha) …), no >=', '+', '+'],
    ['Pedidos en la última fecha de cada año', 'MAX(fecha) correlacionado por YEAR', '+', '+'],
    ['Clientes con pedidos, todos de menos de 1000', 'EXISTS + NOT EXISTS (total >= 1000)', '−', '0'],
    ['Suma de los pedidos de clientes con exactamente dos pedidos', 'IN (GROUP BY … HAVING COUNT(*) = 2)', '+', '+'],
    ['Tercer importe distinto más alto, con empates', 'MAX anidados con <', '−', '0'],
    ['Pedido de 2016 con un comercial de comisión > 0.12', 'Las dos condiciones sobre el mismo pedido', '+', '+'],
    ['Pedidos por debajo de la media de los de clientes de categoría alta', 'AVG en subconsulta con IN', '+', '+']
  ];
  var CLAVE2 = 'c d a d d d d d d d c b b a b c b a c d c b d b d b c c d d d c d d a c c c d a d c d d c c d d b d'.split(' ');
  var COMO2 = {};
  [2, 4, 5, 6, 13, 14, 18, 23, 29, 30, 31, 32, 33, 34, 36, 40, 41, 43, 44, 47].forEach(function (n) { COMO2[n] = 'Repetida del 1.º (clave oficial)'; });
  [1, 3, 7, 8, 19, 22, 27, 35, 37, 50].forEach(function (n) { COMO2[n] = 'Datos exclusivos (calculada)'; });
  [9, 11, 12, 16, 20, 39, 42, 45, 46, 49].forEach(function (n) { COMO2[n] = 'E-R / teoría (razonada)'; });
  /* Tu resultado en cada pregunta del segundo parcial: + bien, − mal, 0 en blanco */
  var NOTA2 = {};
  [1, 3, 7, 10, 13, 15, 25, 26, 28, 35].forEach(function (n) { NOTA2[n] = '−'; });
  [17, 19, 21, 29, 31, 38, 39, 40, 43, 48, 49, 50].forEach(function (n) { NOTA2[n] = '0'; });
  App.pagina('bbdd/examenes', {
    titulo: 'Los exámenes del profesor',
    render: function (c) {
      var filas = CLAVE2.map(function (l, i) {
        var n = i + 1, r = NOTA2[n] || '+';
        return ['<b>' + n + '</b>', '<b class="mono">' + l + '</b>', COMO2[n] || 'Consulta (razonada)',
          r === '+' ? '<span class="chip ok">bien</span>' : r === '−' ? '<span class="chip mal">mal</span>' : '<span class="chip ojo">en blanco</span>'];
      });
      c.innerHTML =
        '<div class="ceja">Examen · 2 de 4</div><h1>Los exámenes del profesor</h1>' +
        '<p class="entrada">Resumen de los dos parciales (28 de octubre y 18 de noviembre): qué cae, cuánto pesa cada cosa y qué preguntas se repiten.</p>' +
        '<h2>1. Cómo es el examen</h2>' +
        UI.tabla(['', ''], [
          ['Formato', 'Cuestionario en el campus (Moodle). 50 preguntas, 4 opciones, una correcta. Unos 90 minutos'],
          ['Puntuación', '+1 acierto · −1/3 fallo · 0 en blanco. Nota = puntos / 5'],
          ['Base de datos', 'Siempre ventas (cliente, comercial, pedido) en MySQL 8.0. El esquema se repite en cada pregunta'],
          ['Reglas que repite', 'La PK es única y no nula; lo que no es NOT NULL admite NULL; cada pregunta es independiente; sin ORDER BY no se exige orden; la solución debe valer para cualquier dato que respete el esquema'],
          ['Dificultad', '«Media-alta»: casi todo son consultas con subconsultas y trampas de NULL']
        ]) +
        '<h2>2. Qué cae</h2>' +
        UI.tabla(['Tipo de pregunta', '1.er parcial', '2.º parcial'], [
          ['«¿Qué consulta obtiene…?» (4 consultas casi iguales)', '≈ 33', '≈ 30'],
          ['«¿Qué devuelve…?» (calcular un resultado)', '≈ 7', '10 (con datos exclusivos)'],
          ['INSERT, DEFAULT y NULL', '≈ 5', '—'],
          ['Teoría (diccionario de datos, ACID, IN, BETWEEN, !=)', '≈ 5', '—'],
          ['Modelo E-R (cardinalidades, símbolos, atributos)', '0', '10']
        ]) +
        UI.aviso('tip', 'Lo que más se repite dentro de las consultas', '<p>Subconsultas con EXISTS / NOT EXISTS («ninguno», «todos», «alguno de… y alguno de…»), funciones de grupo con HAVING, subconsultas correlacionadas (de su ciudad, de su comercial, de cada año), MAX anidados («segundo / tercer mayor»), COUNT(DISTINCT) y años con YEAR(fecha).</p>') +

        '<h2>3. Las 20 preguntas que se repitieron</h2>' +
        '<p>El segundo parcial copió 20 preguntas del primero, palabra por palabra, solo cambiando las opciones de sitio. La columna «Tú» es lo que sacaste en cada parcial.</p>' +
        UI.tabla(['Pregunta (resumida)', 'La clave', 'Tú 1.º', 'Tú 2.º'], REPETIDAS.map(function (r) {
          var chip = function (x) { return x === '+' ? '<span class="chip ok">bien</span>' : x === '−' ? '<span class="chip mal">mal</span>' : '<span class="chip ojo">blanco</span>'; };
          return [r[0], r[1], chip(r[2]), chip(r[3])];
        })) +
        UI.aviso('ok', 'Aquí hay puntos fáciles', '<p>De esas 20 dejaste escapar 5 en el segundo parcial. Solo con aprenderte las correcciones del primero habrías sacado un <b>6</b> en lugar de un 4,93. Es muy probable que el examen final vuelva a usar preguntas de los parciales.</p>') +

        '<h2>4. Tus resultados</h2>' +
        UI.tabla(['Parcial', 'Bien', 'Mal', 'En blanco', 'Puntos', 'Nota'], [
          ['1.º (28 oct)', '30', '15', '5', '25,00', '5,00'], ['2.º (18 nov)', '28', '10', '12', '24,67', '4,93']
        ]) +
        '<p>En el segundo fallaste menos, pero dejaste más en blanco. Con la regla de tachar una opción y contestar, ese hueco se convierte en puntos.</p>' +

        '<h2>5. Respuestas del segundo parcial</h2>' +
        '<p>El campus no enseña las respuestas correctas del segundo parcial. Las he sacado así: las repetidas, con la corrección oficial del primero; las de datos exclusivos, calculándolas; y el resto, razonándolas. Ninguna contradice la nota que te pusieron en cada pregunta. Ábrelo con tu PDF al lado.</p>' +
        '<details class="sol"><summary>Ver las 50 respuestas</summary>' + UI.tabla(['N.º', 'Correcta', 'Cómo la he sacado', 'Tú'], filas) + '</details>' +
        UI.aviso('ojo', 'Una curiosidad', '<p>En el segundo parcial, 23 de las 50 correctas eran la «d». En el primero estaban repartidas, así que no es una regla: no contestes por la letra.</p>');
    }
  });

  /* ───────── Simulacro ───────── */
  var REPARTO = { sql: 22, consulta: 9, teoria: 7, dml: 5, er: 7 };
  function grupo(q) {
    if (q.tipo === 'sql') return 'sql';
    if (q.consulta) return q.tema === 'dml' ? 'dml' : 'consulta';
    if (q.tema === 'er') return 'er';
    if (q.tema === 'dml') return 'dml';
    return 'teoria';
  }
  function elegir() {
    var porGrupo = {};
    BbddBanco.PREGUNTAS.forEach(function (q) { (porGrupo[grupo(q)] = porGrupo[grupo(q)] || []).push(q); });
    var sel = [];
    Object.keys(REPARTO).forEach(function (g) { sel = sel.concat(Bbdd.barajar((porGrupo[g] || []).slice()).slice(0, REPARTO[g])); });
    // Si algún grupo se queda corto, se rellena con preguntas sueltas hasta 50
    var resto = Bbdd.barajar(BbddBanco.PREGUNTAS.filter(function (q) { return sel.indexOf(q) < 0; }));
    while (sel.length < 50 && resto.length) sel.push(resto.pop());
    return Bbdd.barajar(sel);
  }
  App.pagina('bbdd/simulacro', {
    titulo: 'Simulacro de 50 preguntas',
    render: function (c) {
      var mejor = Almacen.get('nota:bbdd-simulacro', 0);
      c.innerHTML =
        '<div class="ceja">Examen · 3 de 4</div><h1>Simulacro de 50 preguntas</h1>' +
        '<p class="entrada">50 preguntas mezcladas al estilo del profesor: consultas sobre ventas, «¿qué devuelve?», INSERT, teoría y E-R. Salen al azar de un banco de ' + BbddBanco.PREGUNTAS.length + ' y las opciones cambian de sitio cada vez. Todas las consultas están comprobadas en una base de datos real.</p>' +
        (mejor ? '<p><span class="chip ok">Tu mejor nota: ' + (mejor / 100).toFixed(2).replace('.', ',') + '</span></p>' : '') +
        '<div class="tarjeta"><b>Elige cómo hacerlo</b><div class="botones" style="margin-top:.6rem">' +
        '<button type="button" class="btn" data-modo="examen">Modo examen · 90 min · −1/3</button>' +
        '<button type="button" class="btn sec" data-modo="practica">Modo práctica · corrige al momento</button></div>' +
        '<p class="suave">En modo examen puedes cambiar la respuesta o dejarla en blanco hasta que entregues. Al corregir, verás qué devuelve cada opción en la base ventas.</p></div>' +
        '<div id="sim"></div>';
      var sim = c.querySelector('#sim');
      function empezar(modo) {
        var op = { id: modo === 'examen' ? 'bbdd-simulacro' : 'bbdd-sim-practica', preguntas: elegir(), modo: modo, barajar: true, minutos: modo === 'examen' ? 90 : 0 };
        op.otra = function () { op.preguntas = elegir(); Bbdd.test(sim, op); };
        Bbdd.test(sim, op);
        sim.scrollIntoView({ behavior: 'smooth' });
      }
      c.querySelectorAll('[data-modo]').forEach(function (b) { b.addEventListener('click', function () { empezar(b.dataset.modo); }); });
    }
  });

  /* ───────── Repaso: tarjetas y chuleta ───────── */
  var TARJETAS = [
    ['SGBD', 'Programa que gestiona la base de datos: MySQL, MariaDB, Oracle…'], ['Diccionario de datos', 'Metadatos: tablas, columnas, tipos, claves y restricciones.'],
    ['ACID', 'Atomicidad (todo o nada), Consistencia (reglas), Aislamiento (no se molestan), Durabilidad (no se pierde).'],
    ['Clave primaria', 'Única y nunca NULL. Una por tabla (puede ser compuesta).'], ['Clave foránea', 'Apunta a la PK de otra tabla; su valor tiene que existir allí. Se puede repetir.'],
    ['NULL', 'No se sabe. Se pregunta con IS NULL. NULL + 1 = NULL.'], ["'' y 'NULL'", "Textos: vacío y de 4 letras. No son NULL."],
    ['DEFAULT', 'Solo se usa si no das valor. Si escribes NULL, queda NULL.'], ['INSERT … SELECT', 'Inserta tantas filas como devuelva el SELECT.'],
    ['DELETE / TRUNCATE / DROP', 'Filas con WHERE / todas las filas / la tabla entera.'], ['UPDATE sin WHERE', 'Cambia todas las filas, sin dar error.'],
    ['BETWEEN a AND b', 'Incluye a y b: >= a AND <= b.'], ['IN (1, 2, 3)', '= 1 OR = 2 OR = 3.'], ['!= y <>', 'Son lo mismo.'],
    ["LIKE '%' y '_'", '% = cualquier cantidad de caracteres. _ = exactamente uno.'], ['Orden de ejecución', 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.'],
    ['WHERE vs HAVING', 'WHERE filtra filas; HAVING filtra grupos (con COUNT, SUM…).'], ['COUNT(*) vs COUNT(col)', 'Filas vs valores no nulos.'],
    ['SUM de 0 filas', 'NULL (COUNT da 0).'], ['INNER JOIN', 'Solo las filas con pareja.'], ['LEFT JOIN', 'Todas las de la izquierda; NULL si no hay pareja.'],
    ['Antijoin', 'LEFT JOIN … WHERE derecha.id IS NULL, o NOT EXISTS: «los que no tienen».'], ['CROSS JOIN', 'Todas con todas: filas A × filas B.'],
    ['NATURAL JOIN', 'Une por todas las columnas que se llaman igual.'], ['NOT IN con NULL', 'Si la lista tiene un NULL, no devuelve nada.'],
    ['EXISTS', '¿La subconsulta devuelve alguna fila? Da igual el SELECT de dentro.'], ['Subconsulta correlacionada', 'Usa una columna de la consulta de fuera; se repite para cada fila.'],
    ['> ALL / > ANY', 'Mayor que todos (que el MAX) / mayor que alguno (que el MIN).'], ['«Todos cumplen X»', 'EXISTS (tiene) AND NOT EXISTS (uno que no cumpla X).'],
    ['Segundo mayor', 'MAX de los que son < MAX.'], ['UNION vs UNION ALL', 'Quita repetidos vs los deja.'],
    ['Entidad / atributo / relación', 'Rectángulo / elipse / rombo.'], ['Entidad débil', 'Doble rectángulo. En identificación: doble rombo y su clave lleva la de la fuerte.'],
    ['Multivaluado / derivado', 'Doble elipse / elipse discontinua.'], ['(0,N) · (1,1)', 'Ninguno o muchos · exactamente uno.'],
    ['Tipo de relación', 'Se mira con los máximos: 1:1, 1:N, N:M.'], ['Convenio del examen', '(mín,máx) junto a la entidad de origen: el par de CLIENTE habla de cada cliente.'],
    ['Atributo en N:M', 'Va en la relación (nota en MATRICULA).'], ['Total / parcial', 'Todos son de algún subtipo (línea doble) / puede no ser de ninguno.'],
    ['Disjunta / solapada', 'Solo un subtipo (d) / puede ser de varios (o).'], ['Agregación', 'Tratar una relación como entidad para relacionarla con otra.'],
    ['Pérdida expresiva', 'Regla que el dibujo no puede expresar: se escribe como nota PE.'], ['N:M a tablas', 'Tabla nueva con las dos claves como PK compuesta.'],
    ['1:N a tablas', 'La PK del lado 1 viaja como FK al lado N.']
  ].map(function (t) { return { a: t[0], b: t[1] }; });

  App.pagina('bbdd/repaso', {
    titulo: 'Tarjetas y chuleta',
    render: function (c, params) {
      c.innerHTML = '<div class="ceja">Examen · 4 de 4</div><h1>Tarjetas y chuleta</h1>' +
        '<p class="entrada">Para repasar los últimos días: tarjetas de memoria y la chuleta de SQL en una sola página.</p><div id="rep"></div>';
      UI.pestanas(c.querySelector('#rep'), [
        { id: 'tarjetas', titulo: 'Tarjetas (' + TARJETAS.length + ')', render: function (el) { UI.tarjetas(el, TARJETAS); } },
        { id: 'chuleta', titulo: 'Chuleta SQL', render: function (el) {
          el.innerHTML =
            Bbdd.sql("SELECT [DISTINCT] columnas, COUNT(*), SUM(col)\nFROM tabla1 t1\n  [LEFT] JOIN tabla2 t2 ON t2.fk = t1.id\nWHERE condicion_de_filas\nGROUP BY columnas\nHAVING condicion_de_grupos\nORDER BY col [DESC]\nLIMIT n;", 'El SELECT completo') +
            Bbdd.sql("-- Los que NO tienen\nSELECT c.id FROM cliente c\nWHERE NOT EXISTS (SELECT 1 FROM pedido p WHERE p.id_cliente = c.id);\n\n-- Con 0 incluidos\nSELECT co.id, COUNT(p.id) FROM comercial co\nLEFT JOIN pedido p ON p.id_comercial = co.id GROUP BY co.id;\n\n-- Todos sus pedidos cumplen X\n... WHERE EXISTS (pedido suyo) AND NOT EXISTS (pedido suyo que NO cumple X)\n\n-- A todos los de una lista (división)\n... WHERE NOT EXISTS (elemento de la lista AND NOT EXISTS (pedido que los une))\n\n-- El mayor con empates\nWHERE total = (SELECT MAX(total) FROM pedido)\n\n-- El segundo mayor\nWHERE total = (SELECT MAX(total) FROM pedido\n               WHERE total < (SELECT MAX(total) FROM pedido))\n\n-- El mayor de cada grupo (correlacionada)\nWHERE p.total = (SELECT MAX(p2.total) FROM pedido p2\n                 WHERE p2.id_comercial = p.id_comercial)", 'Recetas') +
            Bbdd.sql("INSERT INTO t (c1, c2) VALUES (v1, v2), (v3, v4);\nINSERT INTO t (c1, c2) SELECT a, b FROM otra WHERE ...;\nUPDATE t SET c1 = v1, c2 = c2 * 1.10 WHERE ...;\nDELETE FROM t WHERE ...;\nTRUNCATE TABLE t;\nDROP TABLE t;", 'Modificar datos');
        } }
      ], params.t);
    }
  });
})();
