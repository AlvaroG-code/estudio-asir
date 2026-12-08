/* Diagnóstico de fallos y checklist de entrega. */
(function () {
  'use strict';

  var FALLOS = [
    { s: 'Triángulo rojo en el cable', c: 'La interfaz del router está apagada o el cable no es el correcto.', a: ['Entra en la interfaz y haz <code>no shutdown</code>.', 'Router con router: cable cruzado. Router o PC con switch: cable directo.', 'Comprueba con <code>show ip interface brief</code> que sale up / up.'] },
    { s: 'El PC no llega ni a su puerta de enlace', c: 'La IP, la máscara o la puerta de enlace del PC están mal: el PC está en otra subred.', a: ['Mira la configuración con <code>ipconfig /all</code>.', 'La IP tiene que estar dentro del rango de hosts de su subred.', 'La máscara tiene que ser la de la tabla, no 255.255.255.0 por costumbre.', 'Comprueba que la interfaz del router tiene la IP de la puerta de enlace.'] },
    { s: 'Llega a su puerta de enlace pero no a otra LAN', c: 'Falta una ruta en algún router. Muchas veces es la de vuelta.', a: ['<code>show ip route</code> en cada router del camino.', 'Pregúntate en cada uno: ¿qué redes no ve? Esas tienen que estar como S o R.', 'Revisa que el siguiente salto es la IP del vecino en el enlace compartido.'] },
    { s: 'El ping sale pero no vuelve', c: 'El router de destino no tiene ruta hacia la red de origen.', a: ['Añade la ruta de vuelta en el router del otro lado.', 'Usa <code>tracert</code> para ver en qué salto se corta.'] },
    { s: 'El PC tiene una IP 169.254.x.x', c: 'El DHCP no responde.', a: ['Revisa que la interfaz LAN del router está encendida.', 'Revisa la red y la máscara del pool (<code>network</code>).', 'Comprueba que el pool tiene <code>default-router</code>.', 'En el PC, cambia a Static y otra vez a DHCP, o <code>ipconfig /renew</code>.'] },
    { s: 'Recibe IP por DHCP pero no sale de su red', c: 'El pool reparte una puerta de enlace equivocada o faltan rutas.', a: ['Mira la puerta de enlace que ha recibido con <code>ipconfig /all</code>.', 'Tiene que ser la IP del router en esa LAN.', 'Si está bien, el problema son las rutas.'] },
    { s: 'El portátil no se conecta al Wi‑Fi', c: 'SSID o contraseña distintos, o no coincide el tipo de seguridad.', a: ['El SSID tiene que ser idéntico, con mayúsculas y minúsculas.', 'WPA2‑PSK en los dos lados y la misma clave (8 caracteres o más).', 'El portátil necesita la tarjeta WPC300N.'] },
    { s: 'El portátil está asociado pero no navega', c: 'Estar asociado no significa tener conectividad.', a: ['Comprueba que tiene IP válida por DHCP.', 'Ping a su puerta de enlace.', 'Ping a un equipo de otra red.', 'Si falla solo con nombres, es el DNS.'] },
    { s: 'Con RIP no aparecen rutas R', c: 'Siguen las rutas estáticas, falta alguna red o no está en versión 2.', a: ['Borra las estáticas con <code>no ip route …</code>.', 'Comprueba <code>version 2</code> y <code>no auto-summary</code> en todos los routers.', 'Cada router anuncia con <code>network</code> todas sus redes conectadas, enlaces incluidos.', 'Espera unos segundos o pulsa Fast Forward Time.'] },
    { s: 'El primer ping da Request timed out', c: 'Es normal: el primer paquete se pierde mientras se resuelve ARP.', a: ['Repite el ping antes de preocuparte.'] },
    { s: 'Al reiniciar se ha perdido la configuración', c: 'No se guardó en la startup-config.', a: ['En cada router: <code>copy running-config startup-config</code>.', 'Guarda también el archivo .pkt.'] },
    { s: 'El comando no funciona en el router', c: 'Estás en el modo equivocado.', a: ['Mira el final del prompt: <code>&gt;</code>, <code>#</code>, <code>(config)#</code>, <code>(config-if)#</code>.', 'ip route e ip dhcp van en <code>(config)#</code>, no dentro de una interfaz.', 'Los show van en <code>#</code>, o con <code>do</code> delante.'] }
  ];

  var ENTREGA = ['Tabla de direccionamiento sin solapamientos', 'Todo cabe en la red original', 'Nombres de todos los equipos puestos', 'Interfaces en up / up, sin triángulos rojos', 'Equipos con IP manual: IP, máscara y puerta de enlace',
    'Los equipos con DHCP reciben IP', 'Portátil conectado por Wi‑Fi con WPA2‑PSK', 'Rutas estáticas o RIP v2 en todos los routers', 'Ping entre todas las LAN en los dos sentidos', 'Configuración guardada (copy run start) en cada router', 'Archivo .pkt guardado'];

  App.pagina('redes/diagnostico', {
    titulo: 'Diagnóstico y checklist',
    render: function (c) {
      c.innerHTML = '<div class="ceja">Teoría y examen</div><h1>Diagnóstico y checklist</h1>' +
        '<p class="entrada">Cuando algo no hace ping, no hay que probar cosas al azar. Busca aquí lo que te pasa.</p>' +
        '<h2>El orden para revisar</h2>' + UI.pasos([
          { t: 'Lo físico', d: 'Cables correctos y enlaces en verde.' }, { t: 'El equipo', d: 'IP, máscara y puerta de enlace con <code>ipconfig /all</code>.' },
          { t: 'Su puerta de enlace', d: 'Ping al router de su LAN.' }, { t: 'Los routers', d: 'Interfaces (<code>show ip interface brief</code>) y rutas (<code>show ip route</code>).' },
          { t: 'La red remota', d: 'Ping y <code>tracert</code> al destino para ver dónde se corta.' }
        ]) +
        '<h2>¿Qué te pasa?</h2><div class="campos"><label class="campo">Buscar síntoma<input type="text" id="d-q" placeholder="ping, dhcp, wifi, rojo…" style="width:18rem"></label></div><div id="d-lista"></div>' +
        '<h2>Consejos para el examen</h2><ul>' +
        '<li>Haz la tabla de direccionamiento en papel antes de abrir Packet Tracer. Lo demás es copiar de la tabla.</li><li>Comprueba que las subredes no se pisan: broadcast de una + 1 = red de la siguiente.</li>' +
        '<li>La red de un bloque siempre es múltiplo de su tamaño: una /26 empieza en .0, .64, .128 o .192.</li><li>Termina un router entero (interfaces, DHCP y rutas) antes de pasar al siguiente.</li>' +
        '<li>Para las rutas, pregúntate: «¿qué redes no ve este router?».</li><li>Guarda el .pkt cada pocos pasos: Packet Tracer a veces se cuelga.</li></ul>' +
        '<h2>Checklist antes de entregar</h2><div class="tarjeta">' + UI.casillas(ENTREGA.map(function (t, i) { return { id: 'entrega:redes:' + i, html: t }; })) + '</div>';

      var q = c.querySelector('#d-q'), lista = c.querySelector('#d-lista');
      function pintar() {
        var t = q.value.trim().toLowerCase();
        var f = FALLOS.filter(function (x) { return !t || (x.s + ' ' + x.c + ' ' + x.a.join(' ')).toLowerCase().indexOf(t) >= 0; });
        lista.innerHTML = f.map(function (x) {
          return '<details class="sol"><summary>' + x.s + '</summary><p><b>Causa probable:</b> ' + x.c + '</p><ul>' + x.a.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul></details>';
        }).join('') || '<p class="suave">No hay ningún síntoma con ese texto.</p>';
      }
      q.addEventListener('input', pintar);
      pintar();
    }
  });
})();
