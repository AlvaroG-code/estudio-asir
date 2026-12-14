/* Fundamentos de hardware: tests 2 a 5 (el test 1 está en repaso.js).
   20 preguntas cada uno, sacadas de los apuntes de la UT1 y la UT2, sin repetir las del test 1.
   Se corrigen al momento con UI.quiz; las opciones cambian de orden cada vez. */
(function (raiz, fabrica) {
  var T = fabrica();
  if (typeof module === 'object' && module.exports) { module.exports = T; return; }
  raiz.HardwareTests = T;
  T.forEach(function (t) {
    App.pagina(t.ruta, {
      titulo: t.titulo,
      render: function (c) {
        c.innerHTML = '<div class="ceja">Repasar · ' + t.num + ' de 5</div><h1>' + t.titulo + '</h1>' +
          '<p class="entrada">' + t.intro + ' Pulsa una respuesta y te digo al momento si es la buena y por qué.</p>' +
          '<p class="suave">Mejor nota: ' + Almacen.get('nota:' + t.id, 0) + ' de ' + t.preguntas.length + '. Las opciones cambian de orden cada vez que entras o repites.</p><div></div>';
        UI.quiz(c.lastChild, barajar(t));
      }
    });
  });
  /* Tests mixtos de 50: 10 preguntas de cada uno de los 5 tests. El mixto A coge las de posición par
     y el B las impares, así que entre los dos salen las 100 preguntas sin repetir ninguna. */
  var todos = [window.HardwareTest1].concat(T);
  [{ id: 'hw-mixto-a', ruta: 'hardware/mixto-a', letra: 'A', resto: 0 }, { id: 'hw-mixto-b', ruta: 'hardware/mixto-b', letra: 'B', resto: 1 }].forEach(function (m) {
    var titulo = 'Test mixto ' + m.letra + ' · 50 preguntas';
    App.pagina(m.ruta, {
      titulo: titulo,
      render: function (c) {
        var preguntas = [];
        todos.forEach(function (t) { t.preguntas.forEach(function (q, i) { if (i % 2 === m.resto) preguntas.push(q); }); });
        c.innerHTML = '<div class="ceja">Repasar · test mixto ' + m.letra + '</div><h1>' + titulo + '</h1>' +
          '<p class="entrada">Todo el temario mezclado, como en un examen: 10 preguntas de cada uno de los 5 tests. ' +
          'El mixto ' + (m.letra === 'A' ? 'B' : 'A') + ' tiene las otras 50, así que entre los dos salen las 100 preguntas. Pulsa una respuesta y te digo al momento si es la buena y por qué.</p>' +
          '<p class="suave">Mejor nota: ' + Almacen.get('nota:' + m.id, 0) + ' de 50. Las preguntas y las opciones cambian de orden cada vez que entras o repites.</p><div></div>';
        var caja = c.lastChild;
        function mezclar() {
          for (var i = preguntas.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = preguntas[i]; preguntas[i] = preguntas[j]; preguntas[j] = x; }
        }
        function pintar() {
          mezclar();
          UI.quiz(caja, barajar({ id: m.id, preguntas: preguntas }));
          // «Repetir test» vuelve a mezclar preguntas y opciones (se cambia el botón por uno nuevo sin el aviso original)
          var b = caja.querySelector('.repetir'), nuevo = b.cloneNode(true);
          b.parentNode.replaceChild(nuevo, b);
          nuevo.addEventListener('click', function () { pintar(); c.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
        }
        pintar();
      }
    });
  });

  /* Copia del test con las opciones en otro orden (la buena se recoloca). */
  function barajar(t) {
    return { id: t.id, preguntas: t.preguntas.map(function (q) {
      var orden = q.ops.map(function (_, i) { return i; });
      for (var i = orden.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = orden[i]; orden[i] = orden[j]; orden[j] = x; }
      return { p: q.p, exp: q.exp, ops: orden.map(function (i) { return q.ops[i]; }), ok: orden.indexOf(q.ok) };
    }) };
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var T2 = { num: 2, id: 'hw-test2', ruta: 'hardware/test2', titulo: 'Test 2 · Procesador, memoria y buses',
    intro: 'UT1: unidad de control, ALU, memoria principal, buses, Von Neumann y Harvard, y software base y de aplicación.',
    preguntas: [
      { p: '¿Qué forman juntos el procesador y la memoria principal?', ops: ['La placa base', 'La Unidad Central de Proceso (UCP)', 'El bus del sistema', 'Los periféricos'], ok: 1, exp: 'Procesador + memoria principal = UCP, la parte que debe tener cualquier ordenador para considerarse como tal.' },
      { p: '¿Cuál de estas NO es una función de la unidad de control?', ops: ['Interpretar las instrucciones del programa', 'Dar órdenes a memoria, periféricos y ALU', 'Atender las interrupciones', 'Hacer las sumas y las comparaciones'], ok: 3, exp: 'Las operaciones aritméticas y lógicas las hace la ALU. La unidad de control interpreta, ordena y atiende interrupciones.' },
      { p: 'Cada vez que pulsas una tecla, el teclado envía una señal a la unidad de control. ¿Cómo se llama esa señal?', ops: ['Microorden', 'Interrupción', 'Pulso de reloj', 'Código de operación'], ok: 1, exp: 'Es una interrupción. La impresora también envía una cuando se queda sin papel.' },
      { p: '¿Qué contiene el registro de instrucción (RI)?', ops: ['La dirección de la siguiente instrucción', 'La instrucción que se ejecuta ahora: su código de operación y las direcciones de los operandos', 'El resultado de la última operación', 'Los datos que entran y salen de la memoria'], ok: 1, exp: 'La dirección de la siguiente la guarda el PC; el resultado, el acumulador; los datos de memoria, el RIM.' },
      { p: '¿Qué pieza extrae el código de operación de la instrucción y lo analiza?', ops: ['El decodificador', 'El reloj', 'El selector de memoria', 'El registro de estado'], ok: 0, exp: 'El decodificador lo analiza y emite las señales necesarias a través del secuenciador.' },
      { p: '¿Para qué sirve el reloj de la unidad de control?', ops: ['Para guardar la hora del sistema', 'Para emitir impulsos a intervalos fijos que marcan cuándo empieza y acaba cada operación', 'Para contar las instrucciones ejecutadas', 'Para apagar el equipo a una hora'], ok: 1, exp: 'Los pulsos de reloj sirven de referencia al resto de componentes.' },
      { p: 'Las operaciones de comparación (mayor que, igual a…) que hace la ALU son…', ops: ['aritméticas', 'lógicas', 'de control', 'de entrada y salida'], ok: 1, exp: 'La ALU hace operaciones aritméticas (sumas, productos) y lógicas (comparaciones).' },
      { p: '¿Qué hace el circuito operacional (COP) de la ALU?', ops: ['Guarda la dirección de la celda de memoria', 'Realiza la operación con los datos de los registros de entrada; unas microórdenes eligen cuál', 'Conecta la ALU con los periféricos', 'Guarda el programa'], ok: 1, exp: 'El COP tiene entradas (microórdenes) para elegir si la operación es aritmética o lógica.' },
      { p: '¿Para qué sirven los registros de entrada A y B?', ops: ['Para guardar los operandos antes de operar y los resultados intermedios', 'Para guardar el resultado final', 'Para guardar la dirección de la siguiente instrucción', 'Para conectar con el bus de direcciones'], ok: 0, exp: 'El resultado final va al registro acumulador.' },
      { p: '¿Qué guarda el registro de estado?', ops: ['El estado de encendido del equipo', 'Algunas condiciones de la última operación que se tendrán en cuenta después', 'La instrucción en curso', 'La temperatura del procesador'], ok: 1, exp: 'Por ejemplo, si el resultado fue cero o negativo. Otras operaciones posteriores lo consultan.' },
      { p: 'La memoria ROM es…', ops: ['volátil y de lectura y escritura', 'no volátil y de solo lectura; guarda datos básicos como el arranque', 'la memoria donde se ejecutan los programas', 'un tipo de disco duro'], ok: 1, exp: 'ROM = Read Only Memory. No se borra al apagar. La RAM es la volátil.' },
      { p: '¿Qué contiene el registro de dirección de memoria (RDM)?', ops: ['El dato leído', 'La dirección de la celda que se quiere leer o escribir', 'El programa completo', 'El código de operación'], ok: 1, exp: 'El RDM dice «dónde». El dato que entra o sale pasa por el RIM.' },
      { p: '¿Qué hace el selector de memoria?', ops: ['Elige qué programa ejecutar', 'Conecta la celda cuya dirección está en el RDM con el RIM para leer o escribir', 'Borra la memoria al apagar', 'Elige la velocidad de la RAM'], ok: 1, exp: 'Une la celda seleccionada con el RIM en un sentido o en otro según la orden.' },
      { p: '¿Cómo transmite la información el bus del sistema?', ops: ['En serie, bit a bit', 'En paralelo: varios bits a la vez', 'Por radio', 'Solo en un sentido'], ok: 1, exp: 'El bus del sistema envía un número de bits de forma simultánea entre dos unidades.' },
      { p: '¿Qué lleva el bus de control?', ops: ['Los datos', 'Las direcciones', 'Las órdenes', 'La corriente eléctrica'], ok: 2, exp: 'Datos = qué. Direcciones = dónde. Control = órdenes.' },
      { p: 'En la arquitectura Harvard…', ops: ['instrucciones y datos están en memorias separadas y van por buses independientes', 'todo va en la misma memoria', 'no hay unidad de control', 'solo hay memoria ROM'], ok: 0, exp: 'Tiene una memoria de programa y otra de datos. Von Neumann usa la misma memoria para los dos.' },
      { p: '¿Qué permitió la arquitectura de Von Neumann (1945)?', ops: ['Ordenadores que ejecutan distintos programas sin cambiar físicamente el hardware', 'Ordenadores sin memoria', 'Conectar ordenadores en red', 'Ordenadores sin procesador'], ok: 0, exp: 'Al guardar el programa en la memoria, cambiar de programa es solo cargar otro. Es la base de casi todos los ordenadores actuales.' },
      { p: 'Según la UT1, el software base es…', ops: ['un procesador de textos', 'el sistema operativo: el puente entre el usuario y el hardware', 'un juego', 'un compilador'], ok: 1, exp: 'Gracias a él copias un archivo a un pendrive sin saber cómo funciona el pendrive por dentro.' },
      { p: 'Un programa pensado solo para médicos o para ingenieros es de aplicación…', ops: ['sectorial (vertical)', 'funcional (horizontal)', 'genérica', 'de desarrollo'], ok: 0, exp: 'Sectorial o vertical: para un tipo concreto de usuarios. Horizontal: nóminas, facturación. Genéricos: procesador de textos, hoja de cálculo.' },
      { p: 'Los compiladores, las herramientas CASE y los gestores de bases de datos son programas…', ops: ['de ocio', 'genéricos', 'de desarrollo', 'sectoriales'], ok: 2, exp: 'Son aplicaciones especializadas para programadores y analistas.' }
    ] };

  var T3 = { num: 3, id: 'hw-test3', ruta: 'hardware/test3', titulo: 'Test 3 · Componentes y conectores',
    intro: 'UT1: conectores externos e internos, placa base, socket, BIOS y UEFI, RAM, tarjeta gráfica y discos.',
    preguntas: [
      { p: '¿Qué tiene el USB tipo C que no tiene el tipo A tradicional?', ops: ['Es reversible y puede llevar datos, energía y vídeo', 'Es más grande', 'Solo sirve para teclados', 'Es analógico'], ok: 0, exp: 'El tipo A es el rectangular de siempre. El tipo C se enchufa en cualquier posición.' },
      { p: '¿Qué velocidad tiene USB 3.2?', ops: ['5 Gbps', '10 Gbps', '20 Gbps', '40 Gbps'], ok: 2, exp: 'USB 2.0: 480 Mbps · 3.0: 5 Gbps · 3.1: 10 Gbps · 3.2: 20 Gbps · USB4: hasta 40 Gbps.' },
      { p: '¿Quién desarrolló Thunderbolt y qué conector suele usar?', ops: ['AMD, con HDMI', 'Intel, con USB-C', 'Apple, con VGA', 'NVIDIA, con DisplayPort'], ok: 1, exp: 'Lleva datos, vídeo, audio y alimentación por el mismo cable.' },
      { p: '¿Hasta qué velocidad llega Thunderbolt 5?', ops: ['40 Gbps', '20 Gbps', '120 Gbps', '6 Gbps'], ok: 2, exp: 'Thunderbolt 3 y 4: 40 Gbps. Thunderbolt 5: hasta 120 Gbps.' },
      { p: 'En los jack de audio de 3,5 mm, ¿qué es el conector rosa?', ops: ['Salida de altavoces', 'Entrada de micrófono', 'Entrada de línea', 'Subwoofer'], ok: 1, exp: 'Verde: salida de audio. Rosa: micrófono. Azul: entrada de línea.' },
      { p: 'En audio multicanal, ¿a qué se conecta el jack naranja?', ops: ['Altavoces traseros', 'Altavoces laterales', 'Central y subwoofer', 'Micrófono'], ok: 2, exp: 'Negro: traseros. Gris: laterales. Naranja: central y subwoofer.' },
      { p: '¿Qué tipo de DVI transmite señal digital y analógica?', ops: ['DVI-D', 'DVI-A', 'DVI-I', 'Ninguno'], ok: 2, exp: 'DVI-D solo digital, DVI-A solo analógico, DVI-I las dos (la I de integrado).' },
      { p: '¿Qué ventaja tiene HDMI?', ops: ['Lleva vídeo y audio digitales por un solo cable', 'Es analógico como VGA', 'Solo lleva audio', 'Solo sirve para monitores antiguos'], ok: 0, exp: 'Además es compatible con televisores, monitores y consolas, y admite 4K y 8K.' },
      { p: '¿Qué alimenta el conector ATX de 24 pines?', ops: ['Solo el procesador', 'La placa base: chipset, RAM, ranuras PCIe…', 'Solo los discos SATA', 'La tarjeta gráfica únicamente'], ok: 1, exp: 'Es el conector principal de la placa. El procesador va con ATX12V (4 pines) o EPS (8 pines).' },
      { p: 'El conector ATX12V de 4 pines (2×2) alimenta…', ops: ['el procesador, en equipos antiguos o de bajo consumo', 'los ventiladores', 'los discos', 'el monitor'], ok: 0, exp: 'En los procesadores modernos se usa el EPS de 8 pines (4+4), que da más potencia.' },
      { p: '¿Qué se conecta por SATA?', ops: ['Monitores y proyectores', 'Discos duros, SSD SATA y unidades ópticas', 'Teclados y ratones', 'La memoria RAM'], ok: 1, exp: 'Conector en forma de L. SATA III llega a 6 Gbps.' },
      { p: '¿Cuál es la función principal de la placa base?', ops: ['Guardar los archivos', 'Procesar las imágenes', 'Conectar y permitir la comunicación entre todos los componentes', 'Alimentar el monitor'], ok: 2, exp: 'Es una tarjeta de circuito impreso donde van CPU, RAM, gráfica, discos, fuente, tarjetas de expansión y puertos.' },
      { p: '¿Cuál de estos sockets es de AMD?', ops: ['LGA 1700', 'LGA 1851', 'AM5', 'LGA 1200'], ok: 2, exp: 'AMD usa AM4 y AM5. Intel usa LGA 1200, 1700 y 1851. Un procesador solo entra en su socket compatible.' },
      { p: '¿Qué es lo primero que se ejecuta al encender el ordenador?', ops: ['El sistema operativo', 'El antivirus', 'La BIOS (o UEFI)', 'El navegador'], ok: 2, exp: 'La BIOS comprueba el hardware, inicializa los dispositivos y permite arrancar el sistema operativo.' },
      { p: '¿Cuál NO es una ventaja de UEFI frente a la BIOS clásica?', ops: ['Interfaz gráfica y uso del ratón', 'Soporte para discos grandes', 'Arranque más rápido y más seguridad', 'No necesita estar en un chip de la placa'], ok: 3, exp: 'UEFI también es firmware guardado en la placa. Es la evolución moderna de la BIOS (y la seguimos llamando BIOS).' },
      { p: 'En «DDR4-3200», ¿qué indica el 3200?', ops: ['La capacidad en MB', 'La frecuencia en MT/s', 'La latencia', 'El número de pines'], ok: 1, exp: 'MT/s = millones de transferencias por segundo. A más frecuencia, más velocidad de transferencia.' },
      { p: 'Dos memorias iguales, una con latencia CL16 y otra CL18. ¿Cuál responde antes?', ops: ['CL18, porque el número es mayor', 'CL16, porque a menor latencia, respuesta más rápida', 'Las dos igual', 'Depende del disco duro'], ok: 1, exp: 'La latencia es lo que tarda la memoria en responder: cuanto menor, mejor.' },
      { p: '¿Qué inconveniente tiene una gráfica integrada?', ops: ['Gasta mucha electricidad', 'Es muy cara', 'Rinde menos y usa parte de la RAM del sistema', 'Necesita una ranura PCIe'], ok: 2, exp: 'A cambio consume menos, es barata y no necesita tarjeta adicional (Intel UHD, Iris Xe, AMD Radeon Graphics).' },
      { p: '¿Cómo se conecta una gráfica dedicada y qué tiene propio?', ops: ['Por SATA; tiene disco propio', 'Por PCI Express; tiene memoria propia (VRAM)', 'Por USB; usa la RAM', 'Va dentro del procesador'], ok: 1, exp: 'Ejemplos: NVIDIA GeForce RTX, AMD Radeon RX. Más rendimiento, pero más coste y consumo.' },
      { p: '¿Cuál de estos NO es un componente de un disco duro HDD?', ops: ['Platos magnéticos', 'Brazo lector/escritor', 'Motor', 'Chips de memoria flash'], ok: 3, exp: 'Los chips flash son del SSD, que no tiene partes móviles. El HDD tiene platos, motor, brazo y controladora.' }
    ] };

  var T4 = { num: 4, id: 'hw-test4', ruta: 'hardware/test4', titulo: 'Test 4 · Software, sistemas operativos y malware',
    intro: 'UT2: tipos de software y licencias, sistemas operativos, virtualización, malware y antivirus.',
    preguntas: [
      { p: '¿Cuál de estos programas es software de utilidad?', ops: ['Un procesador de textos', 'Un gestor de particiones', 'Un compilador', 'Un driver de la impresora'], ok: 1, exp: 'Las utilidades mantienen, protegen y optimizan: antivirus, compresores, copias, gestores de particiones. El driver es software de sistema.' },
      { p: 'Visual Studio Code, los compiladores y los depuradores son software…', ops: ['de sistema', 'de utilidad', 'de aplicación', 'de programación'], ok: 3, exp: 'Sirven para crear otros programas.' },
      { p: 'El programa de gestión de una clínica dental es de propósito…', ops: ['general', 'específico (a medida o vertical)', 'libre', 'de sistema'], ok: 1, exp: 'Está hecho para un sector concreto. Una hoja de cálculo es de propósito general.' },
      { p: '¿Cuáles son las 4 libertades del software libre?', ops: ['Comprar, vender, alquilar y prestar', 'Usar, estudiar, distribuir y mejorar', 'Descargar, instalar, actualizar y borrar', 'Leer, escribir, copiar y pegar'], ok: 1, exp: 'Hablan de lo que puedes hacer con el programa, no de su precio.' },
      { p: 'Un programa que puedes probar gratis con límites de tiempo o funciones, y luego hay que pagar, es…', ops: ['freeware', 'adware', 'shareware', 'dominio público'], ok: 2, exp: 'Ejemplo: WinRAR. El adware se paga con publicidad.' },
      { p: '¿Qué licencia obliga a que las versiones modificadas sigan siendo libres (copyleft)?', ops: ['MIT', 'BSD', 'Apache', 'GPL'], ok: 3, exp: 'MIT, BSD y Apache son más permisivas: dejan cerrar las versiones derivadas.' },
      { p: 'Cuando falta RAM, el sistema operativo usa…', ops: ['memoria virtual', 'la memoria ROM', 'la tarjeta gráfica', 'el registro de estado'], ok: 0, exp: 'Es parte de la gestión de memoria: reparte la RAM entre procesos y usa memoria virtual cuando no llega.' },
      { p: '¿Qué es el kernel (núcleo)?', ops: ['La interfaz gráfica', 'La parte central del SO que controla directamente el hardware', 'Un antivirus', 'Una aplicación de usuario'], ok: 1, exp: 'Capas: hardware → kernel → servicios y bibliotecas → shell y aplicaciones. Cada capa solo habla con la de al lado.' },
      { p: '¿Qué ventaja tiene la interfaz de línea de comandos (CLI)?', ops: ['No hay que aprender nada', 'Es rápida, se automatiza con scripts y consume pocos recursos', 'Funciona con gestos y voz', 'Es la más intuitiva'], ok: 1, exp: 'El inconveniente es que hay que memorizar comandos. Ejemplos: Bash, PowerShell, CMD.' },
      { p: 'MS-DOS es un sistema operativo…', ops: ['multitarea', 'monotarea', 'de tiempo real', 'multiprocesador'], ok: 1, exp: 'Solo hacía una tarea a la vez. Todos los sistemas actuales son multitarea.' },
      { p: 'Un sistema que debe responder siempre en un tiempo fijo (por ejemplo, el control de un airbag) usa un sistema operativo…', ops: ['de escritorio', 'de tiempo real (RTOS)', 'monousuario', 'de servidor'], ok: 1, exp: 'Los RTOS están pensados para responder en un tiempo garantizado.' },
      { p: '¿Qué sistema de archivos es el habitual en GNU/Linux?', ops: ['NTFS', 'APFS', 'ext4', 'FAT32'], ok: 2, exp: 'Windows: NTFS (y ReFS). macOS e iOS: APFS. Linux: ext4, XFS, Btrfs.' },
      { p: '¿Qué es una distribución de Linux?', ops: ['Solo el núcleo Linux', 'El núcleo Linux más herramientas GNU, un gestor de paquetes y un escritorio, empaquetados', 'Una versión de pago de Linux', 'Un antivirus para Linux'], ok: 1, exp: 'Ejemplos: Ubuntu, Debian, Red Hat.' },
      { p: '¿En qué se diferencian los contenedores (Docker) de las máquinas virtuales?', ops: ['Comparten el núcleo del anfitrión y aíslan solo la aplicación: son más ligeros', 'Necesitan un hipervisor de tipo 1', 'Llevan su propio sistema operativo completo', 'Solo funcionan en Windows'], ok: 0, exp: 'Una máquina virtual lleva su propio SO sobre un hipervisor; un contenedor no.' },
      { p: 'Un programa que se disfraza de aplicación legítima, no se replica y abre la puerta a otros ataques es un…', ops: ['virus', 'gusano', 'troyano', 'adware'], ok: 2, exp: 'El troyano es el propio programa que instalas engañado.' },
      { p: '¿Qué malware registra las pulsaciones del teclado para robar contraseñas?', ops: ['Keylogger', 'Rootkit', 'Hijacker', 'Botnet'], ok: 0, exp: 'Suele pasar desapercibido.' },
      { p: 'La CPU está al 100 % y los ventiladores a tope sin motivo. Alguien usa tu equipo para minar criptomonedas. ¿Qué es?', ops: ['Ransomware', 'Cryptojacking', 'Scareware', 'Spyware'], ok: 1, exp: 'Usa tu CPU o tu GPU para minar.' },
      { p: '¿Qué virus infecta el sector de arranque (MBR) y se carga antes que el sistema operativo?', ops: ['De macro', 'De arranque (boot)', 'De archivo', 'Residente'], ok: 1, exp: 'Los de macro van en documentos de Office; los de archivo, en .exe y .com; los residentes se quedan en la RAM.' },
      { p: '¿Es el phishing un tipo de malware?', ops: ['Sí, es un virus', 'Sí, es un gusano', 'No: es una técnica de engaño para que instales malware o des tus datos', 'No: es un antivirus'], ok: 2, exp: 'Phishing e ingeniería social son engaños. El eslabón más débil suele ser la persona.' },
      { p: '¿Por qué no hay que tener dos antivirus residentes a la vez?', ops: ['Porque es ilegal', 'Porque entran en conflicto y ralentizan el equipo', 'Porque se anulan las firmas', 'Porque borran el sistema operativo'], ok: 1, exp: 'Basta con uno bien actualizado. Se puede complementar con un analizador bajo demanda (Malwarebytes) o en línea (VirusTotal).' }
    ] };

  var T5 = { num: 5, id: 'hw-test5', ruta: 'hardware/test5', titulo: 'Test 5 · Mantenimiento, copias y compresión',
    intro: 'UT2: utilidades de Windows y Linux, discos y particiones, copias, reparación, compresión y aplicaciones del mercado.',
    preguntas: [
      { p: '¿Qué comando de Linux muestra los procesos y su consumo en tiempo real?', ops: ['top (o htop)', 'useradd', 'fdisk', 'gzip'], ok: 0, exp: 'En Windows, el Administrador de tareas (Ctrl+Mayús+Esc). ps aux saca una lista en un momento dado.' },
      { p: '¿Dónde se miran los registros de eventos (logs)?', ops: ['En Windows, en el Visor de eventos; en Linux, con journalctl o en /var/log', 'En el Panel de control y en /home', 'En el BIOS', 'En la papelera'], ok: 0, exp: 'Windows: eventvwr.msc. Linux: journalctl y la carpeta /var/log.' },
      { p: '¿Para qué sirve CrystalDiskInfo?', ops: ['Para comprimir archivos', 'Para ver la salud de los discos con S.M.A.R.T.', 'Para crear máquinas virtuales', 'Para editar fotos'], ok: 1, exp: 'S.M.A.R.T. es el autodiagnóstico de los discos que avisa de fallos inminentes.' },
      { p: '¿Qué límites tiene el esquema de particiones MBR?', ops: ['128 particiones y discos enormes', 'Máximo 4 particiones primarias y discos de 2 TB', 'Ninguno', 'Solo una partición'], ok: 1, exp: 'GPT admite hasta 128 particiones en Windows y discos enormes, y es necesario con UEFI.' },
      { p: '¿Qué hace un formateo rápido?', ops: ['Borra solo el índice', 'Revisa todos los sectores', 'Desfragmenta el disco', 'Cifra la partición'], ok: 0, exp: 'El formateo completo, además, revisa los sectores.' },
      { p: 'Tras un apagado brusco, ¿qué comando de Windows busca y repara errores del disco y sectores defectuosos?', ops: ['chkdsk /f /r', 'ipconfig', 'sfc /scannow', 'diskpart'], ok: 0, exp: 'En Linux, fsck. sfc /scannow repara archivos de Windows, no el disco.' },
      { p: '¿Qué inconveniente tiene la copia diferencial?', ops: ['Para restaurar necesitas todas las copias', 'Crece cada día hasta la siguiente completa', 'No se puede restaurar', 'Copia siempre todo el disco'], ok: 1, exp: 'Copia todo lo cambiado desde la última completa, así que cada día es más grande. A cambio, restaurar solo exige la completa + la última diferencial.' },
      { p: '¿Qué es una imagen de disco (clonado)?', ops: ['Una foto de la pantalla', 'Una copia del disco entero, sistema operativo incluido, sector a sector', 'Una copia solo de los documentos', 'Un formato de compresión'], ok: 1, exp: 'Herramientas: Clonezilla, Macrium Reflect, dd en Linux.' },
      { p: '¿Qué hace un punto de restauración de Windows?', ops: ['Recupera los documentos borrados', 'Devuelve la configuración del sistema a un estado anterior sin tocar los documentos', 'Formatea el disco', 'Hace una copia completa'], ok: 1, exp: 'Por eso no sustituye a una copia de seguridad.' },
      { p: '¿Qué hace sfc /scannow?', ops: ['Repara archivos de Windows dañados', 'Busca virus', 'Recupera fotos borradas', 'Comprueba la RAM'], ok: 0, exp: 'Si la imagen del sistema también está dañada, se usa DISM /Online /Cleanup-Image /RestoreHealth.' },
      { p: 'Has borrado sin querer una partición entera. ¿Qué herramienta usas?', ops: ['PhotoRec', 'TestDisk', 'MemTest86', 'Prime95'], ok: 1, exp: 'TestDisk recupera particiones; PhotoRec, archivos sueltos.' },
      { p: '¿Qué comprueba MemTest86?', ops: ['El disco duro', 'La memoria RAM', 'La tarjeta gráfica', 'La conexión a Internet'], ok: 1, exp: 'Prime95 es una prueba de estrés del procesador.' },
      { p: 'Un equipo falla y el disco parece dañado. ¿Cuál es el orden correcto?', ops: ['Reparar → diagnosticar → copiar → comprobar', 'Diagnosticar → copiar los datos → reparar → comprobar', 'Formatear → reparar → copiar', 'Copiar → formatear → comprobar'], ok: 1, exp: 'Nunca repares un disco dudoso sin haber salvado antes los datos.' },
      { p: '¿Cuál de estos formatos comprime SIN pérdida?', ops: ['JPEG', 'MP3', 'FLAC', 'MP4'], ok: 2, exp: 'Sin pérdida: ZIP, 7z, RAR, gz, PNG, FLAC. Con pérdida: JPEG, MP3, AAC, MP4.' },
      { p: '¿Qué pasa al comprimir «ABCD» con RLE?', ops: ['Queda en 4 caracteres igual', 'Se convierte en 1A1B1C1D: ocupa más', 'Queda en «ABCD4»', 'Se reduce a la mitad'], ok: 1, exp: 'RLE solo ahorra con series largas de símbolos iguales: AAAAABBBCCCCCC → 5A3B6C.' },
      { p: 'En Huffman, ¿por qué el descompresor nunca se confunde al leer los bits seguidos?', ops: ['Porque todos los códigos miden 8 bits', 'Porque ningún código es el comienzo de otro (código prefijo)', 'Porque hay un separador entre letras', 'Porque se guarda el texto original'], ok: 1, exp: 'Si A = 0, ningún otro código puede empezar por 0.' },
      { p: 'Un archivo de 50 MB queda en 20 MB. ¿Cuánto has ahorrado?', ops: ['40 %', '60 %', '30 %', '2,5 %'], ok: 1, exp: 'Ahorro = (1 − 20/50) × 100 = 60 %. La ratio es 2,5:1.' },
      { p: '¿Qué hace tar -czvf copia.tar.gz carpeta/?', ops: ['Solo comprime', 'Solo empaqueta', 'Empaqueta con tar y comprime con gzip', 'Descomprime la carpeta'], ok: 2, exp: 'tar solo une archivos en uno; la z hace que además se comprima con gzip.' },
      { p: '¿Qué es un archivo autoextraíble (SFX)?', ops: ['Un .exe que se descomprime solo, sin tener el programa', 'Un archivo cifrado', 'Un archivo dividido en trozos', 'Un virus'], ok: 0, exp: 'Otras funciones: volúmenes divididos (.7z.001), cifrado AES-256 en 7z y RAR, y CRC32 para comprobar la integridad.' },
      { p: 'Pagas una suscripción y usas el programa desde la nube (Microsoft 365, Google Workspace). ¿Qué modelo es?', ops: ['Aplicación portable', 'SaaS (Software as a Service)', 'Aplicación de escritorio', 'Dominio público'], ok: 1, exp: 'La portable se ejecuta sin instalar (desde un USB); la de escritorio se instala y funciona sin conexión.' }
    ] };

  return [T2, T3, T4, T5];
});
