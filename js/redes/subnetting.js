/* Lección: subnetting fácil (número mágico, calculadora explicada y tamaño fijo). */
(function () {
  'use strict';

  function filaMascara(p) {
    var d = IP.datosSubred(0, p), os = IP.octetoYSalto(p);
    return ['<b>/' + p + '</b>', d.mascara, os.salto + ' <small>(' + os.octeto + 'º octeto)</small>', d.tamano.toLocaleString('es-ES'), d.hosts.toLocaleString('es-ES')];
  }

  App.pagina('redes/subnetting', {
    titulo: 'Subnetting fácil',
    render: function (c) {
      var filas = [];
      for (var p = 30; p >= 19; p--) filas.push(filaMascara(p));

      c.innerHTML =
        '<div class="ceja">Calcular · 2 de 3</div><h1>Subnetting fácil</h1>' +
        '<p class="entrada">Hacer subnetting es cortar una red grande en trozos más pequeños. Todo el cálculo se apoya en un solo truco: el número mágico.</p>' +

        '<h2>1. El número mágico</h2>' +
        '<div class="tarjeta"><p class="grande centro">256 − máscara = salto</p>' +
        '<p>Coge el octeto de la máscara que no sea 255 ni 0. Réstaselo a 256. Lo que sale es el salto: cada cuánto empieza una red nueva.</p>' +
        '<ul><li><code>/26</code> → máscara <code>255.255.255.192</code> → 256 − 192 = 64. Las redes empiezan en .0, .64, .128 y .192.</li>' +
        '<li><code>/27</code> → <code>255.255.255.224</code> → 256 − 224 = 32. Empiezan en .0, .32, .64, .96…</li>' +
        '<li><code>/23</code> → <code>255.255.254.0</code> → 256 − 254 = 2, pero en el tercer octeto: x.x.0.0, x.x.2.0, x.x.4.0…</li></ul></div>' +
        UI.aviso('tip', 'Con el salto ya tienes todo', '<ul><li>Red: el inicio de bloque donde cae la IP.</li><li>Broadcast: la dirección de justo antes de la siguiente red.</li><li>Hosts: de red + 1 a broadcast − 1.</li></ul>') +

        '<h2>2. La tabla que hay que saberse</h2>' +
        '<p>Fíjate en el patrón: al bajar una fila, el salto y las direcciones se multiplican por 2.</p>' +
        '<div class="botones"><button type="button" class="btn sec mini" id="s-tapar">Modo memoria: tapar la tabla</button></div>' +
        '<div id="s-tabla">' + UI.tabla(['Prefijo', 'Máscara', 'Salto', 'Direcciones', 'Hosts útiles'], filas) + '</div>' +
        UI.aviso('tip', 'Atajo para la máscara', '<p>El último octeto va sumando interruptores desde la izquierda: 128, 192, 224, 240, 248, 252. Es 128, luego +64, +32, +16, +8, +4.</p>') +

        '<h2>3. Calculadora explicada</h2>' +
        '<p>Escribe una IP con su prefijo y te enseño cómo se saca cada dato, frase a frase.</p>' +
        '<div class="tarjeta"><div class="campos"><label class="campo">IP / prefijo<input type="text" class="mono" id="s-cidr" value="192.168.36.146/26" style="width:15rem"></label>' +
        '<button type="button" class="btn" id="s-calc">Explicar</button></div>' +
        '<div class="botones"><button type="button" class="btn sec mini" data-ej="192.168.1.10/27">192.168.1.10/27</button>' +
        '<button type="button" class="btn sec mini" data-ej="10.20.48.9/20">10.20.48.9/20</button>' +
        '<button type="button" class="btn sec mini" data-ej="172.16.25.30/16">172.16.25.30/16</button>' +
        '<button type="button" class="btn sec mini" data-ej="10.37.13.200/23">10.37.13.200/23</button></div>' +
        '<div id="s-res"></div></div>' +

        '<h2 id="fijo">4. Subnetting de tamaño fijo</h2>' +
        '<p>Aquí todas las subredes son iguales. Nos piden un número de subredes y seguimos siempre los mismos 4 pasos:</p>' +
        UI.pasos([
          { t: 'Bits', d: 'Buscamos la potencia de 2 que llegue al número de subredes: 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16… El exponente son los bits que cogemos.' },
          { t: 'Prefijo y máscara', d: 'Prefijo nuevo = prefijo original + bits.' },
          { t: 'Salto', d: '256 − octeto de la máscara nueva.' },
          { t: 'Tabla', d: 'Vamos sumando el salto: red, hosts y broadcast de cada subred.' }
        ]) +
        '<div class="tarjeta"><div class="campos">' +
        '<label class="campo">Red<input type="text" class="mono" id="f-red" value="192.168.0.0/24" style="width:13rem"></label>' +
        '<label class="campo">Subredes que piden<input type="number" id="f-n" value="3" min="2" max="64" style="width:8rem"></label>' +
        '<button type="button" class="btn" id="f-calc">Resolver paso a paso</button></div>' +
        '<div class="botones"><button type="button" class="btn sec mini" data-fijo="192.168.0.0/24,3">Ejemplo 1 del profe</button>' +
        '<button type="button" class="btn sec mini" data-fijo="172.16.0.0/16,5">Ejemplo 2 del profe</button></div>' +
        '<div id="f-res"></div></div>' +
        UI.aviso('ojo', 'No se pueden hacer exactamente 3 subredes iguales', '<p>Las subredes siempre salen en potencias de 2. Si piden 3, hacemos 4 y sobra una. Si piden 5, hacemos 8 y sobran tres.</p>') +
        UI.aviso('tip', 'Comprobación antes de entregar', '<ul><li>Ninguna subred se pisa con otra.</li><li>El broadcast de una es justo la dirección anterior a la siguiente red.</li><li>Todas tienen la misma máscara.</li></ul>');

      // Tapar tabla
      var tapado = false;
      c.querySelector('#s-tapar').addEventListener('click', function () {
        tapado = !tapado;
        this.textContent = tapado ? 'Destapar todo' : 'Modo memoria: tapar la tabla';
        c.querySelectorAll('#s-tabla td:not(:first-child)').forEach(function (td) { td.classList.toggle('tapado', tapado); });
      });
      c.querySelector('#s-tabla').addEventListener('click', function (e) {
        var td = e.target.closest('td.tapado'); if (td) td.classList.remove('tapado');
      });

      // Calculadora
      function calcular() {
        var r = IP.parseCidr(c.querySelector('#s-cidr').value), caja = c.querySelector('#s-res');
        if (!r || r.prefijo > 30) { caja.innerHTML = UI.aviso('ojo', 'No lo entiendo', '<p>Escribe algo como 192.168.1.10/26, con prefijo entre /1 y /30.</p>'); return; }
        var d = IP.datosSubred(r.n, r.prefijo);
        caja.innerHTML = UI.datos([['Red', d.red + '/' + d.prefijo], ['Máscara', d.mascara], ['Primer host', d.primero], ['Último host', d.ultimo], ['Broadcast', d.broadcast], ['Hosts útiles', d.hosts.toLocaleString('es-ES')]]) +
          '<h3>Cómo se saca</h3>' + UI.pasos(IP.explicarSubred(r.n, r.prefijo));
      }
      c.querySelector('#s-calc').addEventListener('click', calcular);
      c.querySelector('#s-cidr').addEventListener('keydown', function (e) { if (e.key === 'Enter') calcular(); });
      c.querySelectorAll('[data-ej]').forEach(function (b) {
        b.addEventListener('click', function () { c.querySelector('#s-cidr').value = b.dataset.ej; calcular(); });
      });
      calcular();

      // Fijo
      function fijo() {
        var r = IP.parseCidr(c.querySelector('#f-red').value), n = parseInt(c.querySelector('#f-n').value, 10), caja = c.querySelector('#f-res');
        if (!r || !(n >= 2)) { caja.innerHTML = UI.aviso('ojo', 'Revisa los datos', '<p>La red va como 192.168.0.0/24 y hacen falta 2 subredes o más.</p>'); return; }
        var f = IP.subnettingFijo(r.n, r.prefijo, n);
        if (f.error) { caja.innerHTML = UI.aviso('mal', 'No cabe', '<p>' + f.error + '</p>'); return; }
        var intentos = '';
        for (var b = 1; b <= f.bits; b++) {
          var ok = b === f.bits;
          intentos += '2' + IP.sup(b) + ' = ' + Math.pow(2, b) + ' → <span class="' + (ok ? 'si' : 'no') + '">' + (ok ? 'suficiente' : 'insuficiente') + '</span>\n';
        }
        var inicios = [], maxI = Math.min(f.total, 8);
        for (var i = 0; i < maxI; i++) inicios.push(i * f.salto);
        var filasT = [], ver = Math.min(f.total, 16);
        for (var k = 1; k <= ver; k++) {
          var s = f.subred(k), libre = k > n;
          filasT.push([(libre ? k + '*' : k), '<span class="mono">' + s.red + '/' + s.prefijo + '</span>', '<span class="mono">' + s.primero + ' – ' + s.ultimo + '</span>', '<span class="mono">' + s.broadcast + '</span>']);
        }
        caja.innerHTML =
          '<h3>Paso 1. ¿Cuántos bits?</h3><div class="calc">' + intentos + 'Cogemos ' + f.bits + ' bits → ' + f.total + ' subredes</div>' +
          '<h3>Paso 2. Prefijo y máscara</h3><div class="calc">/' + r.prefijo + ' + ' + f.bits + ' = /' + f.prefijo + ' → máscara ' + f.mascara + '</div>' +
          '<h3>Paso 3. Salto</h3><div class="calc">Octeto interesante: el ' + f.nombreOcteto + '\nSalto = 256 − ' + (256 - f.salto) + ' = ' + f.salto + '\nLas subredes empiezan en: ' + inicios.join(', ') + (f.total > 8 ? ', …' : '') + '</div>' +
          '<h3>Paso 4. Tamaño y tabla</h3><div class="calc">Bits de host = 32 − ' + f.prefijo + ' = ' + f.bitsHost + '\nDirecciones = 2' + IP.sup(f.bitsHost) + ' = ' + f.tamano.toLocaleString('es-ES') + '\nHosts utilizables = ' + f.tamano.toLocaleString('es-ES') + ' − 2 = ' + f.hosts.toLocaleString('es-ES') + '</div>' +
          UI.tabla(['Subred', 'Red', 'Hosts utilizables', 'Broadcast'], filasT) +
          '<p class="suave">' + (f.total > n ? '* Subred libre, no utilizada. Sobran ' + (f.total - n) + '.' : 'Se usan todas las subredes.') + (f.total > ver ? ' Se muestran las ' + ver + ' primeras de ' + f.total + '.' : '') + '</p>';
      }
      c.querySelector('#f-calc').addEventListener('click', fijo);
      c.querySelectorAll('[data-fijo]').forEach(function (b) {
        b.addEventListener('click', function () { var v = b.dataset.fijo.split(','); c.querySelector('#f-red').value = v[0]; c.querySelector('#f-n').value = v[1]; fijo(); });
      });
      fijo();
    }
  });
})();
