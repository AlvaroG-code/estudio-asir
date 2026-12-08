/* Traductor «del enunciado al código», ejercicios resueltos y revisor de XSD. */
(function () {
  'use strict';
  var X = UI.xml, D = MarcasDatos;
  function k(t) { return '<code>' + UI.esc(t) + '</code>'; }
  function tipoDe(nombre) { nombre = (nombre || 'dato').trim() || 'dato'; return 'Tipo' + nombre.charAt(0).toUpperCase() + nombre.slice(1); }
  function simple(nombre, base, facetas) {
    return '<xs:simpleType name="' + tipoDe(nombre) + '">\n  <xs:restriction base="xs:' + base + '">\n' +
      facetas.map(function (f) { return '    <xs:' + f[0] + ' value="' + f[1] + '"/>'; }).join('\n') + '\n  </xs:restriction>\n</xs:simpleType>';
  }
  function uso(nombre, extra) { return '<xs:element name="' + nombre + '" type="' + tipoDe(nombre) + '"' + (extra || '') + '/>'; }
  function lista(txt) { return txt.split(',').map(function (v) { return v.trim(); }).filter(function (v) { return v !== ''; }); }

  var CLASES = { d: ['dígitos', '[0-9]'], M: ['letras mayúsculas', '[A-Z]'], m: ['letras minúsculas', '[a-z]'], l: ['letras (mayúsculas o minúsculas)', '[a-zA-Z]'], Md: ['mayúsculas o dígitos', '[A-Z0-9]'] };
  var opClases = Object.keys(CLASES).map(function (id) { return [id, CLASES[id][0]]; });

  /* Cada frase: campos del formulario y una función que devuelve el código. */
  var FRASES = [
    { id: 'texto', t: 'Texto entre N y M caracteres', ej: '«marca»: texto entre 2 y 30 caracteres',
      campos: [['n', 'Nombre del elemento', 'marca'], ['min', 'Mínimo', '2', 'num'], ['max', 'Máximo', '30', 'num']],
      gen: function (v) {
        var f = []; if (v.min !== '') f.push(['minLength', v.min]); if (v.max !== '') f.push(['maxLength', v.max]);
        if (v.min !== '' && v.min === v.max) f = [['length', v.min]];
        return { cod: simple(v.n, 'string', f) + '\n\n' + uso(v.n), nota: 'Deja un campo vacío si solo hay mínimo o solo hay máximo («longitud máxima de 250»). Si los dos son iguales, se usa ' + k('xs:length') + '.' };
      } },
    { id: 'entero', t: 'Número entero entre N y M', ej: '«plazas»: entero entre 2 y 9, ambos incluidos',
      campos: [['n', 'Nombre del elemento', 'plazas'], ['min', 'Mínimo', '2', 'num'], ['max', 'Máximo', '9', 'num'], ['inc', '¿Los extremos valen?', 'si', [['si', 'Sí: «ambos incluidos», «entre»'], ['no', 'No: «mayor que», «menor que»']]]],
      gen: function (v) {
        var s = v.inc === 'si' ? 'Inclusive' : 'Exclusive', f = [];
        if (v.min !== '') f.push(['min' + s, v.min]); if (v.max !== '') f.push(['max' + s, v.max]);
        return { cod: simple(v.n, 'integer', f) + '\n\n' + uso(v.n), nota: v.inc === 'si' ? 'Valen ' + v.min + ' y ' + v.max + '.' : 'No valen ni ' + v.min + ' ni ' + v.max + '.' };
      } },
    { id: 'decimal', t: 'Número decimal con límites y decimales', ej: '«precioPorDia»: decimal mayor que 20 y menor que 300, máximo 2 decimales',
      campos: [['n', 'Nombre del elemento', 'precioPorDia'], ['min', 'Mínimo', '20', 'num'], ['max', 'Máximo', '300', 'num'], ['inc', '¿Los extremos valen?', 'no', [['si', 'Sí: «entre», «incluidos»'], ['no', 'No: «mayor que», «menor que»']]],
        ['dec', 'Decimales', 'max2', [['no', 'No dice nada'], ['max2', 'Como máximo 2'], ['ex2', 'Exactamente 2']]]],
      gen: function (v) {
        var s = v.inc === 'si' ? 'Inclusive' : 'Exclusive', f = [];
        if (v.min !== '') f.push(['min' + s, v.min]); if (v.max !== '') f.push(['max' + s, v.max]);
        if (v.dec === 'max2') f.push(['fractionDigits', '2']);
        if (v.dec === 'ex2') f.push(['pattern', '[0-9]+\\.[0-9]{2}']);
        return { cod: simple(v.n, 'decimal', f) + '\n\n' + uso(v.n), nota: v.dec === 'ex2' ? '«Exactamente» obliga a usar un patrón: 25.5 ya no vale, tiene que ser 25.50.' : v.dec === 'max2' ? '«Como máximo» es ' + k('xs:fractionDigits') + ': valen 50, 45.5 y 45.50.' : 'Sin límite de decimales.' };
      } },
    { id: 'lista', t: 'Uno de estos valores', ej: '«seguro»: Basico, Ampliado o TodoRiesgo',
      campos: [['n', 'Nombre del elemento', 'seguro'], ['vals', 'Valores, separados por comas', 'Basico, Ampliado, TodoRiesgo', 'largo']],
      gen: function (v) { return { cod: simple(v.n, 'string', lista(v.vals).map(function (x) { return ['enumeration', x]; })) + '\n\n' + uso(v.n), nota: 'Una línea por valor, escritos exactamente como en el enunciado: las mayúsculas y los acentos cuentan.' }; } },
    { id: 'patron', t: 'Formato exacto: tantos dígitos, tantas letras', ej: '«matricula»: exactamente 4 dígitos seguidos de 3 letras mayúsculas',
      campos: [['n', 'Nombre del elemento', 'matricula'], ['c1', 'Primero', '4', 'num'], ['k1', 'de', 'd', opClases], ['c2', 'Después', '3', 'num'], ['k2', 'de', 'M', opClases], ['c3', 'Y después (opcional)', '', 'num'], ['k3', 'de', 'd', opClases]],
      gen: function (v) {
        var p = '', lee = [];
        [[v.c1, v.k1], [v.c2, v.k2], [v.c3, v.k3]].forEach(function (t) { if (t[0] !== '' && +t[0] > 0) { p += CLASES[t[1]][1] + '{' + t[0] + '}'; lee.push(t[0] + ' ' + CLASES[t[1]][0]); } });
        return { cod: simple(v.n, 'string', [['pattern', p]]) + '\n\n' + uso(v.n), nota: 'Se lee: ' + lee.join(', después ') + '. La base es ' + k('xs:string') + ' aunque sean todo dígitos.', patron: p };
      } },
    { id: 'veces', t: 'Opcional, uno o varios, entre N y M veces', ej: '«actividades» contendrá entre 2 y 8 actividades',
      campos: [['n', 'Nombre del elemento', 'actividad'], ['modo', 'El enunciado dice', 'rango', [['op', 'opcional'], ['varios', 'uno o varios'], ['cero', 'cero o más'], ['rango', 'entre N y M']]], ['min', 'N', '2', 'num'], ['max', 'M', '8', 'num']],
      gen: function (v) {
        var a = { op: ' minOccurs="0"', varios: ' maxOccurs="unbounded"', cero: ' minOccurs="0" maxOccurs="unbounded"', rango: (v.min === '1' ? '' : ' minOccurs="' + v.min + '"') + ' maxOccurs="' + v.max + '"' }[v.modo];
        return { cod: '<xs:element name="' + v.n + '" type="' + tipoDe(v.n) + '"' + a + '/>', nota: 'Se pone en la línea del elemento, dentro de su ' + k('xs:sequence') + '. Lo que no se escribe vale 1.' };
      } },
    { id: 'orden', t: 'En este orden, en cualquier orden o uno de estos', ej: '«datosCentro»: «nombre» y «ciudad» en cualquier orden',
      campos: [['n', 'Nombre del elemento padre', 'datosCentro'], ['hijos', 'Hijos, separados por comas', 'nombre, ciudad', 'largo'], ['modo', 'El enunciado dice', 'all', [['sequence', 'en este orden'], ['all', 'en cualquier orden'], ['choice', 'exactamente uno de estos']]]],
      gen: function (v) {
        return { cod: '<xs:complexType name="' + tipoDe(v.n) + '">\n  <xs:' + v.modo + '>\n' + lista(v.hijos).map(function (h) { return '    <xs:element name="' + h + '" type="xs:string"/>'; }).join('\n') +
          '\n  </xs:' + v.modo + '>\n</xs:complexType>\n\n<xs:element name="' + v.n + '" type="' + tipoDe(v.n) + '"/>', nota: 'Después cambia ' + k('xs:string') + ' por el tipo de cada hijo. Los atributos, si hay, van justo antes de ' + k('</xs:complexType>') + '.' };
      } },
    { id: 'atributo', t: 'Un atributo', ej: '«estado»: opcional, valor por defecto Pendiente',
      campos: [['n', 'Nombre del atributo', 'estado'], ['tipo', 'Tipo', 'propio', [['propio', 'Un tipo mío (con restricción)'], ['xs:string', 'Texto'], ['xs:integer', 'Entero'], ['xs:ID', 'Identificador único'], ['xs:IDREF', 'Referencia a un identificador']]],
        ['modo', 'El enunciado dice', 'defecto', [['req', 'obligatorio'], ['op', 'opcional'], ['defecto', 'opcional con valor por defecto'], ['fijo', 'valor siempre el mismo']]], ['val', 'Valor por defecto o fijo', 'Pendiente']],
      gen: function (v) {
        var a = { req: ' use="required"', op: '', defecto: ' default="' + v.val + '"', fijo: ' fixed="' + v.val + '"' }[v.modo];
        return { cod: '<xs:attribute name="' + v.n + '" type="' + (v.tipo === 'propio' ? tipoDe(v.n) : v.tipo) + '"' + a + '/>', nota: 'Va dentro del ' + k('xs:complexType') + ' del elemento, después de cerrar ' + k('xs:sequence') + ', ' + k('xs:all') + ' o ' + k('xs:choice') + '.' + (v.modo === 'defecto' ? ' Con ' + k('default') + ' no se pone ' + k('use="required"') + '.' : '') };
      } }
  ];

  App.pagina('marcas/traductor', {
    titulo: 'Del enunciado al código',
    render: function (c) {
      c.innerHTML = '<div class="ceja">Examen</div><h1>Del enunciado al código</h1>' +
        '<p class="entrada">Elige el tipo de frase que tienes en el enunciado, pon tus datos y copia el resultado. Úsalo para aprender el patrón, no para no pensar: en el examen no lo vas a tener.</p>' +
        '<div class="botones" id="tr-frases"></div><div class="tarjeta"><p class="suave" id="tr-ej"></p><div class="campos" id="tr-campos"></div><div id="tr-res"></div></div>';
      var caja = c.querySelector('#tr-frases'), campos = c.querySelector('#tr-campos'), res = c.querySelector('#tr-res'), ej = c.querySelector('#tr-ej'), actual;
      caja.innerHTML = FRASES.map(function (f) { return '<button type="button" class="btn sec mini" data-id="' + f.id + '">' + f.t + '</button>'; }).join('');
      function valores() { var v = {}; campos.querySelectorAll('[data-k]').forEach(function (i) { v[i.dataset.k] = i.value.trim(); }); return v; }
      function generar() {
        var r = actual.gen(valores());
        res.innerHTML = X(r.cod, 'Así se escribe') + '<p>' + r.nota + '</p>' + (r.patron ? '<div id="tr-prob"></div>' : '');
        if (r.patron) Marcas.probador(res.querySelector('#tr-prob'), r.patron, '1234KBC, 1234kbc, 123KBC, AB1234');
      }
      function abrir(id) {
        actual = FRASES.filter(function (f) { return f.id === id; })[0];
        caja.querySelectorAll('button').forEach(function (b) { b.classList.toggle('activo', b.dataset.id === id); });
        ej.textContent = 'Ejemplo de frase: ' + actual.ej + '.';
        campos.innerHTML = actual.campos.map(function (f) {
          var ctrl = Array.isArray(f[3]) ? '<select data-k="' + f[0] + '">' + f[3].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === f[2] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>'
            : '<input type="text" data-k="' + f[0] + '" value="' + UI.esc(f[2]) + '" class="mono" style="width:' + (f[3] === 'num' ? '5.5' : f[3] === 'largo' ? '20' : '11') + 'rem">';
          return '<label class="campo">' + f[1] + ctrl + '</label>';
        }).join('');
        generar();
      }
      caja.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) abrir(b.dataset.id); });
      campos.addEventListener('input', generar); campos.addEventListener('change', generar);
      abrir('texto');
    }
  });

  /* ───────────── Revisor: fallos típicos de un XSD (no sustituye al validador) ───────────── */
  Marcas.revisar = function (texto) {
    var doc = new DOMParser().parseFromString(texto, 'application/xml'), err = doc.getElementsByTagName('parsererror')[0];
    if (err) return { mal: ['No está bien formado: ' + UI.esc((err.textContent || '').replace(/This page contains the following errors:|Below is a rendering.*$/g, '').replace(/\s+/g, ' ').trim().slice(0, 220)) +
      '. Mira esa línea y la de antes: suele ser una etiqueta sin cerrar o unas comillas que faltan.'], avisos: [], esXsd: false };
    var raiz = doc.documentElement, mal = [], avisos = [];
    if (raiz.localName !== 'schema') return { mal: [], avisos: [], esXsd: false, raiz: raiz.nodeName };
    var todos = Array.prototype.slice.call(doc.getElementsByTagName('*'));
    var definidos = {}, usados = {};
    todos.forEach(function (e) {
      if ((e.localName === 'simpleType' || e.localName === 'complexType') && e.getAttribute('name')) {
        if (definidos[e.getAttribute('name')]) mal.push('El tipo <code>' + UI.esc(e.getAttribute('name')) + '</code> está definido dos veces.');
        definidos[e.getAttribute('name')] = 1;
      }
      ['type', 'base', 'itemType'].forEach(function (a) { var t = e.getAttribute(a); if (t && t.indexOf(':') < 0) usados[t] = 1; });
    });
    Object.keys(usados).forEach(function (t) { if (!definidos[t]) mal.push('Usas el tipo <code>' + UI.esc(t) + '</code> pero no está definido. Revisa el nombre letra por letra, o te falta el prefijo <code>xs:</code>.'); });
    Object.keys(definidos).forEach(function (t) { if (!usados[t]) avisos.push('El tipo <code>' + UI.esc(t) + '</code> está definido pero no se usa en ningún sitio.'); });
    todos.forEach(function (e) {
      var n = e.localName, nombre = e.getAttribute('name') || '';
      if (n === 'attribute') {
        if (e.getAttribute('default') !== null && e.getAttribute('use') === 'required') mal.push('El atributo <code>' + UI.esc(nombre) + '</code> tiene <code>default</code> y <code>use="required"</code> a la vez.');
        var sig = e.nextElementSibling;
        while (sig) { if (/^(sequence|all|choice)$/.test(sig.localName)) { mal.push('El atributo <code>' + UI.esc(nombre) + '</code> está antes de <code>xs:' + sig.localName + '</code>. Los atributos van después.'); break; } sig = sig.nextElementSibling; }
        if (e.parentNode.localName === 'sequence' || e.parentNode.localName === 'all' || e.parentNode.localName === 'choice') mal.push('El atributo <code>' + UI.esc(nombre) + '</code> está dentro de <code>xs:' + e.parentNode.localName + '</code>. Tiene que ir fuera, justo después de cerrarlo.');
        if (e.getAttribute('minOccurs') !== null || e.getAttribute('maxOccurs') !== null) mal.push('El atributo <code>' + UI.esc(nombre) + '</code> lleva minOccurs o maxOccurs. En atributos se usa <code>use</code>.');
      }
      if (n === 'element') {
        if (e.getAttribute('use') !== null) mal.push('El elemento <code>' + UI.esc(nombre) + '</code> lleva <code>use</code>. En elementos se usa <code>minOccurs</code>.');
        if (e.parentNode.localName === 'all' && e.getAttribute('maxOccurs') && e.getAttribute('maxOccurs') !== '1') mal.push('El elemento <code>' + UI.esc(nombre) + '</code> está en un <code>xs:all</code> y no puede repetirse.');
        if (e.parentNode.localName === 'complexType') mal.push('El elemento <code>' + UI.esc(nombre) + '</code> está suelto dentro de un <code>xs:complexType</code>. Falta <code>xs:sequence</code>, <code>xs:all</code> o <code>xs:choice</code>.');
        if (e.getAttribute('type') && Array.prototype.some.call(e.children, function (h) { return /Type$/.test(h.localName); })) mal.push('El elemento <code>' + UI.esc(nombre) + '</code> tiene <code>type</code> y además un tipo dentro. Solo una de las dos cosas.');
        if (!e.getAttribute('type') && !e.getAttribute('ref') && !e.children.length) avisos.push('El elemento <code>' + UI.esc(nombre) + '</code> no tiene tipo: admitirá cualquier cosa.');
      }
      if (n === 'all' && e.parentNode.localName !== 'complexType') mal.push('Hay un <code>xs:all</code> dentro de <code>xs:' + e.parentNode.localName + '</code>. Solo puede ir directamente dentro de <code>xs:complexType</code>.');
      if (/^(minLength|maxLength|length|minInclusive|maxInclusive|minExclusive|maxExclusive|enumeration|pattern|fractionDigits|totalDigits)$/.test(n)) {
        if (e.getAttribute('value') === null) mal.push('A <code>xs:' + n + '</code> le falta <code>value="…"</code>.');
        if (e.parentNode.localName !== 'restriction') mal.push('<code>xs:' + n + '</code> tiene que ir dentro de <code>xs:restriction</code>.');
      }
      if (n === 'restriction' && !e.getAttribute('base')) mal.push('Hay un <code>xs:restriction</code> sin <code>base="…"</code>.');
    });
    return { mal: mal, avisos: avisos, esXsd: true, tipos: Object.keys(definidos).length };
  };

  function revisor(cont) {
    cont.innerHTML = '<p>Pega aquí tu XSD o tu XML. Comprobamos que esté bien formado y, si es un XSD, buscamos los despistes más típicos.</p>' +
      '<textarea id="rv-txt" class="mono" rows="14" spellcheck="false" style="width:100%" placeholder="Pega aquí tu código"></textarea>' +
      '<div class="botones"><button type="button" class="btn" id="rv-ok">Revisar</button><button type="button" class="btn sec" id="rv-ej">Cargar un XSD con fallos</button></div><div id="rv-res"></div>' +
      UI.aviso('ojo', 'Esto no es un validador', '<p>Encuentra etiquetas mal cerradas, tipos que no existen y atributos mal colocados. No comprueba un XML contra su XSD: eso hazlo con la herramienta de clase.</p>');
    var txt = cont.querySelector('#rv-txt'), res = cont.querySelector('#rv-res');
    cont.querySelector('#rv-ej').addEventListener('click', function () {
      txt.value = '<?xml version="1.0" encoding="UTF-8"?>\n<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">\n\n  <xs:element name="tienda">\n    <xs:complexType>\n      <xs:attribute name="ciudad" type="xs:string" use="required" default="Madrid"/>\n      <xs:sequence>\n        <xs:element name="producto" type="TipoProducto" maxOccurs="unbounded"/>\n      </xs:sequence>\n    </xs:complexType>\n  </xs:element>\n\n  <xs:complexType name="TipoProduto">\n    <xs:sequence>\n      <xs:element name="nombre" type="xs:string"/>\n      <xs:element name="precio" type="TipoPrecio" use="required"/>\n    </xs:sequence>\n  </xs:complexType>\n\n  <xs:simpleType name="TipoPrecio">\n    <xs:restriction base="xs:decimal">\n      <xs:minInclusive/>\n    </xs:restriction>\n  </xs:simpleType>\n\n</xs:schema>\n';
    });
    cont.querySelector('#rv-ok').addEventListener('click', function () {
      if (!txt.value.trim()) { res.innerHTML = UI.aviso('ojo', 'No hay nada que revisar', '<p>Pega primero tu código.</p>'); return; }
      var r = Marcas.revisar(txt.value);
      var li = function (l) { return '<ul>' + l.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
      res.innerHTML = (r.mal.length ? UI.aviso('mal', r.mal.length + (r.mal.length === 1 ? ' fallo' : ' fallos'), li(r.mal)) :
        UI.aviso('ok', r.esXsd ? 'Bien formado y sin despistes típicos' : 'Está bien formado', '<p>' + (r.esXsd ? 'Hay ' + r.tipos + ' tipos con nombre. Ahora valida un XML contra él.' : 'Es un XML con raíz <code>' + UI.esc(r.raiz || '') + '</code>. Para saber si es válido hay que pasarlo por el validador con su XSD.') + '</p>')) +
        (r.avisos.length ? UI.aviso('ojo', 'Para repasar', li(r.avisos)) : '');
    });
  }

  App.pagina('marcas/ejercicios', {
    titulo: 'Ejercicios resueltos',
    render: function (c, params) {
      c.innerHTML = '<div class="ceja">Examen</div><h1>Ejercicios resueltos</h1>' +
        '<p class="entrada">Los ejercicios del tema, de menos a más. Intenta cada uno en tu editor antes de abrir la solución. Todas las soluciones están pasadas por un validador.</p><div id="ej"></div>';
      var pest = D.ejercicios.map(function (e) {
        return { id: e.id, titulo: e.titulo, render: function (el) {
          el.innerHTML = '<span class="chip">' + e.nivel + '</span><h2>' + e.titulo + '</h2><div class="tarjeta"><b>Enunciado</b><ul>' + e.enunciado.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' +
            '<p class="suave">Objetivo: crear ' + k(e.archivo + '.xsd') + ' y un XML que lo cumpla.</p></div>' +
            '<details class="sol"><summary>Pistas</summary><ul>' + e.claves.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul></details>' +
            '<details class="sol"><summary>Ver la solución: ' + e.archivo + '.xsd</summary>' + X(e.xsd, e.archivo + '.xsd') + '</details>' +
            '<details class="sol"><summary>Ver un XML válido de ejemplo</summary>' + X(e.xml, e.archivo + '.xml') + '</details>' +
            (e.id === 'centroDeportivo' ? UI.aviso('tip', 'La entrega pide algo más', '<p>«Después introduce y corrige 2 errores de validación». Por ejemplo: pon una sola actividad (el mínimo son 2) o una edad de 15. Mira el error, entiéndelo y arréglalo.</p>') : '');
        } };
      });
      pest.push({ id: 'revisor', titulo: 'Revisar mi código', render: revisor });
      UI.pestanas(c.querySelector('#ej'), pest, params.t || 'tienda');
      c.insertAdjacentHTML('beforeend', '<p>El ejercicio 4, el de Rent a Car, está resuelto aparte: <a href="#/marcas/examen">Ejercicio tipo examen</a>.</p>');
    }
  });
})();
