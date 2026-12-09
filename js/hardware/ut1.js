/* UT1 · Arquitectura del ordenador y componentes. */
(function () {
  'use strict';
  window.Hardware = window.Hardware || {};
  function k(t) { return '<code>' + UI.esc(t) + '</code>'; }

  /* ───────── Simulador del ciclo de instrucción ───────── */
  var PIEZAS = {
    uc: ['Unidad de control', [['pc', 'PC · Contador de programa'], ['ri', 'RI · Registro de instrucción'], ['d', 'D · Decodificador'], ['s', 'S · Secuenciador'], ['r', 'R · Reloj']]],
    alu: ['ALU', [['rea', 'Registro de entrada A'], ['reb', 'Registro de entrada B'], ['cop', 'COP · Circuito operacional'], ['ra', 'RA · Acumulador'], ['re', 'RE · Registro de estado']]],
    mem: ['Memoria principal', [['rdm', 'RDM · Registro de dirección'], ['sm', 'SM · Selector de memoria'], ['celdas', 'Celdas de memoria'], ['rim', 'RIM · Registro de intercambio']]],
    bus: ['Bus del sistema', [['bd', 'Bus de direcciones (lugar)'], ['bdat', 'Bus de datos (datos)'], ['bc', 'Bus de control (órdenes)']]]
  };
  var CICLO = [
    { f: 'Búsqueda', on: ['pc', 'rdm', 'bd'], t: 'El PC tiene la dirección de la siguiente instrucción. Se copia al RDM de la memoria por el bus de direcciones.' },
    { f: 'Búsqueda', on: ['s', 'bc', 'sm', 'celdas', 'rim'], t: 'La unidad de control manda la orden de leer por el bus de control. El selector busca la celda y su contenido pasa al RIM.' },
    { f: 'Búsqueda', on: ['rim', 'bdat', 'ri'], t: 'La instrucción viaja del RIM al RI por el bus de datos.' },
    { f: 'Búsqueda', on: ['pc'], t: 'El PC se incrementa: ya apunta a la instrucción que irá después.' },
    { f: 'Ejecución', on: ['ri', 'd'], t: 'El decodificador mira el código de operación (por ejemplo, SUMAR) y las direcciones de los datos.' },
    { f: 'Ejecución', on: ['rdm', 'celdas', 'rim', 'bdat', 'rea', 'reb'], t: 'Se leen de memoria los dos operandos y se guardan en los registros de entrada A y B de la ALU.' },
    { f: 'Ejecución', on: ['s', 'r', 'cop'], t: 'El secuenciador, al ritmo del reloj, manda microórdenes al circuito operacional: «suma».' },
    { f: 'Ejecución', on: ['cop', 'ra', 're'], t: 'El resultado queda en el acumulador. El registro de estado apunta cómo fue (por ejemplo, si dio cero o se desbordó).' },
    { f: 'Ejecución', on: ['ra', 'rim', 'rdm', 'celdas'], t: 'El resultado se guarda en memoria principal y vuelta a empezar con la siguiente instrucción.' }
  ];

  App.pagina('hardware/arquitectura', {
    titulo: 'Arquitectura del ordenador',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">UT1 · 1 de 2</div><h1>Arquitectura del ordenador</h1>' +
        '<p class="entrada">La arquitectura son las partes que forman el ordenador y cómo se hablan entre ellas. Lo vamos a ver como una cocina: el procesador es el cocinero, la memoria es la encimera y el bus son los pasillos.</p>' +

        '<h2>1. Hardware y software</h2>' +
        UI.tabla(['', 'Qué es', 'Ejemplo'], [
          ['<b>Hardware</b> (parte física)', 'Circuitos y componentes electrónicos. Lo que se puede tocar.', 'Procesador, RAM, disco'],
          ['<b>Software</b> (parte lógica)', 'Los programas y los datos que procesan. Sin software el ordenador no hace nada.', 'Windows, un navegador, tus fotos']
        ]) +
        '<p>Físicamente, un ordenador es <b>procesador + memoria principal + periféricos</b>. El procesador y la memoria principal juntos forman la <b>UCP</b> (Unidad Central de Proceso).</p>' +

        '<h2>2. El procesador por dentro</h2><div class="dos"><div class="tarjeta"><h3>Unidad de control (UC)</h3><p>El jefe. Tiene tres funciones:</p><ul>' +
        '<li>Interpreta las instrucciones del programa.</li><li>Da órdenes al resto: memoria, ALU, periféricos.</li><li>Atiende las <b>interrupciones</b> (pulsar una tecla, la impresora sin papel…).</li></ul></div>' +
        '<div class="tarjeta"><h3>Unidad aritmético-lógica (ALU)</h3><p>La calculadora. Hace operaciones <b>aritméticas</b> (sumar, multiplicar) y <b>lógicas</b> (comparar). Recibe los datos de la UC y devuelve el resultado a la memoria.</p></div></div>' +
        UI.tabla(['Pieza', 'Dónde', 'Qué hace'], [
          [k('PC') + ' o CI · Contador de programa', 'UC', 'Guarda la dirección de la <b>siguiente</b> instrucción.'],
          [k('RI') + ' · Registro de instrucción', 'UC', 'Guarda la instrucción que se ejecuta <b>ahora</b> (código de operación + direcciones de los datos).'],
          [k('D') + ' · Decodificador', 'UC', 'Saca el código de operación y averigua qué hay que hacer.'],
          [k('S') + ' · Secuenciador', 'UC', 'Envía microórdenes, al ritmo del reloj, para ejecutar la instrucción paso a paso.'],
          [k('R') + ' · Reloj', 'UC', 'Da pulsos a intervalos fijos: marca cuándo empieza y acaba cada operación.'],
          [k('COP') + ' · Circuito operacional', 'ALU', 'Hace la operación (aritmética o lógica).'],
          ['Registros de entrada A y B', 'ALU', 'Guardan los datos con los que se opera y resultados intermedios.'],
          [k('RE') + ' · Registro de estado', 'ALU', 'Apunta cómo fue la última operación, para tenerlo en cuenta después.'],
          [k('RA') + ' · Acumulador', 'ALU', 'Guarda el resultado de la operación.']
        ]) +
        UI.aviso('tip', 'Truco para no liarte', '<p>Los de la UC <b>controlan</b> (qué instrucción, cuál sigue, cuándo). Los de la ALU <b>calculan</b> (datos, resultado, cómo salió).</p>') +

        '<h2>3. La memoria principal</h2>' +
        UI.tabla(['', 'RAM', 'ROM'], [['Significa', 'Random Access Memory', 'Read Only Memory'], ['¿Se borra al apagar?', 'Sí: es <b>volátil</b>', 'No: <b>no volátil</b>'], ['Lectura y escritura', 'Las dos', 'Solo lectura'], ['Para qué', 'Programas y datos en uso', 'Datos básicos y de arranque']]) +
        UI.tabla(['Pieza', 'Qué hace'], [
          [k('RDM') + ' · Registro de dirección de memoria', 'La dirección de la celda que se va a leer o escribir.'],
          [k('RIM') + ' · Registro de intercambio de memoria', 'Por donde entran y salen los datos de la memoria.'],
          [k('SM') + ' · Selector de memoria', 'Conecta la celda indicada en el RDM con el RIM cuando hay orden de leer o escribir.'],
          ['Celdas', 'Donde se guarda la información.']
        ]) +

        '<h2>4. El bus del sistema</h2><p>Los cables que comunican la UCP con el resto. Transmite <b>en paralelo</b>: varios bits a la vez.</p>' +
        UI.tabla(['Bus', 'Lleva', 'Para recordarlo'], [['Bus de datos', 'Los datos', '<b>qué</b>'], ['Bus de direcciones', 'La dirección de memoria', '<b>dónde</b>'], ['Bus de control', 'Las órdenes (leer, escribir…)', '<b>qué hacer</b>']]) +

        '<h2>5. Mira cómo se ejecuta una instrucción</h2><p>Pulsa «Siguiente» y verás qué piezas trabajan en cada momento para ejecutar una SUMA.</p>' +
        '<div class="tarjeta"><div class="ciclo" id="ci-dib"></div><div class="aviso tip" id="ci-txt"></div>' +
        '<div class="botones"><button type="button" class="btn sec" id="ci-ant">← Anterior</button><button type="button" class="btn" id="ci-sig">Siguiente →</button><span class="suave" id="ci-num"></span></div></div>' +

        '<h2>6. Von Neumann y Harvard</h2>' +
        UI.tabla(['', 'Von Neumann (1945)', 'Harvard'], [
          ['Programa y datos', 'En la <b>misma</b> memoria', 'En memorias <b>separadas</b>'], ['Buses', 'Uno compartido', 'Independientes para instrucciones y datos'],
          ['Ventaja', 'Flexible: cambias de programa sin tocar el hardware', 'Puede leer instrucción y dato a la vez'], ['Dónde', 'La mayoría de ordenadores', 'Microcontroladores, procesadores de señal']
        ]) +

        '<h2>7. Software base y de aplicación</h2>' +
        UI.tabla(['Tipo', 'Qué es', 'Ejemplos'], [
          ['<b>Software base</b> (sistema operativo)', 'Imprescindible. Hace de puente entre el usuario y el hardware.', 'Windows, Linux, Unix'],
          ['Aplicación sectorial (vertical)', 'Para un tipo concreto de usuario', 'Programas para médicos, ingenieros'],
          ['Aplicación funcional (horizontal)', 'Para muchos usuarios, personalizable', 'Nóminas, facturación'],
          ['Genéricos', 'Uso general para todo el mundo', 'Procesador de textos, hoja de cálculo'],
          ['De desarrollo', 'Para programadores', 'Compiladores, gestores de bases de datos'],
          ['Ocio', 'Entretenimiento', 'Juegos']
        ]) +

        '<h2>8. Las preguntas del tema</h2>' +
        '<details class="sol"><summary>¿Qué es la ley de Moore? ¿Se cumple hoy?</summary><p>Gordon Moore (Intel) observó en 1965 que el número de transistores de un chip se duplica cada poco tiempo; en 1975 lo fijó en unos <b>2 años</b>. Hoy se cumple cada vez menos: los transistores están cerca de su límite físico y fabricarlos cuesta mucho más. Se sigue mejorando con otras técnicas, como los chiplets o apilar capas en 3D.</p></details>' +
        '<details class="sol"><summary>¿Qué diferencia hay entre x86 y ARM?</summary>' + UI.tabla(['', 'x86', 'ARM'], [['Tipo', 'CISC: muchas instrucciones complejas', 'RISC: pocas instrucciones simples'], ['Consumo', 'Más alto', 'Muy bajo'], ['Fabricantes', 'Intel y AMD', 'Diseña ARM; fabrican Apple, Qualcomm, Samsung…'], ['Dónde', 'PC de sobremesa, portátiles, servidores', 'Móviles, tabletas, Mac con chip M y cada vez más portátiles y servidores']]) + '</details>' +
        '<details class="sol"><summary>¿Qué tiene que ver la IA con los procesadores?</summary><p>Los procesadores actuales usan <b>machine learning</b> (el sistema aprende solo a partir de muchos datos ya clasificados), <b>deep learning</b> y redes neuronales. Muchos llevan una unidad específica para IA, la NPU.</p></details>';

      var dib = c.querySelector('#ci-dib'), txt = c.querySelector('#ci-txt'), num = c.querySelector('#ci-num'), paso = 0;
      dib.innerHTML = Object.keys(PIEZAS).map(function (id) {
        return '<div class="ciclo-caja ' + id + '"><b>' + PIEZAS[id][0] + '</b>' + PIEZAS[id][1].map(function (p) { return '<span data-p="' + p[0] + '">' + p[1] + '</span>'; }).join('') + '</div>';
      }).join('');
      function pintar() {
        var p = CICLO[paso];
        dib.querySelectorAll('[data-p]').forEach(function (e) { e.classList.toggle('on', p.on.indexOf(e.dataset.p) >= 0); });
        txt.innerHTML = '<b class="tit">Fase de ' + p.f.toLowerCase() + ' · paso ' + (paso + 1) + '</b><p>' + p.t + '</p>';
        num.textContent = (paso + 1) + ' de ' + CICLO.length;
        c.querySelector('#ci-ant').disabled = paso === 0;
        c.querySelector('#ci-sig').textContent = paso === CICLO.length - 1 ? 'Volver a empezar ↺' : 'Siguiente →';
      }
      c.querySelector('#ci-ant').addEventListener('click', function () { paso = Math.max(0, paso - 1); pintar(); });
      c.querySelector('#ci-sig').addEventListener('click', function () { paso = (paso + 1) % CICLO.length; pintar(); });
      pintar();
    }
  });

  /* ───────── Componentes y conectores ───────── */
  var VELOCIDADES = [['USB 2.0', 0.48], ['USB 3.0', 5], ['USB 3.1', 10], ['USB 3.2', 20], ['SATA III', 6], ['USB4 / Thunderbolt 4', 40], ['Thunderbolt 5', 120]];
  function duracion(s) {
    if (s < 1) return 'menos de 1 s';
    if (s < 60) return Math.round(s) + ' s';
    var m = Math.floor(s / 60), r = Math.round(s % 60);
    return m + ' min' + (r ? ' ' + r + ' s' : '');
  }

  App.pagina('hardware/componentes', {
    titulo: 'Componentes y conectores',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">UT1 · 2 de 2</div><h1>Componentes y conectores</h1>' +
        '<p class="entrada">Las piezas que hay dentro de la caja y los conectores para enchufarle cosas. Aquí lo importante es saber para qué sirve cada una y quedarse con unos pocos números.</p>' +

        '<h2>1. La placa base</h2><p>Es la pieza principal: una placa de circuito impreso que <b>conecta y comunica</b> todos los componentes (procesador, RAM, gráfica, discos, fuente, tarjetas de expansión y puertos).</p>' +
        UI.tabla(['Formato', 'Medidas', 'Ranuras de expansión', 'Para qué equipos', 'A favor', 'En contra'], [
          ['E-ATX', '30,5 × 33 cm', '7 o más', 'Estaciones de trabajo, servidores, gaming de gama alta', 'Muchas ranuras de RAM y PCIe', 'Cara y necesita caja grande'],
          ['ATX', '30,5 × 24,4 cm', '7', 'Sobremesa y gaming', 'El estándar: mucha expansión', 'Caja mediana o grande'],
          ['Micro-ATX', '24,4 × 24,4 cm', '4', 'Oficina y equipos domésticos', 'Barata y compacta', 'Menos ranuras'],
          ['Mini-ITX', '17 × 17 cm', '1', 'Equipos pequeños y multimedia', 'Muy pequeña', 'Solo 1 ranura, poca RAM, refrigeración justa']
        ]) +
        UI.tabla(['Pieza', 'Qué es'], [
          ['<b>Socket</b>', 'El zócalo donde va el procesador. Cada familia tiene el suyo y solo vale un procesador compatible. Intel: LGA 1200, LGA 1700, LGA 1851. AMD: AM4, AM5.'],
          ['<b>BIOS</b>', 'Basic Input/Output System. <b>Firmware</b> (programa de bajo nivel que controla el hardware) guardado en un chip de la placa. Es lo primero que se ejecuta: comprueba el hardware, inicia los dispositivos y arranca el sistema operativo.'],
          ['<b>UEFI</b>', 'La evolución moderna de la BIOS: interfaz gráfica, ratón, discos grandes, arranque más rápido y más seguridad. Aunque la seguimos llamando BIOS.']
        ]) +

        '<h2>2. La memoria RAM</h2><p>Guarda <b>temporalmente</b> lo que está usando la CPU: el sistema operativo, los programas abiertos y sus datos. Es <b>volátil</b>: se borra al apagar.</p>' +
        UI.tabla(['Característica', 'Qué mide', 'Ejemplo', 'Mejor si…'], [
          ['Capacidad', 'Cuántos datos caben', '8, 16, 32 GB', 'Es mayor'], ['Frecuencia', 'Velocidad, en MT/s', 'DDR4-3200, DDR5-6000', 'Es mayor'], ['Latencia', 'Lo que tarda en responder', 'CL16, CL30', 'Es menor']
        ]) +
        UI.tabla(['', 'DDR3', 'DDR4', 'DDR5'], [['Pines', '240', '288', '288'], ['Voltaje', '1,5 V', '1,2 V', '1,1 V'], ['Velocidad típica', '800-2133 MT/s', '2133-5000+ MT/s', '4800-8400+ MT/s'], ['Año', '2007', '2014', '2020'], ['Hoy', 'Obsoleta', 'Muy usada', 'Actual']]) +
        UI.aviso('tip', 'Para el examen', '<p>Cada generación: <b>más velocidad y menos voltaje</b>. DDR4 y DDR5 tienen los mismos pines pero no son compatibles: la muesca está en otro sitio.</p>') +

        '<h2>3. La tarjeta gráfica</h2><p>Procesa y genera las imágenes del monitor para quitarle trabajo a la CPU. Su procesador es la <b>GPU</b> (Graphics Processing Unit).</p>' +
        '<div class="dos">' + UI.tabla(['CPU', 'GPU'], [['Pocos núcleos', 'Miles de núcleos'], ['Tareas generales y complejas', 'Muchas tareas simples a la vez (en paralelo)'], ['Mucha capacidad de decisión', 'Especializada en gráficos']]) +
        UI.tabla(['Integrada', 'Dedicada'], [['Dentro del procesador o la placa', 'Tarjeta aparte, en PCI Express'], ['Gasta menos y es más barata', 'Mucho más rendimiento'], ['Usa parte de la RAM', 'Tiene memoria propia (VRAM)'], ['Intel UHD, AMD Radeon Graphics', 'NVIDIA GeForce RTX, AMD Radeon RX']]) + '</div>' +

        '<h2>4. Almacenamiento</h2><p>Guarda la información de forma permanente: no se borra al apagar.</p>' +
        UI.tabla(['', 'HDD (disco duro mecánico)', 'SSD (estado sólido)'], [
          ['Cómo guarda', 'Platos magnéticos que giran y un brazo lector', 'Chips de memoria flash, sin piezas móviles'], ['Velocidad', 'Lenta', 'Muy rápida'], ['Ruido y consumo', 'Hace ruido y gasta más', 'Silencioso y gasta menos'],
          ['Golpes', 'Delicado', 'Más resistente'], ['Precio por GB', 'Más barato', 'Más caro'], ['Capacidades', '500 GB a 8 TB o más', '240 GB a 4 TB…']
        ]) +

        '<h2>5. Conectores externos</h2>' +
        UI.tabla(['Conector', 'Qué lleva', 'Lo que hay que saber'], [
          ['USB Tipo A', 'Datos (y algo de corriente)', 'El rectangular de siempre'], ['USB Tipo C', 'Datos, corriente y vídeo', 'Reversible. La velocidad depende del estándar que use, no de la forma'],
          ['Thunderbolt', 'Datos, vídeo, audio y corriente', 'De Intel, usa conector USB-C. TB3 y TB4: 40 Gbps; TB5: hasta 120 Gbps'],
          ['VGA', 'Vídeo <b>analógico</b>', '15 pines, monitores antiguos, peor calidad'], ['DVI', 'Vídeo digital (y a veces analógico)', 'DVI-D digital, DVI-A analógico, DVI-I los dos'],
          ['HDMI', 'Vídeo y audio digitales', 'Un solo cable; televisores, monitores y consolas; 4K y 8K'], ['Jack 3,5 mm', 'Audio', 'Verde: salida. Rosa: micrófono. Azul: entrada de línea']
        ]) +
        UI.tabla(['Versión USB', 'Velocidad'], [['USB 2.0', '480 Mbps'], ['USB 3.0', '5 Gbps'], ['USB 3.1', '10 Gbps'], ['USB 3.2', '20 Gbps'], ['USB4', 'hasta 40 Gbps']]) +
        '<div class="tarjeta"><h3>¿Cuánto se nota la velocidad?</h3><p>Pon el tamaño de un archivo y mira lo que tardaría en cada conector (velocidad teórica; en la realidad, algo más).</p>' +
        '<div class="campos"><label class="campo">Tamaño del archivo (GB)<input type="number" id="cp-gb" value="10" min="0.1" step="0.1" style="width:8rem"></label></div><div id="cp-res"></div></div>' +

        '<h2>6. Conectores internos</h2>' +
        UI.tabla(['Conector', 'Para qué', 'Detalle'], [
          ['ATX 24 pines', 'Alimentación principal de la placa', 'Chipset, RAM, ranuras PCIe…'], ['ATX12V 4 pines', 'Alimentación del procesador', '2×2 pines, equipos antiguos o de bajo consumo'],
          ['EPS 8 pines', 'Alimentación del procesador', '4×2 pines (suele venir como 4+4), procesadores modernos, más potencia'],
          ['SATA', 'Discos duros, SSD SATA y unidades ópticas', 'Forma de L. SATA III: 6 Gbps']
        ]);

      var gb = c.querySelector('#cp-gb'), res = c.querySelector('#cp-res');
      function calcular() {
        var g = Math.max(0, parseFloat(String(gb.value).replace(',', '.')) || 0);
        var max = HwAlgo.tiempo(g, VELOCIDADES[0][1]) || 1;
        res.innerHTML = VELOCIDADES.map(function (v) {
          var s = HwAlgo.tiempo(g, v[1]);
          return '<div class="vel"><span>' + v[0] + '</span><div class="vel-barra"><i style="width:' + Math.max(1, s * 100 / max) + '%"></i></div><b>' + duracion(s) + '</b></div>';
        }).join('');
      }
      gb.addEventListener('input', calcular);
      calcular();
    }
  });
})();
