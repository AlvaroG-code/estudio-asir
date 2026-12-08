/* Montar la red de la guía en Packet Tracer (asistente de 9 pasos) y prácticas de repaso resueltas. */
(function () {
  'use strict';
  var m = function (t) { return '<span class="mono">' + t + '</span>'; };

  /* ---------- Topología de la guía (10.37.12.0/22) ---------- */
  function caja(id, x, y, txt) {
    return '<g class="disp" data-d="' + id + '" tabindex="0" role="button" aria-label="' + id + '"><rect x="' + (x - 30) + '" y="' + (y - 14) + '" width="60" height="28" rx="7"/><text x="' + x + '" y="' + (y + 4) + '">' + txt + '</text></g>';
  }
  function router(id, x, y) {
    return '<g class="disp router" data-d="' + id + '" tabindex="0" role="button" aria-label="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="22"/><text class="ico" x="' + x + '" y="' + (y + 5) + '">' + id + '</text></g>';
  }
  function cable(x1, y1, x2, y2, clase, red) {
    return '<line class="cable ' + (clase || '') + '"' + (red ? ' data-red="' + red + '"' : '') + ' x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
  }
  var SVG = '<svg viewBox="0 0 760 420" role="img" aria-label="Topología: R1 con Ventas, R2 con Administración y R3 con Soporte">' +
    '<rect class="zona" data-red="ventas" x="15" y="232" width="230" height="175" rx="14"/><text class="zt" x="27" y="250">VENTAS · 10.37.12.0/23</text>' +
    '<rect class="zona" data-red="admin" x="268" y="232" width="240" height="175" rx="14"/><text class="zt" x="280" y="250">ADMINISTRACIÓN · 10.37.14.0/26</text>' +
    '<rect class="zona" data-red="soporte" x="520" y="12" width="228" height="140" rx="14"/><text class="zt" x="532" y="30">SOPORTE · 10.37.14.64/27</text>' +
    cable(152, 190, 363, 190, 'cruzado', 'l12') + cable(407, 190, 610, 190, 'cruzado', 'l23') +
    '<text class="ip" x="257" y="180">10.37.14.96/30</text><text class="ip" x="170" y="208">.97</text><text class="ip" x="345" y="208">.98</text>' +
    '<text class="ip" x="508" y="180">10.37.14.100/30</text><text class="ip" x="428" y="208">.101</text><text class="ip" x="592" y="208">.102</text>' +
    cable(130, 212, 130, 276) + cable(130, 290, 75, 350) + cable(130, 290, 185, 350) + '<text class="ip" x="152" y="228">.12.1</text>' +
    cable(385, 212, 385, 276) + cable(385, 290, 310, 350) + cable(385, 290, 385, 350) + cable(385, 290, 460, 350) + '<text class="ip" x="407" y="228">.14.1</text>' +
    cable(632, 168, 632, 124) + cable(632, 110, 565, 60) + cable(662, 110, 680, 110) + cable(708, 96, 708, 64, 'wifi') + '<text class="ip" x="657" y="160">.14.65</text>' +
    router('R1', 130, 190) + router('R2', 385, 190) + router('R3', 632, 190) +
    caja('Switch0', 130, 284, 'Switch') + caja('PC0', 75, 362, 'PC0') + caja('PC1', 185, 362, 'PC1') +
    caja('Switch1', 385, 284, 'Switch') + caja('PC2', 310, 362, 'PC2') + caja('PC3', 385, 362, 'PC3') + caja('Server0', 460, 362, 'Server') +
    caja('Switch2', 632, 110, 'Switch') + caja('PC4', 560, 56, 'PC4') + caja('AP', 708, 110, 'AP') + caja('Laptop0', 708, 52, 'Laptop') +
    '</svg>';

  var INFO = {
    R1: ['R1 · router de Ventas', ['fa1/0 → LAN Ventas: 10.37.12.1 / 255.255.254.0', 'fa0/0 → R2: 10.37.14.97 / 255.255.255.252', 'Es el servidor DHCP de Ventas', 'Ve: Ventas y el enlace R1–R2']],
    R2: ['R2 · router de Administración', ['fa0/0 → R1: 10.37.14.98 / 255.255.255.252', 'fa1/0 → R3: 10.37.14.101 / 255.255.255.252', 'fa2/0 → LAN Administración: 10.37.14.1 / 255.255.255.192', 'Ve: Administración y los dos enlaces']],
    R3: ['R3 · router de Soporte', ['fa0/0 → R2: 10.37.14.102 / 255.255.255.252', 'fa1/0 → LAN Soporte: 10.37.14.65 / 255.255.255.224', 'Es el servidor DHCP de Soporte', 'Ve: Soporte y el enlace R2–R3']],
    Switch0: ['Switch de Ventas', ['No hay que configurarlo', 'Cable directo al router y a los PCs']],
    Switch1: ['Switch de Administración', ['No hay que configurarlo', 'Cable directo al router, a los PCs y al servidor']],
    Switch2: ['Switch de Soporte', ['No hay que configurarlo', 'Aquí se conecta también el punto de acceso']],
    PC0: ['PC0 · Ventas', ['IP por DHCP (se la da R1)', 'Recibirá una IP a partir de 10.37.12.6', 'Puerta de enlace: 10.37.12.1']],
    PC1: ['PC1 · Ventas', ['IP por DHCP (se la da R1)', 'Puerta de enlace: 10.37.12.1']],
    PC2: ['PC2 · Administración', ['IP manual: 10.37.14.3', 'Máscara: 255.255.255.192', 'Puerta de enlace: 10.37.14.1']],
    PC3: ['PC3 · Administración', ['IP manual: 10.37.14.4', 'Máscara: 255.255.255.192', 'Puerta de enlace: 10.37.14.1']],
    Server0: ['Server0 · Administración', ['IP manual: 10.37.14.2', 'Máscara: 255.255.255.192', 'Puerta de enlace: 10.37.14.1', 'Un servidor siempre lleva IP fija para que todos sepan dónde está']],
    PC4: ['PC4 · Soporte', ['IP por DHCP (se la da R3)', 'Recibirá una IP a partir de 10.37.14.70', 'Puerta de enlace: 10.37.14.65']],
    AP: ['Access Point · Soporte', ['Config → Port 1: SSID, WPA2‑PSK y contraseña', 'No necesita IP: hace de puente entre el Wi‑Fi y el cable', 'No enruta, por eso no sale en un tracert']],
    Laptop0: ['Laptop0 · Soporte por Wi‑Fi', ['Cambiar la tarjeta por una WPC300N (con el portátil apagado)', 'Mismo SSID y contraseña que el AP', 'IP por DHCP: una de 10.37.14.64/27']]
  };

  var VE = { R1: ['ventas', 'l12'], R2: ['admin', 'l12', 'l23'], R3: ['soporte', 'l23'] };
  var RUTAS = {
    R1: ['ip route 10.37.14.0   255.255.255.192 10.37.14.98   ! Administración\nip route 10.37.14.64  255.255.255.224 10.37.14.98   ! Soporte\nip route 10.37.14.100 255.255.255.252 10.37.14.98   ! Enlace R2-R3',
      'R1 no ve Administración, Soporte ni el enlace R2–R3. Todo le queda detrás de R2, así que el siguiente salto es siempre 10.37.14.98.'],
    R2: ['ip route 10.37.12.0   255.255.254.0   10.37.14.97    ! Ventas\nip route 10.37.14.64  255.255.255.224 10.37.14.102   ! Soporte',
      'R2 está en medio. Solo le faltan Ventas (por R1, 10.37.14.97) y Soporte (por R3, 10.37.14.102).'],
    R3: ['ip route 10.37.12.0   255.255.254.0   10.37.14.101   ! Ventas\nip route 10.37.14.0   255.255.255.192 10.37.14.101   ! Administración\nip route 10.37.14.96  255.255.255.252 10.37.14.101   ! Enlace R1-R2',
      'R3 no ve Ventas, Administración ni el enlace R1–R2. Todo le queda detrás de R2: siguiente salto 10.37.14.101.']
  };

  var GUIA = IP.vlsm(IP.ipANumero('10.37.12.0'), 22, [
    { nombre: 'Ventas', hosts: 301 }, { nombre: 'Administración', hosts: 31 }, { nombre: 'Soporte', hosts: 20 }, { nombre: 'Enlace R1–R2', hosts: 2 }, { nombre: 'Enlace R2–R3', hosts: 2 }
  ]);

  var PASOS = [
    { t: 'Tabla', titulo: '1. La tabla de direccionamiento, en papel', html: function () {
      return '<p>Nos dan la red ' + m('10.37.12.0/22') + ' (1024 direcciones, hasta 10.37.15.255). Antes de abrir Packet Tracer hacemos el VLSM. Contamos todo lo que lleva IP:</p>' +
        UI.tabla(['Subred', 'Qué hay', 'Hosts necesarios', 'Bloque', 'Prefijo'], [
          ['Ventas', '300 PCs + router', '301', '2⁹ = 512 (510 útiles)', '<b>/23</b>'],
          ['Administración', '29 PCs + 1 servidor + router', '31', '2⁶ = 64 (62 útiles)', '<b>/26</b>'],
          ['Soporte', '10 PCs + 8 portátiles + 1 AP + router', '20', '2⁵ = 32 (30 útiles)', '<b>/27</b>'],
          ['Enlace R1–R2', '2 routers', '2', '2² = 4 (2 útiles)', '<b>/30</b>'], ['Enlace R2–R3', '2 routers', '2', '2² = 4 (2 útiles)', '<b>/30</b>']
        ]) +
        UI.aviso('ojo', 'Cuidado con Administración', '<p>29 PCs + 1 servidor = 30 y una /27 da justo 30. Pero falta la IP del router: son 31. Hay que subir a /26.</p>') +
        Redes.barraVlsm(GUIA) +
        UI.tabla(['Subred', 'Red', 'Máscara', 'Gateway / 1ª', 'Última útil', 'Broadcast'], [
          ['Ventas', m('10.37.12.0/23'), m('255.255.254.0'), m('10.37.12.1'), m('10.37.13.254'), m('10.37.13.255')],
          ['Administración', m('10.37.14.0/26'), m('255.255.255.192'), m('10.37.14.1'), m('10.37.14.62'), m('10.37.14.63')],
          ['Soporte', m('10.37.14.64/27'), m('255.255.255.224'), m('10.37.14.65'), m('10.37.14.94'), m('10.37.14.95')],
          ['Enlace R1–R2', m('10.37.14.96/30'), m('255.255.255.252'), 'R1 = ' + m('.97'), 'R2 = ' + m('.98'), m('10.37.14.99')],
          ['Enlace R2–R3', m('10.37.14.100/30'), m('255.255.255.252'), 'R2 = ' + m('.101'), 'R3 = ' + m('.102'), m('10.37.14.103')],
          ['<span class="suave">Libre</span>', '<span class="mono suave">10.37.14.104 – 10.37.15.255</span>', '', '', '', '']
        ]) +
        '<p>¿Quieres ver el cálculo subred a subred? Está en <a href="#/redes/vlsm">VLSM paso a paso</a>, botón «Red de la guía».</p>';
    } },
    { t: 'Topología', titulo: '2. Montar la topología', html: function () {
      return UI.pasos([
        { t: 'Equipos', d: 'Colocamos 3 routers, 3 switches, los PCs, el servidor, el Access Point y el portátil como en el dibujo.' },
        { t: 'Cables', d: 'Router ↔ switch y PC ↔ switch con cable directo (línea continua). Router ↔ router con cable cruzado (línea discontinua).' },
        { t: 'Puertos', d: 'Si a un router le faltan puertos: lo apagamos en la pestaña Physical, arrastramos un módulo (por ejemplo PT-ROUTER-NM-1CFE) y lo encendemos.' },
        { t: 'Nombres', d: 'Clic en el equipo → Config → Display Name y Hostname. En la CLI: <code>hostname R1</code>.' }
      ]) + UI.aviso('tip', 'Apunta las interfaces', '<p>Pasa el ratón por encima de un router y Packet Tracer te enseña qué interfaz va a cada sitio. Apúntalo en tu tabla antes de escribir comandos.</p>') +
        UI.aviso('ojo', 'Triángulos rojos', '<p>Al principio los cables de los routers salen en rojo. Es normal: sus interfaces vienen apagadas hasta que hagamos <code>no shutdown</code>.</p>');
    } },
    { t: 'Interfaces', titulo: '3. Configurar las interfaces de los routers', html: function () {
      return '<p>La puerta de enlace de cada LAN es su primera IP útil. En los enlaces, un router coge la primera IP y el otro la segunda.</p>' +
        UI.tabla(['Router', 'Interfaz', 'Conecta con', 'IP', 'Máscara'], [
          ['R1', m('fa1/0'), 'LAN Ventas', m('10.37.12.1'), m('255.255.254.0')], ['R1', m('fa0/0'), 'R2', m('10.37.14.97'), m('255.255.255.252')],
          ['R2', m('fa0/0'), 'R1', m('10.37.14.98'), m('255.255.255.252')], ['R2', m('fa1/0'), 'R3', m('10.37.14.101'), m('255.255.255.252')],
          ['R2', m('fa2/0'), 'LAN Administración', m('10.37.14.1'), m('255.255.255.192')],
          ['R3', m('fa0/0'), 'R2', m('10.37.14.102'), m('255.255.255.252')], ['R3', m('fa1/0'), 'LAN Soporte', m('10.37.14.65'), m('255.255.255.224')]
        ]) +
        UI.codigo('enable\nconfigure terminal\nhostname R1\ninterface fa1/0\n ip address 10.37.12.1 255.255.254.0\n no shutdown\n exit\ninterface fa0/0\n ip address 10.37.14.97 255.255.255.252\n no shutdown\n exit', 'R1 · CLI') +
        '<ul><li><code>enable</code>: pasa al modo privilegiado (#).</li><li><code>configure terminal</code>: entra en la configuración global.</li><li><code>interface fa1/0</code>: entra en esa interfaz.</li>' +
        '<li><code>ip address</code>: pone la IP y la máscara.</li><li><code>no shutdown</code>: enciende la interfaz.</li></ul>' +
        '<div class="dos"><div>' + UI.codigo('enable\nconfigure terminal\nhostname R2\ninterface fa0/0\n ip address 10.37.14.98 255.255.255.252\n no shutdown\ninterface fa1/0\n ip address 10.37.14.101 255.255.255.252\n no shutdown\ninterface fa2/0\n ip address 10.37.14.1 255.255.255.192\n no shutdown\n exit', 'R2 · CLI') + '</div><div>' +
        UI.codigo('enable\nconfigure terminal\nhostname R3\ninterface fa0/0\n ip address 10.37.14.102 255.255.255.252\n no shutdown\ninterface fa1/0\n ip address 10.37.14.65 255.255.255.224\n no shutdown\n exit', 'R3 · CLI') + '</div></div>' +
        UI.aviso('ojo', 'No olvides «no shutdown»', '<p>Las interfaces de los routers vienen apagadas. Por la interfaz gráfica es la casilla Port Status: On.</p>') +
        UI.aviso('tip', 'Comprueba', '<p>Los nombres de interfaz dependen de tu montaje. Con <code>show ip interface brief</code> ves cuáles tienes y si están en up / up.</p>');
    } },
    { t: 'IP manual', titulo: '4. IP manuales en Administración', html: function () {
      return '<p>En cada equipo: Desktop → IP Configuration → Static.</p>' +
        UI.tabla(['Equipo', 'IP', 'Máscara', 'Puerta de enlace'], [
          ['Server0', m('10.37.14.2'), m('255.255.255.192'), m('10.37.14.1')], ['PC2', m('10.37.14.3'), m('255.255.255.192'), m('10.37.14.1')], ['PC3', m('10.37.14.4'), m('255.255.255.192'), m('10.37.14.1')]
        ]) + UI.aviso('tip', 'Consejo', '<p>Al servidor le ponemos una IP baja y fácil de recordar, o la que pida el enunciado. La puerta de enlace es siempre la IP del router en esa LAN.</p>');
    } },
    { t: 'DHCP', titulo: '5. DHCP en Ventas y Soporte', html: function () {
      return '<p>El servidor DHCP es el router conectado a esa LAN. Se configura desde <code>configure terminal</code>:</p><div class="dos"><div>' +
        UI.codigo('ip dhcp excluded-address 10.37.12.1 10.37.12.5\nip dhcp pool VENTAS\n network 10.37.12.0 255.255.254.0\n default-router 10.37.12.1\n dns-server 10.37.14.2   ! opcional\n exit', 'R1 · Ventas') + '</div><div>' +
        UI.codigo('ip dhcp excluded-address 10.37.14.65 10.37.14.69\nip dhcp pool SOPORTE\n network 10.37.14.64 255.255.255.224\n default-router 10.37.14.65\n dns-server 10.37.14.2   ! opcional\n exit', 'R3 · Soporte') + '</div></div>' +
        '<ul><li><code>ip dhcp excluded-address</code>: reserva IPs que no se reparten (router, impresoras, AP). Va antes del pool.</li><li><code>ip dhcp pool</code>: crea el pool y entra en él.</li>' +
        '<li><code>network</code>: la red que va a repartir, con su máscara.</li><li><code>default-router</code>: la puerta de enlace que recibirán los equipos.</li></ul>' +
        '<p>Después, en cada PC o portátil: Desktop → IP Configuration → DHCP. Debe salir «DHCP request successful».</p>' +
        UI.aviso('ojo', 'Si sale una IP 169.254.x.x', '<p>El DHCP no responde. Revisa <code>no shutdown</code>, el cable y la red y la máscara del pool. Si el equipo ya estaba en DHCP, cámbialo a Static y otra vez a DHCP.</p>') +
        UI.aviso('tip', 'Comprueba', '<p>En el router: <code>show ip dhcp binding</code> enseña las IP que ha repartido.</p>');
    } },
    { t: 'Rutas', titulo: '6. Rutas estáticas', html: function () {
      return '<p>La regla es una sola: cada router necesita una ruta a cada red que no tenga conectada directamente.</p>' +
        UI.codigo('ip route <red destino> <máscara destino> <IP del router vecino>', 'Sintaxis') +
        '<p>Elige un router y mira el dibujo. En verde lo que ve. En naranja lo que no ve: esas son sus rutas.</p>' +
        '<div class="botones" id="m-rut"><button type="button" class="btn sec" data-r="R1">R1</button><button type="button" class="btn sec" data-r="R2">R2</button><button type="button" class="btn sec" data-r="R3">R3</button></div><div id="m-rutas"></div>' +
        UI.aviso('ojo', 'El siguiente salto', '<p>Es siempre la IP del router vecino en el enlace que compartís. No es la IP del router de destino final.</p>') +
        UI.aviso('tip', 'Atajo: ruta por defecto', '<p>R1 y R3 solo tienen una salida. En lugar de varias rutas se puede poner una sola. Úsalo solo si el enunciado no exige rutas concretas.</p>' +
          UI.codigo('ip route 0.0.0.0 0.0.0.0 10.37.14.98    ! en R1\nip route 0.0.0.0 0.0.0.0 10.37.14.101   ! en R3', 'Rutas por defecto')) +
        '<p>Para comprobarlo: <code>show ip route</code>. Las estáticas salen con S y las conectadas con C.</p>';
    }, entrar: function (c) {
      var caja2 = c.querySelector('#m-rutas');
      function ver(r) {
        c.querySelectorAll('#m-rut button').forEach(function (b) { b.classList.toggle('activo', b.dataset.r === r); });
        c.querySelectorAll('.topo [data-red]').forEach(function (z) {
          var si = VE[r].indexOf(z.dataset.red) >= 0;
          z.classList.toggle('ve', si); z.classList.toggle('nove', !si);
        });
        caja2.innerHTML = '<p>' + RUTAS[r][1] + '</p>' + UI.codigo(RUTAS[r][0], r + ' · rutas estáticas');
      }
      c.querySelector('#m-rut').addEventListener('click', function (e) { if (e.target.dataset.r) ver(e.target.dataset.r); });
      ver('R1');
    } },
    { t: 'Wi‑Fi', titulo: '7. Wi‑Fi con Access Point en Soporte', html: function () {
      return UI.pasos([
        { d: 'Clic en el Access Point → Config → Port 1.' },
        { d: 'SSID: el que pida el enunciado, por ejemplo <code>SOPORTE</code>.' },
        { d: 'Autenticación WPA2‑PSK, contraseña de 8 caracteres o más y cifrado AES.' },
        { d: 'En el portátil: Desktop → PC Wireless → Connect → Refresh. Elegimos el SSID, Connect y escribimos la contraseña. También vale Config → Wireless0.' },
        { d: 'En IP Configuration lo ponemos en DHCP y comprobamos que coge una IP de 10.37.14.64/27.' }
      ]) + UI.aviso('tip', 'Portátil sin tarjeta Wi‑Fi', '<p>Lo apagamos en Physical, quitamos el módulo Ethernet, arrastramos el WPC300N y lo encendemos. El Access Point no necesita IP propia: hace de puente.</p>') +
        UI.aviso('ojo', 'Si no se conecta', '<p>El SSID o la contraseña no son iguales en los dos lados, o uno de los dos no está en WPA2‑PSK.</p>');
    } },
    { t: 'RIP', titulo: '8. Cambiar a enrutamiento dinámico con RIP', html: function () {
      return '<p>Si el enunciado pide RIP en lugar de rutas estáticas, cada router anuncia sus redes conectadas y aprende el resto solo.</p>' +
        '<h3>8.1 Quitar las rutas estáticas</h3><p>Las estáticas ganan a RIP (distancia administrativa 1 frente a 120). Si no las borramos, las de RIP no se ven. Se borran con <code>no</code> delante:</p>' +
        UI.codigo('no ip route 10.37.14.0 255.255.255.192 10.37.14.98\n! una por cada ruta. Para verlas: show running-config | include ip route', 'Ejemplo en R1') +
        '<h3>8.2 Configurar RIP versión 2</h3>' +
        UI.codigo('router rip\n version 2\n no auto-summary\n network 10.37.12.0       ! Ventas\n network 10.37.14.96      ! Enlace R1-R2\n passive-interface fa1/0  ! LAN Ventas: no enviar RIP a los PCs\n exit', 'R1') +
        '<div class="dos"><div>' + UI.codigo('router rip\n version 2\n no auto-summary\n network 10.37.14.0\n network 10.37.14.96\n network 10.37.14.100\n passive-interface fa2/0\n exit', 'R2') + '</div><div>' +
        UI.codigo('router rip\n version 2\n no auto-summary\n network 10.37.14.64\n network 10.37.14.100\n passive-interface fa1/0\n exit', 'R3') + '</div></div>' +
        '<ul><li><code>version 2</code>: envía la máscara. Imprescindible con VLSM.</li><li><code>no auto-summary</code>: evita que lo resuma todo a 10.0.0.0/8.</li><li><code>network</code>: anuncia una red conectada.</li><li><code>passive-interface</code>: no manda RIP por la LAN, donde solo hay PCs.</li></ul>' +
        UI.aviso('ojo', 'El comando network va por clases', '<p>Aunque escribas <code>network 10.37.12.0</code>, el router lo guarda como <code>network 10.0.0.0</code>. Es normal. Escribir cada red ayuda a explicar en el examen qué anuncia cada router.</p>') +
        '<h3>8.3 Comprobar</h3>' + UI.tabla(['Comando', 'Qué debes ver'], [
          [m('show ip route'), 'Rutas con R y [120/1] o [120/2]. 120 es la distancia de RIP y el otro número son los saltos.'],
          [m('show ip protocols'), '«Routing Protocol is rip», versión 2, redes anunciadas e interfaces pasivas.'],
          [m('debug ip rip'), 'Actualizaciones cada 30 segundos. Se para con <code>undebug all</code>.']
        ]) + UI.aviso('tip', 'Paciencia', '<p>RIP tarda unos segundos en aprender las rutas. Pulsa varias veces Fast Forward Time antes de hacer ping.</p>');
    } },
    { t: 'Comprobar', titulo: '9. Comprobar y guardar', html: function () {
      return UI.pasos([
        { d: '<code>show ip interface brief</code> en cada router: todas las interfaces usadas en up / up.' },
        { d: 'Ping desde un PC de Ventas a su gateway, a R2 (10.37.14.98), al servidor (10.37.14.2) y a un equipo de Soporte.' },
        { d: '<code>tracert</code> desde Ventas a Soporte: debe pasar por .12.1 → .14.98 → .14.102 → destino.' },
        { d: 'El primer ping puede dar Request timed out (por ARP). Repítelo antes de preocuparte.' },
        { d: 'Guardamos en cada router con <code>copy running-config startup-config</code> y guardamos el archivo .pkt.' }
      ]) + UI.aviso('ok', 'El ping entre las 3 LAN funciona en los dos sentidos', '<p>Ese es el resultado que buscamos. Si algo falla, mira <a href="#/redes/diagnostico">Diagnóstico y checklist</a>.</p>') +
        '<h3>Si piden contraseñas y configuración básica</h3>' +
        UI.codigo('no ip domain-lookup\nbanner motd #Acceso solo personal autorizado#\nenable secret class\nservice password-encryption\nline console 0\n password cisco\n login\n exit\nline vty 0 4\n password cisco\n login\n exit', 'En cada router, desde configure terminal');
    } }
  ];

  App.pagina('redes/montaje', {
    titulo: 'Montar la red',
    render: function (c) {
      var actual = Almacen.get('montaje:paso', 0);
      c.innerHTML = '<div class="ceja">Packet Tracer</div><h1>Montar la red paso a paso</h1>' +
        '<p class="entrada">Vamos a montar esta red entera: Ventas con DHCP en R1, Administración con IP manual en R2 y Soporte con DHCP y Wi‑Fi en R3. Pulsa cualquier equipo del dibujo para ver su configuración.</p>' +
        '<div class="topo">' + SVG + '</div><div class="leyenda"><span>Línea continua: cable directo</span><span>Discontinua: cable cruzado</span><span>Puntos: Wi‑Fi</span></div>' +
        '<div id="m-info" class="resultado"><b>Pulsa un equipo del dibujo.</b></div>' +
        '<div class="asistente-nav" id="m-nav"></div><div id="m-paso"></div>' +
        '<div class="botones"><button type="button" class="btn sec" id="m-ant">← Paso anterior</button><button type="button" class="btn" id="m-sig">Paso siguiente →</button></div>';
      var nav = c.querySelector('#m-nav'), paso = c.querySelector('#m-paso'), info = c.querySelector('#m-info');

      function ir(i) {
        actual = Math.max(0, Math.min(PASOS.length - 1, i));
        Almacen.set('montaje:paso', actual);
        nav.innerHTML = PASOS.map(function (p, k) { return '<button type="button" data-k="' + k + '" class="' + (k === actual ? 'activo' : k < actual ? 'visto' : '') + '">' + (k + 1) + '. ' + p.t + '</button>'; }).join('');
        c.querySelectorAll('.topo [data-red]').forEach(function (z) { z.classList.remove('ve', 'nove'); });
        paso.innerHTML = '<h2>' + PASOS[actual].titulo + '</h2>' + PASOS[actual].html();
        if (PASOS[actual].entrar) PASOS[actual].entrar(c);
        c.querySelector('#m-ant').disabled = actual === 0;
        c.querySelector('#m-sig').disabled = actual === PASOS.length - 1;
      }
      nav.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) ir(+b.dataset.k); });
      c.querySelector('#m-ant').addEventListener('click', function () { ir(actual - 1); nav.scrollIntoView({ block: 'start' }); });
      c.querySelector('#m-sig').addEventListener('click', function () { ir(actual + 1); nav.scrollIntoView({ block: 'start' }); });

      function elegir(g) {
        c.querySelectorAll('.topo .disp').forEach(function (x) { x.classList.toggle('sel', x === g); });
        var d = INFO[g.dataset.d];
        info.innerHTML = '<b>' + d[0] + '</b><ul>' + d[1].map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>';
      }
      c.querySelector('.topo').addEventListener('click', function (e) { var g = e.target.closest('.disp'); if (g) elegir(g); });
      c.querySelector('.topo').addEventListener('keydown', function (e) { var g = e.target.closest('.disp'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); elegir(g); } });
      ir(actual);
    }
  });

  /* ---------- Prácticas de repaso ---------- */
  function ejercicio(red, prefijo, lista) {
    var r = IP.vlsm(IP.ipANumero(red), prefijo, lista);
    return { r: r, html: '<div class="r-ej">' + Redes.tablaEjercicio('Segmento', ['Prefijo', 'Máscara', 'Red', 'Primer host', 'Último host', 'Broadcast'], r.subredes.map(function (s) {
      return { etq: s.nombre + ' (' + s.necesarios + ')', ok: ['/' + s.prefijo, s.mascara, s.red, s.primero, s.ultimo, s.broadcast] };
    })) + '<div class="botones"><button type="button" class="btn r-ok">Comprobar mi tabla</button></div><div class="r-fb"></div></div>' };
  }
  function sol(titulo, html) { return '<details class="sol"><summary>' + titulo + '</summary>' + html + '</details>'; }

  function empresa(el) {
    var e = ejercicio('192.168.50.0', 24, [{ nombre: 'Ventas', hosts: 50 }, { nombre: 'Técnica', hosts: 25 }, { nombre: 'Servidores', hosts: 10 }, { nombre: 'Enlace R1–R2', hosts: 2 }, { nombre: 'Enlace R1–R3', hosts: 2 }]);
    el.innerHTML = '<h2>Red completa de una empresa</h2>' +
      '<p>Tres departamentos repartidos entre dos routers de sede (R2 y R3) y un router central (R1) que sale a Internet por el ISP. Todo lo interno sale de ' + m('192.168.50.0/24') + '.</p>' +
      '<div class="calc">        Web 8.8.8.8 ─── ISP            Internet simulada 8.8.8.0/24\n                         │  200.10.10.0/30 (R1 = .1 · ISP = .2)\n                         R1\n        Enlace /30   ╱        ╲   Enlace /30\nServidores ─── R2                R3 ─── Técnica (25) + AP + portátil\n   (10)        │\n            Ventas (50)</div>' +
      '<p>Reglas: el router coge la primera IP de cada LAN. En los enlaces, R1 coge la primera y el otro la segunda. Server0 usa la segunda IP de Servidores.</p>' +
      '<h3>Parte A · Tabla 1 (hazla tú)</h3>' + e.html +
      sol('Ver la Tabla 1 resuelta', Redes.barraVlsm(e.r) + e.r.subredes.map(function (s, i) { return '<h3>' + (i + 1) + '. ' + s.nombre + '</h3>' + Redes.calcVlsm(s); }).join('') + Redes.tablaVlsm(e.r)) +
      sol('Tabla 2 · Interfaces y servidores', UI.tabla(['Equipo', 'Interfaz', 'Conecta con', 'IP', 'Máscara'], [
        ['R1', m('g0/0'), 'ISP', m('200.10.10.1'), m('255.255.255.252')], ['R1', m('g0/1'), 'R2', m('192.168.50.113'), m('255.255.255.252')], ['R1', m('g0/2'), 'R3', m('192.168.50.117'), m('255.255.255.252')],
        ['R2', m('g0/0'), 'R1', m('192.168.50.114'), m('255.255.255.252')], ['R2', m('g0/1'), 'LAN Ventas', m('192.168.50.1'), m('255.255.255.192')], ['R2', m('g0/2'), 'LAN Servidores', m('192.168.50.97'), m('255.255.255.240')],
        ['R3', m('g0/0'), 'R1', m('192.168.50.118'), m('255.255.255.252')], ['R3', m('g0/1'), 'LAN Técnica', m('192.168.50.65'), m('255.255.255.224')],
        ['ISP', m('g0/0'), 'R1', m('200.10.10.2'), m('255.255.255.252')], ['ISP', m('g0/1'), 'Servidor web', m('8.8.8.1'), m('255.255.255.0')],
        ['Server0', 'NIC', 'Switch Servidores', m('192.168.50.98'), m('255.255.255.240') + ' · gateway ' + m('192.168.50.97')],
        ['Servidor web', 'NIC', 'ISP (cable cruzado)', m('8.8.8.8'), m('255.255.255.0') + ' · gateway ' + m('8.8.8.1')]
      ]) + '<p class="suave">Los routers 2911 traen g0/0, g0/1 y g0/2. El reparto de interfaces es un ejemplo: usa el de tu montaje.</p>') +
      sol('Tabla 3 · Rutas de cada router', UI.tabla(['Router', 'Redes conectadas (C)', 'Rutas que necesita', 'Siguiente salto'], [
        ['R1', 'Enlace R1–R2, enlace R1–R3 y enlace con el ISP', 'Ventas y Servidores<br>Técnica<br>Por defecto (Internet)', m('192.168.50.114') + ' (R2)<br>' + m('192.168.50.118') + ' (R3)<br>' + m('200.10.10.2') + ' (ISP)'],
        ['R2', 'Ventas, Servidores y enlace R1–R2', 'Por defecto', m('192.168.50.113') + ' (R1)'], ['R3', 'Técnica y enlace R1–R3', 'Por defecto', m('192.168.50.117') + ' (R1)'],
        ['ISP', '200.10.10.0/30 y 8.8.8.0/24', '192.168.50.0/24 (toda la empresa)', m('200.10.10.1') + ' (R1)']
      ]) +
        UI.codigo('ip route 192.168.50.0  255.255.255.192 192.168.50.114   ! Ventas, por R2\nip route 192.168.50.96 255.255.255.240 192.168.50.114   ! Servidores, por R2\nip route 192.168.50.64 255.255.255.224 192.168.50.118   ! Técnica, por R3\nip route 0.0.0.0 0.0.0.0 200.10.10.2                    ! Internet, por el ISP', 'R1') +
        '<div class="dos"><div>' + UI.codigo('ip route 0.0.0.0 0.0.0.0 192.168.50.113', 'R2') + '</div><div>' + UI.codigo('ip route 0.0.0.0 0.0.0.0 192.168.50.117', 'R3') + '</div></div>' +
        UI.codigo('ip route 192.168.50.0 255.255.255.0 200.10.10.1', 'ISP') +
        '<p>En <code>show ip route</code> la ruta por defecto sale como S* y arriba pone «Gateway of last resort».</p>') +
      sol('DHCP en R2 y R3', '<p>Se excluyen las 9 primeras direcciones de cada LAN y se usa 8.8.8.8 como DNS.</p><div class="dos"><div>' +
        UI.codigo('ip dhcp excluded-address 192.168.50.1 192.168.50.9\nip dhcp pool VENTAS\n network 192.168.50.0 255.255.255.192\n default-router 192.168.50.1\n dns-server 8.8.8.8\n exit', 'R2 · Ventas') + '</div><div>' +
        UI.codigo('ip dhcp excluded-address 192.168.50.65 192.168.50.73\nip dhcp pool TECNICA\n network 192.168.50.64 255.255.255.224\n default-router 192.168.50.65\n dns-server 8.8.8.8\n exit', 'R3 · Técnica') + '</div></div>' +
        '<p>Los PCs de Ventas recibirán IP desde 192.168.50.10 y los de Técnica desde 192.168.50.74.</p>') +
      sol('Wi‑Fi en Técnica', UI.pasos([
        { d: 'AccessPoint-PT conectado al switch de Técnica. Config › Port 1: SSID <code>CITED_TECNICA</code>, Channel 6, WPA2‑PSK con la clave del enunciado.' },
        { d: 'Portátil apagado: cambiamos la tarjeta por una WPC300N. Config › Wireless0: mismo SSID, WPA2‑PSK y misma clave.' },
        { d: 'IP Configuration en DHCP. Debe recibir una IP de Técnica (192.168.50.74 en adelante) del pool de R3.' }
      ])) +
      sol('Pruebas de funcionamiento', UI.tabla(['Nº', 'Prueba', 'Qué debes ver'], [
        ['1', m('ipconfig /all') + ' en PC-V1 y en el portátil', 'IP, máscara, gateway y DNS de su subred.'], ['2', 'Ping de PC-V1 a PC-T1 y al portátil', 'Responde. Pasa por R2, R1 y R3.'],
        ['3', m('tracert 8.8.8.8') + ' desde PC-T1', 'Saltos: R3 → R1 → ISP → servidor.'], ['4', 'Web Browser del portátil a http://8.8.8.8 y a 192.168.50.98', 'Se cargan las dos páginas.']
      ])) +
      sol('Respuestas a «Para pensar» y «Para reflexionar»', '<ul>' +
        '<li><b>¿Por qué R1 no puede ir solo con una ruta por defecto?</b> Porque mandaría al ISP todo lo que no tiene conectado. Un paquete de Ventas a Técnica saldría hacia el ISP, el ISP lo devolvería a R1 y se quedaría dando vueltas hasta agotar el TTL.</li>' +
        '<li><b>¿Por qué un servidor lleva IP estática?</b> Porque los demás equipos tienen que encontrarlo siempre en la misma dirección. Con DHCP podría cambiar.</li>' +
        '<li><b>Puerta de enlace de un PC y ruta por defecto de un router.</b> Es la misma idea: «lo que no conozcas, mándalo aquí». El PC solo conoce su red. El router mira antes sus rutas concretas y usa la ruta por defecto como último recurso.</li>' +
        '<li><b>¿Por qué al ISP le basta una ruta?</b> Porque todas las subredes salen de 192.168.50.0/24. Una ruta a ese bloque las incluye a todas.</li>' +
        '<li><b>Portátil asociado al AP pero no navega.</b> Revisamos por orden: que tenga IP por DHCP, ping a su puerta de enlace, ping a otra red, rutas en los routers y por último el DNS.</li>' +
        '<li><b>Si añadimos un tercer router de sede.</b> Habría que añadir en R1 las rutas a sus LAN y poner su ruta por defecto. Con enrutamiento dinámico los routers lo aprenderían solos.</li></ul>');
  }

  function wifi(el) {
    var e = ejercicio('200.0.30.0', 24, [{ nombre: 'Oficina', hosts: 50 }, { nombre: 'Troncal', hosts: 20 }, { nombre: 'Servidores', hosts: 10 }]);
    el.innerHTML = '<h2>VLSM y subredes con conexiones inalámbricas</h2>' +
      '<p>Tres segmentos públicos que salen de ' + m('200.0.30.0/24') + ' y una red privada Wi‑Fi ' + m('192.168.0.0/24') + ', unidos por tres routers en cadena.</p>' +
      '<div class="calc">Laptop0 ··· AP1 ─┐\n                 SW ── Router1 ── SW ── Router0 ── SW ── Router2 ── WRT300N ··· PC4, PC5\nPC2 ─────────────┘         PC1 ───┘      Server0 ───┘\n   Oficina (50)          Troncal (20)     Servidores (10)      Privada 192.168.0.0/24</div>' +
      '<h3>Parte A · Tabla 1 (hazla tú)</h3>' + e.html +
      sol('Ver la Tabla 1 resuelta', Redes.barraVlsm(e.r) + e.r.subredes.map(function (s, i) { return '<h3>' + (i + 1) + '. ' + s.nombre + '</h3>' + Redes.calcVlsm(s); }).join('') + Redes.tablaVlsm(e.r) +
        '<p>Con subredes iguales harían falta 4 subredes /26 (por los 50 hosts) y se gastaría toda la /24. Con VLSM se ocupan 112 direcciones y quedan 144 libres.</p>') +
      sol('Tabla 2 · Direcciones de cada equipo', UI.tabla(['Equipo', 'Interfaz', 'IP', 'Máscara', 'Puerta de enlace'], [
        ['Router1', m('fa0/0') + ' Oficina', m('200.0.30.1'), m('255.255.255.192'), '—'], ['Router1', m('fa1/0') + ' Troncal', m('200.0.30.65'), m('255.255.255.224'), '—'],
        ['Router0', m('fa0/0') + ' Troncal', m('200.0.30.66'), m('255.255.255.224'), '—'], ['Router0', m('fa1/0') + ' Servidores', m('200.0.30.97'), m('255.255.255.240'), '—'],
        ['Router2', m('fa0/0') + ' Servidores', m('200.0.30.98'), m('255.255.255.240'), '—'], ['Router2', m('fa1/0') + ' Privada', m('192.168.0.1'), m('255.255.255.0'), '—'],
        ['PC2', 'Cable', m('200.0.30.2'), m('255.255.255.192'), m('200.0.30.1')], ['Laptop0', 'Wi‑Fi abierta', m('200.0.30.3'), m('255.255.255.192'), m('200.0.30.1')],
        ['PC1', 'Cable', m('200.0.30.67'), m('255.255.255.224'), m('200.0.30.65') + ' (Router1)'], ['Server0', 'Cable', m('200.0.30.99'), m('255.255.255.240'), m('200.0.30.97') + ' (Router0)'],
        ['WRT300N', 'Gestión', m('192.168.0.2'), m('255.255.255.0'), '—'], ['PC4 y PC5', 'Wi‑Fi WPA2', 'DHCP, desde ' + m('192.168.0.11'), m('255.255.255.0'), m('192.168.0.1')]
      ]) + '<p class="suave">Con módulos PT-ROUTER-NM-1CFE las interfaces se llaman fa0/0, fa1/0… según la ranura.</p>') +
      sol('Montaje: módulos y tarjetas', UI.pasos([
        { t: 'Routers Router-PT-Empty', d: 'Vienen sin interfaces. En Physical: apagamos, arrastramos dos módulos PT-ROUTER-NM-1CFE y encendemos.' },
        { t: 'Tarjetas Wi‑Fi', d: 'Con el equipo apagado: en Laptop0 cambiamos PT-LAPTOP-NM-1CFE por WPC300N. En PC4 y PC5 cambiamos PT-HOST-NM-1CFE por WMP300N.' },
        { t: 'WRT300N', d: 'El cable de Router2 va a uno de sus puertos Ethernet (1 a 4), no al puerto Internet. Así funciona como un switch con Wi‑Fi.' }
      ])) +
      sol('Rutas estáticas', '<p>Router1 y Router2 están en los extremos: les basta una ruta por defecto. Router0 está en el centro y necesita saber a qué lado queda cada red.</p>' +
        '<div class="dos"><div>' + UI.codigo('ip route 0.0.0.0 0.0.0.0 200.0.30.66', 'Router1') + '</div><div>' + UI.codigo('ip route 0.0.0.0 0.0.0.0 200.0.30.97', 'Router2') + '</div></div>' +
        UI.codigo('ip route 200.0.30.0 255.255.255.192 200.0.30.65   ! Oficina, por Router1\nip route 192.168.0.0 255.255.255.0 200.0.30.98     ! Privada, por Router2', 'Router0') +
        '<p>Con esto <code>show ip route</code> en Router0 muestra las cuatro redes.</p>') +
      sol('DHCP en Router2', UI.codigo('ip dhcp excluded-address 192.168.0.1 192.168.0.10\nip dhcp pool WIFI\n network 192.168.0.0 255.255.255.0\n default-router 192.168.0.1\n exit', 'Router2') +
        '<p>Se reservan de la .1 a la .10 para equipos con IP fija. PC4 y PC5 reciben desde la .11.</p>') +
      sol('Puntos de acceso', '<h3>AP1 · red abierta</h3>' + UI.tabla(['Dónde', 'Qué poner'], [
        ['AP1 · Config › Port 1', 'SSID <code>Red_Abierta</code> · Authentication: Disabled'], ['Laptop0 · Config › Wireless0', 'SSID <code>Red_Abierta</code> · Authentication: Disabled · IP estática 200.0.30.3']
      ]) + '<h3>WRT300N · red con WPA2 (pestaña GUI, y Save Settings en cada pantalla)</h3>' + UI.tabla(['Apartado', 'Configuración'], [
        ['Setup › Network Setup', 'Router IP 192.168.0.2, máscara 255.255.255.0 y DHCP Server: Disabled'], ['Wireless › Basic Wireless Settings', 'Network Name (SSID): <code>Red_WPA2</code>'],
        ['Wireless › Wireless Security', 'WPA2 Personal · AES · la clave del enunciado']
      ]) + '<p>En PC4 y PC5: Config › Wireless0 con el mismo SSID, WPA2‑PSK y la clave. IP Configuration en DHCP.</p>' +
        UI.aviso('ojo', 'Hay que apagar el DHCP del WRT300N', '<p>El DHCP lo da Router2. Dos servidores DHCP en la misma red repartirían direcciones distintas y habría conflictos.</p>')) +
      sol('Pruebas de conectividad', UI.tabla(['Nº', 'Prueba', 'Qué debes ver'], [
        ['1', 'Ping de PC2 a Server0', 'Responde. Atraviesa Router1 y Router0.'], ['2', 'Ping de Laptop0 a PC1', 'Responde. De Wi‑Fi abierta a cable.'],
        ['3', m('tracert') + ' de PC1 a Server0', 'El primer salto es Router1, porque es su puerta de enlace.'], ['4', 'Ping de PC4 a PC2', 'Responde. De la red privada a la oficina.'],
        ['5', m('tracert') + ' de PC2 a PC4', 'Router1, Router0, Router2 y PC4. El WRT300N no sale.'], ['6', 'En PC4, Web Browser a http://200.0.30.99', 'Carga la página del servidor.']
      ]) + '<p>Si algo falla, revisamos por orden: asociación Wi‑Fi (SSID y clave), IP y puerta de enlace, interfaces de los routers y rutas en los dos sentidos.</p>') +
      sol('Reto: NAT en Router2', '<p>Las direcciones privadas no se enrutan fuera. Router2 las traduce a su IP pública (NAT con sobrecarga o PAT). Antes guardamos una copia del proyecto.</p>' +
        UI.codigo('access-list 1 permit 192.168.0.0 0.0.0.255\ninterface fa1/0\n ip nat inside        ! lado de la red privada (hacia el WRT300N)\ninterface fa0/0\n ip nat outside       ! lado público (hacia Servidores)\n exit\nip nat inside source list 1 interface fa0/0 overload', 'Router2') +
        '<ul><li><code>access-list 1 permit</code>: dice qué direcciones se traducen. 0.0.0.255 es la máscara al revés (wildcard).</li><li><code>ip nat inside</code> y <code>ip nat outside</code>: marcan el lado de dentro y el de fuera.</li><li><code>overload</code>: todos salen con la misma IP pública.</li></ul>' +
        UI.codigo('no ip route 192.168.0.0 255.255.255.0 200.0.30.98', 'Router0 · quitar la ruta a la red privada') +
        '<p>Resultado: PC4 sigue llegando a PC2, pero PC2 ya no puede empezar una comunicación con PC4. En <code>show ip nat translations</code> se ven las traducciones. En modo Simulation, el origen del paquete cambia de 192.168.0.x a 200.0.30.98 al cruzar Router2.</p>') +
      sol('Respuestas a «Para reflexionar»', '<ul>' +
        '<li><b>Red abierta frente a WPA2.</b> La abierta es cómoda, pero cualquiera se conecta y el tráfico va sin cifrar. WPA2 pide clave y cifra.</li>' +
        '<li><b>¿Por qué el AP y el WRT300N no salen en tracert?</b> Trabajan en capa 2: no enrutan. La IP 192.168.0.2 del WRT300N solo sirve para entrar a administrarlo.</li>' +
        '<li><b>PC1 con puerta de enlace en Router1.</b> Sus paquetes van a Router1 y este los reenvía a Router0 por el mismo segmento. Sería más directo usar Router0 (200.0.30.66) como puerta de enlace.</li>' +
        '<li><b>PC4 llega a PC2 pero PC2 no llega a PC4.</b> NAT crea la traducción cuando la conexión sale de dentro. Desde fuera nadie conoce la red privada ni tiene ruta hacia ella.</li></ul>');
  }

  App.pagina('redes/repaso', {
    titulo: 'Prácticas de repaso',
    render: function (c, params) {
      c.innerHTML = '<div class="ceja">Packet Tracer</div><h1>Prácticas de repaso</h1>' +
        '<p class="entrada">Las dos prácticas del material, resueltas. Intenta cada parte antes de abrir la solución.</p><div id="r-tabs"></div>';
      UI.pestanas(c.querySelector('#r-tabs'), [
        { id: 'empresa', titulo: 'Red completa de una empresa', render: empresa },
        { id: 'wifi', titulo: 'VLSM e inalámbricas (con NAT)', render: wifi }
      ], params && params.t);
      c.addEventListener('click', function (e) {
        if (!e.target.classList.contains('r-ok')) return;
        var ej = e.target.closest('.r-ej'), r = Redes.comprobar(ej);
        ej.querySelector('.r-fb').innerHTML = UI.aviso(r.bien === r.total ? 'ok' : 'ojo', r.bien + ' de ' + r.total + ' bien', '<p>' + (r.bien === r.total ? 'Tabla perfecta.' : 'Corrige lo que está en rojo. La solución está justo debajo.') + '</p>');
      });
    }
  });
})();
