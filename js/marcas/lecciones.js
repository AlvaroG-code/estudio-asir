/* Lecciones de XML Schema: lo básico, la estructura y los tipos con restricciones. */
(function () {
  'use strict';
  var X = UI.xml, D = MarcasDatos;
  function k(t) { return '<code>' + UI.esc(t) + '</code>'; }
  var tienda = D.ejercicios[0];

  /* Probador de patrones: dice qué valores cumplen un xs:pattern. Se usa en varias páginas. */
  Marcas.cumple = function (patron, valor) {
    try { return new RegExp('^(?:' + patron + ')$').test(valor); } catch (e) { return null; }
  };
  Marcas.probador = function (cont, patron, valores) {
    cont.innerHTML = '<div class="campos"><label class="campo">Patrón (lo que va en value="…")<input type="text" class="mono pp" style="width:19rem" value="' + UI.esc(patron) + '"></label>' +
      '<label class="campo">Valores para probar, separados por comas<input type="text" class="mono pv" style="width:22rem" value="' + UI.esc(valores) + '"></label></div><div class="probador"></div><p class="suave pm"></p>';
    var pp = cont.querySelector('.pp'), pv = cont.querySelector('.pv'), caja = cont.querySelector('.probador'), pm = cont.querySelector('.pm');
    function pintar() {
      var lista = pv.value.split(',').map(function (v) { return v.trim(); }).filter(function (v) { return v !== ''; });
      if (Marcas.cumple(pp.value, '') === null) { caja.innerHTML = ''; pm.textContent = 'El patrón está mal escrito: revisa corchetes y llaves.'; return; }
      caja.innerHTML = lista.map(function (v) { return '<span class="' + (Marcas.cumple(pp.value, v) ? 'si' : 'no') + '">' + UI.esc(v) + '</span>'; }).join('');
      pm.textContent = 'En verde, los valores que el validador aceptaría. Tachados, los que rechazaría.';
    }
    pp.addEventListener('input', pintar); pv.addEventListener('input', pintar);
    pintar();
    return { poner: function (p, v) { pp.value = p; pv.value = v; pintar(); } };
  };

  /* ───────────────────────── XSD desde cero ───────────────────────── */
  App.pagina('marcas/base', {
    titulo: 'XSD desde cero',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">Aprender · 1 de 3</div><h1>XSD desde cero</h1>' +
        '<p class="entrada">Un XML guarda datos. Un XSD son las reglas que esos datos tienen que cumplir. Piensa en un formulario: el XSD es la plantilla en blanco y el XML es el formulario relleno.</p>' +

        '<h2>1. Bien formado y válido</h2>' +
        UI.tabla(['', 'Qué significa', 'Quién lo comprueba'], [
          ['<b>Bien formado</b>', 'Cumple las reglas de XML: una sola raíz, etiquetas cerradas y bien anidadas, atributos entre comillas.', 'Cualquier editor de XML'],
          ['<b>Válido</b>', 'Además cumple las reglas de un esquema (DTD o XSD): los elementos, el orden y los valores que se piden.', 'Un validador, con el XSD delante']
        ]) +
        UI.aviso('tip', 'Idea clave', '<p>El XSD controla qué elementos existen y también qué valores se admiten dentro. Con DTD, ' + k('<edad>veinticinco</edad>') + ' pasa. Con XSD y ' + k('xs:positiveInteger') + ', no.</p>') +
        '<details class="sol"><summary>DTD frente a XSD (por si lo preguntan)</summary>' +
        UI.tabla(['Característica', 'DTD', 'XSD'], [
          ['Sintaxis', 'Propia, distinta de XML', 'Es XML'], ['Tipos de datos', 'Muy limitados', 'Entero, decimal, fecha, texto…'],
          ['Restricciones numéricas', 'No directamente', 'Sí: mínimos, máximos, patrones'], ['Espacios de nombres', 'Soporte limitado', 'Soporte completo'],
          ['Reutilizar estructuras', 'Con entidades de parámetro', 'Con tipos y referencias']
        ]) + '</details>' +

        '<h2>2. El esqueleto que siempre se repite</h2><p>Este es el ejemplo de clase: una tienda con productos. Casi todas las líneas las vas a escribir igual en el examen.</p>' +
        X(tienda.xsd, 'tienda.xsd') +
        UI.tabla(['Pieza', 'Qué hace'], [
          [k('xs:schema'), 'La raíz del esquema. Todo va dentro.'],
          [k('xmlns:xs="http://www.w3.org/2001/XMLSchema"'), 'Dice que las etiquetas que empiezan por ' + k('xs:') + ' son las de XML Schema. Se copia siempre igual.'],
          [k('xs:element'), 'Declara un elemento del XML. ' + k('name') + ' es su nombre.'],
          [k('xs:complexType'), 'Dice que ese elemento tiene dentro otros elementos o atributos.'],
          [k('xs:sequence'), 'Los hijos tienen que ir en ese orden.'],
          [k('type="xs:string"'), 'El tipo de dato de un elemento sin hijos.'],
          [k('maxOccurs="unbounded"'), 'Se puede repetir las veces que haga falta.'],
          [k('xs:attribute'), 'Declara un atributo. Va después de cerrar ' + k('xs:sequence') + '.']
        ]) +
        UI.aviso('ojo', 'La regla de las tres capas', '<p>Un elemento con hijos se escribe siempre con tres capas, una dentro de otra: ' + k('xs:element') + ' → ' + k('xs:complexType') + ' → ' + k('xs:sequence') + '. Si te falta una, el esquema no vale. Cierra las tres en orden inverso.</p>') +
        '<p>Y este es un XML que cumple ese esquema:</p>' + X(tienda.xml, 'tienda.xml') +

        '<h2>3. Enlazar el XML con su XSD</h2><p>El XML tiene que decir qué esquema usa. Se hace con dos atributos en el elemento raíz:</p>' +
        X('<tienda xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\n        xsi:noNamespaceSchemaLocation="tienda.xsd">', 'En la raíz del XML') +
        '<ul><li>' + k('xmlns:xsi') + ' declara el prefijo ' + k('xsi') + '. Se copia siempre igual.</li>' +
        '<li>' + k('xsi:noNamespaceSchemaLocation') + ' dice en qué archivo está el XSD. Si están en la misma carpeta, basta con el nombre.</li></ul>' +
        UI.tabla(['Atributo', 'Cuándo se usa'], [
          [k('xsi:noNamespaceSchemaLocation'), 'El XML no usa un espacio de nombres propio. Es lo normal en clase y en el examen.'],
          [k('xsi:schemaLocation'), 'El XML sí usa un espacio de nombres propio. Se indica el espacio de nombres y el archivo: ' + k('"urn:dam:libreria libreria.xsd"') + '.']
        ]) +
        UI.aviso('ojo', 'Enlazar no es validar', '<p>Poner la referencia al XSD no comprueba nada por sí solo. La validación la hace el editor o la herramienta que uséis en clase.</p>') +
        '<p>En DTD se hacía con ' + k('<!DOCTYPE factura SYSTEM "factura.dtd">') + '. En XSD, con esos dos atributos.</p>' +

        '<h2>4. Espacios de nombres, lo justo</h2>' +
        '<p>Un espacio de nombres junta un prefijo con un identificador (URI) para que dos elementos con el mismo nombre no se confundan.</p>' +
        X('<datos xmlns:tienda="urn:ejemplo:tienda"\n       xmlns:biblioteca="urn:ejemplo:biblioteca">\n  <tienda:codigo>PROD001</tienda:codigo>\n  <biblioteca:codigo>LIB001</biblioteca:codigo>\n</datos>', 'Dos «codigo» distintos') +
        '<ul><li>' + k('xmlns') + ' declara un espacio de nombres. Lo que va detrás de los dos puntos es el prefijo.</li>' +
        '<li>El prefijo es solo un alias. Lo que identifica de verdad es la URI.</li>' +
        '<li>La URI puede ser una URL (' + k('http://www.w3.org/2001/XMLSchema') + ') o una URN (' + k('urn:ejemplo:biblioteca') + '). No hace falta Internet ni que exista esa página.</li>' +
        '<li>Si el esquema define su propio espacio de nombres, usa ' + k('targetNamespace') + ' y ' + k('elementFormDefault="qualified"') + '.</li></ul>' +

        '<h2>5. Declaraciones globales y locales</h2>' +
        UI.tabla(['', 'Global', 'Local'], [
          ['¿Dónde se declara?', 'Directamente dentro de ' + k('xs:schema'), 'Dentro de un ' + k('xs:complexType')],
          ['¿Se puede reutilizar?', 'Sí, con ' + k('ref'), 'No'], ['¿Puede ser la raíz del XML?', 'Sí', 'No']
        ]) +
        X('<xs:element name="email" type="xs:string"/>\n\n<xs:element name="cliente">\n  <xs:complexType>\n    <xs:sequence>\n      <xs:element ref="email"/>\n    </xs:sequence>\n  </xs:complexType>\n</xs:element>', 'Reutilizar con ref') +
        '<p>Declaramos ' + k('email') + ' una vez y lo usamos donde haga falta con ' + k('ref="email"') + '. Así no se repite código.</p>' +

        '<h2>Compruébalo</h2><div id="b-quiz"></div>';

      UI.quiz(c.querySelector('#b-quiz'), { id: 'marcas-base', preguntas: [
        { p: '¿En qué orden se anidan las tres capas de un elemento con hijos?', ops: ['xs:complexType → xs:element → xs:sequence', 'xs:element → xs:complexType → xs:sequence', 'xs:sequence → xs:complexType → xs:element', 'xs:element → xs:sequence → xs:complexType'], ok: 1,
          exp: 'Primero el elemento, dentro el tipo complejo y dentro la secuencia con los hijos.' },
        { p: '¿Dónde se escribe ' + k('xsi:noNamespaceSchemaLocation') + '?', ops: ['En el xs:schema del XSD', 'En la primera línea, la de <?xml ?>', 'En el elemento raíz del XML', 'En cada elemento del XML'], ok: 2,
          exp: 'Va en el elemento raíz del XML, junto a xmlns:xsi.' },
        { p: '¿Dónde se declara un atributo dentro de un ' + k('xs:complexType') + '?', ops: ['Antes de xs:sequence', 'Dentro de xs:sequence', 'Después de cerrar xs:sequence', 'Fuera del xs:complexType'], ok: 2,
          exp: 'Los atributos van siempre al final del tipo complejo, después de cerrar el xs:sequence, xs:all o xs:choice.' }
      ] });
    }
  });

  /* ───────────────────── Estructura: orden y repeticiones ───────────────────── */
  var COMP = {
    sequence: { t: 'xs:sequence', frase: 'Todos, y en ese orden.', pista: '«en este orden»', ok: [1, 0, 0, 0] },
    all: { t: 'xs:all', frase: 'Todos, en el orden que quieras.', pista: '«en cualquier orden, sin repetirse»', ok: [1, 1, 0, 0] },
    choice: { t: 'xs:choice', frase: 'Uno solo, a elegir.', pista: '«uno de estos», «nunca a la vez»', ok: [0, 0, 1, 0] }
  };
  var PRUEBAS = ['<contacto>\n  <email>ana@ejemplo.es</email>\n  <telefono>600123456</telefono>\n</contacto>',
    '<contacto>\n  <telefono>600123456</telefono>\n  <email>ana@ejemplo.es</email>\n</contacto>',
    '<contacto>\n  <telefono>600123456</telefono>\n</contacto>', '<contacto>\n</contacto>'];

  App.pagina('marcas/estructura', {
    titulo: 'Estructura: orden y repeticiones',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">Aprender · 2 de 3</div><h1>Estructura: orden y repeticiones</h1>' +
        '<p class="entrada">Aquí se decide la forma del documento: qué va dentro de qué, en qué orden y cuántas veces. Es lo primero que hay que resolver en el examen.</p>' +

        '<h2>1. Elemento simple o complejo</h2>' +
        UI.tabla(['', 'Simple', 'Complejo'], [
          ['¿Qué tiene dentro?', 'Solo un valor: texto, número, fecha…', 'Otros elementos, atributos o las dos cosas'],
          ['¿Cómo se declara?', k('<xs:element name="precio" type="xs:decimal"/>'), k('xs:element') + ' con un ' + k('xs:complexType') + ' dentro, o con ' + k('type="TipoAlgo"')],
          ['Ejemplo', k('<precio>19.99</precio>'), k('<producto codigo="P001">…</producto>')]
        ]) +
        UI.aviso('tip', 'La pregunta que hay que hacerse', '<p>¿Tiene hijos o atributos? Entonces es complejo. ¿Solo un valor? Entonces es simple. Los atributos siempre son simples.</p>') +

        '<h2>2. Los tres compositores</h2><p>Dentro de un tipo complejo hay que decir cómo se organizan los hijos. Pulsa cada uno y mira qué XML acepta.</p>' +
        '<div class="botones" id="e-comp"></div><div id="e-comp-res"></div>' +
        UI.tabla(['Compositor', 'Significa', 'El enunciado dice…'], Object.keys(COMP).map(function (id) { return [k(COMP[id].t), COMP[id].frase, COMP[id].pista]; })) +
        UI.aviso('ojo', 'Dos límites de xs:all', '<p>Dentro de ' + k('xs:all') + ' cada elemento aparece como máximo una vez (no vale ' + k('maxOccurs="unbounded"') + '), y no se puede meter un ' + k('xs:all') + ' dentro de un ' + k('xs:sequence') + '. Sí puede haber opcionales con ' + k('minOccurs="0"') + '.</p>') +
        '<p>Se pueden combinar. Esto significa «nombre, después dni y después un teléfono o un email»:</p>' +
        X('<xs:sequence>\n  <xs:element name="nombre" type="xs:string"/>\n  <xs:element name="dni" type="xs:string"/>\n  <xs:choice>\n    <xs:element name="telefono" type="xs:string"/>\n    <xs:element name="email" type="xs:string"/>\n  </xs:choice>\n</xs:sequence>', 'Un choice dentro de un sequence') +

        '<h2>3. Cuántas veces: minOccurs y maxOccurs</h2><p>Elige el mínimo y el máximo y mira qué significa.</p>' +
        '<div class="tarjeta"><div class="campos"><label class="campo">minOccurs<select id="e-min"><option>0</option><option selected>1</option><option>2</option></select></label>' +
        '<label class="campo">maxOccurs<select id="e-max"><option selected>1</option><option>3</option><option>8</option><option>unbounded</option></select></label></div><div id="e-card"></div></div>' +
        UI.tabla(['minOccurs', 'maxOccurs', 'Significa', 'El enunciado dice…'], [
          ['0', '1', 'Opcional', '«opcional», «podrá incluir»'], ['1', '1', 'Obligatorio, una vez', 'No dice nada: es lo normal'],
          ['0', 'unbounded', 'Opcional y repetible', '«cero o más», «ninguno o varios»'], ['1', 'unbounded', 'Obligatorio y repetible', '«uno o varios»'],
          ['2', '8', 'Un rango concreto', '«entre 2 y 8»']
        ]) +
        UI.aviso('tip', 'Si no pones nada, vale 1', '<p>Los dos valen 1 por defecto. Por eso «uno o varios» es solo ' + k('maxOccurs="unbounded"') + ' y «opcional» es solo ' + k('minOccurs="0"') + '.</p>') +

        '<h2>4. Atributos</h2>' +
        X('<xs:complexType name="Producto">\n  <xs:sequence>\n    <xs:element name="nombre" type="xs:string"/>\n    <xs:element name="precio" type="xs:decimal"/>\n  </xs:sequence>\n  <xs:attribute name="codigo" type="xs:string" use="required"/>\n  <xs:attribute name="stock" type="xs:integer"/>\n  <xs:attribute name="moneda" type="xs:string" default="EUR"/>\n</xs:complexType>', 'Atributos: siempre al final') +
        UI.tabla(['Se escribe', 'Significa'], [
          [k('use="required"'), 'El atributo es obligatorio.'], [k('use="optional"') + ' o nada', 'Es opcional. Es lo que vale si no pones ' + k('use') + '.'],
          [k('use="prohibited"'), 'No puede aparecer.'], [k('default="EUR"'), 'Si no se escribe el atributo, vale eso. Solo tiene sentido en atributos opcionales.'],
          [k('fixed="EUR"'), 'Solo admite ese valor.']
        ]) +
        UI.aviso('mal', 'El error más repetido', '<p>Opcional no se escribe igual en los dos sitios. En un <b>elemento</b>: ' + k('minOccurs="0"') + '. En un <b>atributo</b>: no poner ' + k('use="required"') + '. Y no mezcles ' + k('default') + ' con ' + k('use="required"') + ': el esquema da error.</p>') +

        '<h2>5. Tipos complejos con nombre</h2><p>En vez de meter un tipo dentro de otro, podemos darle nombre y usarlo con ' + k('type') + '. El esquema queda plano y es más difícil perderse cerrando etiquetas.</p>' +
        X('<xs:complexType name="TipoPersona">\n  <xs:sequence>\n    <xs:element name="nombre" type="xs:string"/>\n    <xs:element name="edad" type="xs:integer"/>\n  </xs:sequence>\n</xs:complexType>\n\n<xs:element name="alumno" type="TipoPersona"/>\n<xs:element name="profesor" type="TipoPersona"/>', 'Definir una vez, usar varias') +
        UI.aviso('tip', 'Consejo para el examen', '<p>Con enunciados largos, usa tipos con nombre: ' + k('TipoVehiculo') + ', ' + k('TipoReserva') + ', ' + k('TipoCliente') + '… Cada bloque del enunciado es un tipo. Es lo que hacemos en el ejercicio tipo examen.</p>');

      var caja = c.querySelector('#e-comp'), res = c.querySelector('#e-comp-res');
      function comp(id) {
        var d = COMP[id];
        caja.innerHTML = Object.keys(COMP).map(function (x) { return '<button type="button" class="btn sec mini' + (x === id ? ' activo' : '') + '" data-id="' + x + '">' + COMP[x].t + '</button>'; }).join('');
        res.innerHTML = X('<xs:element name="contacto">\n  <xs:complexType>\n    <' + d.t + '>\n      <xs:element name="email" type="xs:string"/>\n      <xs:element name="telefono" type="xs:string"/>\n    </' + d.t + '>\n  </xs:complexType>\n</xs:element>', d.t + ' · ' + d.frase) +
          '<div class="dos">' + PRUEBAS.map(function (p, i) {
            return '<div class="tarjeta" style="margin:0"><span class="chip ' + (d.ok[i] ? 'ok">Válido' : 'mal">No válido') + '</span>' + X(p, 'XML') + '</div>';
          }).join('') + '</div>';
      }
      caja.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) comp(b.dataset.id); });
      comp('sequence');

      var min = c.querySelector('#e-min'), max = c.querySelector('#e-max'), card = c.querySelector('#e-card');
      function cardinalidad() {
        var a = +min.value, b = max.value === 'unbounded' ? Infinity : +max.value;
        if (a > b) { card.innerHTML = UI.aviso('mal', 'No puede ser', '<p>El mínimo no puede ser mayor que el máximo.</p>'); return; }
        var txt = a === 0 && b === 1 ? 'Opcional: puede no aparecer.' : a === 1 && b === 1 ? 'Obligatorio: aparece exactamente una vez.' :
          b === Infinity ? (a === 0 ? 'Opcional y repetible: cero o más veces.' : a === 1 ? 'Obligatorio y repetible: una o más veces.' : 'Como mínimo ' + a + ' veces, sin máximo.') :
          a === b ? 'Exactamente ' + a + ' veces.' : 'Entre ' + a + ' y ' + b + ' veces.';
        var attrs = (a !== 1 ? ' minOccurs="' + a + '"' : '') + (b !== 1 ? ' maxOccurs="' + max.value + '"' : '');
        card.innerHTML = '<p><b>' + txt + '</b></p>' + X('<xs:element name="producto" type="xs:string"' + attrs + '/>', 'Así se escribe') +
          '<div class="probador">' + [0, 1, 2, 3, 5, 9].map(function (n) { return '<span class="' + (n >= a && n <= b ? 'si' : 'no') + '">' + n + (n === 1 ? ' vez' : ' veces') + '</span>'; }).join('') + '</div>';
      }
      min.addEventListener('change', cardinalidad); max.addEventListener('change', cardinalidad);
      cardinalidad();
    }
  });

  /* ───────────────────────── Tipos y restricciones ───────────────────────── */
  var PATRONES = [
    ['Matrícula: 4 dígitos y 3 mayúsculas', '[0-9]{4}[A-Z]{3}', '1234KBC, 1234kbc, 123KBC, 1234 KBC'],
    ['DNI: 8 dígitos y una mayúscula', '[0-9]{8}[A-Z]', '12345678A, 1234A, 12345678a'],
    ['Teléfono: 9 dígitos', '[0-9]{9}', '654987321, 65498732, 654 987 321'],
    ['Referencia: 10 letras mayúsculas o dígitos', '[A-Z0-9]{10}', 'TR20270001, tr20270001, TR2027'],
    ['Email sencillo', '[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+\\.[a-zA-Z]{2,4}', 'laura@gmail.com, laura@gmail, laura.gmail.com, a@b.museum'],
    ['Precio con 2 decimales exactos', '[0-9]+\\.[0-9]{2}', '25.50, 25.5, 25, 25.555']
  ];

  App.pagina('marcas/tipos', {
    titulo: 'Tipos y restricciones',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">Aprender · 3 de 3</div><h1>Tipos y restricciones</h1>' +
        '<p class="entrada">La estructura dice dónde va cada dato. Los tipos dicen qué se puede escribir dentro. Casi todas las frases del examen del estilo «entre 2 y 9» o «uno de estos valores» se resuelven aquí.</p>' +

        '<h2>1. Tipos que ya vienen hechos</h2>' +
        UI.tabla(['Tipo', 'Qué admite', 'Ejemplo'], [
          [k('xs:string'), 'Texto', 'Hola mundo'], [k('xs:integer'), 'Entero, con o sin signo', '25'], [k('xs:positiveInteger'), 'Entero mayor que cero', '1, 2, 3…'],
          [k('xs:decimal'), 'Número con decimales (con punto)', '19.95'], [k('xs:boolean'), 'true o false', 'true'], [k('xs:date'), 'Fecha AAAA-MM-DD', '2027-01-15'],
          [k('xs:time'), 'Hora HH:MM:SS', '14:30:00'], [k('xs:dateTime'), 'Fecha y hora', '2026-11-16T14:30:00'], [k('xs:ID'), 'Identificador único en el documento', 'V001'], [k('xs:IDREF'), 'Referencia a un ID que existe', 'V001']
        ]) +

        '<h2>2. La receta para restringir</h2><p>Cuando el tipo de fábrica no basta, se hace uno propio. Siempre son las mismas tres capas:</p>' +
        X('<xs:simpleType name="TipoPlazas">\n  <xs:restriction base="xs:integer">\n    <xs:minInclusive value="2"/>\n    <xs:maxInclusive value="9"/>\n  </xs:restriction>\n</xs:simpleType>', 'Entero entre 2 y 9') +
        UI.pasos([
          { t: 'xs:simpleType', d: 'Creamos un tipo nuevo y le damos nombre.' },
          { t: 'xs:restriction base="…"', d: 'Partimos de un tipo que ya existe: ' + k('xs:string') + ' para textos, ' + k('xs:integer') + ' o ' + k('xs:decimal') + ' para números.' },
          { t: 'Las facetas', d: 'Una línea por cada límite. Todas llevan ' + k('value="…"') + '.' }
        ]) +
        '<p>Después se usa como cualquier otro tipo: ' + k('<xs:element name="plazas" type="TipoPlazas"/>') + '. Sin el prefijo ' + k('xs:') + ', porque el tipo es nuestro.</p>' +

        '<h2>3. Todas las facetas</h2>' +
        UI.tabla(['Faceta', 'Para qué', 'Base'], [
          [k('xs:minLength') + ' / ' + k('xs:maxLength'), 'Número mínimo y máximo de caracteres', 'string'], [k('xs:length'), 'Número exacto de caracteres', 'string'],
          [k('xs:minInclusive') + ' / ' + k('xs:maxInclusive'), 'Mínimo y máximo, incluidos (≥ y ≤)', 'números y fechas'], [k('xs:minExclusive') + ' / ' + k('xs:maxExclusive'), 'Mínimo y máximo, sin incluir (> y <)', 'números y fechas'],
          [k('xs:totalDigits'), 'Número máximo de dígitos en total', 'decimal'], [k('xs:fractionDigits'), 'Número máximo de decimales', 'decimal'],
          [k('xs:enumeration'), 'Lista cerrada de valores (una línea por valor)', 'cualquiera'], [k('xs:pattern'), 'Formato exacto con una expresión regular', 'cualquiera']
        ]) +
        UI.aviso('ojo', 'Inclusive o Exclusive', '<p>«Entre 2 y 9, ambos incluidos» → ' + k('minInclusive') + ' y ' + k('maxInclusive') + '. «Mayor que 20 y menor que 300» → ' + k('minExclusive') + ' y ' + k('maxExclusive') + ': ni el 20 ni el 300 valen. Lee bien el enunciado.</p>') +
        '<div class="dos"><div>' + X('<xs:simpleType name="TipoSeguro">\n  <xs:restriction base="xs:string">\n    <xs:enumeration value="Basico"/>\n    <xs:enumeration value="Ampliado"/>\n    <xs:enumeration value="TodoRiesgo"/>\n  </xs:restriction>\n</xs:simpleType>', 'Lista de valores') + '</div><div>' +
        X('<xs:simpleType name="TipoNombre">\n  <xs:restriction base="xs:string">\n    <xs:minLength value="3"/>\n    <xs:maxLength value="50"/>\n  </xs:restriction>\n</xs:simpleType>', 'Texto entre 3 y 50 caracteres') + '</div></div>' +
        UI.aviso('tip', 'Las mayúsculas cuentan', '<p>En ' + k('xs:enumeration') + ' el valor tiene que ser idéntico: «Basico» no es «basico» ni «Básico». Copia los valores tal cual vienen en el enunciado.</p>') +

        '<h2>4. Patrones</h2><p>Un patrón describe el formato carácter a carácter. Solo hacen falta estas piezas:</p>' +
        UI.tabla(['Pieza', 'Significa'], [
          [k('[0-9]') + ' o ' + k('\\d'), 'Un dígito'], [k('[A-Z]'), 'Una letra mayúscula'], [k('[a-z]'), 'Una letra minúscula'], [k('[A-Z0-9]'), 'Una mayúscula o un dígito'],
          [k('{4}'), 'Exactamente 4 veces lo de antes'], [k('{2,4}'), 'Entre 2 y 4 veces'], [k('+'), 'Una o más veces'], [k('*'), 'Cero o más veces'], [k('?'), 'Opcional'],
          [k('\\.'), 'Un punto de verdad (el punto solo significa «cualquier carácter»)'], [k('(a|b)'), 'a o b']
        ]) +
        '<p>Se leen de izquierda a derecha. ' + k('[0-9]{4}[A-Z]{3}') + ' es «4 dígitos y después 3 mayúsculas». En XSD el patrón tiene que encajar con el valor entero, no hace falta poner ' + k('^') + ' ni ' + k('$') + '.</p>' +
        '<div class="tarjeta"><h3>Probador de patrones</h3><div class="botones" id="t-pre"></div><div id="t-prob"></div></div>' +

        '<h2>5. Decimales: tres formas que no son lo mismo</h2>' +
        UI.tabla(['Valor', k('xs:decimal'), k('fractionDigits = 2'), k('pattern [0-9]+\\.[0-9]{2}')],
          [['25', 1, 1, 0], ['25.5', 1, 1, 0], ['25.50', 1, 1, 1], ['25.555', 1, 0, 0], ['-25.50', 1, 1, 0]].map(function (f) {
            return ['<span class="mono">' + f[0] + '</span>'].concat(f.slice(1).map(function (v) { return v ? '✅' : '❌'; }));
          })) +
        '<ul><li>' + k('xs:decimal') + ': cualquier número.</li><li>' + k('xs:fractionDigits') + ': <b>como máximo</b> esos decimales. Es lo que pide «con un máximo de dos cifras decimales».</li>' +
        '<li>' + k('xs:pattern') + ': <b>exactamente</b> ese formato. Es lo que pide «con exactamente 2 decimales».</li>' +
        '<li>' + k('xs:totalDigits value="5"') + ' con ' + k('fractionDigits value="2"') + ': 123.45 vale (5 dígitos); 1234.56 no (6).</li></ul>' +

        '<h2>6. Identificadores y referencias</h2>' +
        '<div class="dos"><div>' + X('<xs:attribute name="idVehiculo"\n              type="xs:ID" use="required"/>', 'xs:ID · identificador único') +
        '<ul><li>No se puede repetir en todo el documento.</li><li>No puede empezar por número: «V001» vale, «001» no.</li><li>No puede llevar espacios.</li></ul></div><div>' +
        X('<xs:attribute name="vehiculo"\n              type="xs:IDREF" use="required"/>', 'xs:IDREF · referencia') +
        '<ul><li>Su valor tiene que ser un ID que exista en el mismo documento.</li><li>Si apunta a uno que no existe, el XML no es válido.</li></ul></div></div>' +
        UI.aviso('tip', 'Cómo reconocerlo en el enunciado', '<p>«Identificador único en todo el documento» → ' + k('xs:ID') + '. «Debe referirse al identificador de un … existente» → ' + k('xs:IDREF') + '.</p>') +

        '<h2>7. Por si acaso: listas y uniones</h2>' +
        '<div class="dos"><div>' + X('<xs:simpleType name="ListaEnteros">\n  <xs:list itemType="xs:integer"/>\n</xs:simpleType>', 'xs:list') + '<p>Varios valores separados por espacios: ' + k('<numeros>10 20 30</numeros>') + '.</p></div><div>' +
        X('<xs:simpleType name="Identificador">\n  <xs:union memberTypes="xs:integer xs:string"/>\n</xs:simpleType>', 'xs:union') + '<p>El valor puede ser de varios tipos: ' + k('12345') + ' o ' + k('AB-678') + '.</p></div></div>';

      var prob = Marcas.probador(c.querySelector('#t-prob'), PATRONES[0][1], PATRONES[0][2]);
      var pre = c.querySelector('#t-pre');
      pre.innerHTML = PATRONES.map(function (p, i) { return '<button type="button" class="btn sec mini" data-i="' + i + '">' + p[0] + '</button>'; }).join('');
      pre.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) prob.poner(PATRONES[+b.dataset.i][1], PATRONES[+b.dataset.i][2]); });
    }
  });
})();
