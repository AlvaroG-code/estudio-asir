/* Guía de estudio de Fundamentos de hardware (UT1 y UT2). */
(function () {
  'use strict';
  window.Hardware = window.Hardware || {};

  var ETAPAS = [
    { t: 'Cómo está hecho un ordenador', meta: 'Saber qué hace cada pieza del procesador y de la memoria y cómo se ejecuta una instrucción.', items: [
      ['Leer «Arquitectura del ordenador»', 'hardware/arquitectura'],
      ['Pasar el simulador del ciclo de instrucción entero', 'hardware/arquitectura'],
      ['Decir de memoria qué hacen PC, RI, RDM y RIM', 'hardware/arquitectura'],
      ['Saber la diferencia entre Von Neumann y Harvard', 'hardware/arquitectura']
    ] },
    { t: 'Componentes y conectores', meta: 'Reconocer cada componente y quedarse con los números importantes.', items: [
      ['Leer «Componentes y conectores»', 'hardware/componentes'],
      ['Saberse las velocidades de USB, Thunderbolt y SATA', 'hardware/componentes'],
      ['Saberse la tabla DDR3, DDR4 y DDR5', 'hardware/componentes'],
      ['Saber diferenciar HDD y SSD, y gráfica integrada y dedicada', 'hardware/componentes']
    ] },
    { t: 'Software y sistemas operativos', meta: 'Clasificar el software por función y por licencia.', items: [
      ['Leer «Software y sistemas operativos»', 'hardware/software'],
      ['Explicar por qué libre no es lo mismo que gratis', 'hardware/software'],
      ['Diferenciar hipervisor tipo 1, tipo 2 y contenedor', 'hardware/software'],
      ['Acertar las 4 preguntas de la página', 'hardware/software']
    ] },
    { t: 'Malware y antivirus', meta: 'Reconocer cada tipo de malware por lo que hace y saber cómo lo detecta el antivirus.', items: [
      ['Leer «Malware y antivirus»', 'hardware/malware'],
      ['Explicar virus, gusano y troyano en una frase cada uno', 'hardware/malware'],
      ['Resolver los 6 casos de «¿Qué malware es?»', 'hardware/malware']
    ] },
    { t: 'Mantenimiento y copias', meta: 'Saber qué utilidad usar en cada caso y qué copias hacen falta para restaurar.', items: [
      ['Leer «Mantenimiento y copias»', 'hardware/mantenimiento'],
      ['Probar el simulador de copias con incrementales y diferenciales', 'hardware/mantenimiento'],
      ['Saber por qué no se desfragmenta un SSD', 'hardware/mantenimiento']
    ] },
    { t: 'Compresión', meta: 'Hacer a mano un árbol de Huffman y una codificación RLE.', items: [
      ['Leer «Compresión: RLE y Huffman»', 'hardware/compresion'],
      ['Hacer ABRACADABRA en el cuaderno y comprobarlo', 'hardware/compresion'],
      ['Hacer MISSISSIPPI en el cuaderno y comprobarlo', 'hardware/compresion']
    ] },
    { t: 'Repaso final', meta: 'Comprobar que sale sin mirar.', items: [
      ['Hacer el test 1 de repaso general (objetivo: 16 de 20)', 'hardware/test'],
      ['Hacer el test 2: procesador, memoria y buses', 'hardware/test2'],
      ['Hacer el test 3: componentes y conectores', 'hardware/test3'],
      ['Hacer el test 4: software, sistemas operativos y malware', 'hardware/test4'],
      ['Hacer el test 5: mantenimiento, copias y compresión', 'hardware/test5'],
      ['Hacer el test mixto A de 50 preguntas (objetivo: 40 de 50)', 'hardware/mixto-a'],
      ['Hacer el test mixto B de 50 preguntas (objetivo: 40 de 50)', 'hardware/mixto-b'],
      ['Pasar las tarjetas de memoria', 'hardware/test?t=tarjetas'],
      ['Responder las preguntas de autoevaluación sin mirar', 'hardware/test?t=preguntas']
    ] }
  ];

  App.pagina('hardware', {
    titulo: 'Guía de estudio',
    render: function (c) {
      var total = 0, hechos = 0, abierta = false;
      var etapas = ETAPAS.map(function (e, i) {
        var items = e.items.map(function (it, j) {
          var id = 'guia:hardware:' + i + ':' + j;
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
        '<div class="ceja">Fundamentos de hardware · UT1 y UT2</div>' +
        '<h1>Guía de estudio</h1>' +
        '<p class="entrada">Este examen es sobre todo de teoría: saber qué es cada cosa y para qué sirve. Lo único que se calcula es Huffman, RLE y qué copias hacen falta para restaurar. Vamos por partes.</p>' +
        '<div class="tarjeta"><b id="g-txt">Tu progreso: ' + hechos + ' de ' + total + ' tareas</b><div class="progreso" style="margin-top:.5rem"><span id="g-barra" style="width:' + Math.round(hechos * 100 / total) + '%"></span></div></div>' +
        '<h2>Las 7 etapas</h2>' + etapas +
        '<h2>Si vas justo de tiempo</h2>' +
        UI.tabla(['Tiempo', 'Qué hacer'], [
          ['2 días', 'Día 1: UT1 (etapas 1 y 2). Día 2: UT2 (etapas 3 a 6) y el repaso.'],
          ['1 día', 'Las tablas de cada página, Huffman a mano, los 5 tests y las tarjetas.'],
          ['1 hora', 'Las «ideas clave» de abajo, Huffman con ABRACADABRA y las tarjetas.']
        ]) +
        '<h2>Las ideas clave</h2><div class="tarjeta">' +
        UI.pasos([
          { t: 'Procesador = UC + ALU', d: 'La unidad de control manda (PC, RI, decodificador, secuenciador, reloj). La ALU calcula (registros de entrada, COP, acumulador, estado).' },
          { t: 'RAM volátil, ROM y discos no', d: 'La RAM se borra al apagar. HDD con platos que giran; SSD con chips flash, más rápido.' },
          { t: 'Software por función y por licencia', d: 'Sistema, utilidad, aplicación y programación. Libre no es gratis.' },
          { t: 'Virus, gusano y troyano', d: 'Virus necesita huésped y tu clic; gusano va solo por la red; troyano se disfraza.' },
          { t: 'Antivirus', d: 'Firmas para lo conocido; heurística y comportamiento para lo nuevo; cuarentena para lo dudoso.' },
          { t: 'Mantener y copiar', d: 'Desfragmentar solo HDD; SSD usa TRIM. Copias 3-2-1. Incremental: todas; diferencial: completa + última.' },
          { t: 'Comprimir es quitar redundancia', d: 'RLE cuenta repeticiones; Huffman da códigos cortos a lo frecuente; LZ77 apunta a lo ya escrito.' }
        ]) + '</div>';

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
