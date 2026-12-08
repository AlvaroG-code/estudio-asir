/* Guía de estudio de Redes. */
(function () {
  'use strict';

  var ETAPAS = [
    { t: 'Lo básico: IP, binario y máscara', meta: 'Saber qué parte de una IP es red y qué parte es host.', items: [
      ['Leer «Lo básico: IP y máscara» y jugar con los interruptores', 'redes/fundamentos'],
      ['Saber de memoria: 128, 64, 32, 16, 8, 4, 2, 1', 'redes/fundamentos'],
      ['Comprobar si dos equipos están en la misma red', 'redes/fundamentos']
    ] },
    { t: 'El número mágico: red, broadcast y rango', meta: 'Sacar la red y el broadcast de cualquier IP en menos de un minuto.', items: [
      ['Leer «Subnetting fácil» y probar la calculadora explicada', 'redes/subnetting'],
      ['Memorizar la tabla de máscaras (/24 a /30)', 'redes/subnetting'],
      ['Hacer 5 ejercicios seguidos bien del nivel 1 y del nivel 2', 'redes/practica']
    ] },
    { t: 'Subnetting de tamaño fijo', meta: 'Dividir una red en N subredes iguales con el método de 4 pasos.', items: [
      ['Ver los dos ejemplos resueltos', 'redes/subnetting'],
      ['Hacer los ejercicios A y B del profe (fijo)', 'redes/practica?t=profe'],
      ['Hacer 3 ejercicios bien del nivel 4', 'redes/practica']
    ] },
    { t: 'VLSM', meta: 'Repartir una red entre departamentos de distinto tamaño y enlaces /30.', items: [
      ['Leer «VLSM paso a paso» y usar el asistente con los ejemplos', 'redes/vlsm'],
      ['Hacer los ejercicios A y B del profe (VLSM)', 'redes/practica?t=profe'],
      ['Hacer 3 ejercicios bien del nivel 5', 'redes/practica'],
      ['Hacer el test de subnetting (objetivo: 8 de 10)', 'redes/test']
    ] },
    { t: 'Montar la red en Packet Tracer', meta: 'Pasar de la tabla de direccionamiento a una red que hace ping.', items: [
      ['Seguir el asistente «Montar la red» con Packet Tracer abierto', 'redes/montaje'],
      ['Hacer los retos del entrenador de CLI', 'redes/cli'],
      ['Repasar la chuleta de comandos', 'redes/comandos']
    ] },
    { t: 'Rutas por defecto, Wi‑Fi, NAT y teoría', meta: 'Cubrir lo que sale en las prácticas de repaso y las preguntas de teoría.', items: [
      ['Hacer la práctica «Red completa de una empresa»', 'redes/repaso'],
      ['Hacer la práctica «VLSM e inalámbricas»', 'redes/repaso?t=wifi'],
      ['Leer las fichas de teoría y pasar las tarjetas de memoria', 'redes/teoria'],
      ['Hacer el test de teoría', 'redes/test?t=teoria']
    ] },
    { t: 'Simulacro', meta: 'Hacer una red completa tú solo, con tiempo.', items: [
      ['Hacer un simulacro completo con cronómetro', 'redes/practica?t=simulacro'],
      ['Repasar el diagnóstico de fallos y la checklist de entrega', 'redes/diagnostico'],
      ['Probar el generador con un enunciado inventado', 'redes/generador']
    ] }
  ];

  App.pagina('redes', {
    titulo: 'Guía de estudio',
    render: function (c) {
      var total = 0, hechos = 0;
      var etapas = ETAPAS.map(function (e, i) {
        var items = e.items.map(function (it, j) {
          var id = 'guia:redes:' + i + ':' + j;
          total++; if (Almacen.hecho(id)) hechos++;
          return { id: id, html: it[0] + ' · <a href="#/' + it[1] + '">ir</a>' };
        });
        var n = items.filter(function (x) { return Almacen.hecho(x.id); }).length;
        return '<details class="tarjeta etapa"' + (n < items.length && !ETAPAS.abierta ? (ETAPAS.abierta = true, ' open') : '') + '>' +
          '<summary><span class="num">' + (i + 1) + '</span><span>' + e.t + '</span><span class="cuenta">' + n + ' / ' + items.length + '</span></summary>' +
          '<p class="suave">Objetivo: ' + e.meta + '</p>' + UI.casillas(items) + '</details>';
      }).join('');
      ETAPAS.abierta = false;
      var pct = Math.round(hechos * 100 / total);

      c.innerHTML =
        '<div class="ceja">Planificación y administración de redes · UD2</div>' +
        '<h1>Guía de estudio</h1>' +
        '<p class="entrada">Vamos a ir de cero a montar una red entera: primero el cálculo en papel y después Packet Tracer. Sigue las 7 etapas en orden y marca lo que vayas haciendo.</p>' +
        '<div class="tarjeta"><b id="g-txt">Tu progreso: ' + hechos + ' de ' + total + ' tareas</b><div class="progreso" style="margin-top:.5rem"><span id="g-barra" style="width:' + pct + '%"></span></div></div>' +
        '<h2>Las 7 etapas</h2>' + etapas +
        '<h2>Si vas justo de tiempo</h2>' +
        UI.tabla(['Tiempo', 'Qué hacer'], [
          ['3 días o más', 'Día 1: etapas 1 a 3. Día 2: etapas 4 y 5. Día 3: etapas 6 y 7.'],
          ['1 día', 'Etapa 2 (número mágico), etapa 4 (VLSM), el asistente de montaje y un simulacro.'],
          ['1 hora', 'El método en una tarjeta (abajo), 3 ejercicios de VLSM y la checklist de entrega.']
        ]) +
        '<h2>El método en una tarjeta</h2>' +
        '<div class="dos"><div class="tarjeta"><h3>Calcular (VLSM)</h3>' +
        UI.pasos([
          { d: 'Ordena de mayor a menor número de hosts. Los enlaces entre routers van al final.' },
          { d: 'Busca el bloque: el menor 2ⁿ que cumpla 2ⁿ − 2 ≥ hosts. Prefijo = 32 − n.' },
          { d: 'La red es la primera dirección libre. Broadcast = red + bloque − 1.' },
          { d: 'La siguiente subred empieza en broadcast + 1. Repite.' }
        ]) + '</div><div class="tarjeta"><h3>Montar (Packet Tracer)</h3>' +
        UI.pasos([
          { d: 'Tabla de direccionamiento en papel antes de tocar nada.' },
          { d: 'Topología, cables y nombres.' },
          { d: 'Interfaces de los routers: <code>ip address</code> y <code>no shutdown</code>.' },
          { d: 'IP estáticas y DHCP.' },
          { d: 'Rutas: estáticas, por defecto o RIP.' },
          { d: 'Wi‑Fi, comprobar con ping y guardar.' }
        ]) + '</div></div>' +
        UI.aviso('tip', 'Regla para contar hosts', '<p>Cuenta todo lo que lleva IP: PCs, servidores, puntos de acceso y la interfaz del router. Si el enunciado dice «hosts utilizables», ese número ya es el total y no hay que sumar nada.</p>') +
        '<div class="botones"><button type="button" class="btn sec mini" id="borrar-progreso">Borrar mi progreso</button></div>';

      c.addEventListener('change', function () {
        var todas = c.querySelectorAll('[data-casilla]'), ok = c.querySelectorAll('[data-casilla]:checked').length;
        c.querySelector('#g-txt').textContent = 'Tu progreso: ' + ok + ' de ' + todas.length + ' tareas';
        c.querySelector('#g-barra').style.width = Math.round(ok * 100 / todas.length) + '%';
        c.querySelectorAll('.etapa').forEach(function (d) {
          d.querySelector('.cuenta').textContent = d.querySelectorAll('[data-casilla]:checked').length + ' / ' + d.querySelectorAll('[data-casilla]').length;
        });
      });
      c.querySelector('#borrar-progreso').addEventListener('click', function () {
        if (confirm('¿Borrar todo el progreso guardado en este navegador?')) { Almacen.borrar(); location.reload(); }
      });
    }
  });
})();
