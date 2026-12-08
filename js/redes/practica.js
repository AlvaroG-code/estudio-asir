/* Ejercicios: generador por niveles, ejercicios del profe y simulacro de examen. */
(function () {
  'use strict';

  function azar(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function elegir(l) { return l[azar(0, l.length - 1)]; }
  function barajar(l) { return l.map(function (x) { return [Math.random(), x]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; }); }
  function entrada(ok, extra) {
    ok = String(ok);
    return '<input type="text" class="mono' + (ok.length <= 5 ? ' corto' : '') + '" data-ok="' + UI.esc(ok) + '" autocomplete="off" spellcheck="false"' + (extra || '') + '>';
  }

  /* Tabla para rellenar. filas: [{etq, ok: [valores]}] */
  Redes.tablaEjercicio = function (primera, cab, filas) {
    return UI.tabla([primera].concat(cab), filas.map(function (f) {
      return ['<b>' + UI.esc(f.etq) + '</b>'].concat(f.ok.map(function (v) { return entrada(v); }));
    }));
  };

  /* Corrige todos los campos de un contenedor. */
  Redes.comprobar = function (cont) {
    var bien = 0, total = 0;
    cont.querySelectorAll('input[data-ok]').forEach(function (i) {
      total++;
      var v = i.value.trim().replace(/^\//, '').replace(/\s+/g, ''), ok = i.dataset.ok.replace(/^\//, '');
      var acierto = v !== '' && v === ok;
      i.classList.toggle('bien', acierto); i.classList.toggle('mal', !acierto);
      if (acierto) bien++;
    });
    return { bien: bien, total: total };
  };

  /* Pinta un ejercicio. ej: {enunciado, campos:[{etq, ok}], tabla:{primera, cab, filas}, pista, solucion} */
  function pintarEjercicio(cont, ej, opciones) {
    opciones = opciones || {};
    var vista = false, contado = false;
    var cuerpo = '';
    if (ej.campos) cuerpo += '<div class="campos">' + ej.campos.map(function (f) { return '<label class="campo">' + f.etq + entrada(f.ok, ' style="width:' + (String(f.ok).length <= 5 ? 6 : 11) + 'rem"') + '</label>'; }).join('') + '</div>';
    if (ej.tabla) cuerpo += Redes.tablaEjercicio(ej.tabla.primera, ej.tabla.cab, ej.tabla.filas);
    cont.innerHTML = '<div class="tarjeta">' + ej.enunciado + cuerpo +
      '<div class="botones"><button type="button" class="btn e-ok">Comprobar</button><button type="button" class="btn sec e-pista">Pista</button>' +
      '<button type="button" class="btn sec e-sol">Ver solución</button>' + (opciones.otro ? '<button type="button" class="btn sec e-otro">Otro ejercicio</button>' : '') + '</div>' +
      '<div class="e-fb"></div><div class="e-ayuda"></div></div>';
    var fb = cont.querySelector('.e-fb'), ayuda = cont.querySelector('.e-ayuda');
    cont.querySelector('.e-ok').addEventListener('click', function () {
      var r = Redes.comprobar(cont);
      if (r.bien === r.total) {
        fb.innerHTML = UI.aviso('ok', 'Todo bien', '<p>' + r.total + ' de ' + r.total + '.' + (vista ? ' Ahora prueba otro sin mirar la solución.' : '') + '</p>');
        if (!vista && !contado && opciones.alAcertar) { contado = true; opciones.alAcertar(); }
      } else {
        fb.innerHTML = UI.aviso('ojo', r.bien + ' de ' + r.total + ' bien', '<p>Lo que está en rojo no coincide. Corrígelo y vuelve a comprobar, o pide una pista.</p>');
      }
    });
    cont.querySelector('.e-pista').addEventListener('click', function () { ayuda.innerHTML = UI.aviso('tip', 'Pista', '<p>' + ej.pista + '</p>'); });
    cont.querySelector('.e-sol').addEventListener('click', function () { vista = true; ayuda.innerHTML = '<h3>Solución paso a paso</h3>' + ej.solucion; });
    if (opciones.otro) cont.querySelector('.e-otro').addEventListener('click', opciones.otro);
    cont.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches('input[data-ok]')) cont.querySelector('.e-ok').click(); });
  }

  /* ---------- Niveles ---------- */
  var NOMBRES = ['Ventas', 'Administración', 'Soporte', 'Dirección', 'Marketing', 'Aulas', 'Profesorado', 'Secretaría', 'Almacén', 'Producción', 'Técnica', 'Contabilidad'];
  var SETS = {
    24: [[100, 50, 20, 10], [60, 28, 12, 5], [50, 25, 10], [120, 40, 12], [90, 30, 14, 6]],
    23: [[200, 100, 30], [250, 100, 50, 20], [180, 60, 60, 25]],
    22: [[300, 120, 60], [500, 200, 100, 50], [400, 250, 100]]
  };
  function baseDe(p) {
    if (p === 24) return '192.168.' + azar(0, 254) + '.0';
    if (p === 23) return '10.' + azar(0, 254) + '.' + azar(0, 127) * 2 + '.0';
    return '172.' + azar(16, 31) + '.' + azar(0, 63) * 4 + '.0';
  }
  function ipPrivada() {
    return IP.ipANumero(elegir(['192.168.' + azar(0, 255) + '.' + azar(0, 255), '10.' + azar(0, 255) + '.' + azar(0, 255) + '.' + azar(0, 255), '172.' + azar(16, 31) + '.' + azar(0, 255) + '.' + azar(0, 255)]));
  }

  var NIVELES = [
    { nombre: '1 · Máscara y salto', generar: function () {
      var p = elegir([25, 26, 27, 28, 29, 30, 25, 26, 27, 28, 22, 23, 20]), d = IP.datosSubred(0, p), os = IP.octetoYSalto(p);
      return {
        enunciado: '<p>Para el prefijo <b class="mono">/' + p + '</b>, escribe la máscara y el salto.</p>',
        campos: [{ etq: 'Máscara', ok: d.mascara }, { etq: 'Salto', ok: os.salto }],
        pista: 'Cuenta ' + p + ' bits a 1. Los octetos completos valen 255. En el octeto a medias, suma interruptores desde 128. Después, salto = 256 − ese octeto.',
        solucion: '<div class="calc">/' + p + ' = ' + p + ' bits a 1 → ' + d.mascara + '\nOcteto interesante: el ' + os.nombre + ' (vale ' + (256 - os.salto) + ')\nSalto = 256 − ' + (256 - os.salto) + ' = ' + os.salto + '</div>'
      };
    } },
    { nombre: '2 · Red y broadcast', generar: function () {
      var p = elegir([25, 26, 27, 28, 29, 30, 26, 27, 28, 20, 21, 22, 23]), d = IP.datosSubred(ipPrivada(), p);
      var host = d.nRed + azar(1, d.tamano - 2);
      return {
        enunciado: '<p>Un equipo tiene la dirección <b class="mono">' + IP.numeroAIp(host) + '/' + p + '</b>. Calcula los datos de su subred.</p>',
        campos: [{ etq: 'Dirección de red', ok: d.red }, { etq: 'Primer host', ok: d.primero }, { etq: 'Último host', ok: d.ultimo }, { etq: 'Broadcast', ok: d.broadcast }],
        pista: 'Saca el salto con el número mágico (256 − octeto de la máscara). La red es el múltiplo del salto que queda igual o justo por debajo del octeto de la IP.',
        solucion: UI.pasos(IP.explicarSubred(host, p))
      };
    } },
    { nombre: '3 · Prefijo para N hosts', generar: function () {
      var h = elegir([azar(3, 14), azar(15, 62), azar(63, 254), azar(255, 1000), elegir([30, 31, 62, 63, 126, 127, 14, 15])]), b = IP.prefijoParaHosts(h);
      var lineas = '';
      for (var n = Math.max(2, b.bits - 2); n <= b.bits; n++) lineas += '2' + IP.sup(n) + ' − 2 = ' + (Math.pow(2, n) - 2) + ' → <span class="' + (n === b.bits ? 'si">suficiente' : 'no">insuficiente') + '</span>\n';
      return {
        enunciado: '<p>Una subred necesita <b>' + h + ' hosts utilizables</b> (router ya incluido). ¿Cuál es el bloque más ajustado?</p>',
        campos: [{ etq: 'Prefijo', ok: '/' + b.prefijo }, { etq: 'Máscara', ok: IP.mascara(b.prefijo) }, { etq: 'Hosts que da el bloque', ok: b.hosts }],
        pista: 'Busca el menor 2ⁿ que cumpla 2ⁿ − 2 ≥ ' + h + '. El prefijo es 32 − n.',
        solucion: '<div class="calc">' + lineas + 'Bits de host = ' + b.bits + ' → prefijo 32 − ' + b.bits + ' = /' + b.prefijo + ' (' + IP.mascara(b.prefijo) + ')</div>'
      };
    } },
    { nombre: '4 · Subnetting fijo', generar: function () {
      var t = elegir([[24, azar(3, 14)], [24, azar(3, 8)], [16, azar(3, 30)], [16, azar(5, 16)]]);
      var base = t[0] === 24 ? '192.168.' + azar(0, 254) + '.0' : '172.' + azar(16, 31) + '.0.0';
      var f = IP.subnettingFijo(IP.ipANumero(base), t[0], t[1]), k = azar(2, t[1]), s = f.subred(k);
      return {
        enunciado: '<p>Nos dan la red <b class="mono">' + base + '/' + t[0] + '</b> y necesitamos <b>' + t[1] + ' subredes</b> del mismo tamaño.</p>',
        campos: [{ etq: 'Nuevo prefijo', ok: '/' + f.prefijo }, { etq: 'Máscara', ok: f.mascara }, { etq: 'Salto', ok: f.salto }, { etq: 'Hosts por subred', ok: f.hosts },
          { etq: 'Red de la subred nº ' + k, ok: s.red }, { etq: 'Broadcast de la nº ' + k, ok: s.broadcast }],
        pista: 'Primero los bits: la potencia de 2 que llegue a ' + t[1] + '. Súmalos al prefijo. La subred nº ' + k + ' empieza en (' + k + ' − 1) × salto.',
        solucion: '<div class="calc">2' + IP.sup(f.bits) + ' = ' + f.total + ' ≥ ' + t[1] + ' → cogemos ' + f.bits + ' bits\n/' + t[0] + ' + ' + f.bits + ' = /' + f.prefijo + ' → ' + f.mascara +
          '\nSalto = 256 − ' + (256 - f.salto) + ' = ' + f.salto + ' (en el ' + f.nombreOcteto + ' octeto)\nHosts = 2' + IP.sup(f.bitsHost) + ' − 2 = ' + f.hosts +
          '\nSubred nº ' + k + ': (' + k + ' − 1) × ' + f.salto + ' = ' + (k - 1) * f.salto + ' → red ' + s.red + '\nLa siguiente empieza en ' + IP.numeroAIp(s.nBroadcast + 1) + ' → broadcast ' + s.broadcast + '</div>'
      };
    } },
    { nombre: '5 · VLSM con enlaces', generar: function () {
      var p = elegir([24, 24, 23, 22]), hosts = elegir(SETS[p]), nombres = barajar(NOMBRES), nEnl = azar(1, 2), base = baseDe(p);
      var lista = barajar(hosts.map(function (h, i) { return { nombre: nombres[i], hosts: h }; }));
      for (var e = 1; e <= nEnl; e++) lista.push({ nombre: 'Enlace ' + e, hosts: 2 });
      var r = IP.vlsm(IP.ipANumero(base), p, lista), por = {};
      r.subredes.forEach(function (s) { por[s.nombre] = s; });
      return {
        enunciado: '<p>Divide <b class="mono">' + base + '/' + p + '</b> con VLSM para: ' + lista.map(function (x) { return x.nombre + ' (' + x.hosts + ')'; }).join(', ') +
          '.</p><p class="suave">Los números son hosts utilizables. Los enlaces se asignan en orden, después de las LAN.</p>',
        tabla: { primera: 'Subred', cab: ['Prefijo', 'Red', 'Primer host', 'Último host', 'Broadcast'], filas: lista.map(function (x) {
          var s = por[x.nombre]; return { etq: x.nombre + ' (' + x.hosts + ')', ok: ['/' + s.prefijo, s.red, s.primero, s.ultimo, s.broadcast] };
        }) },
        pista: 'El orden es: ' + r.subredes.map(function (s) { return s.nombre; }).join(' → ') + '. La primera empieza en ' + r.base.red + '.',
        solucion: Redes.barraVlsm(r) + r.subredes.map(function (s, i) { return '<h3>' + (i + 1) + '. ' + UI.esc(s.nombre) + ' · ' + s.necesarios + ' hosts</h3>' + Redes.calcVlsm(s); }).join('') + Redes.tablaVlsm(r)
      };
    } }
  ];

  function tabGenerador(cont) {
    cont.innerHTML = '<p>Elige un nivel. Cada vez sale un ejercicio distinto y se corrige solo. Sube de nivel cuando lleves 5 bien.</p><div class="botones" id="p-niv"></div><div id="p-ej"></div>';
    var niv = cont.querySelector('#p-niv'), caja = cont.querySelector('#p-ej'), actual = Almacen.get('nivel', 0);
    function botones() {
      niv.innerHTML = NIVELES.map(function (n, i) {
        return '<button type="button" class="btn sec mini' + (i === actual ? ' activo' : '') + '" data-n="' + i + '">' + n.nombre + ' <span class="chip ok">' + Almacen.get('aciertos:n' + i, 0) + '</span></button>';
      }).join('');
    }
    function nuevo() {
      pintarEjercicio(caja, NIVELES[actual].generar(), { otro: nuevo, alAcertar: function () { Almacen.sumar('aciertos:n' + actual); botones(); } });
    }
    niv.addEventListener('click', function (e) {
      var b = e.target.closest('[data-n]'); if (!b) return;
      actual = +b.dataset.n; Almacen.set('nivel', actual); botones(); nuevo();
    });
    botones(); nuevo();
  }

  /* ---------- Ejercicios del profe ---------- */
  function ejFijo(titulo, red, prefijo, n, cuales, reto) {
    var f = IP.subnettingFijo(IP.ipANumero(red), prefijo, n), filas = [], todas = [];
    cuales.forEach(function (k) { var s = f.subred(k); filas.push({ etq: 'Subred ' + k, ok: [s.red, s.primero, s.ultimo, s.broadcast] }); });
    for (var k = 1; k <= Math.min(f.total, 16); k++) { var s = f.subred(k); todas.push([k > n ? k + '*' : k, s.red + '/' + s.prefijo, s.primero + ' – ' + s.ultimo, s.broadcast]); }
    return {
      enunciado: '<h3>' + titulo + '</h3><p>Red <b class="mono">' + red + '/' + prefijo + '</b>. Se necesitan <b>' + n + ' subredes</b> del mismo tamaño.</p>',
      campos: [{ etq: 'Bits que cogemos', ok: f.bits }, { etq: 'Prefijo', ok: '/' + f.prefijo }, { etq: 'Máscara', ok: f.mascara }, { etq: 'Salto', ok: f.salto }, { etq: 'Hosts por subred', ok: f.hosts }],
      tabla: { primera: 'Subred', cab: ['Red', 'Primer host', 'Último host', 'Broadcast'], filas: filas },
      pista: 'Para ' + n + ' subredes: 2' + IP.sup(f.bits - 1) + ' = ' + Math.pow(2, f.bits - 1) + ' no llega y 2' + IP.sup(f.bits) + ' = ' + f.total + ' sí.',
      solucion: '<div class="calc">Bits = ' + f.bits + ' → /' + f.prefijo + ' → ' + f.mascara + '\nSalto = ' + f.salto + ' en el ' + f.nombreOcteto + ' octeto · ' + f.hosts + ' hosts por subred</div>' +
        UI.tabla(['Subred', 'Red', 'Hosts', 'Broadcast'], todas) + '<p class="suave">* Subred libre.</p>' + UI.aviso('tip', 'Reto', '<p>' + reto + '</p>')
    };
  }
  function ejVlsm(titulo, red, prefijo, lista) {
    var r = IP.vlsm(IP.ipANumero(red), prefijo, lista), por = {};
    r.subredes.forEach(function (s) { por[s.nombre] = s; });
    return {
      enunciado: '<h3>' + titulo + '</h3><p>Red <b class="mono">' + red + '/' + prefijo + '</b>: ' + lista.map(function (x) { return x.nombre + ' (' + x.hosts + ')'; }).join(', ') + '.</p>',
      tabla: { primera: 'Subred', cab: ['Prefijo', 'Red', 'Primer host', 'Último host', 'Broadcast'], filas: lista.map(function (x) {
        var s = por[x.nombre]; return { etq: x.nombre + ' (' + x.hosts + ')', ok: ['/' + s.prefijo, s.red, s.primero, s.ultimo, s.broadcast] };
      }) },
      pista: 'Ya vienen ordenadas de mayor a menor. Empieza en ' + r.base.red + ' y ve sumando el tamaño de cada bloque.',
      solucion: Redes.barraVlsm(r) + r.subredes.map(function (s, i) { return '<h3>' + (i + 1) + '. ' + UI.esc(s.nombre) + '</h3>' + Redes.calcVlsm(s); }).join('') + Redes.tablaVlsm(r)
    };
  }
  function tabProfe(cont) {
    var lista = [
      ejFijo('Fijo · Ejercicio A', '192.168.50.0', 24, 6, [1, 2, 3, 4, 5, 6], 'Quedan libres 2 subredes: 192.168.50.192/27 y 192.168.50.224/27.'),
      ejFijo('Fijo · Ejercicio B', '172.20.0.0', 16, 10, [1, 2, 3, 10], 'Con /20 hay 16 subredes. La última es 172.20.240.0/20 (broadcast 172.20.255.255).'),
      ejVlsm('VLSM · Ejercicio A', '192.168.20.0', 24, [{ nombre: 'Ventas', hosts: 100 }, { nombre: 'Marketing', hosts: 50 }, { nombre: 'Soporte', hosts: 20 }, { nombre: 'Dirección', hosts: 10 }, { nombre: 'Enlace entre routers', hosts: 2 }]),
      ejVlsm('VLSM · Ejercicio B', '10.10.0.0', 23, [{ nombre: 'Aulas', hosts: 200 }, { nombre: 'Profesorado', hosts: 100 }, { nombre: 'Secretaría', hosts: 30 }, { nombre: 'Enlace 1', hosts: 2 }, { nombre: 'Enlace 2', hosts: 2 }])
    ];
    cont.innerHTML = '<p>Son los 4 ejercicios para resolver de los PDF. Hazlos en papel y escribe aquí el resultado para corregirlo.</p>';
    lista.forEach(function (ej) { var d = document.createElement('div'); cont.appendChild(d); pintarEjercicio(d, ej); });
  }

  /* ---------- Simulacro ---------- */
  function tabSimulacro(cont) {
    cont.innerHTML = '<p>Un enunciado de red completa, como en el examen. Primero la tabla en papel, después Packet Tracer. El cronómetro empieza al pulsar.</p>' +
      UI.aviso('tip', 'Tiempo orientativo', '<p>Tabla de direccionamiento: 10 a 15 minutos. Montaje y configuración: 30 a 40 minutos.</p>') +
      '<div class="botones"><button type="button" class="btn" id="sim-ir">Empezar simulacro</button></div><div id="sim"></div>';
    var caja = cont.querySelector('#sim'), reloj = null;
    cont.querySelector('#sim-ir').addEventListener('click', function () {
      if (reloj) clearInterval(reloj);
      var p = elegir([24, 23, 22]), hosts = elegir(SETS[p]).slice(0, 3), nombres = barajar(NOMBRES).slice(0, 3), quien = barajar([0, 1, 2]);
      var estatica = azar(0, 2);
      var cfg = {
        red: baseDe(p) + '/' + p, masUno: false, routers: 3, topologia: elegir(['cadena', 'estrella']), enrutamiento: elegir(['estatico', 'estatico', 'defecto']), iface: 'fa',
        lans: barajar(hosts).map(function (h, i) { return { nombre: nombres[i], hosts: h, router: quien[i], dhcp: i !== estatica }; })
      };
      var res = Redes.construirRed(cfg), inicio = Date.now();
      var filas = res.subredes.map(function (s) { return { etq: s.nombre, ok: ['/' + s.prefijo, s.red, s.primero, s.broadcast] }; });
      filas = cfg.lans.map(function (l) { return filas.filter(function (f) { return f.etq === l.nombre; })[0]; }).concat(filas.filter(function (f) { return /^Enlace/.test(f.etq); }));
      var modo = { estatico: 'rutas estáticas', defecto: 'rutas por defecto en los routers de extremo y estáticas en el resto' }[cfg.enrutamiento];
      caja.innerHTML = '<div class="tarjeta"><div class="campos"><span class="chip">Tiempo</span><b class="grande mono" id="sim-t">00:00</b></div>' +
        '<h3>Enunciado</h3><p>La empresa dispone de la red <b class="mono">' + cfg.red + '</b>. Tiene 3 routers (R1, R2 y R3) unidos ' +
        (cfg.topologia === 'cadena' ? 'en cadena: R1–R2 y R2–R3' : 'en estrella: R1–R2 y R1–R3') + '.</p><ul>' +
        cfg.lans.map(function (l) { return '<li><b>' + l.nombre + '</b>: ' + l.hosts + ' hosts utilizables, cuelga de R' + (l.router + 1) + ', ' + (l.dhcp ? 'IP por DHCP desde su router' : 'IP manual y un servidor') + '.</li>'; }).join('') +
        '<li>Enlaces entre routers con subredes /30. El router de número más bajo coge la primera IP.</li><li>La puerta de enlace de cada LAN es la primera IP utilizable.</li>' +
        '<li>Enrutamiento con ' + modo + '. Cuando funcione, cámbialo a RIP versión 2.</li><li>Añade un punto de acceso con WPA2‑PSK y un portátil en una de las LAN con DHCP.</li></ul>' +
        '<h3>Parte 1 · Tabla de direccionamiento</h3>' + Redes.tablaEjercicio('Subred', ['Prefijo', 'Red', 'Gateway / 1ª IP', 'Broadcast'], filas) +
        '<div class="botones"><button type="button" class="btn" id="sim-ok">Comprobar tabla</button></div><div id="sim-fb"></div>' +
        '<h3>Parte 2 · Packet Tracer</h3><ul class="casillas">' +
        ['Topología montada, cables correctos y nombres puestos', 'Interfaces de los 3 routers con IP y encendidas', 'IP manuales con máscara y puerta de enlace', 'DHCP funcionando en las LAN que lo piden',
          'Rutas en los 3 routers y ping entre todas las LAN', 'Wi‑Fi con WPA2‑PSK y portátil con IP por DHCP', 'Cambio a RIP v2 comprobado con show ip route', 'Configuración guardada en los routers y archivo .pkt guardado']
          .map(function (t) { return '<li><input type="checkbox"><span>' + t + '</span></li>'; }).join('') + '</ul>' +
        '<div class="botones"><button type="button" class="btn sec" id="sim-fin">Terminar y ver la solución completa</button></div><div id="sim-sol"></div></div>';
      var t = caja.querySelector('#sim-t');
      reloj = setInterval(function () {
        if (!t.isConnected) { clearInterval(reloj); return; }
        var s = Math.floor((Date.now() - inicio) / 1000);
        t.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
      }, 1000);
      caja.querySelector('#sim-ok').addEventListener('click', function () {
        var r = Redes.comprobar(caja);
        caja.querySelector('#sim-fb').innerHTML = UI.aviso(r.bien === r.total ? 'ok' : 'ojo', r.bien + ' de ' + r.total + ' bien', '<p>' + (r.bien === r.total ? 'Tabla perfecta. Ya puedes montar la red.' : 'Revisa lo que está en rojo antes de pasar a Packet Tracer.') + '</p>');
      });
      caja.querySelector('#sim-fin').addEventListener('click', function () {
        clearInterval(reloj);
        var rip = Redes.construirRed(Object.assign({}, cfg, { enrutamiento: 'rip' }));
        caja.querySelector('#sim-sol').innerHTML = '<h2>Solución</h2>' + Redes.pintarRed(res) + '<h3>Cambio a RIP versión 2</h3><p>Primero se borran las rutas estáticas con <code>no ip route …</code> y después:</p>' +
          rip.routers.map(function (r) { return UI.codigo(r.texto.split('\n').filter(function (l) { return /^router rip|^ (version|no auto|network|passive)/.test(l); }).join('\n'), r.nombre + ' · RIP'); }).join('');
        Almacen.sumar('simulacros');
      });
    });
  }

  App.pagina('redes/practica', {
    titulo: 'Ejercicios',
    render: function (c, params) {
      c.innerHTML = '<div class="ceja">Practicar</div><h1>Ejercicios</h1><p class="entrada">El subnetting se aprende haciéndolo. Aquí tienes ejercicios infinitos, los del profe y un simulacro.</p><div id="p-tabs"></div>';
      UI.pestanas(c.querySelector('#p-tabs'), [
        { id: 'generador', titulo: 'Ejercicios por niveles', render: tabGenerador },
        { id: 'profe', titulo: 'Ejercicios del profe', render: tabProfe },
        { id: 'simulacro', titulo: 'Simulacro de examen', render: tabSimulacro }
      ], params && params.t);
    }
  });
})();
