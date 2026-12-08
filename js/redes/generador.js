/* Generador de red completa: del enunciado a la tabla de direccionamiento y los comandos de cada router. */
(function () {
  'use strict';

  function sinAcentos(t) { return String(t).normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function nombrePool(t) { return sinAcentos(t).toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '') || 'LAN'; }

  /* cfg: {red:'10.37.12.0/22', masUno, routers, topologia:'cadena'|'estrella', enrutamiento:'estatico'|'defecto'|'rip',
           iface:'fa'|'g', lans:[{nombre, hosts, router, dhcp}]} */
  Redes.construirRed = function (cfg) {
    var base = IP.parseCidr(cfg.red);
    if (!base || base.prefijo > 30) return { error: 'La red tiene que ir como 10.37.12.0/22.' };
    if (!cfg.lans.length) return { error: 'Añade al menos una LAN.' };
    var nR = cfg.routers, enlaces = [], i;
    if (cfg.topologia === 'estrella') for (i = 1; i < nR; i++) enlaces.push([0, i]);
    else for (i = 0; i < nR - 1; i++) enlaces.push([i, i + 1]);

    var lista = cfg.lans.map(function (l) { return { nombre: l.nombre, hosts: l.hosts + (cfg.masUno ? 1 : 0) }; })
      .concat(enlaces.map(function (e) { return { nombre: 'Enlace R' + (e[0] + 1) + '–R' + (e[1] + 1), hosts: 2 }; }));
    var v = IP.vlsm(base.n, base.prefijo, lista), porIndice = [];
    v.subredes.forEach(function (s) { porIndice[s.indice] = s; });

    var routers = [];
    for (i = 0; i < nR; i++) routers.push({ nombre: 'R' + (i + 1), ifaces: [], vecinos: [], rutas: [] });

    enlaces.forEach(function (e, k) {
      var s = porIndice[cfg.lans.length + k], A = routers[e[0]], B = routers[e[1]];
      s.tipo = 'enlace'; s.extremos = A.nombre + ' = ' + s.primero + ' · ' + B.nombre + ' = ' + s.ultimo;
      A.ifaces.push({ tipo: 'enlace', hacia: B.nombre, ip: s.primero, sub: s });
      B.ifaces.push({ tipo: 'enlace', hacia: A.nombre, ip: s.ultimo, sub: s });
      A.vecinos.push({ r: e[1], ip: s.ultimo });
      B.vecinos.push({ r: e[0], ip: s.primero });
    });
    cfg.lans.forEach(function (l, k) {
      var s = porIndice[k], r = routers[Math.min(l.router, nR - 1)];
      s.tipo = 'lan'; s.router = r.nombre; s.dhcp = !!l.dhcp;
      r.ifaces.push({ tipo: 'lan', hacia: 'LAN ' + l.nombre, ip: s.primero, sub: s, lan: l });
    });
    routers.forEach(function (r) {
      r.ifaces.forEach(function (f, k) { f.nombre = cfg.iface === 'g' ? 'g0/' + k : 'fa' + k + '/0'; });
    });

    function detras(desde, origen) {
      var vistos = [origen, desde], cola = [desde];
      while (cola.length) {
        routers[cola.shift()].vecinos.forEach(function (x) { if (vistos.indexOf(x.r) < 0) { vistos.push(x.r); cola.push(x.r); } });
      }
      return vistos.slice(1);
    }
    routers.forEach(function (r, idx) {
      var propias = r.ifaces.map(function (f) { return f.sub.red; });
      r.vecinos.forEach(function (x) {
        var ya = {};
        detras(x.r, idx).forEach(function (j) {
          routers[j].ifaces.forEach(function (f) {
            if (propias.indexOf(f.sub.red) < 0 && !ya[f.sub.red]) { ya[f.sub.red] = 1; r.rutas.push({ sub: f.sub, salto: x.ip, via: routers[x.r].nombre }); }
          });
        });
      });
      r.rutas.sort(function (a, b) { return a.sub.nRed - b.sub.nRed; });
      r.extremo = r.vecinos.length === 1;
      r.texto = comandos(r, cfg);
    });

    return { cfg: cfg, v: v, routers: routers, enlaces: enlaces, subredes: v.subredes };
  };

  function comandos(r, cfg) {
    var l = ['enable', 'configure terminal', 'hostname ' + r.nombre];
    r.ifaces.forEach(function (f) {
      l.push('interface ' + f.nombre, ' description ' + sinAcentos(f.tipo === 'enlace' ? 'Enlace hacia ' + f.hacia : f.hacia),
        ' ip address ' + f.ip + ' ' + f.sub.mascara, ' no shutdown', ' exit');
    });
    r.ifaces.forEach(function (f) {
      if (f.tipo !== 'lan' || !f.lan.dhcp) return;
      var finExcl = f.sub.hosts >= 14 ? IP.numeroAIp(f.sub.nRed + 5) : f.ip;
      l.push('ip dhcp excluded-address ' + f.ip + (finExcl !== f.ip ? ' ' + finExcl : ''), 'ip dhcp pool ' + nombrePool(f.lan.nombre),
        ' network ' + f.sub.red + ' ' + f.sub.mascara, ' default-router ' + f.ip, ' exit');
    });
    if (cfg.enrutamiento === 'rip') {
      l.push('router rip', ' version 2', ' no auto-summary');
      r.ifaces.forEach(function (f) { l.push(' network ' + f.sub.red + '   ! ' + (f.tipo === 'enlace' ? 'Enlace con ' + f.hacia : f.hacia)); });
      r.ifaces.forEach(function (f) { if (f.tipo === 'lan') l.push(' passive-interface ' + f.nombre); });
      l.push(' exit');
    } else if (cfg.enrutamiento === 'defecto' && r.extremo) {
      l.push('ip route 0.0.0.0 0.0.0.0 ' + r.vecinos[0].ip + '   ! Todo lo demás, hacia ' + r.rutas[0].via);
    } else {
      r.rutas.forEach(function (x) { l.push('ip route ' + x.sub.red + ' ' + x.sub.mascara + ' ' + x.salto + '   ! ' + x.sub.nombre); });
    }
    l.push('end', 'copy running-config startup-config');
    return l.join('\n');
  }

  /* HTML con toda la solución de una red construida. */
  Redes.pintarRed = function (res) {
    var m = function (t) { return '<span class="mono">' + t + '</span>'; };
    var dir = res.subredes.map(function (s) {
      return [UI.esc(s.nombre), s.necesarios, '<b>/' + s.prefijo + '</b>', m(s.mascara), m(s.red),
        s.tipo === 'enlace' ? m(s.extremos) : m(s.primero) + ' <small>(' + s.router + ')</small>', s.tipo === 'enlace' ? '—' : m(s.ultimo), m(s.broadcast)];
    });
    if (res.v.libre) dir.push(['<span class="suave">Libre</span>', '', '', '', m(res.v.libre.desde + ' – ' + res.v.libre.hasta), '', '', '']);
    var ifs = [];
    res.routers.forEach(function (r) {
      r.ifaces.forEach(function (f) { ifs.push(['<b>' + r.nombre + '</b>', m(f.nombre), f.tipo === 'enlace' ? f.hacia : UI.esc(f.hacia), m(f.ip), m(f.sub.mascara)]); });
    });
    var manual = res.subredes.filter(function (s) { return s.tipo === 'lan' && !s.dhcp; }).map(function (s) {
      return [UI.esc(s.nombre), m(IP.numeroAIp(s.nRed + 2)) + ' en adelante', m(s.mascara), m(s.primero)];
    });
    var modo = { estatico: 'rutas estáticas', defecto: 'rutas por defecto en los routers de extremo', rip: 'RIP versión 2' }[res.cfg.enrutamiento];
    var html = '<h3>1. Tabla de direccionamiento</h3>' + Redes.barraVlsm(res.v) +
      UI.tabla(['Subred', 'Hosts', 'Prefijo', 'Máscara', 'Red', 'Gateway / extremos', 'Último host', 'Broadcast'], dir) +
      (res.v.cabe ? '' : UI.aviso('mal', 'No cabe', '<p>Las subredes no caben en la red que has puesto.</p>')) +
      '<h3>2. Interfaces de los routers</h3>' + UI.tabla(['Router', 'Interfaz', 'Conecta con', 'IP', 'Máscara'], ifs) +
      '<p class="suave">Los nombres de interfaz dependen de tu montaje. Compruébalos con <code>show ip interface brief</code>.</p>' +
      '<h3>3. Comandos de cada router (' + modo + ')</h3>';
    res.routers.forEach(function (r) {
      html += UI.codigo(r.texto, r.nombre + ' · CLI');
      if (res.cfg.enrutamiento !== 'rip') {
        html += '<p class="suave">' + r.nombre + ' ve directamente ' + r.ifaces.length + ' redes y le faltan ' + r.rutas.length + ': ' +
          (r.rutas.map(function (x) { return UI.esc(x.sub.nombre); }).join(', ') || 'ninguna') + '.</p>';
      }
    });
    if (manual.length) html += '<h3>4. Equipos con IP manual</h3>' + UI.tabla(['LAN', 'IP de los equipos', 'Máscara', 'Puerta de enlace'], manual);
    html += '<h3>' + (manual.length ? 5 : 4) + '. Comprobar</h3>' + UI.pasos([
      { d: '<code>show ip interface brief</code> en cada router: todo lo usado en up / up.' },
      { d: 'Los equipos con DHCP reciben IP de su subred («DHCP request successful»).' },
      { d: 'Ping de un PC a su puerta de enlace y después a un PC de cada una de las otras LAN.' },
      { d: '<code>show ip route</code>: aparecen las rutas ' + (res.cfg.enrutamiento === 'rip' ? 'R' : 'S') + ' además de las C.' }
    ]);
    return html;
  };

  var PRESETS = {
    guia: { red: '10.37.12.0/22', masUno: true, routers: 3, topologia: 'cadena', enrutamiento: 'estatico', iface: 'fa',
      lans: [{ nombre: 'Ventas', hosts: 300, router: 0, dhcp: true }, { nombre: 'Administración', hosts: 30, router: 1, dhcp: false }, { nombre: 'Soporte', hosts: 19, router: 2, dhcp: true }] },
    estrella: { red: '192.168.50.0/24', masUno: false, routers: 3, topologia: 'estrella', enrutamiento: 'defecto', iface: 'g',
      lans: [{ nombre: 'Ventas', hosts: 50, router: 1, dhcp: true }, { nombre: 'Técnica', hosts: 25, router: 2, dhcp: true }, { nombre: 'Servidores', hosts: 10, router: 1, dhcp: false }] }
  };

  App.pagina('redes/generador', {
    titulo: 'Generador de red',
    render: function (c) {
      var cfg = JSON.parse(JSON.stringify(PRESETS.guia));
      c.innerHTML =
        '<div class="ceja">Packet Tracer</div><h1>Generador de red completa</h1>' +
        '<p class="entrada">Escribe el enunciado y te doy la tabla de direccionamiento y los comandos de cada router. Sirve para comprobar tus ejercicios y para inventarte exámenes.</p>' +
        UI.aviso('ojo', 'Úsalo para corregir, no para copiar', '<p>Primero haz el cálculo en papel. Después compáralo con lo que sale aquí.</p>') +
        '<div class="tarjeta"><div class="botones"><button type="button" class="btn sec mini" data-pre="guia">Red de la guía (3 routers en cadena)</button>' +
        '<button type="button" class="btn sec mini" data-pre="estrella">Empresa en estrella con rutas por defecto</button></div><div id="g-form"></div>' +
        '<div class="botones"><button type="button" class="btn" id="g-ir">Generar red</button></div></div><div id="g-res"></div>';

      var form = c.querySelector('#g-form'), res = c.querySelector('#g-res');

      function pintarForm() {
        var optsR = function (sel) {
          var o = '';
          for (var i = 0; i < cfg.routers; i++) o += '<option value="' + i + '"' + (i === sel ? ' selected' : '') + '>R' + (i + 1) + '</option>';
          return o;
        };
        var sel = function (id, valor, ops) {
          return '<select data-k="' + id + '">' + ops.map(function (o) { return '<option value="' + o[0] + '"' + (String(o[0]) === String(valor) ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>';
        };
        form.innerHTML = '<div class="campos">' +
          '<label class="campo">Red que nos dan<input type="text" class="mono" data-k="red" value="' + UI.esc(cfg.red) + '" style="width:12rem"></label>' +
          '<label class="campo">Routers' + sel('routers', cfg.routers, [[2, '2'], [3, '3'], [4, '4'], [5, '5']]) + '</label>' +
          '<label class="campo">Cómo se unen' + sel('topologia', cfg.topologia, [['cadena', 'En cadena: R1–R2–R3'], ['estrella', 'En estrella: R1 en el centro']]) + '</label>' +
          '<label class="campo">Enrutamiento' + sel('enrutamiento', cfg.enrutamiento, [['estatico', 'Rutas estáticas'], ['defecto', 'Por defecto en los extremos'], ['rip', 'RIP versión 2']]) + '</label>' +
          '<label class="campo">Interfaces' + sel('iface', cfg.iface, [['fa', 'fa0/0, fa1/0… (Router-PT)'], ['g', 'g0/0, g0/1… (2911)']]) + '</label></div>' +
          '<label style="display:flex;gap:.5rem;align-items:center;margin:.4rem 0"><input type="checkbox" data-k="masUno"' + (cfg.masUno ? ' checked' : '') + '> Sumar 1 por el router a cada LAN (márcalo si el enunciado da equipos, no «hosts utilizables»)</label>' +
          '<h3>LAN</h3>' + cfg.lans.map(function (l, i) {
            return '<div class="campos" data-i="' + i + '"><label class="campo">Nombre<input type="text" data-l="nombre" value="' + UI.esc(l.nombre) + '" style="width:12rem"></label>' +
              '<label class="campo">Hosts<input type="number" min="1" data-l="hosts" value="' + l.hosts + '" style="width:6.5rem"></label>' +
              '<label class="campo">Cuelga de<select data-l="router">' + optsR(Math.min(l.router, cfg.routers - 1)) + '</select></label>' +
              '<label style="display:flex;gap:.4rem;align-items:center;padding-bottom:.5rem"><input type="checkbox" data-l="dhcp"' + (l.dhcp ? ' checked' : '') + '> DHCP</label>' +
              '<button type="button" class="btn sec mini" data-quitar="' + i + '">Quitar</button></div>';
          }).join('') + '<div class="botones"><button type="button" class="btn sec mini" id="g-mas">+ Añadir LAN</button></div>';
      }

      form.addEventListener('input', function (e) {
        var t = e.target, fila = t.closest('[data-i]');
        if (fila && t.dataset.l) {
          var l = cfg.lans[+fila.dataset.i], k = t.dataset.l;
          l[k] = k === 'dhcp' ? t.checked : (k === 'nombre' ? t.value : parseInt(t.value, 10) || 0);
        } else if (t.dataset.k) {
          var kk = t.dataset.k;
          cfg[kk] = kk === 'masUno' ? t.checked : (kk === 'routers' ? +t.value : t.value);
          if (kk === 'routers') { cfg.lans.forEach(function (x) { x.router = Math.min(x.router, cfg.routers - 1); }); pintarForm(); }
        }
      });
      form.addEventListener('click', function (e) {
        if (e.target.id === 'g-mas') { cfg.lans.push({ nombre: 'LAN ' + (cfg.lans.length + 1), hosts: 10, router: 0, dhcp: true }); pintarForm(); }
        if (e.target.dataset.quitar) { cfg.lans.splice(+e.target.dataset.quitar, 1); pintarForm(); }
      });
      function generar() {
        var lans = cfg.lans.filter(function (l) { return l.hosts >= 1; });
        var r = Redes.construirRed(Object.assign({}, cfg, { lans: lans }));
        res.innerHTML = r.error ? UI.aviso('ojo', 'Revisa los datos', '<p>' + r.error + '</p>') : Redes.pintarRed(r);
      }
      c.querySelector('#g-ir').addEventListener('click', generar);
      c.querySelectorAll('[data-pre]').forEach(function (b) {
        b.addEventListener('click', function () { cfg = JSON.parse(JSON.stringify(PRESETS[b.dataset.pre])); pintarForm(); generar(); });
      });
      pintarForm();
    }
  });
})();
