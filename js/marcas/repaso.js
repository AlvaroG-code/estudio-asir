/* Chuleta de XSD con buscador, test y tarjetas de memoria. */
(function () {
  'use strict';
  var X = UI.xml;
  function k(t) { return '<code>' + UI.esc(t) + '</code>'; }

  /* [grupo, lo que dice el enunciado, lo que se escribe, nota] */
  var CHULETA = [
    ['Estructura', 'elemento raíz llamado «x»', '<xs:element name="x">  (dentro de xs:schema)', 'Solo los elementos globales pueden ser la raíz.'],
    ['Estructura', 'contendrá, en este orden', '<xs:sequence>', ''],
    ['Estructura', 'en cualquier orden, sin repetirse', '<xs:all>', 'Cada hijo aparece como máximo una vez.'],
    ['Estructura', 'uno de estos / exactamente uno / nunca a la vez', '<xs:choice>', 'Puede ir dentro de un xs:sequence.'],
    ['Estructura', 'tiene hijos o atributos', '<xs:complexType>', 'Con nombre: se usa con type="TipoX".'],
    ['Repeticiones', 'opcional (elemento)', 'minOccurs="0"', ''],
    ['Repeticiones', 'uno o varios', 'maxOccurs="unbounded"', 'minOccurs ya vale 1.'],
    ['Repeticiones', 'cero o más', 'minOccurs="0" maxOccurs="unbounded"', ''],
    ['Repeticiones', 'entre 2 y 8', 'minOccurs="2" maxOccurs="8"', ''],
    ['Atributos', 'atributo obligatorio', '<xs:attribute name="x" type="…" use="required"/>', 'Después de cerrar xs:sequence.'],
    ['Atributos', 'atributo opcional', '<xs:attribute name="x" type="…"/>', 'Sin use: optional es el valor por defecto.'],
    ['Atributos', 'valor por defecto: Pendiente', 'default="Pendiente"', 'Nunca junto con use="required".'],
    ['Atributos', 'valor siempre «true»', 'fixed="true"', 'Vale en atributos y en elementos.'],
    ['Atributos', 'identificador único en todo el documento', 'type="xs:ID"', 'No empieza por número ni lleva espacios.'],
    ['Atributos', 'debe referirse al identificador de un … existente', 'type="xs:IDREF"', ''],
    ['Tipos', 'texto', 'xs:string', ''],
    ['Tipos', 'número entero', 'xs:integer', 'Entero positivo: xs:positiveInteger.'],
    ['Tipos', 'número decimal', 'xs:decimal', 'Los decimales van con punto.'],
    ['Tipos', 'booleano', 'xs:boolean', 'true o false.'],
    ['Tipos', 'fecha AAAA-MM-DD', 'xs:date', 'Hora: xs:time. Fecha y hora: xs:dateTime.'],
    ['Restricciones', 'texto entre 3 y 50 caracteres', '<xs:minLength value="3"/> <xs:maxLength value="50"/>', 'Base xs:string.'],
    ['Restricciones', 'longitud máxima de 250', '<xs:maxLength value="250"/>', ''],
    ['Restricciones', 'exactamente 6 caracteres', '<xs:length value="6"/>', ''],
    ['Restricciones', 'entre 2 y 9, ambos incluidos', '<xs:minInclusive value="2"/> <xs:maxInclusive value="9"/>', 'Base xs:integer o xs:decimal.'],
    ['Restricciones', 'mayor que 20 y menor que 300', '<xs:minExclusive value="20"/> <xs:maxExclusive value="300"/>', 'El 20 y el 300 no valen.'],
    ['Restricciones', 'máximo de dos cifras decimales', '<xs:fractionDigits value="2"/>', 'Valen 50, 45.5 y 45.50.'],
    ['Restricciones', 'exactamente 2 decimales', '<xs:pattern value="[0-9]+\\.[0-9]{2}"/>', 'Solo vale 45.50.'],
    ['Restricciones', 'como máximo 5 dígitos en total', '<xs:totalDigits value="5"/>', ''],
    ['Restricciones', 'uno de estos valores: A, B o C', '<xs:enumeration value="A"/>  (una línea por valor)', 'Mayúsculas y acentos cuentan.'],
    ['Patrones', 'exactamente 4 dígitos y 3 letras mayúsculas', '[0-9]{4}[A-Z]{3}', ''],
    ['Patrones', '8 dígitos y una letra mayúscula (DNI)', '[0-9]{8}[A-Z]', ''],
    ['Patrones', 'exactamente 9 dígitos (teléfono)', '[0-9]{9}', ''],
    ['Patrones', '10 caracteres alfanuméricos en mayúsculas', '[A-Z0-9]{10}', ''],
    ['Patrones', 'correo: usuario, arroba, dominio, punto y extensión de 2 a 4 letras', '[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+\\.[a-zA-Z]{2,4}', '\\. es un punto de verdad.'],
    ['XML', 'enlazar el XML con su XSD', 'xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="archivo.xsd"', 'En el elemento raíz del XML.'],
    ['XML', 'un opcional que no tiene valor', 'No se escribe', 'No vale dejar la etiqueta vacía.']
  ];

  App.pagina('marcas/chuleta', {
    titulo: 'Chuleta de XSD',
    render: function (c) {
      c.innerHTML = '<div class="ceja">Repasar</div><h1>Chuleta de XSD</h1>' +
        '<p class="entrada">Lo que dice el enunciado a la izquierda, lo que se escribe a la derecha. Si te sabes esta tabla, el examen es ir frase por frase.</p>' +
        '<div class="campos"><label class="campo">Buscar<input type="text" id="ch-q" placeholder="opcional, orden, decimales, patrón…" style="width:20rem"></label></div><div id="ch-lista"></div>' +
        '<h2>Las dos plantillas</h2><div class="dos"><div>' +
        X('<xs:complexType name="TipoX">\n  <xs:sequence>\n    <xs:element name="a" type="xs:string"/>\n    <xs:element name="b" type="TipoB" minOccurs="0"/>\n  </xs:sequence>\n  <xs:attribute name="id" type="xs:ID" use="required"/>\n</xs:complexType>', 'Un bloque con hijos') + '</div><div>' +
        X('<xs:simpleType name="TipoB">\n  <xs:restriction base="xs:string">\n    <xs:minLength value="2"/>\n    <xs:maxLength value="30"/>\n  </xs:restriction>\n</xs:simpleType>', 'Un dato con límites') + '</div></div>' +
        '<h2>El esqueleto del archivo</h2>' +
        X('<?xml version="1.0" encoding="UTF-8"?>\n<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">\n\n  <xs:element name="raiz">\n    <xs:complexType>\n      <xs:sequence>\n        …\n      </xs:sequence>\n    </xs:complexType>\n  </xs:element>\n\n  <!-- aquí los tipos con nombre -->\n\n</xs:schema>', 'archivo.xsd') +
        '<h2>Los 8 fallos que más puntos quitan</h2><ol>' +
        '<li>Poner el atributo antes o dentro de ' + k('xs:sequence') + '. Va después.</li><li>Usar ' + k('use') + ' en un elemento o ' + k('minOccurs') + ' en un atributo.</li>' +
        '<li>Escribir ' + k('type="TipoPrecio"') + ' y definir «TipoPrecios». Tienen que coincidir.</li><li>Poner ' + k('xs:') + ' delante de un tipo propio, o no ponerlo delante de uno de fábrica.</li>' +
        '<li>Confundir Inclusive con Exclusive.</li><li>Usar ' + k('xs:sequence') + ' cuando dice «en cualquier orden».</li>' +
        '<li>Olvidar ' + k('value') + ' en una faceta.</li><li>En el XML: escribir vacío un opcional sin valor, o poner coma en los decimales.</li></ol>';

      var q = c.querySelector('#ch-q'), lista = c.querySelector('#ch-lista');
      function pintar() {
        var t = q.value.trim().toLowerCase(), grupos = {}, orden = [];
        CHULETA.filter(function (f) { return !t || f.join(' ').toLowerCase().indexOf(t) >= 0; }).forEach(function (f) {
          if (!grupos[f[0]]) { grupos[f[0]] = []; orden.push(f[0]); }
          grupos[f[0]].push(['«' + f[1] + '»', '<code>' + UI.esc(f[2]) + '</code>', f[3]]);
        });
        lista.innerHTML = orden.map(function (g) { return '<h2>' + g + '</h2>' + UI.tabla(['El enunciado dice', 'Se escribe', 'Ojo'], grupos[g]); }).join('') || '<p class="suave">No hay nada con ese texto.</p>';
      }
      q.addEventListener('input', pintar);
      pintar();
    }
  });

  var TEST = { id: 'marcas-xsd', preguntas: [
    { p: 'El enunciado dice: «los elementos podrán aparecer en cualquier orden, sin repetirse». ¿Qué se usa?', ops: ['xs:sequence', 'xs:choice', 'xs:all', 'xs:any'], ok: 2,
      exp: 'xs:all: todos los hijos, en el orden que se quiera y cada uno como máximo una vez.' },
    { p: '«Es obligatorio un dato de contacto, pero nunca teléfono y email a la vez». ¿Qué se usa?', ops: ['xs:choice con los dos elementos', 'Los dos elementos con minOccurs="0"', 'xs:all con los dos elementos', 'xs:sequence con los dos elementos'], ok: 0,
      exp: 'xs:choice obliga a que aparezca exactamente uno. Con minOccurs="0" en los dos podrían aparecer ambos o ninguno.' },
    { p: '¿Cómo se hace opcional un <b>elemento</b>?', ops: ['use="optional"', 'minOccurs="0"', 'maxOccurs="0"', 'optional="true"'], ok: 1,
      exp: 'En elementos se usa minOccurs="0". El atributo use es solo para xs:attribute.' },
    { p: '«vehiculos contendrá uno o varios elementos vehiculo». ¿Qué lleva el elemento vehiculo?', ops: ['minOccurs="0" maxOccurs="unbounded"', 'maxOccurs="unbounded"', 'minOccurs="1" maxOccurs="1"', 'use="required"'], ok: 1,
      exp: 'minOccurs ya vale 1 por defecto, así que basta con maxOccurs="unbounded".' },
    { p: '«precioPorDia: decimal mayor que 20 y menor que 300». ¿Qué facetas van?', ops: ['minInclusive 20 y maxInclusive 300', 'minExclusive 20 y maxExclusive 300', 'minLength 20 y maxLength 300', 'totalDigits 20 y fractionDigits 300'], ok: 1,
      exp: '«Mayor que» y «menor que» dejan fuera los extremos: Exclusive. Con Inclusive valdrían el 20 y el 300.' },
    { p: '«Con un máximo de dos cifras decimales». ¿Qué se usa?', ops: ['xs:totalDigits value="2"', 'xs:pattern value="[0-9]{2}"', 'xs:fractionDigits value="2"', 'xs:maxLength value="2"'], ok: 2,
      exp: 'fractionDigits limita el número máximo de decimales. Con él valen 50, 45.5 y 45.50.' },
    { p: '¿Qué patrón corresponde a «exactamente 4 dígitos seguidos de 3 letras mayúsculas»?', ops: ['[0-9]{4}[A-Z]{3}', '[0-9]{3}[A-Z]{4}', '[0-9][A-Z]{7}', '[A-Z]{4}[0-9]{3}'], ok: 0,
      exp: 'Se lee de izquierda a derecha: [0-9] repetido 4 veces y después [A-Z] repetido 3 veces.' },
    { p: 'Un atributo «idVehiculo» cuyo valor es «un identificador único en todo el documento» es de tipo…', ops: ['xs:string', 'xs:IDREF', 'xs:integer', 'xs:ID'], ok: 3,
      exp: 'xs:ID garantiza que el valor no se repite en todo el documento. xs:IDREF es la referencia a ese valor.' },
    { p: 'Con ' + k('type="xs:ID"') + ', ¿cuál de estos valores NO es válido?', ops: ['V001', 'LIB001', '001', 'A1'], ok: 2,
      exp: 'Un ID no puede empezar por un número. Por eso se usan valores como V001 o P001.' },
    { p: '«estado: opcional, valor por defecto Pendiente». ¿Cómo se declara?', ops: ['use="required" default="Pendiente"', 'default="Pendiente", sin use', 'fixed="Pendiente"', 'minOccurs="0" default="Pendiente"'], ok: 1,
      exp: 'default y use="required" no se pueden juntar. fixed obligaría a que siempre valiese Pendiente. minOccurs no existe en atributos.' },
    { p: '¿Dónde se declaran los atributos dentro de un ' + k('xs:complexType') + '?', ops: ['Antes de xs:sequence', 'Dentro de xs:sequence', 'Después de cerrar xs:sequence', 'Da igual'], ok: 2,
      exp: 'Siempre al final, después del compositor (sequence, all o choice).' },
    { p: '«Uno de estos valores: Basico, Ampliado o TodoRiesgo». ¿Qué se usa?', ops: ['xs:pattern', 'xs:enumeration, una línea por valor', 'xs:choice', 'xs:list'], ok: 1,
      exp: 'xs:enumeration dentro de un xs:restriction con base xs:string. xs:choice es para elegir entre elementos, no entre valores.' },
    { p: '¿Qué atributo de la raíz del XML indica dónde está el XSD cuando no hay espacio de nombres propio?', ops: ['xsi:schemaLocation', 'xmlns:xs', 'xsi:noNamespaceSchemaLocation', 'targetNamespace'], ok: 2,
      exp: 'xsi:noNamespaceSchemaLocation="archivo.xsd". schemaLocation se usa cuando el XML tiene su propio espacio de nombres.' },
    { p: '«efectivo: elemento booleano con valor siempre true». ¿Cómo se declara?', ops: ['type="xs:boolean" default="true"', 'type="xs:boolean" fixed="true"', 'type="xs:true"', 'type="xs:boolean" use="required"'], ok: 1,
      exp: 'fixed obliga a que el valor sea ese. default solo lo pone cuando falta.' },
    { p: 'El vehículo 2 no tiene descripción y el elemento es opcional. ¿Qué se escribe en el XML?', ops: ['&lt;descripcion&gt;&lt;/descripcion&gt;', '&lt;descripcion&gt;—&lt;/descripcion&gt;', '&lt;descripcion/&gt;', 'Nada: el elemento se omite'], ok: 3,
      exp: 'Los opcionales sin valor se omiten. Una etiqueta vacía es un elemento que existe y está vacío.' }
  ] };

  var TARJETAS = [
    ['¿Qué diferencia hay entre bien formado y válido?', 'Bien formado: cumple las reglas de XML. Válido: además cumple su esquema (DTD o XSD).'],
    ['¿Cuáles son las tres capas de un elemento con hijos?', 'xs:element → xs:complexType → xs:sequence (o all, o choice).'],
    ['¿Y las tres capas de una restricción?', 'xs:simpleType → xs:restriction base="…" → las facetas.'],
    ['xs:sequence, xs:all y xs:choice', 'En ese orden · en cualquier orden · solo uno.'],
    ['¿Cuánto valen minOccurs y maxOccurs si no se ponen?', '1 los dos: obligatorio y una sola vez.'],
    ['Opcional en un elemento y en un atributo', 'Elemento: minOccurs="0". Atributo: no poner use="required".'],
    ['¿Qué significa unbounded?', 'Sin límite: se puede repetir las veces que haga falta.'],
    ['Valores de use', 'required (obligatorio), optional (por defecto) y prohibited.'],
    ['default frente a fixed', 'default: valor que toma si falta. fixed: único valor permitido.'],
    ['minInclusive frente a minExclusive', 'Inclusive: el límite vale (≥). Exclusive: el límite no vale (>).'],
    ['fractionDigits frente a totalDigits', 'fractionDigits: máximo de decimales. totalDigits: máximo de dígitos en total.'],
    ['«Como máximo 2 decimales» frente a «exactamente 2»', 'Como máximo: fractionDigits. Exactamente: pattern [0-9]+\\.[0-9]{2}.'],
    ['¿Qué significa [A-Z]{3}?', 'Tres letras mayúsculas seguidas.'],
    ['¿Qué significa {2,4}?', 'Entre 2 y 4 veces lo anterior.'],
    ['Reglas de un xs:ID', 'Único en el documento, no empieza por número y no lleva espacios.'],
    ['¿Qué pasa si un xs:IDREF apunta a un ID que no existe?', 'El XML no es válido.'],
    ['¿Qué dos atributos enlazan el XML con el XSD?', 'xmlns:xsi y xsi:noNamespaceSchemaLocation, en el elemento raíz.'],
    ['¿Qué es xmlns:xs?', 'La declaración del espacio de nombres de XML Schema. xs es el prefijo.'],
    ['Declaración global y local', 'Global: dentro de xs:schema, reutilizable con ref y puede ser raíz. Local: dentro de un complexType.'],
    ['Tres ventajas de XSD sobre DTD', 'Tiene tipos de datos, permite restricciones y se escribe en XML.'],
    ['¿Para qué sirve un tipo complejo con nombre?', 'Para definir una estructura una vez y reutilizarla con type="TipoX".'],
    ['xs:list y xs:union', 'list: varios valores separados por espacios. union: el valor puede ser de varios tipos.']
  ].map(function (t) { return { a: t[0], b: t[1] }; });

  App.pagina('marcas/test', {
    titulo: 'Test y tarjetas',
    render: function (c, params) {
      c.innerHTML = '<div class="ceja">Repasar</div><h1>Test y tarjetas</h1><p class="entrada">Quince preguntas con las trampas del examen y las tarjetas de memoria con lo que hay que saberse.</p><div id="mt"></div>';
      UI.pestanas(c.querySelector('#mt'), [
        { id: 'test', titulo: 'Test de XSD', render: function (el) { el.innerHTML = '<div></div>'; UI.quiz(el.firstChild, TEST); } },
        { id: 'tarjetas', titulo: 'Tarjetas de memoria', render: function (el) { el.innerHTML = '<p>Piensa la respuesta y pulsa la tarjeta para girarla.</p><div></div>'; UI.tarjetas(el.lastChild, TARJETAS); } }
      ], params.t || 'test');
    }
  });
})();
