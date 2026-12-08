/* Lenguaje de marcas: enunciados y soluciones (XSD y XML) de los ejercicios.
   Todo lo que hay aquí se comprueba con un validador real en pruebas/marcas.pruebas.js. */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else raiz.MarcasDatos = fabrica();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CAB = '<?xml version="1.0" encoding="UTF-8"?>\n';
  function asociar(raiz, archivo) {
    return '<' + raiz + ' xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\n' +
      new Array(raiz.length + 3).join(' ') + 'xsi:noNamespaceSchemaLocation="' + archivo + '">';
  }

  /* ───────────── Ejercicio tipo examen: XML Rent a Car ───────────── */
  /* El esquema se guarda por piezas. El asistente enseña una pieza en cada paso
     y el archivo completo es la suma de todas, en este orden. */
  var P = {};

  P.raiz = `<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">

  <!-- 1. Estructura general -->
  <xs:element name="empresaAlquiler">
    <xs:complexType>
      <xs:sequence>
        <xs:element name="vehiculos">
          <xs:complexType>
            <xs:sequence>
              <xs:element name="vehiculo" type="TipoVehiculo" maxOccurs="unbounded"/>
            </xs:sequence>
          </xs:complexType>
        </xs:element>
        <xs:element name="reservas">
          <xs:complexType>
            <xs:sequence>
              <xs:element name="reserva" type="TipoReserva" maxOccurs="unbounded"/>
            </xs:sequence>
          </xs:complexType>
        </xs:element>
      </xs:sequence>
    </xs:complexType>
  </xs:element>`;

  P.vehiculo = `  <!-- 2. Vehículos -->
  <xs:complexType name="TipoVehiculo">
    <xs:all>
      <xs:element name="marca" type="TipoMarca"/>
      <xs:element name="modelo" type="TipoModelo"/>
      <xs:element name="matricula" type="TipoMatricula"/>
      <xs:element name="tipo" type="TipoClase"/>
      <xs:element name="plazas" type="TipoPlazas"/>
      <xs:element name="combustible" type="TipoCombustible"/>
      <xs:element name="descripcion" type="xs:string" minOccurs="0"/>
    </xs:all>
    <xs:attribute name="idVehiculo" type="xs:ID" use="required"/>
  </xs:complexType>`;

  P.vehiculoTipos = `  <xs:simpleType name="TipoMarca">
    <xs:restriction base="xs:string">
      <xs:minLength value="2"/>
      <xs:maxLength value="30"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoModelo">
    <xs:restriction base="xs:string">
      <xs:minLength value="1"/>
      <xs:maxLength value="40"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoMatricula">
    <xs:restriction base="xs:string">
      <xs:pattern value="[0-9]{4}[A-Z]{3}"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoClase">
    <xs:restriction base="xs:string">
      <xs:enumeration value="Turismo"/>
      <xs:enumeration value="SUV"/>
      <xs:enumeration value="Deportivo"/>
      <xs:enumeration value="Furgoneta"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoPlazas">
    <xs:restriction base="xs:integer">
      <xs:minInclusive value="2"/>
      <xs:maxInclusive value="9"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoCombustible">
    <xs:restriction base="xs:string">
      <xs:enumeration value="Gasolina"/>
      <xs:enumeration value="Diesel"/>
      <xs:enumeration value="Hibrido"/>
      <xs:enumeration value="Electrico"/>
    </xs:restriction>
  </xs:simpleType>`;

  P.reserva = `  <!-- 3. Reservas -->
  <xs:complexType name="TipoReserva">
    <xs:sequence>
      <xs:element name="cliente" type="TipoCliente"/>
      <xs:element name="alquiler" type="TipoAlquiler"/>
      <xs:element name="pago" type="TipoPago"/>
      <xs:element name="observaciones" type="TipoObservaciones" minOccurs="0"/>
    </xs:sequence>
    <xs:attribute name="numeroReserva" type="TipoNumeroReserva" use="required"/>
    <xs:attribute name="vehiculo" type="xs:IDREF" use="required"/>
    <xs:attribute name="estado" type="TipoEstado" default="Pendiente"/>
  </xs:complexType>`;

  P.reservaTipos = `  <xs:simpleType name="TipoNumeroReserva">
    <xs:restriction base="xs:integer">
      <xs:minInclusive value="1000"/>
      <xs:maxInclusive value="9999"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoEstado">
    <xs:restriction base="xs:string">
      <xs:enumeration value="Pendiente"/>
      <xs:enumeration value="Confirmada"/>
      <xs:enumeration value="Cancelada"/>
    </xs:restriction>
  </xs:simpleType>

  <!-- 3.4 Observaciones -->
  <xs:simpleType name="TipoObservaciones">
    <xs:restriction base="xs:string">
      <xs:maxLength value="250"/>
    </xs:restriction>
  </xs:simpleType>`;

  P.cliente = `  <!-- 3.1 Datos del cliente -->
  <xs:complexType name="TipoCliente">
    <xs:sequence>
      <xs:element name="nombre" type="TipoNombre"/>
      <xs:element name="dni" type="TipoDni"/>
      <xs:choice>
        <xs:element name="telefono" type="TipoTelefono"/>
        <xs:element name="email" type="TipoEmail"/>
      </xs:choice>
    </xs:sequence>
  </xs:complexType>

  <xs:simpleType name="TipoNombre">
    <xs:restriction base="xs:string">
      <xs:minLength value="3"/>
      <xs:maxLength value="50"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoDni">
    <xs:restriction base="xs:string">
      <xs:pattern value="[0-9]{8}[A-Z]"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoTelefono">
    <xs:restriction base="xs:string">
      <xs:pattern value="[0-9]{9}"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoEmail">
    <xs:restriction base="xs:string">
      <xs:pattern value="[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+\\.[a-zA-Z]{2,4}"/>
    </xs:restriction>
  </xs:simpleType>`;

  P.alquiler = `  <!-- 3.2 Datos del alquiler -->
  <xs:complexType name="TipoAlquiler">
    <xs:sequence>
      <xs:element name="fechaRecogida" type="TipoFecha"/>
      <xs:element name="fechaDevolucion" type="TipoFecha"/>
      <xs:element name="precioPorDia" type="TipoPrecio"/>
      <xs:element name="kilometrosIncluidos" type="TipoKilometros"/>
      <xs:element name="seguro" type="TipoSeguro"/>
      <xs:element name="conductorAdicional" type="xs:boolean" minOccurs="0"/>
    </xs:sequence>
  </xs:complexType>

  <xs:simpleType name="TipoFecha">
    <xs:restriction base="xs:date">
      <xs:pattern value="[0-9]{4}-[0-9]{2}-[0-9]{2}"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoPrecio">
    <xs:restriction base="xs:decimal">
      <xs:minExclusive value="20"/>
      <xs:maxExclusive value="300"/>
      <xs:fractionDigits value="2"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoKilometros">
    <xs:restriction base="xs:integer">
      <xs:minInclusive value="100"/>
      <xs:maxInclusive value="1000"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoSeguro">
    <xs:restriction base="xs:string">
      <xs:enumeration value="Basico"/>
      <xs:enumeration value="Ampliado"/>
      <xs:enumeration value="TodoRiesgo"/>
    </xs:restriction>
  </xs:simpleType>`;

  P.pago = `  <!-- 3.3 Datos del pago -->
  <xs:complexType name="TipoPago">
    <xs:choice>
      <xs:element name="tarjeta" type="TipoTarjeta"/>
      <xs:element name="transferencia" type="TipoTransferencia"/>
      <xs:element name="efectivo" type="xs:boolean" fixed="true"/>
    </xs:choice>
  </xs:complexType>

  <xs:simpleType name="TipoTarjeta">
    <xs:restriction base="xs:string">
      <xs:pattern value="[0-9]{4}"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoTransferencia">
    <xs:restriction base="xs:string">
      <xs:pattern value="[A-Z0-9]{10}"/>
    </xs:restriction>
  </xs:simpleType>`;

  P.cierre = '</xs:schema>';

  var ORDEN = ['raiz', 'vehiculo', 'vehiculoTipos', 'reserva', 'reservaTipos', 'cliente', 'alquiler', 'pago', 'cierre'];

  var X = {};
  X.inicio = CAB + asociar('empresaAlquiler', 'rentacar.xsd');
  X.vehiculos = `  <vehiculos>
    <vehiculo idVehiculo="V001">
      <marca>Toyota</marca>
      <modelo>Corolla</modelo>
      <matricula>1234KBC</matricula>
      <tipo>Turismo</tipo>
      <plazas>5</plazas>
      <combustible>Hibrido</combustible>
      <descripcion>Cambio automático</descripcion>
    </vehiculo>
    <vehiculo idVehiculo="V002">
      <marca>Hyundai</marca>
      <modelo>Tucson</modelo>
      <matricula>5678LMN</matricula>
      <tipo>SUV</tipo>
      <plazas>5</plazas>
      <combustible>Gasolina</combustible>
    </vehiculo>
    <vehiculo idVehiculo="V003">
      <matricula>9012PQR</matricula>
      <marca>Ford</marca>
      <modelo>Transit</modelo>
      <plazas>9</plazas>
      <tipo>Furgoneta</tipo>
      <combustible>Diesel</combustible>
      <descripcion>Ideal para grupos</descripcion>
    </vehiculo>
  </vehiculos>`;
  X.reserva1 = `    <reserva numeroReserva="1001" vehiculo="V001" estado="Confirmada">
      <cliente>
        <nombre>Laura Fernández</nombre>
        <dni>12345678A</dni>
        <email>laurafernandez@gmail.com</email>
      </cliente>
      <alquiler>
        <fechaRecogida>2027-01-15</fechaRecogida>
        <fechaDevolucion>2027-01-20</fechaDevolucion>
        <precioPorDia>45.50</precioPorDia>
        <kilometrosIncluidos>500</kilometrosIncluidos>
        <seguro>TodoRiesgo</seguro>
        <conductorAdicional>true</conductorAdicional>
      </alquiler>
      <pago>
        <tarjeta>4589</tarjeta>
      </pago>
      <observaciones>Necesita una silla infantil.</observaciones>
    </reserva>`;
  X.reserva2 = `    <reserva numeroReserva="1002" vehiculo="V002" estado="Pendiente">
      <cliente>
        <nombre>Pedro García</nombre>
        <dni>87654321B</dni>
        <telefono>654987321</telefono>
      </cliente>
      <alquiler>
        <fechaRecogida>2027-02-05</fechaRecogida>
        <fechaDevolucion>2027-02-12</fechaDevolucion>
        <precioPorDia>89.95</precioPorDia>
        <kilometrosIncluidos>1000</kilometrosIncluidos>
        <seguro>Ampliado</seguro>
      </alquiler>
      <pago>
        <transferencia>TR20270001</transferencia>
      </pago>
    </reserva>`;
  X.reserva3 = `    <reserva numeroReserva="1003" vehiculo="V001">
      <cliente>
        <nombre>Lucía Gómez</nombre>
        <dni>45678912C</dni>
        <email>luciagomez89@hotmail.com</email>
      </cliente>
      <alquiler>
        <fechaRecogida>2027-03-01</fechaRecogida>
        <fechaDevolucion>2027-03-08</fechaDevolucion>
        <precioPorDia>50</precioPorDia>
        <kilometrosIncluidos>750</kilometrosIncluidos>
        <seguro>Basico</seguro>
        <conductorAdicional>false</conductorAdicional>
      </alquiler>
      <pago>
        <efectivo>true</efectivo>
      </pago>
    </reserva>`;

  var rentacar = {
    id: 'rentacar', archivo: 'rentacar', piezas: P, piezasXml: X,
    xsd: ORDEN.map(function (k) { return P[k]; }).join('\n\n') + '\n',
    xml: X.inicio + '\n' + X.vehiculos + '\n  <reservas>\n' + X.reserva1 + '\n' + X.reserva2 + '\n' + X.reserva3 + '\n  </reservas>\n</empresaAlquiler>\n',
    /* Fallos para provocar: [qué cambias, texto que se busca, texto nuevo, por qué falla] */
    errores: [
      ['Poner la matrícula en minúsculas', '<matricula>1234KBC</matricula>', '<matricula>1234kbc</matricula>', 'El patrón [A-Z]{3} solo admite mayúsculas.'],
      ['Reservar un vehículo que no existe', 'vehiculo="V002"', 'vehiculo="V009"', 'El xs:IDREF tiene que apuntar a un xs:ID que exista en el documento.'],
      ['Repetir un identificador', 'idVehiculo="V003"', 'idVehiculo="V001"', 'Un xs:ID no se puede repetir en todo el documento.'],
      ['Poner teléfono y email a la vez', '<telefono>654987321</telefono>', '<telefono>654987321</telefono>\n        <email>pedro@gmail.com</email>', 'xs:choice deja elegir uno solo.'],
      ['Inventar un estado', 'estado="Confirmada"', 'estado="Pagada"', 'El valor no está en la lista de xs:enumeration.'],
      ['Poner un precio de 20', '<precioPorDia>50</precioPorDia>', '<precioPorDia>20</precioPorDia>', 'Dice «mayor que 20»: minExclusive deja fuera el 20.'],
      ['Poner tres decimales', '<precioPorDia>45.50</precioPorDia>', '<precioPorDia>45.505</precioPorDia>', 'fractionDigits 2 admite como máximo dos decimales.'],
      ['Cambiar el orden en cliente', '<nombre>Pedro García</nombre>\n        <dni>87654321B</dni>', '<dni>87654321B</dni>\n        <nombre>Pedro García</nombre>', 'xs:sequence obliga a respetar el orden.'],
      ['Poner efectivo a false', '<efectivo>true</efectivo>', '<efectivo>false</efectivo>', 'El elemento tiene fixed="true": no admite otro valor.'],
      ['Quitar el seguro', '        <seguro>Ampliado</seguro>\n', '', 'Es obligatorio: no tiene minOccurs="0".'],
      ['Poner 10 plazas', '<plazas>9</plazas>', '<plazas>10</plazas>', 'maxInclusive 9: el 9 entra, el 10 no.'],
      ['Dos formas de pago', '<tarjeta>4589</tarjeta>', '<tarjeta>4589</tarjeta>\n        <efectivo>true</efectivo>', 'En pago hay un xs:choice: solo una forma de pago.']
    ]
  };

  /* ───────────── Ejemplo y ejercicios 1 a 3 ───────────── */
  var tienda = {
    id: 'tienda', archivo: 'tienda', titulo: 'Ejemplo · Tienda', nivel: 'Ejemplo de clase',
    enunciado: ['El elemento raíz se llama «tienda».', 'La tienda contiene uno o varios elementos «producto».', 'Cada «producto» debe incluir los elementos «nombre» y «precio».',
      '«nombre» debe ser de tipo texto.', '«precio» debe ser de tipo decimal.', 'Cada «producto» debe tener un atributo «codigo» obligatorio.', 'El atributo «codigo» debe ser de tipo texto.'],
    claves: ['«Uno o varios» → <code>maxOccurs="unbounded"</code>.', 'Texto → <code>xs:string</code>. Decimal → <code>xs:decimal</code>.', 'Los atributos van después de cerrar <code>xs:sequence</code>.', 'Obligatorio → <code>use="required"</code>.'],
    xsd: `<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">

  <xs:element name="tienda">
    <xs:complexType>
      <xs:sequence>
        <xs:element name="producto" maxOccurs="unbounded">
          <xs:complexType>
            <xs:sequence>
              <xs:element name="nombre" type="xs:string"/>
              <xs:element name="precio" type="xs:decimal"/>
            </xs:sequence>
            <xs:attribute name="codigo" type="xs:string" use="required"/>
          </xs:complexType>
        </xs:element>
      </xs:sequence>
    </xs:complexType>
  </xs:element>

</xs:schema>
`,
    xml: CAB + asociar('tienda', 'tienda.xsd') + `
  <producto codigo="P001">
    <nombre>Teclado</nombre>
    <precio>19.99</precio>
  </producto>
  <producto codigo="P002">
    <nombre>Ratón</nombre>
    <precio>12.50</precio>
  </producto>
</tienda>
`
  };

  var biblioteca = {
    id: 'biblioteca', archivo: 'biblioteca', titulo: 'Ejercicio 1 · Biblioteca', nivel: 'Básico',
    enunciado: ['El elemento raíz se llama «biblioteca».', 'La biblioteca contiene uno o varios elementos «libro».', 'Cada «libro» debe incluir los elementos «titulo», «autor» y «precio».',
      '«titulo» debe ser de tipo texto.', '«autor» debe ser de tipo texto.', '«precio» debe ser de tipo decimal.', 'Cada «libro» debe tener un atributo «isbn» obligatorio.', 'El atributo «isbn» debe ser de tipo texto.'],
    claves: ['Es igual que el ejemplo de la tienda, con un elemento más.', 'Los tres elementos van dentro de <code>xs:sequence</code>, en el orden del enunciado.'],
    xsd: `<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">

  <xs:element name="biblioteca">
    <xs:complexType>
      <xs:sequence>
        <xs:element name="libro" maxOccurs="unbounded">
          <xs:complexType>
            <xs:sequence>
              <xs:element name="titulo" type="xs:string"/>
              <xs:element name="autor" type="xs:string"/>
              <xs:element name="precio" type="xs:decimal"/>
            </xs:sequence>
            <xs:attribute name="isbn" type="xs:string" use="required"/>
          </xs:complexType>
        </xs:element>
      </xs:sequence>
    </xs:complexType>
  </xs:element>

</xs:schema>
`,
    xml: CAB + asociar('biblioteca', 'biblioteca.xsd') + `
  <libro isbn="978-84-376-0494-7">
    <titulo>Cien años de soledad</titulo>
    <autor>Gabriel García Márquez</autor>
    <precio>12.95</precio>
  </libro>
  <libro isbn="978-84-206-5132-3">
    <titulo>El Quijote</titulo>
    <autor>Miguel de Cervantes</autor>
    <precio>18</precio>
  </libro>
</biblioteca>
`
  };

  var academia = {
    id: 'academia', archivo: 'academia', titulo: 'Ejercicio 2 · Academia', nivel: 'Medio',
    enunciado: ['El elemento raíz se llamará «academia» y contendrá uno o varios elementos «curso».',
      'De cada curso se guarda su «nombre», el número de «horas», el «precio» y la «modalidad». También podrá aparecer una «descripcion» opcional.',
      'El nombre será de tipo texto. El número de horas será de tipo entero positivo.', 'El precio será de tipo decimal positivo con exactamente 2 cifras decimales.',
      'La modalidad solo podrá tomar uno de estos valores: presencial, online o semipresencial.', 'Cada curso tendrá un atributo «codigo» obligatorio de tipo texto.', 'Además, podrá incluir un atributo «plazas» de tipo entero positivo, que será opcional.'],
    claves: ['Entero positivo → <code>xs:positiveInteger</code>.', '«Exactamente 2 decimales» no se hace con <code>fractionDigits</code> (eso es «como máximo»). Hace falta <code>xs:pattern</code>.',
      'Lista de valores → <code>xs:enumeration</code>.', 'Elemento opcional → <code>minOccurs="0"</code>. Atributo opcional → no se pone <code>use</code>.'],
    xsd: `<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">

  <xs:element name="academia">
    <xs:complexType>
      <xs:sequence>
        <xs:element name="curso" type="TipoCurso" maxOccurs="unbounded"/>
      </xs:sequence>
    </xs:complexType>
  </xs:element>

  <xs:complexType name="TipoCurso">
    <xs:sequence>
      <xs:element name="nombre" type="xs:string"/>
      <xs:element name="horas" type="xs:positiveInteger"/>
      <xs:element name="precio" type="TipoPrecio"/>
      <xs:element name="modalidad" type="TipoModalidad"/>
      <xs:element name="descripcion" type="xs:string" minOccurs="0"/>
    </xs:sequence>
    <xs:attribute name="codigo" type="xs:string" use="required"/>
    <xs:attribute name="plazas" type="xs:positiveInteger"/>
  </xs:complexType>

  <xs:simpleType name="TipoPrecio">
    <xs:restriction base="xs:decimal">
      <xs:minExclusive value="0"/>
      <xs:pattern value="[0-9]+\\.[0-9]{2}"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoModalidad">
    <xs:restriction base="xs:string">
      <xs:enumeration value="presencial"/>
      <xs:enumeration value="online"/>
      <xs:enumeration value="semipresencial"/>
    </xs:restriction>
  </xs:simpleType>

</xs:schema>
`,
    xml: CAB + asociar('academia', 'academia.xsd') + `
  <curso codigo="C01" plazas="20">
    <nombre>Introducción a XML</nombre>
    <horas>40</horas>
    <precio>199.00</precio>
    <modalidad>online</modalidad>
    <descripcion>Curso para empezar desde cero.</descripcion>
  </curso>
  <curso codigo="C02">
    <nombre>Redes locales</nombre>
    <horas>60</horas>
    <precio>250.50</precio>
    <modalidad>presencial</modalidad>
  </curso>
</academia>
`
  };

  var deportivo = {
    id: 'centroDeportivo', archivo: 'centroDeportivo', titulo: 'Ejercicio 3 · Centro deportivo', nivel: 'Avanzado',
    enunciado: ['La raíz es «centroDeportivo». Contendrá «datosCentro» y «actividades», en ese orden.', 'En «datosCentro» son obligatorios «nombre» y «ciudad», pero pueden aparecer en cualquier orden.',
      'El bloque «actividades» contendrá entre 2 y 8 actividades.', 'Cada actividad incluirá, en este orden: «titulo», «duracion», «modalidad», «precio» y «contacto».',
      'El título tendrá entre 5 y 60 caracteres. La duración será un entero entre 30 y 240 minutos. El precio, un decimal entre 0 y 500 euros, con un máximo de 2 cifras decimales.',
      'La modalidad solo admitirá presencial, online o mixta.', 'En «contacto» aparecerá exactamente uno de estos datos: «email» o «telefono» (9 dígitos).',
      'Cada actividad tendrá un atributo «codigo» obligatorio, de 4 a 8 caracteres, y podrá incluir el atributo «estado»: programada, completa o cancelada.',
      'Cada actividad podrá incluir una «descripcion» opcional de hasta 200 caracteres y un bloque «inscripciones» también opcional.',
      'Si existe, «inscripciones» contendrá entre 1 y 20 participantes. De cada «participante» se guardan «nombre» y «edad», esta última entre 16 y 80 años.'],
    claves: ['«En cualquier orden» → <code>xs:all</code>.', '«Entre 2 y 8» → <code>minOccurs="2" maxOccurs="8"</code>.', '«Exactamente uno de estos» → <code>xs:choice</code>.',
      '«Máximo de 2 decimales» → <code>xs:fractionDigits</code>.', 'Un bloque opcional es un elemento con <code>minOccurs="0"</code>, aunque dentro tenga hijos obligatorios.'],
    xsd: `<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">

  <xs:element name="centroDeportivo">
    <xs:complexType>
      <xs:sequence>
        <xs:element name="datosCentro">
          <xs:complexType>
            <xs:all>
              <xs:element name="nombre" type="xs:string"/>
              <xs:element name="ciudad" type="xs:string"/>
            </xs:all>
          </xs:complexType>
        </xs:element>
        <xs:element name="actividades">
          <xs:complexType>
            <xs:sequence>
              <xs:element name="actividad" type="TipoActividad" minOccurs="2" maxOccurs="8"/>
            </xs:sequence>
          </xs:complexType>
        </xs:element>
      </xs:sequence>
    </xs:complexType>
  </xs:element>

  <xs:complexType name="TipoActividad">
    <xs:sequence>
      <xs:element name="titulo" type="TipoTitulo"/>
      <xs:element name="duracion" type="TipoDuracion"/>
      <xs:element name="modalidad" type="TipoModalidad"/>
      <xs:element name="precio" type="TipoPrecio"/>
      <xs:element name="contacto" type="TipoContacto"/>
      <xs:element name="descripcion" type="TipoDescripcion" minOccurs="0"/>
      <xs:element name="inscripciones" type="TipoInscripciones" minOccurs="0"/>
    </xs:sequence>
    <xs:attribute name="codigo" type="TipoCodigo" use="required"/>
    <xs:attribute name="estado" type="TipoEstado"/>
  </xs:complexType>

  <xs:complexType name="TipoContacto">
    <xs:choice>
      <xs:element name="email" type="xs:string"/>
      <xs:element name="telefono" type="TipoTelefono"/>
    </xs:choice>
  </xs:complexType>

  <xs:complexType name="TipoInscripciones">
    <xs:sequence>
      <xs:element name="participante" maxOccurs="20">
        <xs:complexType>
          <xs:sequence>
            <xs:element name="nombre" type="xs:string"/>
            <xs:element name="edad" type="TipoEdad"/>
          </xs:sequence>
        </xs:complexType>
      </xs:element>
    </xs:sequence>
  </xs:complexType>

  <xs:simpleType name="TipoTitulo">
    <xs:restriction base="xs:string">
      <xs:minLength value="5"/>
      <xs:maxLength value="60"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoDuracion">
    <xs:restriction base="xs:integer">
      <xs:minInclusive value="30"/>
      <xs:maxInclusive value="240"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoModalidad">
    <xs:restriction base="xs:string">
      <xs:enumeration value="presencial"/>
      <xs:enumeration value="online"/>
      <xs:enumeration value="mixta"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoPrecio">
    <xs:restriction base="xs:decimal">
      <xs:minInclusive value="0"/>
      <xs:maxInclusive value="500"/>
      <xs:fractionDigits value="2"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoTelefono">
    <xs:restriction base="xs:string">
      <xs:pattern value="[0-9]{9}"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoDescripcion">
    <xs:restriction base="xs:string">
      <xs:maxLength value="200"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoEdad">
    <xs:restriction base="xs:integer">
      <xs:minInclusive value="16"/>
      <xs:maxInclusive value="80"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoCodigo">
    <xs:restriction base="xs:string">
      <xs:minLength value="4"/>
      <xs:maxLength value="8"/>
    </xs:restriction>
  </xs:simpleType>

  <xs:simpleType name="TipoEstado">
    <xs:restriction base="xs:string">
      <xs:enumeration value="programada"/>
      <xs:enumeration value="completa"/>
      <xs:enumeration value="cancelada"/>
    </xs:restriction>
  </xs:simpleType>

</xs:schema>
`,
    xml: CAB + asociar('centroDeportivo', 'centroDeportivo.xsd') + `
  <datosCentro>
    <ciudad>Madrid</ciudad>
    <nombre>Polideportivo Norte</nombre>
  </datosCentro>
  <actividades>
    <actividad codigo="YOGA01" estado="programada">
      <titulo>Yoga para principiantes</titulo>
      <duracion>60</duracion>
      <modalidad>presencial</modalidad>
      <precio>25.50</precio>
      <contacto>
        <email>yoga@polinorte.es</email>
      </contacto>
      <descripcion>Clases de iniciación en grupo reducido.</descripcion>
      <inscripciones>
        <participante>
          <nombre>Ana Pérez</nombre>
          <edad>34</edad>
        </participante>
        <participante>
          <nombre>Luis Martín</nombre>
          <edad>52</edad>
        </participante>
      </inscripciones>
    </actividad>
    <actividad codigo="SPIN02">
      <titulo>Spinning online</titulo>
      <duracion>45</duracion>
      <modalidad>online</modalidad>
      <precio>0</precio>
      <contacto>
        <telefono>912345678</telefono>
      </contacto>
    </actividad>
  </actividades>
</centroDeportivo>
`
  };

  return { rentacar: rentacar, ejercicios: [tienda, biblioteca, academia, deportivo] };
});
