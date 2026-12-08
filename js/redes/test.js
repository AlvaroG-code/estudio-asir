/* Test de subnetting (las 10 preguntas del material) y test de teoría. */
(function () {
  'use strict';
  var m = function (t) { return '<span class="mono">' + t + '</span>'; };

  var SUBNETTING = { id: 'redes-subnetting', preguntas: [
    { p: 'Un equipo tiene la dirección ' + m('192.168.36.146/26') + '. ¿Cuál es la dirección de red y de broadcast de su subred?',
      ops: ['Red: 192.168.36.128 — Broadcast: 192.168.36.190', 'Red: 192.168.36.128 — Broadcast: 192.168.36.191', 'Red: 192.168.36.144 — Broadcast: 192.168.36.159', 'Red: 192.168.36.64 — Broadcast: 192.168.36.127'], ok: 1,
      exp: '/26 → salto 64. Bloques: 0, 64, 128, 192. El 146 cae en el de 128. La siguiente red es 192, así que el broadcast es 191. La opción A es el último host, no el broadcast.' },
    { p: 'Una empresa necesita una subred para 61 ordenadores, un servidor y la interfaz de un router. ¿Cuál es el prefijo más ajustado?',
      ops: ['/27', '/26', '/24', '/25'], ok: 3,
      exp: '61 + 1 + 1 = 63 direcciones. Una /26 da 62 hosts: no llega por uno. Hay que subir a /25 (126 hosts). Es la trampa de olvidar el router.' },
    { p: 'Se dispone del bloque ' + m('172.18.0.0/16') + ' y se divide en subredes /19 iguales. ¿Cuál es la red de la quinta subred?',
      ops: ['172.18.96.0', '172.18.128.0', '172.18.160.0', '172.18.64.0'], ok: 1,
      exp: '/19 → 255.255.224.0 → salto 32 en el tercer octeto. Subredes: 0, 32, 64, 96, 128. La quinta es (5 − 1) × 32 = 128.' },
    { p: 'PC1: ' + m('192.168.50.62/27') + ' y PC2: ' + m('192.168.50.65/27') + '. Están en el mismo switch, sin router. ¿Qué es correcto?',
      ops: ['No pueden comunicarse directamente porque pertenecen a subredes distintas.', 'Pueden comunicarse porque comparten los tres primeros octetos.', 'No pueden comunicarse porque PC1 usa una dirección de broadcast.', 'Pueden comunicarse porque usan la misma máscara.'], ok: 0,
      exp: '/27 → salto 32. El .62 está en el bloque 32–63 y el .65 en el 64–95. Son redes distintas. El broadcast del primer bloque es .63, no .62.' },
    { p: 'Con ' + m('192.168.80.0/24') + ' hacen falta subredes para 100, 50 y 20 hosts. Con VLSM de mayor a menor y sin huecos, ¿qué red recibe el departamento de 20?',
      ops: ['192.168.80.160/27', '192.168.80.224/27', '192.168.80.192/27', '192.168.80.128/27'], ok: 2,
      exp: '100 → /25 (128 direcciones): .0 a .127. 50 → /26 (64): .128 a .191. 20 → /27: empieza en .192.' },
    { p: 'Una red tiene la dirección ' + m('10.20.48.0/20') + '. ¿Cuál es su última dirección utilizable?',
      ops: ['10.20.63.255', '10.20.64.254', '10.20.62.254', '10.20.63.254'], ok: 3,
      exp: '/20 → 255.255.240.0 → salto 16 en el tercer octeto. La red va de 48 a 63. Broadcast: 10.20.63.255. Último host: uno menos, 10.20.63.254.' },
    { p: 'Hay que dividir ' + m('192.168.100.0/24') + ' en al menos 10 subredes iguales. ¿Cuál es el prefijo mínimo?',
      ops: ['/27', '/28', '/29', '/26'], ok: 1,
      exp: '2³ = 8 no llega a 10. 2⁴ = 16 sí. Cogemos 4 bits: /24 + 4 = /28.' },
    { p: 'Con el bloque ' + m('172.16.20.0/24') + ' hay que crear 4 subredes para 100, 60, 30 y 12 hosts utilizables. ¿Qué es correcto?',
      ops: ['El bloque permite las cuatro subredes y deja 16 direcciones libres.', 'El bloque permite las cuatro subredes y utiliza sus 256 direcciones.', 'El bloque es insuficiente porque las subredes necesitan 272 direcciones.', 'El bloque es insuficiente porque las subredes necesitan 288 direcciones.'], ok: 0,
      exp: '100 → 128, 60 → 64, 30 → 32 y 12 → 16. Suman 240 direcciones. 256 − 240 = 16 libres.' },
    { p: 'Se configura la subred ' + m('192.168.10.96/28') + '. ¿Qué rango de direcciones se puede asignar a los equipos?',
      ops: ['192.168.10.97 – 192.168.10.110', '192.168.10.96 – 192.168.10.111', '192.168.10.97 – 192.168.10.111', '192.168.10.98 – 192.168.10.110'], ok: 0,
      exp: '/28 → salto 16. Red .96 y broadcast .111. Los hosts van de .97 a .110: ni la red ni el broadcast.' },
    { p: 'Con ' + m('10.10.4.0/24') + ' hay que crear dos LAN de 60 y 25 hosts y dos enlaces punto a punto, de mayor a menor. ¿Cuál es la subred del segundo enlace?',
      ops: ['10.10.4.96/30', '10.10.4.104/30', '10.10.4.100/30', '10.10.4.128/30'], ok: 2,
      exp: '60 → /26: .0 a .63. 25 → /27: .64 a .95. Primer enlace /30: .96 a .99. Segundo enlace: empieza en .100.' }
  ] };

  var TEORIA = { id: 'redes-teoria', preguntas: [
    { p: '¿Qué versión de RIP hay que usar en una red con VLSM y por qué?', ops: ['RIP v1, porque es más rápida.', 'RIP v2, porque envía la máscara en sus actualizaciones.', 'Da igual, las dos envían la máscara.', 'Ninguna, RIP no funciona con subredes.'], ok: 1,
      exp: 'RIP v1 solo funciona con redes con clase porque no envía la máscara. RIP v2 sí la envía, así que vale para subnetting y VLSM.' },
    { p: '¿Qué significa la ruta ' + m('ip route 0.0.0.0 0.0.0.0 10.0.0.1') + '?', ops: ['Borra todas las rutas.', 'Es una ruta por defecto: todo lo que no conozca, lo envía a 10.0.0.1.', 'Bloquea el tráfico hacia Internet.', 'Activa el enrutamiento dinámico.'], ok: 1,
      exp: '0.0.0.0/0 abarca cualquier dirección. En la tabla aparece como S* y como «Gateway of last resort».' },
    { p: 'Un PC configurado por DHCP tiene una IP 169.254.x.x. ¿Qué ha pasado?', ops: ['Todo va bien, es una IP privada normal.', 'El servidor DHCP no ha respondido.', 'El PC tiene la IP duplicada.', 'Falta el servidor DNS.'], ok: 1,
      exp: 'Es una dirección automática que se pone el propio equipo cuando nadie le contesta. Revisa no shutdown, el cable y la red y máscara del pool.' },
    { p: '¿En qué orden van los cuatro mensajes de DHCP?', ops: ['Offer, Discover, Request, Acknowledge', 'Discover, Request, Offer, Acknowledge', 'Discover, Offer, Request, Acknowledge', 'Request, Offer, Discover, Acknowledge'], ok: 2,
      exp: 'DORA: Discover (el cliente busca), Offer (el servidor ofrece), Request (el cliente pide), Acknowledge (el servidor confirma).' },
    { p: '¿Qué cable se usa entre dos routers en Packet Tracer?', ops: ['Directo', 'Cruzado', 'De consola', 'Coaxial'], ok: 1,
      exp: 'Equipos del mismo tipo (router con router, switch con switch, PC con PC) van con cable cruzado. PC, servidor, AP o router a switch van con cable directo.' },
    { p: '¿Por qué un punto de acceso no aparece en un tracert?', ops: ['Porque está apagado.', 'Porque trabaja en capa 2 y no enruta.', 'Porque bloquea los ping.', 'Porque no tiene antena.'], ok: 1,
      exp: 'El punto de acceso solo une la red inalámbrica con la cableada, como un switch. En tracert solo salen los routers.' },
    { p: '¿Qué pasa si configuro la ruta en R1 hacia la LAN de R2, pero no la de vuelta en R2?', ops: ['Funciona igual.', 'El ping llega pero la respuesta no vuelve.', 'El router R1 se reinicia.', 'El ping ni siquiera sale del PC.'], ok: 1,
      exp: 'Cada router necesita saber llegar a las redes que no tiene conectadas. Sin ruta de vuelta, R2 no sabe adónde mandar la respuesta.' },
    { p: '¿Qué hace el comando ' + m('copy running-config startup-config') + '?', ops: ['Reinicia el router.', 'Borra la configuración.', 'Guarda la configuración para que no se pierda al reiniciar.', 'Copia la configuración a otro router.'], ok: 2,
      exp: 'Lo que configuras vive en la RAM (running-config). Con este comando se guarda en la NVRAM (startup-config).' },
    { p: '¿Qué ventaja tiene el enrutamiento estático frente al dinámico?', ops: ['Se adapta solo a los cambios.', 'Consume menos recursos y las rutas están totalmente controladas.', 'Es mejor para redes muy grandes.', 'No hay que configurar nada.'], ok: 1,
      exp: 'El estático es eficiente y seguro, pero hay que actualizar las rutas a mano. El dinámico se adapta solo, pero gasta más y es más difícil de configurar.' },
    { p: '¿Cuál de estos protocolos es de estado de enlace?', ops: ['RIP v2', 'OSPF', 'RIP v1', 'DHCP'], ok: 1,
      exp: 'OSPF e IS‑IS son de estado de enlace: cada router construye un mapa de la red. RIP es de vector‑distancia y solo cuenta saltos.' },
    { p: '¿Qué distancia administrativa tiene RIP y cuál una ruta estática?', ops: ['RIP 1 y estática 120', 'RIP 120 y estática 1', 'Las dos 110', 'RIP 90 y estática 0'], ok: 1,
      exp: 'Gana el número más bajo. Por eso, si hay rutas estáticas, las de RIP no aparecen: hay que borrarlas antes con no ip route.' },
    { p: 'En una red Wi‑Fi, ¿qué es el SSID?', ops: ['La contraseña de la red.', 'El nombre que identifica la red inalámbrica.', 'El canal de radio.', 'La dirección MAC del punto de acceso.'], ok: 1,
      exp: 'El SSID es el nombre de la red. Tiene que ser exactamente igual en el punto de acceso y en el equipo.' },
    { p: '¿Para qué sirve NAT con sobrecarga (PAT) en un router?', ops: ['Para repartir IP automáticamente.', 'Para traducir las direcciones privadas a la IP pública del router.', 'Para cifrar el tráfico Wi‑Fi.', 'Para anunciar rutas a los vecinos.'], ok: 1,
      exp: 'Las direcciones privadas no se enrutan fuera. El router las cambia por su IP pública al salir. Por eso desde fuera no se puede iniciar una conexión hacia dentro.' },
    { p: '¿Qué banda Wi‑Fi tiene más alcance y atraviesa mejor las paredes?', ops: ['2,4 GHz', '5 GHz', '6 GHz', 'Todas igual'], ok: 0,
      exp: '2,4 GHz llega más lejos pero tiene más interferencias y menos capacidad. 5 y 6 GHz dan más velocidad con menos alcance.' },
    { p: 'En SNMP, ¿qué es un trap?', ops: ['Una consulta periódica del gestor.', 'Una notificación que el agente envía al gestor cuando pasa algo.', 'La base de datos de objetos.', 'Un tipo de cifrado.'], ok: 1,
      exp: 'Polling: el gestor pregunta cada cierto tiempo. Trap: el agente avisa por su cuenta, por ejemplo si cae una interfaz. La MIB describe los datos disponibles.' }
  ] };

  App.pagina('redes/test', {
    titulo: 'Test',
    render: function (c, params) {
      c.innerHTML = '<div class="ceja">Practicar</div><h1>Test</h1><p class="entrada">Pulsa una respuesta y te digo al momento si es la buena y por qué.</p><div id="t-tabs"></div>';
      UI.pestanas(c.querySelector('#t-tabs'), [
        { id: 'subnetting', titulo: 'Subnetting y VLSM (10)', render: function (el) {
          el.innerHTML = '<p class="suave">Son las 10 preguntas del test del material. Mejor nota: ' + Almacen.get('nota:redes-subnetting', 0) + ' de 10.</p><div></div>';
          UI.quiz(el.lastChild, SUBNETTING);
        } },
        { id: 'teoria', titulo: 'Teoría y Packet Tracer (' + TEORIA.preguntas.length + ')', render: function (el) {
          el.innerHTML = '<p class="suave">Preguntas propias sobre el resto del tema. Mejor nota: ' + Almacen.get('nota:redes-teoria', 0) + ' de ' + TEORIA.preguntas.length + '.</p><div></div>';
          UI.quiz(el.lastChild, TEORIA);
        } }
      ], params && params.t);
    }
  });
})();
