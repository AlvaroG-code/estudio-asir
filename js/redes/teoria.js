/* Teoría de la UD2 en fichas cortas y tarjetas de memoria. */
(function () {
  'use strict';

  var FICHAS = [
    { t: 'Conectado no es lo mismo que comunicado', h: '<p>Para que dos equipos se hablen hacen falta dos cosas:</p><ul><li>Conexión física: cable o Wi‑Fi bien puestos.</li><li>Configuración lógica: IP, máscara y, si salen de su red, puerta de enlace.</li></ul>' +
      '<p>Integrar un equipo en una red es conectarlo, configurarlo y comprobar que comunica. Dos PCs en el mismo switch no se ven si están en redes distintas o tienen la misma IP. Si están en la misma red, no necesitan puerta de enlace.</p>' },
    { t: 'Prestaciones: ancho de banda, tasa y latencia', h: '<ul><li>Ancho de banda: capacidad máxima teórica del enlace (Mbps, Gbps).</li><li>Tasa de transferencia: lo que se consigue transmitir de verdad. Siempre es menor que la capacidad.</li><li>Latencia: lo que tarda la información en llegar, en milisegundos. Cuanto menos, mejor.</li>' +
      '<li>Cuello de botella: el elemento más lento limita a todos. Con un switch de 100 Mbps en medio, el enlace no pasa de 100 Mbps aunque los PCs sean de 1 Gbps.</li></ul>' },
    { t: 'Ethernet y estándares IEEE', h: '<p>Un estándar son reglas comunes para que equipos de distintos fabricantes se entiendan. El organismo es el IEEE. Los dos que más nos importan: 802.3 (Ethernet) y 802.11 (Wi‑Fi).</p>' +
      UI.tabla(['Tecnología', 'Velocidad'], [['10BASE-T', '10 Mbps'], ['100BASE-TX', '100 Mbps'], ['1000BASE-T', '1 Gbps'], ['10GBASE-T', '10 Gbps']]) +
      '<p>1000BASE-T se lee así: 1000 = velocidad en Mbps, BASE = banda base, T = par trenzado (twisted pair).</p>' },
    { t: 'Medios y cableado', h: '<ul><li>Par trenzado (UTP, STP, FTP) con conector RJ45: lo normal en una LAN.</li><li>Fibra óptica (monomodo o multimodo): más distancia y capacidad, inmune a interferencias.</li><li>Wi‑Fi: movilidad, pero sensible a interferencias y menos seguro.</li></ul>' +
      UI.tabla(['Cable', 'Cómo es', 'Cuándo se usa'], [['Directo', 'Mismo estándar en los dos extremos (A–A o B–B)', 'Equipos distintos: PC, servidor, AP o router a switch'], ['Cruzado', 'Un extremo T568A y el otro T568B', 'Equipos iguales: router a router, switch a switch, PC a PC']]) +
      '<p>T568A y T568B definen el orden de los hilos. Muchos equipos actuales detectan el cable solos (Auto‑MDI/MDIX).</p>' },
    { t: 'Redes Wi‑Fi (WLAN)', h: '<p>Una WLAN es una red local por ondas de radio. El punto de acceso (AP) une el Wi‑Fi con la red de cable. El SSID es el nombre de la red.</p>' +
      '<p>Pasos para conectarse: detectar la red → asociarse al AP → autenticarse → configurarse (IP, máscara, gateway) → comprobar.</p>' +
      UI.aviso('ojo', 'Asociado no significa conectado', '<p>Un equipo puede estar asociado al AP y no tener IP válida. Ver una red tampoco significa tener permiso para entrar.</p>') +
      '<ul><li>WPA2/WPA3 Personal: una clave compartida para todos (PSK).</li><li>WPA2/WPA3 Enterprise: cada usuario se autentica por separado con 802.1X y un servidor RADIUS.</li></ul>' +
      UI.tabla(['Banda', 'A favor', 'En contra'], [['2,4 GHz', 'Más alcance, atraviesa mejor paredes', 'Más interferencias, menos capacidad'], ['5 GHz', 'Más capacidad y más canales', 'Menos alcance'], ['6 GHz', 'Más espectro, menos saturación', 'Necesita equipos compatibles']]) +
      '<p>Cada AP usa un canal. Para no pisarse en 2,4 GHz se usan los canales 1, 6 y 11. Cobertura (señal) y rendimiento (velocidad) no son lo mismo: con señal completa una red saturada puede ir lenta, porque el Wi‑Fi es un medio compartido.</p>' },
    { t: 'IP estática o DHCP', h: '<ul><li>Estática: el administrador escribe IP, máscara, gateway y DNS. Para servidores, routers e impresoras.</li><li>DHCP: un servidor lo reparte todo automáticamente. Para los PCs.</li></ul>' +
      '<p>El servidor DHCP puede ser el router o un equipo dedicado. El proceso se llama DORA:</p>' +
      UI.pasos([{ t: 'Discover', d: 'El cliente busca servidores DHCP.' }, { t: 'Offer', d: 'El servidor ofrece una configuración.' }, { t: 'Request', d: 'El cliente pide la oferta elegida.' }, { t: 'Acknowledge', d: 'El servidor confirma la concesión.' }]) +
      '<p>Un pool es el conjunto de direcciones y parámetros que el servidor ofrece en una subred: rango, máscara, gateway, DNS y tiempo de concesión.</p>' },
    { t: 'El router y la tabla de enrutamiento', h: '<p>El router une redes distintas. Cada interfaz tiene una IP de una red diferente. Conoce solo las redes que tiene conectadas a interfaces activas; las demás hay que enseñárselas.</p>' +
      UI.tabla(['Campo', 'Qué indica'], [['Destino de red', 'Red a la que lleva la ruta'], ['Máscara', 'Qué bits del destino identifican la red'], ['Puerta de enlace', 'A quién se reenvía el paquete (siguiente salto)'], ['Interfaz', 'Por dónde sale'], ['Métrica', 'Coste de la ruta. Gana la más baja']]) +
      '<p>En <code>show ip route</code>: C = conectada, L = IP local de la interfaz, S = estática, S* = por defecto, R = RIP.</p>' +
      UI.aviso('ojo', 'El camino de vuelta', '<p>Si R1 sabe llegar a la LAN de R2 pero R2 no sabe volver, el ping sale y la respuesta se pierde. Las rutas van siempre en los dos sentidos.</p>') },
    { t: 'Enrutamiento estático y dinámico', h: UI.tabla(['', 'Estático', 'Dinámico'], [
      ['Cómo se rellena la tabla', 'A mano, por el administrador', 'Sola, con un protocolo'], ['Si cambia la red', 'Hay que tocar las rutas a mano', 'Se adapta sola'],
      ['Consumo de recursos', 'Bajo', 'Mayor (cálculo y tráfico de actualizaciones)'], ['Seguridad y control', 'Alto: rutas fijas', 'Menor: las rutas pueden variar'], ['Uso típico', 'Redes pequeñas o con un único ISP', 'Redes grandes y complejas']
    ]) + '<h3>Tipos de protocolos dinámicos</h3><ul><li>Vector‑distancia: la métrica es el número de saltos. No mira velocidad ni carga. RIP v1 (no envía máscara, solo redes con clase) y RIP v2 (envía máscara, vale para VLSM).</li>' +
      '<li>Estado de enlace: cada router construye un mapa de toda la red y calcula el mejor camino. OSPF e IS‑IS.</li><li>BGP: une las grandes redes de Internet. Es de vector‑ruta.</li></ul>' },
    { t: 'Diagnóstico de red', h: '<p>Diagnosticar no es probar cosas al azar: se comprueba por orden. Los fallos suelen ser de cuatro tipos:</p><ul><li>Físico: cable, conexión o interfaz.</li><li>Direccionamiento: IP, máscara o gateway.</li><li>Enrutamiento o DHCP.</li><li>Servicios: DNS y otros.</li></ul>' +
      UI.pasos([{ d: 'Comprobar la configuración IP del equipo.' }, { d: 'Probar la puerta de enlace.' }, { d: 'Comprobar interfaces y rutas de los routers.' }, { d: 'Probar la red remota.' }, { d: 'Ver dónde se corta la comunicación.' }]) +
      '<p>Herramientas: <code>ipconfig /all</code>, <code>ping</code>, <code>tracert</code>, <code>nslookup</code>, <code>show ip interface brief</code>, <code>show ip route</code>, <code>show ip dhcp binding</code>.</p>' },
    { t: 'Monitorización y SNMP', h: '<p>Diagnosticar es investigar un problema que ya ha aparecido. Monitorizar es vigilar la red todo el tiempo para enterarse antes de que se queje un usuario. Se vigila: disponibilidad, tráfico, interfaces, errores, CPU y memoria.</p>' +
      '<p>SNMP (Simple Network Management Protocol) permite consultar los equipos desde un sistema central. Tiene tres piezas:</p><ul><li>Gestor: pregunta y recoge la información.</li><li>Agente: está en el equipo y da la información.</li><li>MIB: organiza y describe los datos disponibles.</li></ul>' +
      '<ul><li>Polling: el gestor pregunta cada cierto tiempo.</li><li>Trap: el agente avisa cuando pasa algo (cae una interfaz).</li><li>SNMPv2c no cifra. SNMPv3 tiene autenticación y cifrado: es la que se debe usar.</li></ul>' },
    { t: 'Documentación de la red', h: '<p>Una red no está terminada hasta que está documentada. Sirve para localizar equipos, resolver incidencias, ampliar la red y que otro administrador la entienda.</p>' +
      UI.tabla(['Apartado', 'Qué incluir'], [['Topología', 'Esquema físico y lógico'], ['Dispositivos', 'Nombre, función y conexiones'], ['Direccionamiento', 'IP, máscara y gateway'], ['Enrutamiento', 'Rutas estáticas o protocolo usado'], ['Servicios', 'DHCP, Wi‑Fi y otros'], ['Comprobaciones', 'Pings, estado de interfaces y rutas'], ['Incidencias', 'Síntoma, causa y solución']]) }
  ];

  var TARJETAS = [
    ['¿Cuántos bits tiene una dirección IPv4?', '32 bits, en 4 octetos de 8 bits.'],
    ['¿Qué significa /26?', 'Que la máscara tiene 26 bits a 1: 255.255.255.192.'],
    ['Fórmula de los hosts utilizables', '2ⁿ − 2, donde n son los bits de host. Se restan la red y el broadcast.'],
    ['El número mágico', '256 − octeto de la máscara = salto entre redes.'],
    ['Salto y hosts de una /27', 'Salto 32. 30 hosts.'],
    ['Salto y hosts de una /28', 'Salto 16. 14 hosts.'],
    ['Salto y hosts de una /30', 'Salto 4. 2 hosts. Es la de los enlaces entre routers.'],
    ['Máscara de una /23', '255.255.254.0. Salto 2 en el tercer octeto. 510 hosts.'],
    ['Primer paso de VLSM', 'Ordenar las subredes de mayor a menor número de hosts.'],
    ['¿Cómo se saca el broadcast rápido?', 'Es la dirección de justo antes de la siguiente red.'],
    ['Rangos de direcciones privadas', '10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16.'],
    ['¿Qué hace un PC con un destino de otra red?', 'Se lo envía a su puerta de enlace.'],
    ['Sintaxis de una ruta estática', 'ip route RED_DESTINO MÁSCARA SIGUIENTE_SALTO'],
    ['Ruta por defecto', 'ip route 0.0.0.0 0.0.0.0 SIGUIENTE_SALTO. Sale como S* en la tabla.'],
    ['¿Qué rutas necesita un router?', 'Una por cada red que no tenga conectada directamente.'],
    ['¿Por qué RIP versión 2 y no la 1?', 'Porque la 2 envía la máscara, imprescindible con VLSM.'],
    ['¿Para qué sirve no auto-summary?', 'Para que RIP no resuma las subredes a la red con clase (10.0.0.0/8).'],
    ['¿Para qué sirve passive-interface?', 'Para no enviar actualizaciones RIP por una LAN donde solo hay PCs.'],
    ['Distancia administrativa: estática y RIP', 'Estática 1, RIP 120. Gana la más baja.'],
    ['Las 4 fases de DHCP', 'Discover, Offer, Request, Acknowledge (DORA).'],
    ['IP 169.254.x.x en un PC', 'El DHCP no ha respondido.'],
    ['¿Qué va antes, el pool o excluded-address?', 'ip dhcp excluded-address va antes del pool.'],
    ['Cable entre dos routers', 'Cruzado. Entre router y switch, directo.'],
    ['¿Por qué el AP no sale en tracert?', 'Porque trabaja en capa 2: no enruta.'],
    ['¿Qué tarjeta Wi‑Fi lleva un portátil en Packet Tracer?', 'WPC300N. Un PC de sobremesa lleva WMP300N. Se cambian con el equipo apagado.'],
    ['Comando para guardar la configuración', 'copy running-config startup-config'],
    ['Comando para ver IP y estado de las interfaces', 'show ip interface brief'],
    ['¿Qué hace NAT con sobrecarga (PAT)?', 'Traduce las IP privadas a la IP pública del router para salir.'],
    ['Piezas de SNMP', 'Gestor, agente y MIB.'],
    ['Diferencia entre polling y trap', 'Polling: el gestor pregunta. Trap: el agente avisa.']
  ].map(function (x) { return { a: x[0], b: x[1] }; });

  App.pagina('redes/teoria', {
    titulo: 'Teoría del tema',
    render: function (c) {
      c.innerHTML = '<div class="ceja">Teoría · UD2</div><h1>Teoría del tema</h1>' +
        '<p class="entrada">Lo que no es cálculo, resumido en fichas cortas. Ábrelas de una en una y después pasa las tarjetas de memoria.</p>' +
        '<h2>Fichas</h2>' + FICHAS.map(function (f, i) { return '<details class="sol"' + (i === 0 ? ' open' : '') + '><summary>' + f.t + '</summary>' + f.h + '</details>'; }).join('') +
        '<h2>Tarjetas de memoria</h2><p>Piensa la respuesta y pulsa la tarjeta para girarla.</p><div id="t-flash"></div>' +
        '<div class="botones"><a class="btn sec" href="#/redes/test?t=teoria">Hacer el test de teoría</a></div>';
      UI.tarjetas(c.querySelector('#t-flash'), TARJETAS);
    }
  });
})();
