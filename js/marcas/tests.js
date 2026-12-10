/* Tests tipo examen por unidad: UD1 (lenguajes de marcas y XML) y UD2 (validación: DTD y XML Schema).
   15 preguntas cada uno, sacadas de los apuntes del profesor. */
(function () {
  'use strict';
  function k(t) { return '<code>' + UI.esc(t) + '</code>'; }

  var UD1 = { id: 'marcas-ud1', preguntas: [
    { p: '¿Qué es un lenguaje de marcas?', ops: ['Un lenguaje que define instrucciones que el ordenador ejecuta.', 'Un sistema para estructurar, describir y organizar información mediante marcas o etiquetas.', 'Un lenguaje para hacer consultas a bases de datos.', 'Un formato binario para guardar imágenes.'], ok: 1,
      exp: 'Las marcas indican qué representa cada parte del contenido: aportan significado a la información. No ejecutan nada.' },
    { p: '¿Cuál de estos es un lenguaje de <b>programación</b> y no de marcas?', ops: ['SVG', 'MathML', 'JavaScript', 'XML'], ok: 2,
      exp: 'HTML, XML, SVG y MathML describen y estructuran información. Java, Python y JavaScript definen instrucciones y comportamientos (if, bucles, operaciones).' },
    { p: '¿Cuál NO es una característica común de los lenguajes de marcas?', ops: ['Utilizan marcas o etiquetas.', 'Pueden representar relaciones jerárquicas.', 'Son legibles por personas y por máquinas.', 'Ejecutan condiciones y bucles.'], ok: 3,
      exp: 'Las cinco características: usan etiquetas, siguen reglas sintácticas, estructuran la información, representan jerarquías y son legibles por personas y máquinas. Las condiciones son cosa de los lenguajes de programación.' },
    { p: '¿Por qué XML es un lenguaje de <b>propósito general</b>?', ops: ['Porque solo sirve para páginas web.', 'Porque no impone qué información representar: quien diseña el documento crea sus propias etiquetas.', 'Porque lo entienden todos los navegadores igual que HTML.', 'Porque está pensado solo para fórmulas matemáticas.'], ok: 1,
      exp: 'XML no trae etiquetas predefinidas. Los de propósito específico (HTML, SVG, MathML, RSS) están pensados para un tipo concreto de información.' },
    { p: '¿Qué significan las siglas XML?', ops: ['eXtensible Markup Language', 'eXecutable Markup Language', 'eXternal Model Language', 'eXtended Multimedia Language'], ok: 0,
      exp: 'Se llama extensible porque no define qué etiquetas usar: nos deja crear las nuestras. Sirve para representar, almacenar y transportar información estructurada.' },
    { p: 'Dos aplicaciones hechas con tecnologías distintas se pasan datos en XML. ¿Qué ventaja se busca con un formato común?', ops: ['Cifrado', 'Compresión', 'Interoperabilidad', 'Velocidad de ejecución'], ok: 2,
      exp: 'Un formato común hace que sistemas distintos entiendan los mismos datos. Eso es la interoperabilidad.' },
    { p: '¿Qué ventaja tiene guardar la configuración de un programa en un archivo XML?', ops: ['Se puede modificar sin recompilar y separa la configuración del código.', 'El programa se ejecuta más rápido.', 'Nadie puede leer la configuración.', 'Ya no hace falta el código fuente.'], ok: 0,
      exp: 'Además es legible y fácil de procesar. Lo mismo pasa en Android, donde XML describe las interfaces, y en los .docx y .xlsx, que por dentro son XML comprimido.' },
    { p: '¿Para qué se usan RSS y Atom?', ops: ['Para dibujar gráficos vectoriales.', 'Para escribir fórmulas matemáticas.', 'Para la sindicación: distribuir automáticamente noticias, entradas de blog o podcasts.', 'Para definir interfaces de Android.'], ok: 2,
      exp: 'Permiten centralizar y automatizar la recepción de novedades de varias webs. SVG es para gráficos y MathML para fórmulas.' },
    { p: 'Sobre el prólogo de un documento XML, ¿qué es correcto?', ops: ['Es obligatorio y va al final del documento.', 'Es opcional, pero si existe debe ser la primera línea.', 'Puede ir en cualquier línea.', 'Solo puede contener comentarios.'], ok: 1,
      exp: 'La declaración ' + k('<?xml version="1.0" encoding="UTF-8"?>') + ' es opcional. Si se pone, va lo primero, sin nada antes.' },
    { p: 'En la declaración XML, ¿qué indica ' + k('standalone="yes"') + '?', ops: ['Que el documento está asociado a un DTD externo.', 'Que el documento es independiente: no depende de un DTD externo.', 'Que el documento no tiene elemento raíz.', 'Que la codificación es UTF-8.'], ok: 1,
      exp: 'standalone es opcional y admite yes (independiente) o no (asociado a un DTD de validación). La codificación la indica encoding.' },
    { p: '¿Cuál de estos nombres de atributo es válido según las reglas de XML?', ops: ['1precio', '-moneda', '_codigo', 'precio total'], ok: 2,
      exp: 'Los nombres empiezan por letra o guion bajo y pueden tener letras, números, guiones, guiones bajos y puntos. No empiezan por número ni por guion y no llevan espacios.' },
    { p: 'En ' + k('<curso><alumno><nombre/><edad/></alumno></curso>') + ', ¿qué relación tienen nombre y edad?', ops: ['nombre es padre de edad.', 'Son hermanos: tienen el mismo padre, alumno.', 'edad es hija de nombre.', 'Los dos son el elemento raíz.'], ok: 1,
      exp: 'curso es la raíz, alumno es hijo de curso, y nombre y edad son hijos de alumno, es decir, hermanos entre sí.' },
    { p: '¿Cómo se escribe el símbolo ' + k('<') + ' dentro del contenido de un elemento XML?', ops: ['&amp;lt;', '&amp;gt;', '&amp;amp;', '\\&lt;'], ok: 0,
      exp: 'Las cinco entidades predefinidas: &amp;lt; (&lt;), &amp;gt; (&gt;), &amp;amp; (&amp;), &amp;quot; (") y &amp;apos; (\'). El &lt; y el &amp; sin escapar rompen el documento.' },
    { p: '¿Cuál de estos XML NO está bien formado?', ops: [k('<a><b>texto</b></a>'), k('<a><b>texto</a></b>'), k('<a x="1"><b/></a>'), k('<a><!-- nota --><b>1</b></a>')], ok: 1,
      exp: 'Los elementos tienen que estar bien anidados: el último que se abre es el primero que se cierra. Aquí se cierra a antes que b.' },
    { p: '¿Para qué sirven los espacios de nombres (' + k('xmlns') + ')?', ops: ['Para enlazar el XML con su hoja de estilos.', 'Para evitar conflictos entre elementos que se llaman igual pero pertenecen a vocabularios distintos.', 'Para comentar partes del documento.', 'Para declarar la versión de XML.'], ok: 1,
      exp: 'Con ' + k('xmlns:lib="http://ejemplo.com/libros"') + ' el prefijo lib queda asociado a una URI. Lo que identifica el vocabulario es la URI; el prefijo es solo una abreviatura.' }
  ] };

  var UD2 = { id: 'marcas-ud2', preguntas: [
    { p: '¿Qué diferencia hay entre un XML bien formado y un XML válido?', ops: ['Ninguna, son lo mismo.', 'Bien formado cumple la sintaxis de XML; válido, además, cumple las reglas de un DTD o un XSD.', 'Válido cumple la sintaxis; bien formado cumple el DTD.', 'Un XML válido no necesita estar bien formado.'], ok: 1,
      exp: 'Todo XML válido está bien formado, pero un XML bien formado no tiene por qué ser válido. Para estar bien formado no hace falta DTD ni XSD.' },
    { p: '¿Qué tres componentes hacen falta para validar un XML?', ops: ['El XML, un navegador y una hoja CSS.', 'El XML, el DTD o XSD con las reglas y un validador.', 'El XML, un servidor web y una base de datos.', 'Solo el XML.'], ok: 1,
      exp: 'El documento tiene los datos, el DTD o XSD las reglas, y el validador (Eclipse, VS Code o uno online) comprueba y avisa de los errores.' },
    { p: '¿Qué significan las siglas DTD?', ops: ['Data Transfer Document', 'Document Type Definition', 'Definition of Tag Data', 'Document Tree Design'], ok: 1,
      exp: 'Definición de Tipo de Documento: dice qué elementos y atributos se permiten, cómo se organizan y qué relaciones hay entre ellos.' },
    { p: 'Dónde se escriben las reglas de un DTD <b>interno</b>:', ops: ['En un archivo .dtd aparte.', 'Dentro del propio XML, en la declaración ' + k('<!DOCTYPE raiz [ ... ]>'), 'En un archivo .xsd.', 'En el elemento raíz como atributo.'], ok: 1,
      exp: 'Interno: dentro del XML, entre corchetes. Externo: en un archivo aparte, enlazado con ' + k('<!DOCTYPE raiz SYSTEM "archivo.dtd">') + ', y lo pueden compartir muchos XML.' },
    { p: '¿Qué indica ' + k('<!ELEMENT nombre (#PCDATA)>') + '?', ops: ['Que nombre está vacío.', 'Que nombre contiene texto.', 'Que nombre puede contener cualquier cosa.', 'Que nombre es un atributo.'], ok: 1,
      exp: '#PCDATA es texto. EMPTY es un elemento vacío y ANY admite cualquier contenido.' },
    { p: 'En ' + k('<!ELEMENT contacto (telefono | email)>') + ', ¿qué significa la barra |?', ops: ['Que van los dos en ese orden.', 'Que se elige uno de los dos (alternativa).', 'Que los dos son opcionales.', 'Que se pueden repetir.'], ok: 1,
      exp: 'La coma (,) es secuencia: en ese orden. La barra (|) es alternativa: uno u otro.' },
    { p: 'En un DTD, ¿qué cardinalidad tiene ' + k('telefono+') + '?', ops: ['Cero o uno', 'Cero o más', 'Uno o más', 'Exactamente uno'], ok: 2,
      exp: 'Sin símbolo: exactamente uno. ? : cero o uno. * : cero o más. + : uno o más.' },
    { p: '«Un libro tiene uno o varios autores y puede tener o no un subtítulo». ¿Qué declaración es correcta?', ops: [k('<!ELEMENT libro (titulo, subtitulo*, autor?)>'), k('<!ELEMENT libro (titulo, subtitulo?, autor+)>'), k('<!ELEMENT libro (titulo | subtitulo | autor)>'), k('<!ELEMENT libro (titulo, subtitulo+, autor*)>')], ok: 1,
      exp: 'Opcional, como mucho una vez: ?. Uno o varios: +. La coma mantiene el orden.' },
    { p: '¿Qué declara ' + k('<!ATTLIST pedido id ID #REQUIRED>') + '?', ops: ['Un elemento id dentro de pedido.', 'Un atributo id en pedido, obligatorio y con valor único en el documento.', 'Un atributo opcional con valor por defecto.', 'Una entidad llamada pedido.'], ok: 1,
      exp: 'ATTLIST declara atributos: elemento, nombre, tipo y si es obligatorio. ID obliga a que el valor no se repita.' },
    { p: 'En ATTLIST, ¿qué significa ' + k('#IMPLIED') + '?', ops: ['Que el atributo es obligatorio.', 'Que el atributo es opcional.', 'Que tiene un valor fijo.', 'Que es una referencia a un ID.'], ok: 1,
      exp: '#REQUIRED: obligatorio. #IMPLIED: opcional. #FIXED "valor": siempre ese valor. También se puede dar un valor por defecto entre comillas.' },
    { p: '¿Cómo se declara en DTD un atributo «prioridad» que solo admite baja, media o alta?', ops: [k('<!ATTLIST incidencia prioridad CDATA #REQUIRED>'), k('<!ATTLIST incidencia prioridad (baja|media|alta) #REQUIRED>'), k('<!ELEMENT prioridad (baja, media, alta)>'), k('<!ENTITY prioridad "baja media alta">')], ok: 1,
      exp: 'Los valores permitidos van entre paréntesis separados por |. CDATA admitiría cualquier texto.' },
    { p: 'Con ' + k('<!ENTITY empresa "Talleres López S.L.">') + ', ¿cómo se usa en el XML?', ops: ['#empresa', '&amp;empresa;', '%empresa;', '{empresa}'], ok: 1,
      exp: 'Las entidades generales se usan con &amp;nombre;. Si cambia el dato, basta con cambiar la declaración. Las de parámetro (%nombre;) solo se usan dentro del DTD.' },
    { p: '¿Qué ventaja principal tiene XML Schema (XSD) frente a DTD?', ops: ['Es más corto de escribir.', 'Tiene tipos de datos y restricciones, y se escribe con sintaxis XML.', 'No necesita validador.', 'Solo funciona con HTML.'], ok: 1,
      exp: 'DTD solo controla la estructura (y casi todo es texto). XSD controla también tipos (fechas, decimales…) y valores, y es un documento XML.' },
    { p: '¿Cuál es el elemento raíz de un archivo .xsd?', ops: [k('<xs:element>'), k('<xs:complexType>'), k('<xs:schema>'), k('<!DOCTYPE>')], ok: 2,
      exp: 'Un XSD es un XML cuya raíz es ' + k('<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">') + '. xs es el prefijo del espacio de nombres de XML Schema.' },
    { p: 'En XSD, ¿qué diferencia hay entre un elemento simple y uno complejo?', ops: ['El simple tiene atributos y el complejo no.', 'El simple solo contiene texto; el complejo tiene hijos o atributos.', 'El complejo solo contiene números.', 'No hay diferencia.'], ok: 1,
      exp: 'Simple: solo un valor, sin hijos ni atributos (type="xs:string", xs:date…). Si tiene hijos o atributos, necesita xs:complexType.' }
  ] };

  /* Segunda tanda: 15 preguntas distintas de cada unidad. */
  var UD1B = { id: 'marcas-ud1b', preguntas: [
    { p: 'Un archivo tiene una sintaxis formal, símbolos y etiquetas. ¿Eso lo convierte en un lenguaje de programación?', ops: ['Sí, siempre.', 'No: tener código no significa programar. Si solo describe y estructura información, es de marcas.', 'Sí, si tiene más de 100 líneas.', 'Solo si usa etiquetas.'], ok: 1,
      exp: 'Lo que distingue a un lenguaje de programación es que define instrucciones y comportamientos (condiciones, bucles, operaciones). HTML y XML no hacen eso.' },
    { p: '¿Qué diferencia principal hay entre XML y HTML?', ops: ['HTML describe datos con etiquetas propias y XML usa etiquetas fijas.', 'XML permite crear tus propias etiquetas para describir datos; HTML usa etiquetas predefinidas para estructurar páginas web.', 'Son el mismo lenguaje con distinto nombre.', 'XML solo sirve para páginas web.'], ok: 1,
      exp: 'HTML le dice al navegador cómo está estructurada una página (h1, p, a, img…). XML organiza y describe datos con las etiquetas que tú decidas. Tienen finalidades distintas: ninguno es «mejor».' },
    { p: '¿De qué lenguajes proviene XML?', ops: ['De Java y C', 'De HTML y CSS', 'De GML y SGML', 'De JSON y YAML'], ok: 2,
      exp: 'XML viene de GML (Generalized Markup Language) y de SGML (Standard Generalized Markup Language).' },
    { p: '¿En qué año se lanzó XML?', ops: ['1985', '1998', '2005', '2012'], ok: 1,
      exp: 'Se lanzó en 1998. Es un formato abierto: se puede usar libremente y sin coste.' },
    { p: '¿En qué dos partes se estructura un documento XML?', ops: ['Cabecera y pie', 'Prólogo y cuerpo', 'Head y body', 'Declaración y estilo'], ok: 1,
      exp: 'El prólogo tiene información sobre el documento (la declaración XML) y el cuerpo, los elementos con los datos. Además puede haber comentarios.' },
    { p: '¿Qué tres atributos puede llevar la declaración ' + k('<?xml ... ?>') + '?', ops: ['name, type y value', 'version, encoding y standalone', 'lang, charset y root', 'id, class y style'], ok: 1,
      exp: 'version indica la versión de XML, encoding la codificación (por ejemplo UTF-8) y standalone si depende o no de un DTD externo.' },
    { p: 'A diferencia de HTML, en XML la etiqueta de cierre…', ops: ['es opcional.', 'es obligatoria.', 'no existe.', 'solo se pone en el elemento raíz.'], ok: 1,
      exp: 'En XML todo elemento que se abre se cierra: ' + k('<nombre>Laura</nombre>') + ', o con la forma abreviada de elemento vacío ' + k('<foto/>') + '.' },
    { p: '¿Por qué ' + k('<Nombre>Laura</nombre>') + ' es un error?', ops: ['Porque Laura lleva mayúscula.', 'Porque XML distingue mayúsculas y minúsculas: apertura y cierre deben llamarse exactamente igual.', 'Porque falta un atributo.', 'No es un error.'], ok: 1,
      exp: 'Nombre y nombre son nombres distintos para XML. La etiqueta de cierre tiene que coincidir exactamente con la de apertura.' },
    { p: '¿Cuál de estos atributos está bien escrito?', ops: [k('<precio moneda=EUR>'), k('<precio moneda="EUR\'>'), k('<precio moneda=\'EUR\'>'), k('<precio moneda>')], ok: 2,
      exp: 'El valor siempre va entre comillas, simples o dobles, pero la de cierre tiene que ser del mismo tipo que la de apertura. Y todo atributo debe tener un valor.' },
    { p: '¿Qué hace el procesador XML con un comentario ' + k('<!-- ... -->') + '?', ops: ['Lo trata como un elemento más.', 'Lo ignora: no forma parte de los datos.', 'Lo muestra como error.', 'Lo convierte en atributo.'], ok: 1,
      exp: 'Los comentarios son para las personas: explican o documentan partes del XML. Se abren con &lt;!-- y se cierran con --&gt;.' },
    { p: '¿Cuántos elementos raíz puede tener un documento XML bien formado?', ops: ['Ninguno', 'Exactamente uno', 'Dos como máximo', 'Los que se quiera'], ok: 1,
      exp: 'Hay un único elemento raíz que contiene a todos los demás. Si hay dos elementos al mismo nivel sin un padre común, el documento no está bien formado.' },
    { p: '¿Por qué NO está bien formado ' + k('<producto id="1" id="2">') + '?', ops: ['Porque los valores son números.', 'Porque un mismo atributo no puede aparecer dos veces en el mismo elemento.', 'Porque id es una palabra reservada.', 'Sí está bien formado.'], ok: 1,
      exp: 'Es una de las reglas de un XML bien formado: sin atributos repetidos en el mismo elemento.' },
    { p: 'En ' + k('<precio moneda="EUR">50</precio>') + ', ¿qué papel tiene moneda?', ops: ['Es el contenido del elemento.', 'Es un atributo: añade información sobre el contenido (metainformación).', 'Es un elemento hijo.', 'Es el elemento raíz.'], ok: 1,
      exp: 'El contenido es 50. El atributo moneda nos dice algo más sobre ese dato: que el precio está en euros.' },
    { p: '¿Qué hay realmente dentro de un archivo .docx o .xlsx?', ops: ['Un único archivo binario sin estructura.', 'Varios archivos estructurados, muchos en XML, empaquetados en un comprimido.', 'Código Java compilado.', 'Una base de datos SQL.'], ok: 1,
      exp: 'Los formatos ofimáticos modernos son archivos ZIP con XML dentro. Si le cambias la extensión a .zip, puedes abrirlo y verlos.' },
    { p: 'En ' + k('<catalogo xmlns:lib="http://ejemplo.com/libros">') + ', ¿qué identifica de verdad el vocabulario?', ops: ['El prefijo lib', 'La URI http://ejemplo.com/libros', 'El elemento catalogo', 'La palabra xmlns'], ok: 1,
      exp: 'El prefijo es solo una abreviatura que elegimos para el documento. Lo que identifica de forma única el vocabulario es la URI.' }
  ] };

  var UD2B = { id: 'marcas-ud2b', preguntas: [
    { p: '¿Qué es validar un documento XML?', ops: ['Abrirlo en el navegador.', 'Comprobar si cumple un conjunto de reglas definidas previamente.', 'Comprimirlo para enviarlo.', 'Convertirlo a HTML.'], ok: 1,
      exp: 'Las reglas controlan la estructura y, según la tecnología, también los tipos de datos y los valores. Validar detecta errores antes de que una aplicación procese los datos.' },
    { p: '¿Cuál de estas NO es una herramienta para validar XML?', ops: ['Eclipse', 'Visual Studio Code', 'Un validador online', 'Paint'], ok: 3,
      exp: 'Se valida con entornos de desarrollo como Eclipse o VS Code, o con validadores online desde el navegador.' },
    { p: '¿Necesita un XML un DTD o un XSD para estar bien formado?', ops: ['Sí, siempre.', 'No: estar bien formado solo depende de la sintaxis de XML.', 'Solo si tiene atributos.', 'Solo si tiene más de un nivel.'], ok: 1,
      exp: 'Bien formado = sintácticamente correcto. El DTD o el XSD solo hacen falta para comprobar si además es válido.' },
    { p: '¿Cómo se enlaza un XML con un DTD externo llamado agenda.dtd?', ops: [k('<!DOCTYPE agenda SYSTEM "agenda.dtd">'), k('<?xml-dtd href="agenda.dtd"?>'), k('<agenda dtd="agenda.dtd">'), k('<!ELEMENT agenda "agenda.dtd">')], ok: 0,
      exp: 'La declaración DOCTYPE lleva el nombre del elemento raíz, la palabra SYSTEM y la ruta del archivo .dtd.' },
    { p: '¿Qué declara ' + k('<!ELEMENT salto EMPTY>') + '?', ops: ['Que salto contiene texto.', 'Que salto es un elemento vacío, sin contenido.', 'Que salto puede contener cualquier cosa.', 'Que salto es opcional.'], ok: 1,
      exp: 'EMPTY: sin contenido (en el XML se escribe ' + k('<salto/>') + '). Puede tener atributos.' },
    { p: '¿Qué significa ' + k('ANY') + ' en ' + k('<!ELEMENT notas ANY>') + '?', ops: ['Que notas está vacío.', 'Que notas solo contiene texto.', 'Que notas puede contener cualquier contenido.', 'Que notas se repite.'], ok: 2,
      exp: 'ANY no pone ninguna restricción. Es cómodo pero apenas controla nada, así que se usa poco.' },
    { p: 'En un DTD, ¿qué significa ' + k('<!ELEMENT agenda (contacto*)>') + '?', ops: ['agenda tiene exactamente un contacto.', 'agenda tiene cero o más contactos.', 'agenda tiene uno o más contactos.', 'agenda tiene cero o un contacto.'], ok: 1,
      exp: '* : cero o más. + : uno o más. ? : cero o uno. Sin símbolo: exactamente uno.' },
    { p: '¿Qué hace ' + k('<!ATTLIST factura moneda CDATA #FIXED "EUR">') + '?', ops: ['moneda es opcional y puede valer cualquier cosa.', 'moneda siempre vale EUR: no puede tener otro valor.', 'moneda es obligatoria y sin valor por defecto.', 'moneda es un identificador único.'], ok: 1,
      exp: '#FIXED obliga a un valor constante. Si el atributo aparece con otro valor, el XML no es válido.' },
    { p: '¿Qué significa ' + k('<!ATTLIST pedido estado (pendiente|enviado) "pendiente">') + '?', ops: ['estado es obligatorio.', 'estado solo admite pendiente o enviado y, si no se pone, vale pendiente.', 'estado admite cualquier texto.', 'estado vale siempre enviado.'], ok: 1,
      exp: 'La lista entre paréntesis limita los valores. El valor entre comillas del final es el valor por defecto.' },
    { p: 'En un ATTLIST, ¿qué admite un atributo de tipo ' + k('CDATA') + '?', ops: ['Solo números.', 'Cualquier texto.', 'Solo una lista de valores.', 'Solo identificadores únicos.'], ok: 1,
      exp: 'CDATA es texto libre. Para limitar los valores se usa una enumeración, y para valores únicos, ID.' },
    { p: '¿Para qué sirve el tipo ' + k('IDREF') + ' en un atributo?', ops: ['Para crear un identificador nuevo.', 'Para hacer referencia al ID de otro elemento que exista en el documento.', 'Para declarar una entidad.', 'Para que el atributo sea opcional.'], ok: 1,
      exp: 'Por ejemplo, un préstamo con ' + k('socio="S01"') + ' que apunta al socio cuyo ID es S01. Si ese ID no existe, el XML no es válido.' },
    { p: '¿Qué es ' + k('<!ENTITY aviso SYSTEM "aviso.txt">') + '?', ops: ['Una entidad general interna.', 'Una entidad general externa: su contenido está en otro archivo.', 'Una entidad de parámetro.', 'Un elemento vacío.'], ok: 1,
      exp: 'En las internas el contenido se escribe en la propia declaración. En las externas se indica con SYSTEM dónde está el archivo.' },
    { p: '¿Dónde se usan las entidades de parámetro, las que se escriben con %?', ops: ['En el contenido del XML.', 'Dentro del propio DTD, para reutilizar trozos de declaraciones.', 'En los atributos del elemento raíz.', 'En el XSD.'], ok: 1,
      exp: 'Se declaran con ' + k('<!ENTITY % nombre "...">') + ' y se usan con %nombre; dentro del DTD. Las generales se usan con &amp;nombre; en el XML.' },
    { p: '«El tiempo estimado debe ser un número decimal positivo». ¿Con qué se puede comprobar?', ops: ['Solo con DTD.', 'Con XSD, porque tiene tipos de datos y restricciones; DTD lo trata como texto.', 'Con los dos igual.', 'Con ninguno.'], ok: 1,
      exp: 'DTD controla la estructura (qué elementos, en qué orden, cuántas veces), pero no tipos como decimal o fecha. Para eso hace falta XSD.' },
    { p: 'En XSD, ¿qué es una declaración <b>global</b>?', ops: ['La que está dentro de un complexType.', 'La que es hija directa de xs:schema: se puede reutilizar con ref y puede ser el elemento raíz.', 'La que tiene minOccurs="0".', 'La que lleva el prefijo xsi.'], ok: 1,
      exp: 'Las locales están dentro de otro elemento y solo valen ahí. Las globales se declaran al primer nivel de xs:schema.' }
  ] };

  /* Copia del test con las opciones barajadas, para que la buena no esté siempre en la misma letra. */
  function barajar(def) {
    return { id: def.id, preguntas: def.preguntas.map(function (q) {
      var orden = q.ops.map(function (o, j) { return j; });
      for (var i = orden.length - 1; i > 0; i--) { var r = Math.floor(Math.random() * (i + 1)), t = orden[i]; orden[i] = orden[r]; orden[r] = t; }
      return { p: q.p, exp: q.exp, ops: orden.map(function (j) { return q.ops[j]; }), ok: orden.indexOf(q.ok) };
    }) };
  }

  /* tandas: lista de tests de 15 preguntas. El botón «Otras 15 preguntas» pasa a la siguiente tanda. */
  function paginaTest(ruta, titulo, entrada, tandas) {
    App.pagina(ruta, {
      titulo: titulo,
      render: function (c) {
        var n = 0;
        c.innerHTML = '<div class="ceja">Tests por unidad</div><h1>' + titulo + '</h1><p class="entrada">' + entrada + '</p>' +
          '<div class="botones"><button type="button" class="btn otra">🔄 Otras 15 preguntas</button><span class="suave cual"></span></div>' +
          '<p class="suave nota-tanda"></p><div class="caja-test"></div>';
        var caja = c.querySelector('.caja-test'), cual = c.querySelector('.cual'), nota = c.querySelector('.nota-tanda');
        function pintar() {
          var def = tandas[n];
          cual.textContent = 'Tanda ' + (n + 1) + ' de ' + tandas.length;
          nota.textContent = 'Pulsa una respuesta y te digo al momento si es la buena y por qué. Mejor nota en esta tanda: ' +
            Almacen.get('nota:' + def.id, 0) + ' de ' + def.preguntas.length + '.';
          UI.quiz(caja, barajar(def));
        }
        c.querySelector('.otra').addEventListener('click', function () {
          n = (n + 1) % tandas.length;
          pintar();
          c.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        pintar();
      }
    });
  }

  paginaTest('marcas/test-ud1', 'Test unidad 1 · Lenguajes de marcas y XML',
    'Qué es un lenguaje de marcas, tipos y usos, XML, su estructura, documentos bien formados y espacios de nombres.', [UD1, UD1B]);
  paginaTest('marcas/test-ud2', 'Test unidad 2 · Validación: DTD y XML Schema',
    'Bien formado frente a válido, DTD (elementos, cardinalidades, atributos y entidades) y lo básico de XSD.', [UD2, UD2B]);
})();
