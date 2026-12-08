/* Lección: VLSM paso a paso con asistente. */
(function () {
  'use strict';
  var COLORES = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--c6)', 'var(--c7)', 'var(--c8)'];

  /* Barra de colores con el reparto. hasta = cuántas subredes pintar (para el paso a paso). */
  Redes.barraVlsm = function (r, hasta) {
    var n = hasta === undefined ? r.subredes.length : hasta, html = '<div class="vbarra">', ley = '';
    r.subredes.slice(0, n).forEach(function (s, i) {
      var pct = s.tamano * 100 / r.total;
      html += '<div style="width:' + pct + '%;background:' + COLORES[i % 8] + '" title="' + UI.esc(s.nombre) + ' · ' + s.red + '/' + s.prefijo + '">' + (pct > 9 ? '/' + s.prefijo : '') + '</div>';
      ley += '<span><i style="background:' + COLORES[i % 8] + '"></i>' + UI.esc(s.nombre) + ' /' + s.prefijo + '</span>';
    });
    return html + '</div><div class="leyenda">' + ley + '<span><i style="background:var(--panel2);border:1px solid var(--borde)"></i>Libre</span></div>';
  };

  Redes.tablaVlsm = function (r) {
    var filas = r.subredes.map(function (s) {
      return [UI.esc(s.nombre), s.necesarios, '<b>/' + s.prefijo + '</b>', '<span class="mono">' + s.mascara + '</span>', s.hosts,
        '<span class="mono">' + s.red + '</span>', '<span class="mono">' + s.primero + ' – ' + s.ultimo + '</span>', '<span class="mono">' + s.broadcast + '</span>'];
    });
    if (r.libre) filas.push(['<span class="suave">Espacio libre</span>', '—', '—', '—', '—', '<span class="mono suave">' + r.libre.desde + ' – ' + r.libre.hasta + '</span>', '<span class="suave">' + r.libre.total + ' direcciones</span>', '']);
    return UI.tabla(['Subred', 'Hosts nec.', 'Prefijo', 'Máscara', 'Hosts disp.', 'Red', 'Rango de hosts', 'Broadcast'], filas);
  };

  Redes.calcVlsm = function (s) {
    return '<div class="calc">' + s.pasos.map(function (l) {
      return l.tipo ? UI.esc(l.txt).replace(/(insuficiente|suficiente)$/, '<span class="' + l.tipo + '">$1</span>') : UI.esc(l.txt);
    }).join('\n') + '</div>';
  };

  var EJEMPLOS = {
    e1: { red: '192.168.1.0/24', lista: [['Administración', 50], ['Finanzas', 25], ['Recursos Humanos', 12], ['TI', 6]] },
    e2: { red: '172.16.0.0/22', lista: [['Producción', 300], ['Oficinas', 120], ['Almacén', 60], ['Enlace R1–R2', 2], ['Enlace R1–R3', 2]] },
    guia: { red: '10.37.12.0/22', lista: [['Ventas (300 PCs + router)', 301], ['Administración (29 PCs + servidor + router)', 31], ['Soporte (10 PCs + 8 portátiles + AP + router)', 20], ['Enlace R1–R2', 2], ['Enlace R2–R3', 2]] },
    test: { red: '192.168.80.0/24', lista: [['Departamento 20', 20], ['Departamento 100', 100], ['Departamento 50', 50]] }
  };

  App.pagina('redes/vlsm', {
    titulo: 'VLSM paso a paso',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">Calcular · 3 de 3</div><h1>VLSM paso a paso</h1>' +
        '<p class="entrada">Con tamaño fijo todas las subredes son iguales y se tiran muchas direcciones. Con VLSM cada subred lleva la máscara justa para lo que necesita.</p>' +
        UI.tabla(['Subred', 'Necesita', 'Con tamaño fijo (/26)', 'Con VLSM'], [
          ['Administración', '50', '62 hosts', '/26 · 62 hosts'], ['Finanzas', '25', '62 hosts', '/27 · 30 hosts'],
          ['Recursos Humanos', '12', '62 hosts', '/28 · 14 hosts'], ['TI', '6', '62 hosts', '/29 · 6 hosts'],
          ['<b>Direcciones ocupadas</b>', '', '<b>256 (toda la /24)</b>', '<b>120 (sobran 136)</b>']
        ]) +

        '<h2>El método en 4 pasos</h2>' +
        UI.pasos([
          { t: 'Ordena de mayor a menor', d: 'Siempre se empieza por la subred que más hosts necesita. Los enlaces entre routers (2 hosts) van los últimos.' },
          { t: 'Busca el bloque', d: 'El menor 2ⁿ que cumpla 2ⁿ − 2 ≥ hosts. El prefijo es 32 − n.' },
          { t: 'Coloca la subred', d: 'Su red es la primera dirección libre. Broadcast = red + bloque − 1. Hosts: lo de en medio.' },
          { t: 'Salta al siguiente hueco', d: 'Siguiente dirección libre = red + bloque. Repite con la siguiente subred.' }
        ]) +
        UI.aviso('tip', '¿Por qué de mayor a menor?', '<p>Una subred solo puede empezar en un múltiplo de su tamaño. Si colocas primero las grandes, las demás siempre caen en un sitio válido y no quedan huecos.</p>') +
        UI.aviso('tip', 'Enlaces entre routers = /30', '<p>Un enlace solo necesita 2 direcciones, una por router. La subred más pequeña que sirve es una /30: 4 direcciones (red, 2 hosts y broadcast).</p>') +

        '<h2>Asistente</h2>' +
        '<p>Carga un ejemplo o escribe tu enunciado. Puedes verlo todo de golpe o subred a subred.</p>' +
        '<div class="tarjeta">' +
        '<div class="botones"><button type="button" class="btn sec mini" data-ej="e1">Ejemplo 1 del profe</button><button type="button" class="btn sec mini" data-ej="e2">Ejemplo 2 (con enlaces)</button>' +
        '<button type="button" class="btn sec mini" data-ej="guia">Red de la guía</button><button type="button" class="btn sec mini" data-ej="test">Pregunta 5 del test</button></div>' +
        '<div class="campos"><label class="campo">Red que nos dan<input type="text" class="mono" id="v-red" style="width:13rem"></label></div>' +
        '<div id="v-filas"></div>' +
        '<div class="botones"><button type="button" class="btn sec mini" id="v-mas">+ Añadir subred</button><button type="button" class="btn sec mini" id="v-enlace">+ Añadir enlace /30</button></div>' +
        '<div class="botones"><button type="button" class="btn" id="v-paso">Paso a paso</button><button type="button" class="btn sec" id="v-todo">Calcular todo</button></div>' +
        '<div id="v-res"></div></div>' +

        '<h2>Sumar cuando el bloque es grande</h2>' +
        '<p>Si el bloque tiene 256 direcciones o más, no se suma en el último octeto. Se divide entre 256 y se suma al tercero:</p>' +
        '<div class="calc">Bloque de 512 → 512 ÷ 256 = 2 → sumamos 2 al tercer octeto\n172.16.0.0 + 512 = 172.16.2.0\nBroadcast = una menos = 172.16.1.255</div>' +

        '<h2>Errores típicos</h2>' +
        UI.aviso('mal', 'Olvidar el router', '<p>29 PCs + 1 servidor = 30 y una /27 da justo 30. Pero el router también gasta una IP: son 31 y hay que subir a /26. Si el enunciado da equipos, suma el router.</p>') +
        UI.aviso('mal', 'No ordenar', '<p>Si empiezas por una subred pequeña, la grande puede caer en una dirección que no es múltiplo de su bloque y se pisan.</p>') +
        UI.aviso('mal', 'Confundir direcciones con hosts', '<p>Un bloque de 64 direcciones tiene 62 hosts. Para 62 equipos más el router ya no vale: hace falta el de 128.</p>') +
        UI.aviso('ok', 'Comprobación final', '<ul><li>Cada subred empieza justo después del broadcast de la anterior.</li><li>Ninguna se sale de la red original.</li><li>Cada una tiene los hosts que pide y no más de los necesarios.</li></ul>');

      var filas = c.querySelector('#v-filas'), res = c.querySelector('#v-res'), mostradas = 0, ultimo = null;

      function fila(nombre, hosts) {
        var d = document.createElement('div'); d.className = 'campos';
        d.innerHTML = '<label class="campo">Nombre<input type="text" class="v-nom" value="' + UI.esc(nombre) + '" style="width:16rem"></label>' +
          '<label class="campo">Hosts<input type="number" class="v-h" min="1" value="' + hosts + '" style="width:7rem"></label>' +
          '<button type="button" class="btn sec mini v-quitar" aria-label="Quitar subred">Quitar</button>';
        d.querySelector('.v-quitar').addEventListener('click', function () { d.remove(); });
        filas.appendChild(d);
      }
      function cargar(id) {
        var e = EJEMPLOS[id];
        c.querySelector('#v-red').value = e.red; filas.innerHTML = '';
        e.lista.forEach(function (x) { fila(x[0], x[1]); });
        res.innerHTML = ''; mostradas = 0; ultimo = null;
      }
      function leer() {
        var r = IP.parseCidr(c.querySelector('#v-red').value), lista = [];
        filas.querySelectorAll('.campos').forEach(function (d, i) {
          var h = parseInt(d.querySelector('.v-h').value, 10);
          if (h >= 1) lista.push({ nombre: d.querySelector('.v-nom').value.trim() || 'Subred ' + (i + 1), hosts: h });
        });
        if (!r || r.prefijo > 30 || !lista.length) { res.innerHTML = UI.aviso('ojo', 'Revisa los datos', '<p>La red va como 192.168.1.0/24 y hace falta al menos una subred con hosts.</p>'); return null; }
        return IP.vlsm(r.n, r.prefijo, lista);
      }
      function pintar(r, n) {
        var html = '<h3>Paso 1. Ordenamos de mayor a menor</h3><p>' + r.subredes.map(function (s, i) { return (i + 1) + '. ' + UI.esc(s.nombre) + ' (' + s.necesarios + ')'; }).join(' → ') + '</p>' +
          '<p class="suave">La red ' + r.base.red + '/' + r.base.prefijo + ' tiene ' + r.total.toLocaleString('es-ES') + ' direcciones: de ' + r.base.red + ' a ' + r.base.broadcast + '.</p>' +
          Redes.barraVlsm(r, n);
        r.subredes.slice(0, n).forEach(function (s, i) {
          html += '<h3>' + (i + 1) + '. ' + UI.esc(s.nombre) + ' · ' + s.necesarios + ' hosts</h3>' + Redes.calcVlsm(s) +
            (s.cabe ? '' : UI.aviso('mal', 'No cabe', '<p>Esta subred se sale de la red original.</p>'));
        });
        if (n >= r.subredes.length) {
          html += '<h3>Resultado</h3>' + Redes.tablaVlsm(r) +
            (r.cabe ? UI.aviso('ok', 'Todo cabe', '<p>Se ocupan ' + r.usadas + ' de ' + r.total + ' direcciones' + (r.libre ? ' y quedan ' + r.libre.total + ' libres.' : '. No sobra nada.') + '</p>')
              : UI.aviso('mal', 'No cabe', '<p>Hacen falta más direcciones de las que tiene la red. Revisa el enunciado o usa una red más grande.</p>'));
        } else {
          html += '<p class="suave">Pulsa «Paso a paso» otra vez para colocar la siguiente subred (' + n + ' de ' + r.subredes.length + ').</p>';
        }
        res.innerHTML = html;
      }
      c.querySelectorAll('[data-ej]').forEach(function (b) { b.addEventListener('click', function () { cargar(b.dataset.ej); }); });
      c.querySelector('#v-mas').addEventListener('click', function () { fila('', 10); });
      c.querySelector('#v-enlace').addEventListener('click', function () { fila('Enlace', 2); });
      c.querySelector('#v-todo').addEventListener('click', function () { var r = leer(); if (r) { ultimo = r; mostradas = r.subredes.length; pintar(r, mostradas); } });
      c.querySelector('#v-paso').addEventListener('click', function () {
        if (!ultimo || mostradas >= ultimo.subredes.length) { ultimo = leer(); mostradas = 0; }
        if (!ultimo) return;
        mostradas++; pintar(ultimo, mostradas);
      });
      cargar('e1');
    }
  });
})();
