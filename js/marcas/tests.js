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

  /* Copia del test con las opciones barajadas, para que la buena no esté siempre en la misma letra. */
  function barajar(def) {
    return { id: def.id, preguntas: def.preguntas.map(function (q) {
      var orden = q.ops.map(function (o, j) { return j; });
      for (var i = orden.length - 1; i > 0; i--) { var r = Math.floor(Math.random() * (i + 1)), t = orden[i]; orden[i] = orden[r]; orden[r] = t; }
      return { p: q.p, exp: q.exp, ops: orden.map(function (j) { return q.ops[j]; }), ok: orden.indexOf(q.ok) };
    }) };
  }

  function paginaTest(ruta, titulo, entrada, def) {
    App.pagina(ruta, {
      titulo: titulo,
      render: function (c) {
        c.innerHTML = '<div class="ceja">Tests por unidad</div><h1>' + titulo + '</h1><p class="entrada">' + entrada + '</p>' +
          '<p class="suave">Pulsa una respuesta y te digo al momento si es la buena y por qué. Mejor nota: ' +
          Almacen.get('nota:' + def.id, 0) + ' de ' + def.preguntas.length + '.</p><div></div>';
        UI.quiz(c.lastChild, barajar(def));
      }
    });
  }

  paginaTest('marcas/test-ud1', 'Test unidad 1 · Lenguajes de marcas y XML',
    'Qué es un lenguaje de marcas, tipos y usos, XML, su estructura, documentos bien formados y espacios de nombres.', UD1);
  paginaTest('marcas/test-ud2', 'Test unidad 2 · Validación: DTD y XML Schema',
    'Bien formado frente a válido, DTD (elementos, cardinalidades, atributos y entidades) y lo básico de XSD.', UD2);
})();
