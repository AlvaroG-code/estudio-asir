/* Test, tarjetas de memoria y preguntas de autoevaluación de Fundamentos de hardware. */
(function () {
  'use strict';

  var TEST = { id: 'hw-test', preguntas: [
    { p: '¿Qué registro guarda la dirección de la siguiente instrucción?', ops: ['RI', 'PC (contador de programa)', 'RDM', 'Acumulador'], ok: 1, exp: 'El PC apunta a la siguiente. El RI guarda la que se ejecuta ahora.' },
    { p: '¿Dónde queda el resultado de una operación de la ALU?', ops: ['En el registro de estado', 'En el registro acumulador', 'En el RDM', 'En el decodificador'], ok: 1, exp: 'El acumulador guarda el resultado. El registro de estado solo apunta cómo fue.' },
    { p: '¿Qué pieza envía microórdenes al ritmo del reloj?', ops: ['El secuenciador', 'El selector de memoria', 'El COP', 'El RIM'], ok: 0, exp: 'El secuenciador ejecuta la instrucción paso a paso con microórdenes.' },
    { p: '¿Por qué registro entran y salen los datos de la memoria?', ops: ['RDM', 'RIM', 'RI', 'PC'], ok: 1, exp: 'RIM: registro de intercambio. El RDM solo lleva la dirección.' },
    { p: 'En la arquitectura de Von Neumann…', ops: ['programa y datos van en memorias distintas', 'programa y datos comparten la misma memoria', 'no hay bus', 'solo hay ALU'], ok: 1, exp: 'Esa es su clave. Harvard los separa.' },
    { p: '¿Qué bus lleva el «dónde»?', ops: ['Bus de datos', 'Bus de control', 'Bus de direcciones', 'Bus PCIe'], ok: 2, exp: 'Direcciones = lugar; datos = qué; control = órdenes.' },
    { p: 'La memoria RAM es…', ops: ['no volátil y de solo lectura', 'volátil y de lectura y escritura', 'donde se guarda la BIOS', 'más lenta que un HDD'], ok: 1, exp: 'Se borra al apagar y se puede leer y escribir.' },
    { p: '¿Qué velocidad tiene USB 3.0?', ops: ['480 Mbps', '5 Gbps', '10 Gbps', '40 Gbps'], ok: 1, exp: 'USB 2.0: 480 Mbps · 3.0: 5 Gbps · 3.1: 10 · 3.2: 20 · USB4: 40.' },
    { p: '¿Cuál de estos conectores es analógico?', ops: ['HDMI', 'DisplayPort', 'VGA', 'DVI-D'], ok: 2, exp: 'VGA es analógico, de 15 pines. DVI-D es solo digital.' },
    { p: '¿Qué conector alimenta al procesador en equipos modernos?', ops: ['ATX de 24 pines', 'EPS de 8 pines', 'SATA', 'Molex'], ok: 1, exp: 'EPS 8 pines (4+4). El de 24 pines alimenta la placa.' },
    { p: 'DDR5 frente a DDR4…', ops: ['más voltaje y menos velocidad', 'menos voltaje y más velocidad', 'menos pines', 'es compatible en la misma ranura'], ok: 1, exp: 'DDR5: 1,1 V y desde 4800 MT/s. Ambas tienen 288 pines, pero la muesca cambia.' },
    { p: 'Un programa gratis, con el código cerrado, es…', ops: ['software libre', 'freeware', 'shareware', 'copyleft'], ok: 1, exp: 'Freeware: gratis pero cerrado.' },
    { p: 'Proxmox VE instalado directamente en un servidor es…', ops: ['un hipervisor tipo 1', 'un hipervisor tipo 2', 'un contenedor', 'un emulador'], ok: 0, exp: 'Va sobre el hardware: tipo 1 o bare metal.' },
    { p: '¿Qué malware NO necesita un archivo huésped y se propaga solo por la red?', ops: ['Virus', 'Gusano', 'Virus de macro', 'Troyano'], ok: 1, exp: 'El gusano se copia solo aprovechando vulnerabilidades.' },
    { p: 'Un antivirus marca como malware un archivo limpio. Es un…', ops: ['falso negativo', 'falso positivo', 'día cero', 'rootkit'], ok: 1, exp: 'Falso positivo. Por eso existe la cuarentena: se puede restaurar.' },
    { p: '¿Qué técnica detecta malware nuevo observando lo que hace al ejecutarse?', ops: ['Firmas', 'Análisis de comportamiento', 'TRIM', 'CRC32'], ok: 1, exp: 'Comportamiento: cifrar muchos archivos, tocar el registro, desactivar defensas…' },
    { p: 'Tu compañero quiere desfragmentar su SSD. ¿Qué le dices?', ops: ['Que sí, una vez al mes', 'Que no: no gana velocidad y gasta su vida útil', 'Que use chkdsk', 'Que formatee primero'], ok: 1, exp: 'En SSD se usa TRIM, que el sistema aplica solo.' },
    { p: 'Completa el domingo e incrementales de lunes a jueves. Falla el viernes. ¿Qué necesitas?', ops: ['Solo la del jueves', 'La completa y la del jueves', 'La completa y todas las incrementales', 'Solo la completa'], ok: 2, exp: 'Cada incremental solo tiene lo del día anterior. Con diferenciales bastaría completa + jueves.' },
    { p: 'En Huffman, las letras que más se repiten llevan…', ops: ['códigos más largos', 'códigos más cortos', '8 bits siempre', 'el código 1'], ok: 1, exp: 'Cortos para lo frecuente y largos para lo raro.' },
    { p: '¿Por qué un .mp4 casi no reduce al meterlo en un .zip?', ops: ['Porque ZIP es con pérdida', 'Porque ya está comprimido y no le queda redundancia', 'Porque es muy grande', 'Porque ZIP no admite vídeo'], ok: 1, exp: 'MP4 ya es un formato comprimido.' }
  ] };

  window.HardwareTest1 = TEST;

  var TARJETAS = [
    ['UCP', 'Procesador + memoria principal.'], ['Unidad de control', 'Interpreta instrucciones, da órdenes al resto y atiende interrupciones.'],
    ['ALU', 'Hace operaciones aritméticas y lógicas.'], ['PC / RI', 'PC: dirección de la siguiente instrucción. RI: la instrucción actual.'],
    ['RDM / RIM', 'RDM: dirección de la celda. RIM: los datos que entran o salen.'], ['Bus de datos, direcciones y control', 'Qué, dónde y qué hacer.'],
    ['Von Neumann vs Harvard', 'Misma memoria para programa y datos vs memorias separadas.'], ['Firmware', 'Programa de bajo nivel que controla directamente el hardware (la BIOS).'],
    ['BIOS', 'Firmware de la placa: comprueba el hardware, lo inicia y arranca el sistema.'], ['UEFI', 'La BIOS moderna: gráfica, ratón, discos grandes, más rápida y segura.'],
    ['Socket', 'Zócalo del procesador. Intel LGA 1700/1851, AMD AM4/AM5.'], ['DDR3 / DDR4 / DDR5', '1,5 V / 1,2 V / 1,1 V. 240 / 288 / 288 pines.'],
    ['Latencia de la RAM (CL)', 'Lo que tarda en responder. Cuanto menor, mejor.'], ['GPU', 'Procesador de la gráfica: miles de núcleos para tareas simples en paralelo.'],
    ['HDD vs SSD', 'Platos magnéticos que giran vs chips flash sin piezas móviles.'], ['Velocidades USB', '2.0: 480 Mbps · 3.0: 5 · 3.1: 10 · 3.2: 20 · USB4: 40 Gbps.'],
    ['Thunderbolt', 'De Intel, con USB-C. TB3 y 4: 40 Gbps. TB5: hasta 120 Gbps.'], ['SATA III', '6 Gbps. Conector en forma de L.'],
    ['Jack: verde, rosa y azul', 'Salida de audio, micrófono y entrada de línea.'], ['Copyleft', 'Obliga a que las versiones modificadas sigan siendo libres (GPL).'],
    ['Kernel', 'Parte central del sistema que controla directamente el hardware.'], ['Hipervisor', 'Crea y ejecuta máquinas virtuales. Tipo 1 sobre hardware, tipo 2 sobre un SO.'],
    ['Payload', 'Lo dañino que hace un malware una vez activado.'], ['Día cero', 'Fallo o malware que aún no tiene parche ni firma.'],
    ['Firma', 'Huella única que identifica a un malware concreto.'], ['Heurística', 'Detecta malware por rasgos sospechosos, sin firma.'],
    ['Sandbox', 'Entorno aislado para ejecutar algo y observarlo sin riesgo.'], ['Cuarentena', 'Zona aislada donde el antivirus guarda lo sospechoso.'],
    ['Rootkit', 'Malware que se esconde en lo más profundo del sistema.'], ['Regla 3-2-1', '3 copias, en 2 soportes distintos, 1 fuera de la oficina.'],
    ['Incremental vs diferencial', 'Desde la última copia de cualquier tipo vs desde la última completa.'], ['TRIM', 'Avisa al SSD de los bloques que ya no tienen datos válidos.'],
    ['S.M.A.R.T.', 'Autodiagnóstico de los discos que avisa de fallos.'], ['MBR vs GPT', '4 primarias y 2 TB vs 128 particiones, discos enormes y UEFI.'],
    ['Redundancia', 'Información repetida o predecible que el compresor elimina.'], ['RLE', 'Cambia las repeticiones por número + símbolo: AAAAA → 5A.'],
    ['Huffman', 'Códigos cortos para los símbolos frecuentes. Ningún código empieza como otro.'], ['LZ77', 'Guarda referencias (distancia, longitud) a texto ya escrito.'],
    ['ZIP', 'DEFLATE = LZ77 + Huffman.'], ['tar vs gzip', 'tar empaqueta, gzip comprime.']
  ].map(function (t) { return { a: t[0], b: t[1] }; });

  var PREGUNTAS = [
    ['¿Qué diferencia a un virus de un gusano? ¿Y a un gusano de un troyano?', 'El virus necesita un archivo huésped y que el usuario lo ejecute; el gusano se propaga solo por la red. El troyano no se replica: se disfraza de programa legítimo para que lo instales.'],
    ['Todos los documentos acaban en .locked y hay una nota pidiendo bitcoins. ¿Qué es y cómo protegerse?', 'Ransomware. Protección: copias de seguridad 3-2-1 (al menos una desconectada), sistema y antivirus actualizados, cuenta estándar y no abrir adjuntos dudosos.'],
    ['¿Por qué las firmas no bastan contra un malware polimórfico? ¿Qué lo detectaría?', 'Porque cambia su código en cada infección y no tiene una huella fija. Lo detectan la heurística y el análisis de comportamiento (y el sandbox).'],
    ['¿Qué es un falso positivo y para qué sirve la cuarentena?', 'Marcar como malware un archivo limpio. La cuarentena lo aísla sin borrarlo, así que se puede restaurar si era un error.'],
    ['Un compañero quiere desfragmentar el SSD de su portátil. ¿Qué le dices?', 'Que no: en un SSD no mejora nada y gasta ciclos de escritura. El sistema ya aplica TRIM.'],
    ['Completa el domingo, incrementales de lunes a jueves, falla el viernes. ¿Qué copias necesitas? ¿Y con diferenciales?', 'Incrementales: la completa y las 4 incrementales (lunes, martes, miércoles y jueves). Diferenciales: la completa y la del jueves.'],
    ['Árbol de Huffman de MISSISSIPPI. ¿Cuántos bits ahorras?', 'I: 4, S: 4, P: 2, M: 1. Una solución: S = 0, I = 11, P = 101, M = 100. Total 21 bits frente a 88 en ASCII: ahorras 67 bits (76 %). Hazlo en la página de compresión para ver el árbol.'],
    ['¿Por qué un .mp4 apenas reduce al meterlo en un .zip?', 'Porque ya está comprimido (con pérdida) y no le queda redundancia que quitar.'],
    ['Diferencia un hipervisor de tipo 1 y uno de tipo 2, con un ejemplo de cada uno.', 'Tipo 1 va directamente sobre el hardware (VMware ESXi, Proxmox, Hyper-V). Tipo 2 va sobre un sistema operativo (VirtualBox, VMware Workstation).'],
    ['Alternativa libre a Microsoft Office, Photoshop, WinRAR y AutoCAD.', 'LibreOffice, GIMP, 7-Zip y FreeCAD.'],
    ['¿Qué es la ley de Moore y se cumple hoy?', 'El número de transistores de un chip se duplica cada unos 2 años. Se cumple cada vez menos porque se está llegando al límite físico.'],
    ['Diferencia entre x86 y ARM.', 'x86 (Intel, AMD) es CISC, más potente y gasta más: PC y servidores. ARM es RISC y gasta muy poco: móviles, tabletas y Mac con chip M.']
  ];

  App.pagina('hardware/test', {
    titulo: 'Test 1 · Repaso general',
    render: function (c, params) {
      c.innerHTML = '<div class="ceja">Repasar · 1 de 5</div><h1>Test 1 · Repaso general</h1><p class="entrada">Veinte preguntas de las dos unidades, cuarenta tarjetas de memoria y las preguntas de autoevaluación del tema con su respuesta. Hay 4 tests más en el menú, cada uno con 20 preguntas distintas: <a href="#/hardware/test2">2</a>, <a href="#/hardware/test3">3</a>, <a href="#/hardware/test4">4</a> y <a href="#/hardware/test5">5</a>.</p><div id="ht"></div>';
      UI.pestanas(c.querySelector('#ht'), [
        { id: 'test', titulo: 'Test', render: function (el) { el.innerHTML = '<div></div>'; UI.quiz(el.firstChild, TEST); } },
        { id: 'tarjetas', titulo: 'Tarjetas de memoria', render: function (el) { el.innerHTML = '<p>Piensa la respuesta y pulsa la tarjeta para girarla.</p><div></div>'; UI.tarjetas(el.lastChild, TARJETAS); } },
        { id: 'preguntas', titulo: 'Autoevaluación', render: function (el) {
          el.innerHTML = '<p>Contesta en voz alta o en el cuaderno y después abre la respuesta.</p>' + PREGUNTAS.map(function (p, i) {
            return '<details class="sol"><summary>' + (i + 1) + '. ' + p[0] + '</summary><p>' + p[1] + '</p></details>';
          }).join('');
        } }
      ], params.t || 'test');
    }
  });
})();
