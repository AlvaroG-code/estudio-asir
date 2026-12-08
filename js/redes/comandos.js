/* Chuleta de comandos Cisco con buscador y filtros. */
(function () {
  'use strict';

  // [comando, modo, grupo, para qué sirve]
  var C = [
    ['enable', 'Usuario', 'Moverse', 'Pasa al modo privilegiado (#).'],
    ['configure terminal · conf t', 'Privilegiado', 'Moverse', 'Entra en la configuración global.'],
    ['exit', 'Cualquiera', 'Moverse', 'Sube un nivel.'],
    ['end · Ctrl+Z', 'Cualquiera', 'Moverse', 'Vuelve directamente al modo privilegiado.'],
    ['do show ip interface brief', 'Global', 'Moverse', 'Con do delante se ejecuta un show sin salir de la configuración.'],

    ['hostname R1', 'Global', 'Básico y seguridad', 'Cambia el nombre del equipo (y el prompt).'],
    ['no ip domain-lookup', 'Global', 'Básico y seguridad', 'Si escribes mal un comando no se queda colgado buscando un nombre DNS.'],
    ['banner motd #Acceso solo autorizado#', 'Global', 'Básico y seguridad', 'Mensaje al conectarse. El # abre y cierra el texto.'],
    ['enable secret class', 'Global', 'Básico y seguridad', 'Contraseña cifrada del modo privilegiado.'],
    ['line console 0 → password cisco → login', 'Global → Línea', 'Básico y seguridad', 'Contraseña de la consola. Sin login no la pide.'],
    ['line vty 0 4 → password cisco → login', 'Global → Línea', 'Básico y seguridad', 'Contraseña del acceso remoto (Telnet/SSH).'],
    ['service password-encryption', 'Global', 'Básico y seguridad', 'Cifra las contraseñas que salen en texto claro en la configuración.'],
    ['exec-timeout 5 0', 'Línea', 'Básico y seguridad', 'Cierra la sesión tras 5 minutos sin actividad. 0 0 = nunca.'],
    ['logging synchronous', 'Línea', 'Básico y seguridad', 'Los mensajes del sistema no cortan lo que estás escribiendo.'],

    ['interface fa0/0 · int g0/0', 'Global', 'Interfaces', 'Entra en una interfaz.'],
    ['ip address 10.37.12.1 255.255.254.0', 'Interfaz', 'Interfaces', 'Pone la IP y la máscara.'],
    ['no shutdown', 'Interfaz', 'Interfaces', 'Enciende la interfaz. En los routers vienen apagadas.'],
    ['shutdown', 'Interfaz', 'Interfaces', 'Apaga la interfaz.'],
    ['description Enlace hacia R2', 'Interfaz', 'Interfaces', 'Pone una descripción. Se ve en show running-config.'],
    ['interface range fa0/5 - 24', 'Global', 'Interfaces', 'Entra en varios puertos a la vez (para apagar los que no se usan en un switch).'],
    ['clock rate 64000', 'Interfaz', 'Interfaces', 'Velocidad de un enlace serie. Solo en el extremo DCE.'],

    ['interface vlan 1 → ip address … → no shutdown', 'Global → Interfaz', 'Switch', 'IP de gestión del switch.'],
    ['ip default-gateway 192.168.1.1', 'Global', 'Switch', 'Puerta de enlace del switch.'],
    ['vlan 10 → name Ventas', 'Global', 'Switch', 'Crea la VLAN 10 y le pone nombre.'],
    ['interface f0/1 → switchport access vlan 10', 'Global → Interfaz', 'Switch', 'Mete el puerto Fa0/1 en la VLAN 10.'],
    ['show vlan brief', 'Privilegiado', 'Switch', 'VLAN configuradas y sus puertos.'],
    ['show mac address-table', 'Privilegiado', 'Switch', 'Tabla de direcciones MAC.'],
    ['show interfaces status', 'Privilegiado', 'Switch', 'Qué puertos están conectados, apagados o libres.'],

    ['ip dhcp excluded-address 10.37.12.1 10.37.12.5', 'Global', 'DHCP', 'Reserva un rango de IPs que no se reparten. Va antes del pool.'],
    ['ip dhcp pool VENTAS', 'Global', 'DHCP', 'Crea el pool y entra en él.'],
    ['network 10.37.12.0 255.255.254.0', 'DHCP', 'DHCP', 'Red que va a repartir.'],
    ['default-router 10.37.12.1', 'DHCP', 'DHCP', 'Puerta de enlace que recibirán los equipos.'],
    ['dns-server 8.8.8.8', 'DHCP', 'DHCP', 'Servidor DNS que recibirán los equipos.'],
    ['show ip dhcp binding', 'Privilegiado', 'DHCP', 'IPs que ha repartido el router y a qué MAC.'],

    ['ip route 10.37.14.0 255.255.255.192 10.37.14.98', 'Global', 'Enrutamiento', 'Ruta estática: red de destino, máscara y siguiente salto.'],
    ['ip route 0.0.0.0 0.0.0.0 10.37.14.98', 'Global', 'Enrutamiento', 'Ruta por defecto: todo lo que no conozca, lo manda ahí.'],
    ['no ip route …', 'Global', 'Enrutamiento', 'Borra una ruta estática. Con no delante se deshace casi cualquier comando.'],
    ['router rip', 'Global', 'Enrutamiento', 'Activa RIP y entra en su configuración.'],
    ['version 2', 'RIP', 'Enrutamiento', 'RIP versión 2: envía la máscara. Necesario con VLSM.'],
    ['no auto-summary', 'RIP', 'Enrutamiento', 'No resume las redes por clases.'],
    ['network 10.37.14.96', 'RIP', 'Enrutamiento', 'Anuncia una red conectada.'],
    ['passive-interface fa1/0', 'RIP', 'Enrutamiento', 'No envía actualizaciones RIP por esa interfaz (la LAN).'],
    ['show ip route', 'Privilegiado', 'Enrutamiento', 'Tabla de rutas: C conectada, S estática, S* por defecto, R RIP.'],
    ['show ip protocols', 'Privilegiado', 'Enrutamiento', 'Protocolos de enrutamiento activos.'],
    ['debug ip rip · undebug all', 'Privilegiado', 'Enrutamiento', 'Ver las actualizaciones RIP en directo y pararlas.'],

    ['access-list 1 permit 192.168.0.0 0.0.0.255', 'Global', 'NAT', 'Lista con las direcciones privadas que se van a traducir.'],
    ['ip nat inside · ip nat outside', 'Interfaz', 'NAT', 'Marca la interfaz de dentro (privada) y la de fuera (pública).'],
    ['ip nat inside source list 1 interface fa0/0 overload', 'Global', 'NAT', 'Traduce la lista 1 a la IP de esa interfaz (PAT).'],
    ['show ip nat translations', 'Privilegiado', 'NAT', 'Traducciones activas.'],

    ['show ip interface brief', 'Privilegiado', 'Comprobar', 'Resumen de interfaces: IP y estado up/down.'],
    ['show running-config · sh run', 'Privilegiado', 'Comprobar', 'Toda la configuración actual.'],
    ['show interfaces fa0/0', 'Privilegiado', 'Comprobar', 'Detalle de una interfaz: estado, MAC, errores.'],
    ['show arp', 'Privilegiado', 'Comprobar', 'Tabla ARP (parejas IP–MAC).'],
    ['show version', 'Privilegiado', 'Comprobar', 'Versión del IOS y datos del hardware.'],
    ['ping 10.37.14.2', 'Privilegiado / PC', 'Comprobar', 'Comprueba si hay conexión.'],
    ['traceroute 10.37.14.66', 'Privilegiado', 'Comprobar', 'Por qué routers pasa el paquete. En un PC es tracert.'],
    ['tracert 10.37.14.66', 'PC', 'Comprobar', 'Lo mismo, desde el Command Prompt de un PC.'],
    ['ipconfig /all', 'PC', 'Comprobar', 'IP, máscara, gateway y DNS del PC.'],
    ['ipconfig /renew', 'PC', 'Comprobar', 'Pide una IP nueva al DHCP.'],
    ['nslookup', 'PC', 'Comprobar', 'Comprueba la resolución de nombres DNS.'],

    ['copy running-config startup-config · wr', 'Privilegiado', 'Guardar', 'Guarda la configuración para que no se pierda al reiniciar.'],
    ['erase startup-config', 'Privilegiado', 'Guardar', 'Borra la configuración guardada.'],
    ['reload', 'Privilegiado', 'Guardar', 'Reinicia el equipo.']
  ];
  var COLOR = { Usuario: '', Privilegiado: 'ok', Global: '', Interfaz: 'ojo', 'Línea': 'ojo', DHCP: 'ok', RIP: 'ok', PC: 'mal' };

  App.pagina('redes/comandos', {
    titulo: 'Chuleta de comandos',
    render: function (c) {
      var grupos = [];
      C.forEach(function (x) { if (grupos.indexOf(x[2]) < 0) grupos.push(x[2]); });
      c.innerHTML = '<div class="ceja">Packet Tracer</div><h1>Chuleta de comandos</h1>' +
        '<p class="entrada">Todos los comandos del tema. El modo te dice dónde hay que escribirlo: fíjate en el final del prompt.</p>' +
        UI.tabla(['Prompt', 'Modo', 'Cómo se llega'], [
          ['<span class="mono">R1&gt;</span>', 'Usuario: solo consultas básicas', 'Al abrir la consola'],
          ['<span class="mono">R1#</span>', 'Privilegiado: show, guardar, reiniciar', '<code>enable</code>'],
          ['<span class="mono">R1(config)#</span>', 'Configuración global', '<code>configure terminal</code>'],
          ['<span class="mono">R1(config-if)#</span>', 'Una interfaz', '<code>interface …</code>'],
          ['<span class="mono">R1(config-line)#</span>', 'Una línea (consola o remota)', '<code>line …</code>'],
          ['<span class="mono">R1(dhcp-config)#</span>', 'Un pool DHCP', '<code>ip dhcp pool …</code>'],
          ['<span class="mono">R1(config-router)#</span>', 'Protocolo de enrutamiento', '<code>router rip</code>']
        ]) +
        UI.aviso('tip', 'Atajos de teclado', '<ul><li>Tab completa el comando y ? enseña qué puedes escribir.</li><li>Se puede abreviar: <code>conf t</code>, <code>int fa0/0</code>, <code>sh ip int br</code>, <code>copy run start</code>.</li><li>Flecha arriba repite comandos. Ctrl+Shift+6 corta un ping que no termina.</li></ul>') +
        '<h2>Buscar</h2><div class="campos"><label class="campo">Comando o palabra<input type="text" id="c-q" placeholder="dhcp, ruta, guardar…" style="width:18rem"></label></div>' +
        '<div class="botones" id="c-g"><button type="button" class="btn sec mini activo" data-g="">Todos</button>' + grupos.map(function (g) { return '<button type="button" class="btn sec mini" data-g="' + g + '">' + g + '</button>'; }).join('') + '</div>' +
        '<div id="c-lista"></div>' +
        '<h2>Plantilla de configuración básica</h2><div class="dos"><div>' +
        UI.codigo('enable\nconfigure terminal\nhostname R1\nno ip domain-lookup\nbanner motd #Acceso solo personal autorizado#\nenable secret class\nservice password-encryption', '1 · Básico y seguridad') + '</div><div>' +
        UI.codigo('line console 0\n password cisco\n login\n exec-timeout 5 0\n logging synchronous\n exit\nline vty 0 4\n password cisco\n login\n exit\nend\ncopy running-config startup-config', '2 · Líneas y guardar') + '</div></div>' +
        '<p class="suave">Usa class y cisco como contraseñas solo si lo dice el enunciado. Si no, las que te pidan.</p>';

      var q = c.querySelector('#c-q'), lista = c.querySelector('#c-lista'), grupo = '';
      function pintar() {
        var t = q.value.trim().toLowerCase();
        var filas = C.filter(function (x) { return (!grupo || x[2] === grupo) && (!t || (x[0] + ' ' + x[1] + ' ' + x[2] + ' ' + x[3]).toLowerCase().indexOf(t) >= 0); })
          .map(function (x) { return ['<span class="mono">' + UI.esc(x[0]) + '</span>', x[1].split(' → ').map(function (mo) { return '<span class="chip ' + (COLOR[mo] || '') + '">' + mo + '</span>'; }).join(' → '), x[3]]; });
        lista.innerHTML = filas.length ? UI.tabla(['Comando', 'Modo', 'Para qué sirve'], filas) + '<p class="suave">' + filas.length + ' comandos.</p>' : '<p class="suave">No hay comandos con ese texto.</p>';
      }
      q.addEventListener('input', pintar);
      c.querySelector('#c-g').addEventListener('click', function (e) {
        var b = e.target.closest('[data-g]'); if (!b) return;
        grupo = b.dataset.g;
        c.querySelectorAll('#c-g button').forEach(function (x) { x.classList.toggle('activo', x === b); });
        pintar();
      });
      pintar();
    }
  });
})();
