/* Guía de estudio de Lenguajes de marcas (Tema 2: XML Schema). */
(function () {
  'use strict';
  window.Marcas = {};

  var ETAPAS = [
    { t: 'Qué es un XSD y su esqueleto', meta: 'Escribir de memoria las líneas que lleva siempre un esquema y saber enlazarlo con el XML.', items: [
      ['Leer «XSD desde cero»', 'marcas/base'],
      ['Escribir de memoria el esqueleto: xs:schema, elemento raíz, complexType y sequence', 'marcas/base'],
      ['Saber qué dos atributos se ponen en la raíz del XML para enlazar el XSD', 'marcas/base']
    ] },
    { t: 'Estructura: orden, repeticiones y atributos', meta: 'Elegir bien entre sequence, choice y all, y saber poner cuántas veces se repite algo.', items: [
      ['Leer «Estructura: orden y repeticiones»', 'marcas/estructura'],
      ['Probar el selector de minOccurs y maxOccurs', 'marcas/estructura'],
      ['Saber la diferencia entre opcional en un elemento y opcional en un atributo', 'marcas/estructura']
    ] },
    { t: 'Tipos y restricciones', meta: 'Limitar valores: longitudes, rangos, listas de valores y patrones.', items: [
      ['Leer «Tipos y restricciones»', 'marcas/tipos'],
      ['Jugar con el probador de patrones hasta entender [0-9]{4}[A-Z]{3}', 'marcas/tipos'],
      ['Entender xs:ID y xs:IDREF', 'marcas/tipos']
    ] },
    { t: 'Del enunciado al código', meta: 'Leer una frase del enunciado y saber qué etiqueta le toca.', items: [
      ['Usar el traductor con 5 frases distintas', 'marcas/traductor'],
      ['Leer la chuleta entera una vez', 'marcas/chuleta']
    ] },
    { t: 'Ejercicios de menos a más', meta: 'Hacer tú solo los ejercicios de clase antes de mirar la solución.', items: [
      ['Ejercicio 1 · Biblioteca', 'marcas/ejercicios?t=biblioteca'],
      ['Ejercicio 2 · Academia', 'marcas/ejercicios?t=academia'],
      ['Ejercicio 3 · Centro deportivo', 'marcas/ejercicios?t=centroDeportivo']
    ] },
    { t: 'El ejercicio tipo examen', meta: 'Hacer el XSD y el XML de Rent a Car siguiendo el método.', items: [
      ['Seguir el asistente «Ejercicio tipo examen» con el editor abierto', 'marcas/examen'],
      ['Escribir el XML con los datos y validarlo', 'marcas/examen'],
      ['Provocar 3 fallos y entender el mensaje de error', 'marcas/examen']
    ] },
    { t: 'Repaso final', meta: 'Comprobar que sale sin mirar.', items: [
      ['Hacer el test (objetivo: 12 de 15)', 'marcas/test'],
      ['Pasar las tarjetas de memoria', 'marcas/test?t=tarjetas'],
      ['Repetir Rent a Car desde cero, sin mirar la solución', 'marcas/examen']
    ] }
  ];

  App.pagina('marcas', {
    titulo: 'Guía de estudio',
    render: function (c) {
      var total = 0, hechos = 0, abierta = false;
      var etapas = ETAPAS.map(function (e, i) {
        var items = e.items.map(function (it, j) {
          var id = 'guia:marcas:' + i + ':' + j;
          total++; if (Almacen.hecho(id)) hechos++;
          return { id: id, html: it[0] + ' · <a href="#/' + it[1] + '">ir</a>' };
        });
        var n = items.filter(function (x) { return Almacen.hecho(x.id); }).length;
        var abrir = n < items.length && !abierta;
        if (abrir) abierta = true;
        return '<details class="tarjeta etapa"' + (abrir ? ' open' : '') + '>' +
          '<summary><span class="num">' + (i + 1) + '</span><span>' + e.t + '</span><span class="cuenta">' + n + ' / ' + items.length + '</span></summary>' +
          '<p class="suave">Objetivo: ' + e.meta + '</p>' + UI.casillas(items) + '</details>';
      }).join('');

      c.innerHTML =
        '<div class="ceja">Lenguajes de marcas · Tema 2</div>' +
        '<h1>Guía de estudio</h1>' +
        '<p class="entrada">En el examen cae un enunciado largo y hay que escribir el XSD y un XML que lo cumpla. Parece mucho, pero siempre son las mismas 12 piezas. Vamos a aprenderlas y a practicar el método.</p>' +
        '<div class="tarjeta"><b id="g-txt">Tu progreso: ' + hechos + ' de ' + total + ' tareas</b><div class="progreso" style="margin-top:.5rem"><span id="g-barra" style="width:' + Math.round(hechos * 100 / total) + '%"></span></div></div>' +
        '<h2>Las 7 etapas</h2>' + etapas +
        '<h2>Si vas justo de tiempo</h2>' +
        UI.tabla(['Tiempo', 'Qué hacer'], [
          ['2 días', 'Día 1: etapas 1 a 4. Día 2: etapas 5 a 7.'],
          ['1 día', 'Chuleta, traductor, ejercicio 3 y el ejercicio tipo examen entero.'],
          ['1 hora', 'El método de abajo, la chuleta y leer el ejercicio tipo examen paso a paso.']
        ]) +
        '<h2>El método en una tarjeta</h2><div class="tarjeta">' +
        UI.pasos([
          { t: 'Dibuja el árbol', d: 'Antes de escribir nada: qué elemento va dentro de cuál.' },
          { t: 'Subraya las palabras clave', d: '«En este orden», «en cualquier orden», «uno de estos», «opcional», «uno o varios», «entre X e Y».' },
          { t: 'Escribe el esqueleto', d: '<code>xs:schema</code>, el elemento raíz y los bloques grandes.' },
          { t: 'Un tipo por cada bloque', d: 'Cada elemento con hijos tiene su <code>xs:complexType</code>: dentro, el orden, los hijos y al final los atributos.' },
          { t: 'Un tipo por cada restricción', d: 'Cada frase con límites es un <code>xs:simpleType</code> con <code>xs:restriction</code>.' },
          { t: 'Escribe el XML y valida', d: 'Copia los datos del enunciado, enlaza el XSD y corrige lo que diga el validador.' }
        ]) + '</div>' +
        UI.aviso('tip', 'La pista del profesor', '<p>«Presta atención al orden de algunos elementos, a los elementos opcionales y a las relaciones entre identificadores y referencias.» Es decir: <code>xs:sequence</code> / <code>xs:all</code> / <code>xs:choice</code>, <code>minOccurs="0"</code> y <code>xs:ID</code> / <code>xs:IDREF</code>.</p>');

      c.addEventListener('change', function () {
        var todas = c.querySelectorAll('[data-casilla]'), ok = c.querySelectorAll('[data-casilla]:checked').length;
        c.querySelector('#g-txt').textContent = 'Tu progreso: ' + ok + ' de ' + todas.length + ' tareas';
        c.querySelector('#g-barra').style.width = Math.round(ok * 100 / todas.length) + '%';
        c.querySelectorAll('.etapa').forEach(function (d) {
          d.querySelector('.cuenta').textContent = d.querySelectorAll('[data-casilla]:checked').length + ' / ' + d.querySelectorAll('[data-casilla]').length;
        });
      });
    }
  });
})();
