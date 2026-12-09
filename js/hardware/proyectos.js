/* Los 3 proyectos de investigación de la UT1: qué pide cada parte, con definiciones cortas. */
(function () {
  'use strict';

  function parte(n, titulo, pide, defs) {
    return '<div class="tarjeta"><h3>Parte ' + n + ' · ' + titulo + '</h3><p><b>Qué piden:</b> ' + pide + '</p>' +
      (defs && defs.length ? UI.tabla(['Concepto', 'Definición corta'], defs.map(function (d) { return ['<b>' + d[0] + '</b>', d[1]]; })) : '') + '</div>';
  }

  var REQUISITOS = '<ul><li>Portada, índice automático, números de página y encabezado con nombre y grupo.</li><li>Imágenes con pie de foto.</li><li>Bibliografía en APA (si falta: −2 puntos).</li><li>Entrega en PDF y en plazo (fuera de plazo: un 0).</li><li>Cada falta de ortografía: −0,5. Copiar o no citar fuentes: hasta un 0.</li></ul>';

  var P = {
    p1: function () {
      return '<p class="entrada">Investigar conectores, puertos, placas base y refrigeración. <b>Extensión: 10 a 15 páginas.</b></p>' +
        parte(1, 'Investigación teórica (2 puntos)', 'responder 5 preguntas razonadas.', [
          ['USB 3.0 Tipo A vs Micro-USB 3.0', 'Van igual de rápido: 5 Gbps. La velocidad la marca el estándar (3.0), no la forma del conector.'],
          ['Thunderbolt', 'Conector de Intel (hoy con forma USB-C). TB1: 10 Gbps · TB2: 20 · TB3 y TB4: 40 · TB5: hasta 120 Gbps.'],
          ['¿VGA es digital y obsoleto?', 'Falso a medias: VGA es <b>analógico</b>, no digital. Sí está prácticamente obsoleto.'],
          ['Control del ventilador', 'Sí se puede. Los ventiladores de 4 pines usan <b>PWM</b> (la placa varía la velocidad según la temperatura). Se ajusta en la BIOS/UEFI con curvas de ventilación o con programas como Fan Control.'],
          ['ITX vs ATX', 'Mini-ITX es más pequeña (17 × 17 cm) que ATX (30,5 × 24,4 cm): menos ranuras, menos RAM, menos refrigeración.']
        ]) +
        parte(2, 'Tabla comparativa de conectores (1,5 puntos)', 'una tabla con USB 2.0, USB 3.0, USB-C, Micro-USB, HDMI, DisplayPort, VGA y Thunderbolt indicando tipo de señal, velocidad máxima, año, ventajas, inconvenientes y uso.', [
          ['Tipo de señal', 'Si el conector lleva datos, vídeo o los dos.'],
          ['DisplayPort', 'Conector de vídeo y audio digital pensado para monitores de PC. Admite varias pantallas en cadena y altas tasas de refresco.'],
          ['USB-C', 'Es la <b>forma</b> del conector (reversible), no una velocidad: puede llevar USB 2.0, 3.x, USB4 o Thunderbolt.'],
          ['Micro-USB', 'Conector pequeño de móviles antiguos, casi siempre USB 2.0. Lo ha sustituido el USB-C.']
        ]) +
        parte(3, 'Investigación de placas base (1,5 puntos)', 'una ficha de 3 placas reales (marca y modelo, formato, socket, RAM, USB, ranuras PCIe y precio) y elegir cuál para oficina, gaming y servidor doméstico, justificándolo.', [
          ['Socket', 'Zócalo del procesador. Marca qué CPU se puede poner (AM5, LGA 1700…).'],
          ['Ranura PCIe', 'Ranura de expansión para la gráfica, tarjetas de red, SSD NVMe…'],
          ['Chipset', 'Chip de la placa que decide qué funciones tiene (USB, PCIe, overclock).']
        ]) +
        parte(4, 'Sistemas de refrigeración (1,5 puntos)', 'explicar funcionamiento, ventajas, inconvenientes y precio de 3 sistemas, con imágenes y pie de foto.', [
          ['Ventilación por aire', 'Un disipador metálico con heatpipes saca el calor de la CPU y un ventilador lo expulsa. Barato y sin mantenimiento; más ruido y tamaño.'],
          ['Líquida AIO (todo en uno)', 'Circuito cerrado de fábrica: bomba, tubos y radiador con ventiladores. Enfría más y queda limpio; más caro y la bomba puede fallar.'],
          ['Líquida personalizada', 'Circuito montado a mano (bloques, depósito, tubos, radiadores). El mejor rendimiento y estética; muy caro, riesgo de fugas y mantenimiento.'],
          ['Pasta térmica', 'Pasta entre CPU y disipador para que el calor pase mejor.']
        ]) +
        parte(5, 'Actividad práctica (1 punto)', 'fotos o capturas, con una etiqueta señalando cada cosa, de: un USB Tipo A, un USB-C, un HDMI, un DisplayPort, un ventilador de CPU y una placa base.') +
        parte(6, 'Caso práctico (1,5 puntos)', 'un cliente quiere un ordenador pequeño para web, ofimática y videollamadas. Elegir placa, puertos imprescindibles, refrigeración y ventajas.', [
          ['Respuesta razonable', '<b>Mini-ITX</b> (ocupa poco), procesador con gráfica integrada, <b>refrigeración por aire</b> de perfil bajo (gasta poco y no necesita más). Puertos: USB-A y USB-C, HDMI o DisplayPort, red RJ45 o Wi-Fi, jack de audio para los cascos, Bluetooth y una webcam por USB.']
        ]) +
        parte(7, 'Conclusiones (0,5 puntos)', 'una conclusión personal de 300 a 500 palabras: qué has aprendido, qué tecnologías son más importantes hoy, qué conectores desaparecerán (VGA, DVI, Micro-USB, en favor de USB-C) y qué ventaja tiene conocer el hardware.') +
        '<h2>Presentación (0,5 puntos)</h2>' + REQUISITOS;
    },
    p2: function () {
      return '<p class="entrada">Investigar qué pasa desde que pulsas el botón hasta que carga el sistema, y qué significan los pitidos de la BIOS. <b>Extensión mínima: 3 páginas.</b></p>' +
        parte(1, 'Proceso de arranque (2,5 puntos)', 'explicar brevemente cada fase.', [
          ['1. Encendido', 'La fuente comprueba que la corriente es estable y envía la señal <b>Power Good</b>; la CPU se inicia.'],
          ['2. BIOS/UEFI', 'La CPU ejecuta el firmware guardado en el chip de la placa.'],
          ['3. POST', 'Power-On Self Test: autodiagnóstico de CPU, RAM, gráfica y teclado. Si algo falla, avisa con pitidos.'],
          ['4. Detección de hardware', 'Reconoce discos, USB y tarjetas, y les asigna recursos.'],
          ['5. Dispositivo de arranque', 'Mira el orden de arranque (disco, USB, red) y busca un gestor de arranque: MBR o partición EFI.'],
          ['6. Carga del sistema', 'El gestor de arranque (Windows Boot Manager, GRUB) carga el kernel en la RAM y este toma el control.']
        ]) +
        parte(2, 'Códigos sonoros de la BIOS (2,5 puntos)', 'responder 5 preguntas y poner 3 ejemplos.', [
          ['Para qué sirven', 'Avisan de un fallo de hardware cuando todavía no hay imagen en pantalla.'],
          ['Qué los emite', 'El <b>altavoz interno</b> (speaker o zumbador) conectado a la placa.'],
          ['Un pitido corto', 'Normalmente, que el POST ha ido bien.'],
          ['Varios pitidos', 'Fallos de RAM, gráfica, procesador o placa. Cambian según el fabricante (AMI, Award, Phoenix).'],
          ['Ejemplo · AMI: 1 largo y 2 cortos', 'Error de la tarjeta gráfica.'],
          ['Ejemplo · Award: pitidos largos repetidos', 'Error de la memoria RAM.'],
          ['Ejemplo · AMI: 5 cortos', 'Error del procesador.']
        ]) +
        UI.aviso('ojo', 'Mira el manual', '<p>Cada fabricante tiene su tabla de pitidos. En el trabajo di siempre de qué BIOS es el ejemplo y cita la fuente.</p>') +
        parte(3, 'Caso práctico (2,5 puntos)', 'un PC no da imagen y pita varias veces seguidas.', [
          ['¿En qué fase?', 'En el <b>POST</b>.'],
          ['¿Qué falla?', 'Lo más probable: la RAM o la tarjeta gráfica.'],
          ['¿Qué comprobar?', 'Contar los pitidos y buscarlos en el manual de la placa; quitar y volver a poner la RAM (limpiar contactos, probar un módulo cada vez); revisar la gráfica y su alimentación; probar con la gráfica integrada; resetear la BIOS (pila o jumper CMOS).']
        ]) +
        '<h2>Presentación y fuentes (2,5 puntos)</h2>' + REQUISITOS;
    },
    p3: function () {
      return '<p class="entrada">Medir el rendimiento de un ordenador con programas de diagnóstico y decidir para qué sirve. <b>Extensión mínima: 3 páginas.</b></p>' +
        parte(1, 'Identificación del hardware (2 puntos)', 'una ficha con marca y modelo, procesador, núcleos e hilos, RAM y su tipo, almacenamiento y su tipo, gráfica y sistema operativo, con captura.', [
          ['Núcleo', 'Unidad del procesador que ejecuta tareas. Más núcleos = más cosas a la vez.'],
          ['Hilo', 'Tarea que puede llevar cada núcleo. Con Hyper-Threading o SMT, cada núcleo lleva 2.'],
          ['SSD NVMe', 'SSD que va por PCIe (ranura M.2). Mucho más rápido que un SSD SATA.'],
          ['Dónde mirarlo', 'Administrador de tareas, ' + '<code>msinfo32</code>' + ', CPU-Z o HWiNFO.']
        ]) +
        parte(2, 'Prueba de CPU (2 puntos)', 'pasar Cinebench y anotar puntuación, temperatura máxima y uso de CPU; decir si la temperatura es buena y si el rendimiento es estable.', [
          ['Cinebench', 'Benchmark que renderiza una imagen 3D con la CPU y da una puntuación.'],
          ['Benchmark', 'Prueba que mide el rendimiento con una puntuación para comparar.'],
          ['Temperatura adecuada', 'Con carga, por debajo de unos 85 °C está bien. Si se acerca a 95-100 °C baja la velocidad sola.'],
          ['Thermal throttling', 'Cuando la CPU se calienta demasiado y baja su velocidad para protegerse. Señal de que el rendimiento no es estable.']
        ]) +
        parte(3, 'Prueba de RAM (1 punto)', 'con CPU-Z o HWiNFO: cantidad, tipo, frecuencia y si va en Single o Dual Channel; decir si está bien y qué mejorarías.', [
          ['Single Channel', 'Un solo módulo (o canal) trabajando.'],
          ['Dual Channel', 'Dos módulos iguales en las ranuras correctas trabajando a la vez: casi el doble de ancho de banda.'],
          ['Ojo con la frecuencia', 'CPU-Z muestra la mitad (DRAM Frequency). Una DDR4-3200 aparece como 1600 MHz.']
        ]) +
        parte(4, 'Prueba de almacenamiento (2 puntos)', 'con CrystalDiskMark: lectura y escritura secuencial y tipo de unidad; decir si cuadra con el tipo y qué ventajas tiene.', [
          ['CrystalDiskMark', 'Mide la velocidad de lectura y escritura del disco en MB/s.'],
          ['Valores normales', 'HDD: 100-200 MB/s. SSD SATA: unos 550 MB/s. SSD NVMe: de 2000 a más de 7000 MB/s.'],
          ['Secuencial', 'Leer o escribir archivos grandes seguidos. Es el número más alto de la prueba.']
        ]) +
        parte(5, 'Prueba gráfica (1 punto)', 'con FurMark o Unigine Heaven: FPS medios, temperatura máxima y uso de GPU; decir si funciona bien y si hay problemas de temperatura.', [
          ['FPS', 'Imágenes por segundo. Más de 60 se ve fluido.'],
          ['FurMark', 'Prueba de estrés: pone la GPU al máximo para ver su temperatura y estabilidad.'],
          ['Unigine Heaven', 'Benchmark con una escena 3D que da FPS y una puntuación.']
        ]) +
        parte(6, 'Análisis global (1 punto)', 'conclusión: para qué tareas lo recomiendas, si vale para ofimática, juegos y edición de vídeo, qué componente lo limita más (el cuello de botella) y qué mejorarías con 200 €.', [
          ['Cuello de botella', 'El componente más lento, que frena a los demás.'],
          ['Mejoras típicas con 200 €', 'Pasar de HDD a SSD, añadir RAM para tener Dual Channel o una gráfica dedicada de gama de entrada.']
        ]) +
        '<h2>Presentación, capturas y formato (1 punto)</h2>' + REQUISITOS;
    }
  };

  App.pagina('hardware/proyectos', {
    titulo: 'Los 3 proyectos',
    render: function (c, params) {
      c.innerHTML = '<div class="ceja">Proyectos de investigación · UT1</div><h1>Los 3 proyectos</h1>' +
        '<p class="entrada">Para cada proyecto: qué pide cada parte, lo que vale y una definición corta de cada concepto. Es para saber por dónde ir, no para copiarlo: el trabajo hay que redactarlo y citar las fuentes.</p><div id="pr"></div>';
      UI.pestanas(c.querySelector('#pr'), [
        { id: 'p1', titulo: '1 · Conectores y componentes', render: function (el) { el.innerHTML = P.p1(); } },
        { id: 'p2', titulo: '2 · Arranque y pitidos', render: function (el) { el.innerHTML = P.p2(); } },
        { id: 'p3', titulo: '3 · Rendimiento', render: function (el) { el.innerHTML = P.p3(); } }
      ], params.t || 'p1');
    }
  });
})();
