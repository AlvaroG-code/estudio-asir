/* Ejercicio tipo examen (XML Rent a Car) resuelto paso a paso. */
(function () {
  'use strict';
  var X = UI.xml, R = MarcasDatos.rentacar, P = R.piezas, PX = R.piezasXml;
  function k(t) { return '<code>' + UI.esc(t) + '</code>'; }

  /* Frases del enunciado con lo que hay que escribir. Las comillas « » se marcan en amarillo. */
  function frases(lista) {
    return lista.map(function (f) {
      return '<div class="frase"><small>El enunciado dice</small>' + f[0].replace(/\*([^*]+)\*/g, '<mark>$1</mark>') + '<br><b>→</b> ' + f[1] + '</div>';
    }).join('');
  }

  function nodo(n) {
    var h = '<li><span class="nodo' + (n.atr ? ' atr' : '') + '"><b>' + (n.atr ? '@' : '') + n.n + '</b>' +
      (n.c ? '<span class="marca-comp">' + n.c + '</span>' : '') + (n.d ? '<small>' + n.d + '</small>' : '') + '</span>';
    if (n.h) h += '<ul>' + n.h.map(nodo).join('') + '</ul>';
    return h + '</li>';
  }
  var ARBOL = { n: 'empresaAlquiler', c: 'sequence', d: 'la raíz', h: [
    { n: 'vehiculos', c: 'sequence', h: [
      { n: 'vehiculo', c: 'all', d: 'uno o varios · en cualquier orden', h: [
        { n: 'idVehiculo', atr: 1, d: 'obligatorio · identificador único' },
        { n: 'marca', d: 'texto 2 a 30' }, { n: 'modelo', d: 'texto 1 a 40' }, { n: 'matricula', d: '4 dígitos + 3 mayúsculas' },
        { n: 'tipo', d: 'lista de 4 valores' }, { n: 'plazas', d: 'entero 2 a 9' }, { n: 'combustible', d: 'lista de 4 valores' }, { n: 'descripcion', d: 'opcional' }
      ] }
    ] },
    { n: 'reservas', c: 'sequence', h: [
      { n: 'reserva', c: 'sequence', d: 'una o varias · en este orden', h: [
        { n: 'numeroReserva', atr: 1, d: 'obligatorio · entero 1000 a 9999' }, { n: 'vehiculo', atr: 1, d: 'obligatorio · referencia a un vehículo' }, { n: 'estado', atr: 1, d: 'opcional · por defecto Pendiente' },
        { n: 'cliente', c: 'sequence', h: [{ n: 'nombre', d: 'texto 3 a 50' }, { n: 'dni', d: '8 dígitos + mayúscula' }, { n: 'telefono  o  email', c: 'choice', d: 'uno de los dos' }] },
        { n: 'alquiler', c: 'sequence', h: [{ n: 'fechaRecogida', d: 'fecha' }, { n: 'fechaDevolucion', d: 'fecha' }, { n: 'precioPorDia', d: 'decimal > 20 y < 300' },
          { n: 'kilometrosIncluidos', d: 'entero 100 a 1000' }, { n: 'seguro', d: 'lista de 3 valores' }, { n: 'conductorAdicional', d: 'booleano · opcional' }] },
        { n: 'pago', c: 'choice', d: 'solo una forma', h: [{ n: 'tarjeta', d: '4 dígitos' }, { n: 'transferencia', d: '10 mayúsculas o dígitos' }, { n: 'efectivo', d: 'siempre true' }] },
        { n: 'observaciones', d: 'opcional · máximo 250' }
      ] }
    ] }
  ] };

  var ENUNCIADO =
    '<div class="tarjeta"><h3>1. Estructura general</h3><ul><li>El documento tendrá un elemento raíz llamado «empresaAlquiler».</li><li>Dentro de él aparecerán, en este orden, los elementos «vehiculos» y «reservas».</li>' +
    '<li>«vehiculos» contendrá uno o varios elementos «vehiculo».</li><li>«reservas» contendrá una o varias «reserva».</li></ul>' +
    '<h3>2. Vehículos</h3><ul><li>Cada «vehiculo» tendrá un atributo obligatorio «idVehiculo». Su valor será un identificador único en todo el documento XML.</li>' +
    '<li>Cada vehículo estará formado por los siguientes elementos, que podrán aparecer en cualquier orden, sin repetirse:<ul>' +
    '<li>«marca»: texto entre 2 y 30 caracteres.</li><li>«modelo»: texto entre 1 y 40 caracteres.</li><li>«matricula»: exactamente 4 dígitos seguidos de 3 letras mayúsculas, sin espacios.</li>' +
    '<li>«tipo»: uno de estos valores: Turismo, SUV, Deportivo o Furgoneta.</li><li>«plazas»: número entero entre 2 y 9, ambos incluidos.</li>' +
    '<li>«combustible»: Gasolina, Diesel, Hibrido o Electrico.</li><li>«descripcion»: texto libre, opcional.</li></ul></li><li>Todos los elementos son obligatorios excepto «descripcion».</li></ul>' +
    '<h3>3. Reservas</h3><ul><li>Cada «reserva» tendrá estos atributos:<ul><li>«numeroReserva»: obligatorio, número entero entre 1000 y 9999.</li>' +
    '<li>«vehiculo»: obligatorio, debe referirse al identificador de un vehículo existente en el documento.</li>' +
    '<li>«estado»: opcional, con los valores Pendiente, Confirmada o Cancelada. Valor por defecto: Pendiente.</li></ul></li>' +
    '<li>Cada «reserva» contendrá, en este orden: «cliente», «alquiler», «pago» y, opcionalmente, «observaciones».</li></ul>' +
    '<h3>3.1. Datos del cliente</h3><ul><li>El elemento «cliente» contendrá, en este orden: «nombre» (texto entre 3 y 50 caracteres), «dni» (exactamente 8 dígitos y una letra mayúscula) y un único dato de contacto, que podrá ser «telefono» (exactamente 9 dígitos) o «email» (correo con usuario, arroba, dominio, punto y extensión de 2 a 4 letras).</li>' +
    '<li>Es obligatorio indicar un dato de contacto, pero nunca podrán aparecer teléfono y email a la vez.</li></ul>' +
    '<h3>3.2. Datos del alquiler</h3><ul><li>El elemento «alquiler» contendrá, en este orden: «fechaRecogida» y «fechaDevolucion» (tipo fecha, formato AAAA-MM-DD, sin zona horaria), «precioPorDia» (decimal mayor que 20 y menor que 300, con un máximo de dos cifras decimales), «kilometrosIncluidos» (entero entre 100 y 1000, ambos incluidos), «seguro» (Basico, Ampliado o TodoRiesgo) y «conductorAdicional» (booleano, opcional).</li></ul>' +
    '<h3>3.3. Datos del pago</h3><ul><li>El elemento «pago» deberá contener exactamente una de estas formas de pago: «tarjeta» (últimos 4 dígitos de la tarjeta), «transferencia» (referencia de exactamente 10 caracteres alfanuméricos en mayúsculas) o «efectivo» (elemento booleano con valor siempre «true»).</li>' +
    '<li>No se podrá usar más de una forma de pago en la misma reserva.</li></ul>' +
    '<h3>3.4. Observaciones</h3><ul><li>Cada «reserva» podrá incluir un elemento «observaciones», de tipo texto, con una longitud máxima de 250 caracteres. Es opcional.</li></ul></div>';

  var DATOS =
    UI.tabla(['Dato', 'Vehículo 1', 'Vehículo 2', 'Vehículo 3'], [
      ['idVehiculo', 'V001', 'V002', 'V003'], ['marca', 'Toyota', 'Hyundai', 'Ford'], ['modelo', 'Corolla', 'Tucson', 'Transit'], ['matricula', '1234KBC', '5678LMN', '9012PQR'],
      ['tipo', 'Turismo', 'SUV', 'Furgoneta'], ['plazas', '5', '5', '9'], ['combustible', 'Hibrido', 'Gasolina', 'Diesel'], ['descripcion', 'Cambio automático', '—', 'Ideal para grupos']
    ]) +
    UI.tabla(['Dato', 'Reserva 1', 'Reserva 2', 'Reserva 3'], [
      ['numeroReserva', '1001', '1002', '1003'], ['vehiculo', 'V001', 'V002', 'V001'], ['estado', 'Confirmada', 'Pendiente', 'No incluir el atributo'],
      ['nombre', 'Laura Fernández', 'Pedro García', 'Lucía Gómez'], ['dni', '12345678A', '87654321B', '45678912C'],
      ['contacto', 'email: laurafernandez@gmail.com', 'telefono: 654987321', 'email: luciagomez89@hotmail.com'],
      ['fechaRecogida', '2027-01-15', '2027-02-05', '2027-03-01'], ['fechaDevolucion', '2027-01-20', '2027-02-12', '2027-03-08'], ['precioPorDia', '45.50', '89.95', '50'],
      ['kilometrosIncluidos', '500', '1000', '750'], ['seguro', 'TodoRiesgo', 'Ampliado', 'Basico'], ['conductorAdicional', 'true', '—', 'false'],
      ['pago', 'tarjeta: 4589', 'transferencia: TR20270001', 'efectivo: true'], ['observaciones', 'Necesita una silla infantil.', '—', '—']
    ]);

  var PASOS = [
    { t: 'Enunciado', titulo: 'El enunciado', html: function () {
      return '<p>La empresa XML Rent a Car necesita gestionar su flota de vehículos y las reservas de sus clientes con un documento XML, y un XSD que valide que todo cumple los requisitos. Hay que entregar dos archivos: ' + k('rentacar.xsd') + ' y ' + k('rentacar.xml') + '.</p>' +
        ENUNCIADO + '<details class="sol"><summary>Datos que deben aparecer en el XML</summary>' + DATOS +
        '<p>Los elementos y atributos opcionales que no tengan valor se omiten. En los vehículos, los elementos se pueden escribir en distinto orden si el esquema lo permite.</p></details>' +
        UI.aviso('tip', 'No empieces a escribir todavía', '<p>El enunciado asusta por lo largo, pero son cinco bloques parecidos: vehículo, reserva, cliente, alquiler y pago. Vamos bloque a bloque.</p>');
    } },
    { t: 'Árbol', titulo: 'Paso 1 · Dibuja el árbol', html: function () {
      return '<p>Lo primero es hacer en papel un dibujo de qué va dentro de qué. En morado, los elementos. En naranja y con @, los atributos. La etiqueta redonda dice cómo se organizan los hijos.</p>' +
        '<div class="tarjeta"><ul class="arbol">' + nodo(ARBOL) + '</ul></div>' +
        UI.aviso('tip', 'Para qué sirve', '<p>Cada elemento que tiene hijos será un ' + k('xs:complexType') + '. Cada hoja con límites será un ' + k('xs:simpleType') + '. Con el árbol delante ya sabes cuántas piezas hay que escribir.</p>');
    } },
    { t: 'Palabras clave', titulo: 'Paso 2 · Subraya las palabras clave', html: function () {
      return '<p>Cada expresión del enunciado se traduce siempre igual. Estas son todas las que salen en este ejercicio:</p>' +
        UI.tabla(['El enunciado dice', 'Se escribe', 'Dónde sale'], [
          ['en este orden', k('xs:sequence'), 'raíz, reserva, cliente, alquiler'], ['en cualquier orden, sin repetirse', k('xs:all'), 'vehiculo'],
          ['exactamente una de estas / nunca a la vez', k('xs:choice'), 'contacto del cliente, pago'], ['uno o varios', k('maxOccurs="unbounded"'), 'vehiculo, reserva'],
          ['opcional (elemento)', k('minOccurs="0"'), 'descripcion, conductorAdicional, observaciones'], ['obligatorio (atributo)', k('use="required"'), 'idVehiculo, numeroReserva, vehiculo'],
          ['opcional (atributo) con valor por defecto', k('default="…"') + ' y sin ' + k('use'), 'estado'], ['identificador único en todo el documento', k('type="xs:ID"'), 'idVehiculo'],
          ['debe referirse al identificador de…', k('type="xs:IDREF"'), 'atributo vehiculo'], ['texto entre N y M caracteres', k('xs:minLength') + ' y ' + k('xs:maxLength'), 'marca, modelo, nombre'],
          ['longitud máxima de N', k('xs:maxLength'), 'observaciones'], ['entero entre N y M, ambos incluidos', k('xs:minInclusive') + ' y ' + k('xs:maxInclusive'), 'plazas, kilómetros, numeroReserva'],
          ['mayor que N y menor que M', k('xs:minExclusive') + ' y ' + k('xs:maxExclusive'), 'precioPorDia'], ['máximo de dos cifras decimales', k('xs:fractionDigits'), 'precioPorDia'],
          ['uno de estos valores', k('xs:enumeration'), 'tipo, combustible, estado, seguro'], ['exactamente N dígitos, letras mayúsculas…', k('xs:pattern'), 'matrícula, dni, teléfono, email, tarjeta, transferencia'],
          ['valor siempre «true»', k('fixed="true"'), 'efectivo']
        ]);
    } },
    { t: 'Esqueleto', titulo: 'Paso 3 · El esqueleto y la estructura general', html: function () {
      return frases([
        ['El documento tendrá un elemento raíz llamado *«empresaAlquiler»*.', 'Un ' + k('xs:element') + ' directamente dentro de ' + k('xs:schema') + '.'],
        ['Aparecerán, *en este orden*, los elementos «vehiculos» y «reservas».', k('xs:sequence') + ' con los dos elementos.'],
        ['«vehiculos» contendrá *uno o varios* elementos «vehiculo».', k('maxOccurs="unbounded"') + '. El mínimo ya vale 1.']
      ]) + X(P.raiz, 'rentacar.xsd · principio') +
        '<p>Fíjate en ' + k('type="TipoVehiculo"') + ' y ' + k('type="TipoReserva"') + '. Todavía no existen: los escribimos en los pasos siguientes. Así este bloque queda corto y no hay que anidar todo.</p>' +
        UI.aviso('ojo', 'No cierres todavía el esquema', '<p>La etiqueta ' + k('</xs:schema>') + ' va al final del archivo. Todo lo que escribamos ahora va antes de ella.</p>');
    } },
    { t: 'Vehículos', titulo: 'Paso 4 · Los vehículos', html: function () {
      return frases([
        ['Los siguientes elementos podrán aparecer *en cualquier orden, sin repetirse*.', k('xs:all') + ' en vez de ' + k('xs:sequence') + '.'],
        ['Todos los elementos son obligatorios *excepto «descripcion»*.', 'Solo ' + k('descripcion') + ' lleva ' + k('minOccurs="0"') + '.'],
        ['Atributo obligatorio «idVehiculo». Su valor será un *identificador único en todo el documento*.', k('type="xs:ID"') + ' y ' + k('use="required"') + '. Va después de cerrar ' + k('xs:all') + '.']
      ]) + X(P.vehiculo, 'TipoVehiculo') +
        '<p>Ahora un tipo simple por cada elemento con límites:</p>' +
        frases([
          ['«marca»: *texto entre 2 y 30* caracteres.', 'Base ' + k('xs:string') + ' con ' + k('minLength') + ' y ' + k('maxLength') + '. Lo mismo para ' + k('modelo') + '.'],
          ['«matricula»: *exactamente 4 dígitos seguidos de 3 letras mayúsculas*, sin espacios.', k('xs:pattern') + ' con ' + k('[0-9]{4}[A-Z]{3}') + '.'],
          ['«tipo»: *uno de estos valores*: Turismo, SUV, Deportivo o Furgoneta.', 'Un ' + k('xs:enumeration') + ' por cada valor, escritos igual que en el enunciado.'],
          ['«plazas»: número *entero entre 2 y 9, ambos incluidos*.', 'Base ' + k('xs:integer') + ' con ' + k('minInclusive') + ' y ' + k('maxInclusive') + '.']
        ]) + X(P.vehiculoTipos, 'Tipos simples del vehículo') +
        UI.aviso('tip', 'Por qué TipoClase', '<p>El elemento se llama ' + k('tipo') + ' y un tipo llamado «TipoTipo» lía. El nombre de los tipos lo eliges tú: lo único que importa es que coincida con lo que pones en ' + k('type="…"') + '.</p>');
    } },
    { t: 'Reservas', titulo: 'Paso 5 · La reserva y sus atributos', html: function () {
      return frases([
        ['Cada «reserva» contendrá, *en este orden*: «cliente», «alquiler», «pago» y, *opcionalmente*, «observaciones».', k('xs:sequence') + ' y ' + k('minOccurs="0"') + ' en el último.'],
        ['«numeroReserva»: *obligatorio*, número entero *entre 1000 y 9999*.', k('use="required"') + ' y un tipo propio con ' + k('minInclusive') + ' y ' + k('maxInclusive') + '.'],
        ['«vehiculo»: obligatorio, *debe referirse al identificador de un vehículo existente*.', k('type="xs:IDREF"') + '. Es la pareja del ' + k('xs:ID') + ' del vehículo.'],
        ['«estado»: *opcional*, con los valores Pendiente, Confirmada o Cancelada. *Valor por defecto: Pendiente*.', 'Tipo con ' + k('xs:enumeration') + ', ' + k('default="Pendiente"') + ' y sin ' + k('use') + '.']
      ]) + X(P.reserva, 'TipoReserva') + X(P.reservaTipos, 'Tipos simples de la reserva') +
        UI.aviso('mal', 'Trampa', '<p>No pongas ' + k('use="required"') + ' junto con ' + k('default') + ': un atributo obligatorio no puede tener valor por defecto y el esquema da error.</p>');
    } },
    { t: 'Cliente', titulo: 'Paso 6 · Los datos del cliente', html: function () {
      return frases([
        ['*Un único dato de contacto*, que podrá ser «telefono» o «email». *Nunca podrán aparecer a la vez*.', 'Un ' + k('xs:choice') + ' dentro del ' + k('xs:sequence') + ', después de nombre y dni.'],
        ['«dni»: *exactamente 8 dígitos y una letra mayúscula*.', k('[0-9]{8}[A-Z]')],
        ['«telefono»: *exactamente 9 dígitos*.', k('[0-9]{9}') + '. Base ' + k('xs:string') + ', no entero: así no vale un número con menos cifras ni con signo.'],
        ['«email»: *usuario, arroba, dominio, punto y extensión de 2 a 4 letras*.', 'Se traduce trozo a trozo: ' + k('[a-zA-Z0-9._-]+') + ' ' + k('@') + ' ' + k('[a-zA-Z0-9-]+') + ' ' + k('\\.') + ' ' + k('[a-zA-Z]{2,4}')]
      ]) + X(P.cliente, 'TipoCliente y sus tipos simples') +
        '<div class="tarjeta"><h3>Prueba el patrón del email</h3><div id="x-prob"></div></div>';
    }, entrar: function (c) { Marcas.probador(c.querySelector('#x-prob'), '[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+\\.[a-zA-Z]{2,4}', 'laurafernandez@gmail.com, luciagomez89@hotmail.com, laura@gmail, laura.gmail.com'); } },
    { t: 'Alquiler', titulo: 'Paso 7 · Los datos del alquiler', html: function () {
      return frases([
        ['«fechaRecogida»: *tipo fecha, formato AAAA-MM-DD, sin zona horaria*.', k('xs:date') + ' ya obliga a ese formato. Como pide «sin zona horaria», lo restringimos además con un patrón.'],
        ['«precioPorDia»: decimal *mayor que 20 y menor que 300*, con un *máximo de dos cifras decimales*.', k('minExclusive') + ' y ' + k('maxExclusive') + ' (el 20 y el 300 no valen) y ' + k('fractionDigits') + '.'],
        ['«kilometrosIncluidos»: entero *entre 100 y 1000, ambos incluidos*.', k('minInclusive') + ' y ' + k('maxInclusive') + '.'],
        ['«conductorAdicional»: *booleano, opcional*.', k('type="xs:boolean"') + ' y ' + k('minOccurs="0"') + '.']
      ]) + X(P.alquiler, 'TipoAlquiler y sus tipos simples') +
        UI.aviso('tip', 'Si vas sin tiempo', '<p>Poner directamente ' + k('type="xs:date"') + ' en las dos fechas es casi lo mismo y es más corto. La única diferencia es que ' + k('xs:date') + ' a secas también aceptaría ' + k('2027-01-15+01:00') + '.</p>');
    } },
    { t: 'Pago', titulo: 'Paso 8 · El pago y el cierre', html: function () {
      return frases([
        ['«pago» deberá contener *exactamente una de estas formas de pago*.', 'El tipo entero es un ' + k('xs:choice') + ', sin ' + k('xs:sequence') + '.'],
        ['«tarjeta»: *últimos 4 dígitos*.', k('[0-9]{4}')],
        ['«transferencia»: *exactamente 10 caracteres alfanuméricos en mayúsculas*.', k('[A-Z0-9]{10}')],
        ['«efectivo»: elemento booleano con *valor siempre «true»*.', k('type="xs:boolean"') + ' y ' + k('fixed="true"') + '.']
      ]) + X(P.pago, 'TipoPago y sus tipos simples') + '<p>Y ya solo queda cerrar el esquema:</p>' + X(P.cierre, 'La última línea');
    } },
    { t: 'XSD completo', titulo: 'Paso 9 · El XSD completo', html: function () {
      return '<p>Todas las piezas juntas. Guárdalo como ' + k('rentacar.xsd') + '.</p>' + X(R.xsd, 'rentacar.xsd') +
        UI.tabla(['Qué hay', 'Cuántos'], [['Tipos complejos (bloques con hijos)', '5: vehículo, reserva, cliente, alquiler y pago'], ['Tipos simples (restricciones)', '19'], ['Tipos de fábrica usados tal cual', 'xs:string, xs:boolean, xs:ID y xs:IDREF']]);
    } },
    { t: 'XML', titulo: 'Paso 10 · El XML con los datos', html: function () {
      return '<p>Ahora se copian los datos del enunciado respetando el esquema. Empieza por la cabecera y el enlace al XSD:</p>' + X(PX.inicio, 'rentacar.xml · principio') +
        '<h3>Los vehículos</h3>' + X(PX.vehiculos, 'vehiculos') +
        '<ul><li>El vehículo 2 no tiene descripción: el elemento <b>no se escribe</b>. No vale dejarlo vacío.</li><li>En el vehículo 3 los elementos van en otro orden a propósito: con ' + k('xs:all') + ' es válido.</li></ul>' +
        '<h3>Las reservas</h3>' + X('  <reservas>\n' + PX.reserva1 + '\n' + PX.reserva2 + '\n' + PX.reserva3 + '\n  </reservas>\n</empresaAlquiler>', 'reservas') +
        '<ul><li>Reserva 1: email, tarjeta y observaciones.</li><li>Reserva 2: teléfono, transferencia, sin conductor adicional ni observaciones.</li>' +
        '<li>Reserva 3: sin el atributo ' + k('estado') + ' (valdrá Pendiente por defecto) y pago en efectivo.</li>' +
        '<li>Los decimales van con punto: ' + k('45.50') + ', no ' + k('45,50') + '.</li></ul>' +
        '<details class="sol"><summary>Ver el XML completo para copiar</summary>' + X(R.xml, 'rentacar.xml') + '</details>';
    } },
    { t: 'Validar', titulo: 'Paso 11 · Validar y romperlo a propósito', html: function () {
      return '<p>Guarda los dos archivos en la misma carpeta y valida el XML con la herramienta que uséis en clase. Tiene que salir sin errores.</p>' +
        UI.aviso('ok', 'Comprobado', '<p>Este XSD y este XML están pasados por un validador de XML Schema: el XML es válido y cada uno de los fallos de abajo da error.</p>') +
        '<h3>Rómpelo a propósito</h3><p>La mejor forma de entender una regla es saltársela. Haz estos cambios en el XML, de uno en uno, y mira qué dice el validador:</p>' +
        UI.tabla(['Cambio', 'Por qué deja de ser válido'], R.errores.map(function (e) { return [e[0], e[3]]; })) +
        '<h3>Antes de entregar</h3><div class="tarjeta">' + UI.casillas([
          'El XSD empieza por <code>xs:schema</code> con su <code>xmlns:xs</code> y está cerrado al final', 'Cada <code>type="…"</code> tiene su tipo escrito con el mismo nombre, letra por letra',
          'Los atributos van después de cerrar <code>xs:sequence</code>, <code>xs:all</code> o <code>xs:choice</code>', 'Los opcionales llevan <code>minOccurs="0"</code> (elementos) o no llevan <code>use</code> (atributos)',
          'Los valores de <code>xs:enumeration</code> están escritos igual que en el enunciado', 'He revisado Inclusive y Exclusive en cada rango',
          'El XML enlaza el XSD con <code>xmlns:xsi</code> y <code>xsi:noNamespaceSchemaLocation</code>', 'Están todos los datos del enunciado y los opcionales sin valor están omitidos', 'El XML valida sin errores'
        ].map(function (t, i) { return { id: 'entrega:marcas:' + i, html: t }; })) + '</div>';
    } }
  ];

  App.pagina('marcas/examen', {
    titulo: 'Ejercicio tipo examen',
    render: function (c) {
      var actual = Math.min(PASOS.length - 1, Almacen.get('examen-marcas:paso', 0));
      c.innerHTML = '<div class="ceja">Examen</div><h1>Ejercicio tipo examen: XML Rent a Car</h1>' +
        '<p class="entrada">Vamos a resolver entero el ejercicio 4 del tema, que es del estilo del examen. Abre tu editor y escribe cada pieza conforme avanzamos.</p>' +
        '<div class="asistente-nav" id="x-nav"></div><div id="x-paso"></div>' +
        '<div class="botones"><button type="button" class="btn sec" id="x-ant">← Paso anterior</button><button type="button" class="btn" id="x-sig">Paso siguiente →</button></div>';
      var nav = c.querySelector('#x-nav'), paso = c.querySelector('#x-paso');
      function ir(i, subir) {
        actual = Math.max(0, Math.min(PASOS.length - 1, i));
        Almacen.set('examen-marcas:paso', actual);
        nav.innerHTML = PASOS.map(function (p, n) { return '<button type="button" data-n="' + n + '" class="' + (n === actual ? 'activo' : n < actual ? 'visto' : '') + '">' + p.t + '</button>'; }).join('');
        paso.innerHTML = '<h2>' + PASOS[actual].titulo + '</h2>' + PASOS[actual].html();
        if (PASOS[actual].entrar) PASOS[actual].entrar(c);
        c.querySelector('#x-ant').disabled = actual === 0;
        c.querySelector('#x-sig').disabled = actual === PASOS.length - 1;
        if (subir) window.scrollTo(0, nav.getBoundingClientRect().top + window.scrollY - 70);
      }
      nav.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ir(+b.dataset.n, true); });
      c.querySelector('#x-ant').addEventListener('click', function () { ir(actual - 1, true); });
      c.querySelector('#x-sig').addEventListener('click', function () { ir(actual + 1, true); });
      ir(actual);
    }
  });
})();
