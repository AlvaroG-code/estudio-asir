/* Entrenador de CLI: un router Cisco simulado con retos. No es un IOS completo, solo lo que se usa en el tema. */
(function () {
  'use strict';

  var PROMPT = { user: '>', priv: '#', config: '(config)#', 'if': '(config-if)#', line: '(config-line)#', dhcp: '(dhcp-config)#', router: '(config-router)#' };
  var NOMBRE_MODO = { user: 'usuario (>)', priv: 'privilegiado (#)', config: 'configuración global (config)#', 'if': 'interfaz (config-if)#', line: 'línea (config-line)#', dhcp: 'pool DHCP (dhcp-config)#', router: 'RIP (config-router)#' };

  function nuevoEstado() {
    return { modo: 'user', host: 'Router', ifaces: {}, ifa: null, rutas: [], excl: [], pools: {}, pool: null, rip: null, guardado: false, secret: false };
  }
  function nombreIf(t) {
    var x = /^(f|fa|fas|fast|faste|fastethernet)(\d+\/\d+)$/i.exec(t); if (x) return 'FastEthernet' + x[2];
    x = /^(g|gi|gig|giga|gigabit|gigabitethernet)(\d+\/\d+)$/i.exec(t); if (x) return 'GigabitEthernet' + x[2];
    return null;
  }
  function ipOk(t) { return IP.ipANumero(t) !== null; }

  // [modos, patrón, acción(e, args) -> texto de salida o {err}]
  var CMD = [
    [['user'], 'enable', function (e) { e.modo = 'priv'; }],
    [['priv'], 'disable', function (e) { e.modo = 'user'; }],
    [['priv'], 'configure terminal', function (e) { e.modo = 'config'; return 'Enter configuration commands, one per line.  End with CNTL/Z.'; }],
    [['user', 'priv', 'config', 'if', 'line', 'dhcp', 'router'], 'exit', function (e) {
      e.modo = { user: 'user', priv: 'user', config: 'priv' }[e.modo] || 'config';
    }],
    [['config', 'if', 'line', 'dhcp', 'router'], 'end', function (e) { e.modo = 'priv'; }],
    [['config'], 'hostname <x>', function (e, a) { e.host = a[0]; e.guardado = false; }],
    [['config'], 'no ip domain-lookup', function (e) { e.guardado = false; }],
    [['config'], 'enable secret <x>', function (e) { e.secret = true; e.guardado = false; }],
    [['config'], 'service password-encryption', function (e) { e.guardado = false; }],
    [['config'], 'banner motd <*>', function (e) { e.guardado = false; }],
    [['config'], 'line console 0', function (e) { e.modo = 'line'; }],
    [['config'], 'line vty 0 4', function (e) { e.modo = 'line'; }],
    [['line'], 'password <x>', function (e) { e.guardado = false; }],
    [['line'], 'login', function (e) { e.guardado = false; }],
    [['line'], 'logging synchronous', function () {}],
    [['line'], 'exec-timeout <x> <x>', function () {}],
    [['config', 'if'], 'interface <x>', function (e, a) {
      var n = nombreIf(a[0]);
      if (!n) return { err: '% Invalid interface. Prueba con fa0/0, fa1/0 o g0/0.' };
      e.ifaces[n] = e.ifaces[n] || { ip: null, mask: null, up: false };
      e.ifa = n; e.modo = 'if';
    }],
    [['if'], 'ip address <x> <x>', function (e, a) {
      if (!ipOk(a[0])) return { err: '% Invalid IP address' };
      if (IP.prefijoDeMascara(a[1]) === null) return { err: '% Bad mask: ' + a[1] + ' no es una máscara válida' };
      e.ifaces[e.ifa].ip = a[0]; e.ifaces[e.ifa].mask = a[1]; e.guardado = false;
    }],
    [['if'], 'no shutdown', function (e) {
      e.ifaces[e.ifa].up = true; e.guardado = false;
      return '%LINK-5-CHANGED: Interface ' + e.ifa + ', changed state to up';
    }],
    [['if'], 'shutdown', function (e) { e.ifaces[e.ifa].up = false; e.guardado = false; return '%LINK-5-CHANGED: Interface ' + e.ifa + ', changed state to administratively down'; }],
    [['if'], 'description <*>', function (e) { e.guardado = false; }],
    [['config'], 'ip dhcp excluded-address <x> <x>', function (e, a) {
      if (!ipOk(a[0]) || !ipOk(a[1])) return { err: '% Invalid IP address' };
      e.excl.push([a[0], a[1]]); e.guardado = false;
    }],
    [['config'], 'ip dhcp excluded-address <x>', function (e, a) {
      if (!ipOk(a[0])) return { err: '% Invalid IP address' };
      e.excl.push([a[0], a[0]]); e.guardado = false;
    }],
    [['config', 'dhcp'], 'ip dhcp pool <x>', function (e, a) { e.pools[a[0]] = e.pools[a[0]] || {}; e.pool = a[0]; e.modo = 'dhcp'; e.guardado = false; }],
    [['dhcp'], 'network <x> <x>', function (e, a) {
      if (!ipOk(a[0]) || IP.prefijoDeMascara(a[1]) === null) return { err: '% Red o máscara no válidas' };
      e.pools[e.pool].red = a[0]; e.pools[e.pool].mask = a[1];
    }],
    [['dhcp'], 'default-router <x>', function (e, a) { if (!ipOk(a[0])) return { err: '% Invalid IP address' }; e.pools[e.pool].gw = a[0]; }],
    [['dhcp'], 'dns-server <x>', function (e, a) { if (!ipOk(a[0])) return { err: '% Invalid IP address' }; e.pools[e.pool].dns = a[0]; }],
    [['config'], 'ip route <x> <x> <x>', function (e, a) {
      if (!ipOk(a[0]) || IP.prefijoDeMascara(a[1]) === null || !ipOk(a[2])) return { err: '% Revisa la red, la máscara y el siguiente salto' };
      var red = IP.datosSubred(IP.ipANumero(a[0]), IP.prefijoDeMascara(a[1])).red;
      if (red !== a[0]) return { err: '%Inconsistent address and mask: ' + a[0] + ' no es una dirección de red con esa máscara (sería ' + red + ')' };
      e.rutas.push(a.join(' ')); e.guardado = false;
    }],
    [['config'], 'no ip route <x> <x> <x>', function (e, a) {
      var i = e.rutas.indexOf(a.join(' '));
      if (i < 0) return { err: '%No matching route to delete' };
      e.rutas.splice(i, 1); e.guardado = false;
    }],
    [['config', 'router'], 'router rip', function (e) { e.rip = e.rip || { v: 1, auto: true, redes: [], pasivas: [] }; e.modo = 'router'; e.guardado = false; }],
    [['router'], 'version <x>', function (e, a) { if (a[0] !== '1' && a[0] !== '2') return { err: '% Solo existe la versión 1 y la 2' }; e.rip.v = +a[0]; }],
    [['router'], 'no auto-summary', function (e) { e.rip.auto = false; }],
    [['router'], 'network <x>', function (e, a) { if (!ipOk(a[0])) return { err: '% Invalid IP address' }; e.rip.redes.push(a[0]); }],
    [['router'], 'passive-interface <x>', function (e, a) { var n = nombreIf(a[0]); if (!n) return { err: '% Invalid interface' }; e.rip.pasivas.push(n); }],
    [['priv'], 'copy running-config startup-config', function (e) { e.guardado = true; return 'Destination filename [startup-config]?\nBuilding configuration...\n[OK]'; }],
    [['priv'], 'write', function (e) { e.guardado = true; return 'Building configuration...\n[OK]'; }],
    [['priv'], 'show ip interface brief', function (e) {
      var s = 'Interface              IP-Address      OK? Method Status                Protocol';
      var ns = Object.keys(e.ifaces);
      if (!ns.length) return s + '\n(todavía no has configurado ninguna interfaz)';
      ns.forEach(function (n) {
        var f = e.ifaces[n];
        s += '\n' + (n + '                       ').slice(0, 23) + ((f.ip || 'unassigned') + '                ').slice(0, 16) + 'YES manual ' + (f.up ? 'up                    up' : 'administratively down down');
      });
      return s;
    }],
    [['priv'], 'show ip route', function (e) {
      var s = 'Codes: C - connected, S - static, R - RIP, * - candidate default\n';
      Object.keys(e.ifaces).forEach(function (n) {
        var f = e.ifaces[n];
        if (f.ip && f.up) { var p = IP.prefijoDeMascara(f.mask); s += '\nC    ' + IP.datosSubred(IP.ipANumero(f.ip), p).red + '/' + p + ' is directly connected, ' + n; }
      });
      e.rutas.forEach(function (r) {
        var a = r.split(' '), p = IP.prefijoDeMascara(a[1]);
        s += '\nS' + (p === 0 ? '*' : ' ') + '   ' + a[0] + '/' + p + ' [1/0] via ' + a[2];
      });
      return s;
    }],
    [['priv'], 'show running-config', function (e) {
      var s = 'hostname ' + e.host;
      Object.keys(e.ifaces).forEach(function (n) { var f = e.ifaces[n]; s += '\ninterface ' + n + '\n ' + (f.ip ? 'ip address ' + f.ip + ' ' + f.mask : 'no ip address') + (f.up ? '' : '\n shutdown'); });
      e.excl.forEach(function (x) { s += '\nip dhcp excluded-address ' + x[0] + ' ' + x[1]; });
      Object.keys(e.pools).forEach(function (n) { var p = e.pools[n]; s += '\nip dhcp pool ' + n + (p.red ? '\n network ' + p.red + ' ' + p.mask : '') + (p.gw ? '\n default-router ' + p.gw : '') + (p.dns ? '\n dns-server ' + p.dns : ''); });
      if (e.rip) s += '\nrouter rip' + (e.rip.v === 2 ? '\n version 2' : '') + e.rip.redes.map(function (r) { return '\n network ' + r; }).join('') + (e.rip.auto ? '' : '\n no auto-summary');
      e.rutas.forEach(function (r) { s += '\nip route ' + r; });
      return s;
    }],
    [['priv'], 'show ip protocols', function (e) { return e.rip ? 'Routing Protocol is "rip"\n  Version ' + e.rip.v + '\n  Automatic network summarization is ' + (e.rip.auto ? '' : 'not ') + 'in effect\n  Routing for Networks: ' + e.rip.redes.join(', ') : '(no hay ningún protocolo de enrutamiento activo)'; }],
    [['priv'], 'show ip dhcp binding', function () { return 'IP address       Client-ID/Hardware address    Lease expiration    Type\n(aquí no hay PCs conectados que pidan IP)'; }],
    [['user', 'priv'], 'ping <x>', function () { return 'Aquí no hay más equipos: el ping se prueba en Packet Tracer.'; }]
  ];

  function coincide(patron, tokens) {
    var pt = patron.split(' '), args = [];
    for (var i = 0; i < pt.length; i++) {
      if (pt[i] === '<*>') { if (tokens.length <= i) return null; args.push(tokens.slice(i).join(' ')); return args; }
      if (tokens[i] === undefined) return null;
      if (pt[i] === '<x>') args.push(tokens[i]);
      else if (pt[i].indexOf(tokens[i].toLowerCase()) !== 0) return null;
    }
    return tokens.length === pt.length ? args : null;
  }

  function ejecutar(e, linea) {
    var t = linea.trim();
    if (!t) return '';
    if (t === '?') {
      return 'Comandos de este modo (' + NOMBRE_MODO[e.modo] + '):\n' + CMD.filter(function (c) { return c[0].indexOf(e.modo) >= 0; }).map(function (c) { return '  ' + c[1].replace(/<x>|<\*>/g, '…'); }).join('\n');
    }
    var tokens = t.split(/\s+/), modo = e.modo, conDo = false;
    if (tokens[0].toLowerCase() === 'do' && ['config', 'if', 'line', 'dhcp', 'router'].indexOf(modo) >= 0) { conDo = true; tokens.shift(); modo = 'priv'; }
    var otro = null;
    for (var i = 0; i < CMD.length; i++) {
      var args = coincide(CMD[i][1], tokens);
      if (!args) continue;
      if (CMD[i][0].indexOf(modo) < 0) { otro = otro || CMD[i]; continue; }
      var antes = e.modo;
      if (conDo) e.modo = 'priv';
      var r = CMD[i][2](e, args);
      if (conDo) e.modo = antes;
      return r || '';
    }
    if (otro) return { err: '% Ese comando existe, pero no vale en el modo ' + NOMBRE_MODO[e.modo] + '. Va en: ' + otro[0].map(function (x) { return NOMBRE_MODO[x]; }).join(' o ') + '.' };
    return { err: "% Invalid input detected. Escribe ? para ver los comandos de este modo." };
  }
  Redes.cliEjecutar = ejecutar; Redes.cliEstado = nuevoEstado;

  function ifaz(e, n, ip, mask) { var f = e.ifaces[n]; return !!f && f.ip === ip && f.mask === mask && f.up; }
  var RETOS = [
    { t: 'Entrar y poner nombre', d: 'Entra en la configuración global y cambia el nombre del router a R1.', pista: 'Tres comandos: pasar a privilegiado, entrar en configuración y cambiar el nombre.',
      sol: 'enable\nconfigure terminal\nhostname R1', ok: function (e) { return e.host === 'R1'; } },
    { t: 'La interfaz de la LAN', d: 'Pon en fa1/0 la puerta de enlace de Ventas: 10.37.12.1 con máscara 255.255.254.0. No olvides encenderla.', pista: 'Entra en la interfaz, pon la IP con ip address y enciéndela con no shutdown.',
      sol: 'interface fa1/0\n ip address 10.37.12.1 255.255.254.0\n no shutdown\n exit', ok: function (e) { return ifaz(e, 'FastEthernet1/0', '10.37.12.1', '255.255.254.0'); } },
    { t: 'El enlace con R2', d: 'Configura fa0/0 con 10.37.14.97 y máscara 255.255.255.252 (el enlace /30 hacia R2) y enciéndela.', pista: 'Igual que antes, pero con la máscara de una /30.',
      sol: 'interface fa0/0\n ip address 10.37.14.97 255.255.255.252\n no shutdown\n exit', ok: function (e) { return ifaz(e, 'FastEthernet0/0', '10.37.14.97', '255.255.255.252'); } },
    { t: 'DHCP para Ventas', d: 'Reserva de la 10.37.12.1 a la 10.37.12.5 y crea el pool VENTAS con la red 10.37.12.0 255.255.254.0 y la puerta de enlace 10.37.12.1.', pista: 'Desde (config)#: primero ip dhcp excluded-address, después ip dhcp pool, y dentro network y default-router.',
      sol: 'ip dhcp excluded-address 10.37.12.1 10.37.12.5\nip dhcp pool VENTAS\n network 10.37.12.0 255.255.254.0\n default-router 10.37.12.1\n exit', ok: function (e) {
        var excl = e.excl.some(function (x) { return x[0] === '10.37.12.1' && x[1] === '10.37.12.5'; });
        return excl && Object.keys(e.pools).some(function (n) { var p = e.pools[n]; return p.red === '10.37.12.0' && p.mask === '255.255.254.0' && p.gw === '10.37.12.1'; });
      } },
    { t: 'Ruta estática', d: 'R1 no ve la red de Administración (10.37.14.0 con máscara 255.255.255.192). Añade la ruta. El vecino es R2: 10.37.14.98.', pista: 'ip route, la red de destino, su máscara y la IP del router vecino. Se escribe en (config)#.',
      sol: 'ip route 10.37.14.0 255.255.255.192 10.37.14.98', ok: function (e) { return e.rutas.indexOf('10.37.14.0 255.255.255.192 10.37.14.98') >= 0; } },
    { t: 'Ruta por defecto', d: 'Añade una ruta por defecto hacia R2 (10.37.14.98).', pista: 'Es una ruta estática con la red y la máscara a ceros.',
      sol: 'ip route 0.0.0.0 0.0.0.0 10.37.14.98', ok: function (e) { return e.rutas.indexOf('0.0.0.0 0.0.0.0 10.37.14.98') >= 0; } },
    { t: 'RIP versión 2', d: 'Activa RIP versión 2 sin resumen automático y anuncia las redes 10.37.12.0 y 10.37.14.96.', pista: 'router rip, version 2, no auto-summary y un network por cada red conectada.',
      sol: 'router rip\n version 2\n no auto-summary\n network 10.37.12.0\n network 10.37.14.96\n exit', ok: function (e) {
        return !!e.rip && e.rip.v === 2 && !e.rip.auto && (e.rip.redes.indexOf('10.0.0.0') >= 0 || (e.rip.redes.indexOf('10.37.12.0') >= 0 && e.rip.redes.indexOf('10.37.14.96') >= 0));
      } },
    { t: 'Comprobar y guardar', d: 'Sal al modo privilegiado, mira las interfaces con show ip interface brief y guarda la configuración.', pista: 'end te lleva a #. Para guardar: copy running-config startup-config (o copy run start).',
      sol: 'end\nshow ip interface brief\ncopy running-config startup-config', ok: function (e) { return e.guardado; } }
  ];

  App.pagina('redes/cli', {
    titulo: 'Entrenador de CLI',
    render: function (c) {
      var e = nuevoEstado(), reto = 0, historial = [], hPos = 0;
      c.innerHTML = '<div class="ceja">Packet Tracer</div><h1>Entrenador de CLI</h1>' +
        '<p class="entrada">Un router simulado para practicar los comandos sin abrir Packet Tracer. Vamos a configurar R1 de la red de la guía en 8 retos.</p>' +
        '<div class="tarjeta" id="cli-reto"></div>' +
        '<div class="terminal"><div class="salida" id="cli-out" aria-live="polite"></div><div class="linea"><span id="cli-p"></span><input type="text" id="cli-in" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Comando"></div></div>' +
        '<div class="botones"><button type="button" class="btn sec mini" id="cli-reset">Reiniciar el router</button></div>' +
        UI.aviso('tip', 'Funciona como el de verdad', '<ul><li>Se puede abreviar: <code>conf t</code>, <code>int fa0/0</code>, <code>sh ip int br</code>.</li><li>Escribe <code>?</code> para ver los comandos del modo en el que estás.</li><li>Con <code>do</code> delante puedes lanzar un show desde la configuración.</li><li>Flecha arriba repite el comando anterior.</li></ul>');
      var out = c.querySelector('#cli-out'), inp = c.querySelector('#cli-in'), pr = c.querySelector('#cli-p'), cajaReto = c.querySelector('#cli-reto');

      function prompt() { return e.host + PROMPT[e.modo]; }
      function escribir(txt, clase) {
        var d = document.createElement('div'); if (clase) d.className = clase; d.textContent = txt; out.appendChild(d); out.scrollTop = out.scrollHeight;
      }
      function pintarReto() {
        if (reto >= RETOS.length) {
          cajaReto.innerHTML = '<h3>Retos completados</h3><p>R1 está configurado. Ahora hazlo en Packet Tracer con los tres routers.</p><div class="botones"><a class="btn" href="#/redes/montaje">Ir a montar la red</a></div>';
          Almacen.marcar('cli:completo', true);
          return;
        }
        var r = RETOS[reto], hecho = r.ok(e);
        cajaReto.innerHTML = '<span class="chip">Reto ' + (reto + 1) + ' de ' + RETOS.length + '</span> ' + (hecho ? '<span class="chip ok">Conseguido</span>' : '') +
          '<h3>' + r.t + '</h3><p>' + r.d + '</p><div class="botones">' +
          '<button type="button" class="btn' + (hecho ? '' : ' sec') + '" id="cli-sig"' + (hecho ? '' : ' disabled') + '>Siguiente reto →</button>' +
          '<button type="button" class="btn sec" id="cli-pista">Pista</button><button type="button" class="btn sec" id="cli-sol">Ver solución</button></div><div id="cli-ayuda"></div>';
        cajaReto.querySelector('#cli-sig').addEventListener('click', function () { reto++; pintarReto(); inp.focus(); });
        cajaReto.querySelector('#cli-pista').addEventListener('click', function () { cajaReto.querySelector('#cli-ayuda').innerHTML = UI.aviso('tip', 'Pista', '<p>' + r.pista + '</p><p class="suave">Estás en el modo ' + NOMBRE_MODO[e.modo] + '.</p>'); });
        cajaReto.querySelector('#cli-sol').addEventListener('click', function () { cajaReto.querySelector('#cli-ayuda').innerHTML = UI.codigo(r.sol, 'Solución (desde el modo que toca)'); });
      }
      function correr(linea) {
        escribir(prompt() + ' ' + linea, 'eco');
        var antes = reto < RETOS.length && RETOS[reto].ok(e);
        var r = ejecutar(e, linea);
        if (r && r.err) escribir(r.err, 'err'); else if (r) escribir(r);
        pr.textContent = prompt();
        if (reto < RETOS.length && !antes && RETOS[reto].ok(e)) { escribir('✔ Reto ' + (reto + 1) + ' conseguido', 'bien'); pintarReto(); }
      }
      inp.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') { var v = inp.value; inp.value = ''; if (v.trim()) { historial.push(v); hPos = historial.length; } correr(v); }
        else if (ev.key === 'ArrowUp') { if (hPos > 0) { hPos--; inp.value = historial[hPos]; } ev.preventDefault(); }
        else if (ev.key === 'ArrowDown') { if (hPos < historial.length) { hPos++; inp.value = historial[hPos] || ''; } ev.preventDefault(); }
      });
      c.querySelector('.terminal').addEventListener('click', function () { inp.focus(); });
      c.querySelector('#cli-reset').addEventListener('click', function () { e = nuevoEstado(); reto = 0; out.innerHTML = ''; escribir('Router reiniciado. Pulsa Intro para empezar.'); pr.textContent = prompt(); pintarReto(); });
      escribir('Router simulado. Escribe los comandos y pulsa Intro.');
      pr.textContent = prompt();
      pintarReto();
    }
  });
})();
