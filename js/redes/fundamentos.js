/* Lección: lo básico (IP, binario, máscara, red y broadcast). */
(function () {
  'use strict';

  App.pagina('redes/fundamentos', {
    titulo: 'Lo básico: IP y máscara',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">Calcular · 1 de 3</div><h1>Lo básico: IP y máscara</h1>' +
        '<p class="entrada">Antes de dividir redes hay que tener claras cuatro ideas. Son cortas y cada una tiene algo para tocar.</p>' +

        '<h2>1. Una IP son 4 números de 0 a 255</h2>' +
        '<p>Ejemplo: <code>192.168.1.25</code>. Cada número se llama octeto porque por dentro son 8 bits (8 interruptores). Cada interruptor vale el doble que el de su derecha:</p>' +
        '<div class="tarjeta"><div class="bits" id="w-bits"></div>' +
        '<div class="campos"><div><small>Binario</small><div class="grande mono" id="w-bin"></div></div>' +
        '<div><small>Decimal</small><div class="grande" id="w-dec"></div></div>' +
        '<label class="campo">Prueba con un número<input type="number" id="w-num" min="0" max="255" style="width:7rem"></label></div>' +
        '<p class="suave" id="w-suma"></p></div>' +
        UI.aviso('tip', 'Solo hay que saberse esto', '<p>128, 64, 32, 16, 8, 4, 2, 1. Todos encendidos suman 255. Con eso sale todo lo demás.</p>') +

        '<h2>2. La máscara parte la IP en dos</h2>' +
        '<p>Piensa en una dirección postal. Una parte es la calle (la red) y otra es el número de la casa (el host). La máscara dice dónde está el corte.</p>' +
        '<ul><li>Bits a 1 de la máscara: parte de red.</li><li>Bits a 0: parte de host.</li><li><code>/26</code> significa «26 bits a 1». Es la misma máscara escrita en corto (notación CIDR).</li></ul>' +
        '<div class="tarjeta"><label class="campo">Mueve el corte: <b id="w-pref"></b><input type="range" id="w-rango" min="8" max="30" value="26"></label>' +
        '<div class="mascara-bits" id="w-mbits"></div>' +
        '<div class="leyenda"><span><i style="background:var(--c1)"></i>Red</span><span><i style="background:var(--c3)"></i>Host</span></div>' +
        '<div id="w-mdatos"></div></div>' +
        UI.aviso('ojo', 'Cuantos más bits de red, menos hosts', '<p>Cada bit que le damos a la red parte el bloque por la mitad: el doble de subredes, la mitad de direcciones en cada una.</p>') +

        '<h2>3. Red, hosts y broadcast</h2>' +
        '<p>Dentro de cada red hay dos direcciones que no se pueden poner a ningún equipo:</p>' +
        '<ul><li>La primera es la dirección de red. Es el nombre de la calle.</li><li>La última es el broadcast. Sirve para hablar a todos a la vez.</li><li>Las de en medio son los hosts utilizables. Por eso siempre es 2ⁿ − 2.</li></ul>' +
        '<div class="tarjeta"><b>192.168.1.0/28 · 16 direcciones</b><div class="calle" id="w-calle"></div>' +
        '<div class="leyenda"><span><i style="background:var(--c1)"></i>Red (.0)</span><span><i style="background:var(--ok)"></i>Hosts (.1 a .14)</span><span><i style="background:var(--c5)"></i>Broadcast (.15)</span></div>' +
        '<p class="suave">16 direcciones − 2 = 14 equipos. La siguiente red empieza en .16.</p></div>' +

        '<h2>4. ¿Están en la misma red?</h2>' +
        '<p>Dos equipos se hablan directamente solo si su dirección de red es la misma. Si no, necesitan un router. Estar en el mismo switch no basta.</p>' +
        '<div class="tarjeta"><div class="campos">' +
        '<label class="campo">PC1<input type="text" class="mono" id="w-a" value="192.168.50.62"></label>' +
        '<label class="campo">PC2<input type="text" class="mono" id="w-b" value="192.168.50.65"></label>' +
        '<label class="campo">Prefijo<select id="w-p"></select></label></div>' +
        '<div class="botones"><button type="button" class="btn sec mini" data-caso="192.168.10.10,192.168.20.10,24">Caso A del tema</button>' +
        '<button type="button" class="btn sec mini" data-caso="192.168.1.10,192.168.2.10,16">Caso C del tema</button>' +
        '<button type="button" class="btn sec mini" data-caso="192.168.50.62,192.168.50.65,27">Pregunta 4 del test</button></div>' +
        '<div id="w-misma"></div></div>' +
        UI.aviso('tip', 'Así decide un PC', '<p>Calcula su red y la del destino. Si coinciden, envía directo. Si no coinciden, se lo manda a su puerta de enlace (el router).</p>') +

        '<h2>5. Tres fichas rápidas</h2>' +
        '<div class="rejilla">' +
        '<div class="tarjeta"><h3>Puerta de enlace</h3><p>Es la IP del router dentro de tu red. Normalmente se usa la primera dirección utilizable. Sin ella, el PC solo habla con su propia red.</p></div>' +
        '<div class="tarjeta"><h3>Direcciones privadas</h3><p>No circulan por Internet. Son tres rangos:</p><ul><li><code>10.0.0.0/8</code></li><li><code>172.16.0.0/12</code></li><li><code>192.168.0.0/16</code></li></ul></div>' +
        '<div class="tarjeta"><h3>IP y MAC</h3><p>La MAC identifica la tarjeta de red (física, no cambia). La IP identifica al equipo dentro de una red (lógica, se configura).</p></div>' +
        '</div>' +
        '<h3>Clases (se mira el primer octeto)</h3>' +
        UI.tabla(['Clase', 'Primer octeto', 'Máscara por defecto', 'Uso'], [
          ['A', '1 – 126', '/8', 'Redes muy grandes'], ['B', '128 – 191', '/16', 'Redes medianas'], ['C', '192 – 223', '/24', 'Redes pequeñas'],
          ['D', '224 – 239', '—', 'Multicast'], ['E', '240 – 255', '—', 'Reservado']
        ]);

      // 1. Interruptores
      var bits = [1, 1, 0, 0, 0, 0, 0, 0], pesos = [128, 64, 32, 16, 8, 4, 2, 1];
      var cajaBits = c.querySelector('#w-bits');
      function pintarBits() {
        cajaBits.innerHTML = bits.map(function (b, i) {
          return '<button type="button" class="bit' + (b ? ' on' : '') + '" data-i="' + i + '" aria-pressed="' + !!b + '"><b>' + b + '</b><small>' + pesos[i] + '</small></button>';
        }).join('');
        var dec = bits.reduce(function (s, b, i) { return s + b * pesos[i]; }, 0);
        var suma = pesos.filter(function (p, i) { return bits[i]; });
        c.querySelector('#w-bin').textContent = bits.join('');
        c.querySelector('#w-dec').textContent = dec;
        c.querySelector('#w-suma').textContent = suma.length ? suma.join(' + ') + ' = ' + dec : 'Todo apagado = 0';
      }
      cajaBits.addEventListener('click', function (e) {
        var b = e.target.closest('.bit'); if (!b) return;
        bits[+b.dataset.i] ^= 1; pintarBits();
      });
      c.querySelector('#w-num').addEventListener('input', function () {
        var v = Math.max(0, Math.min(255, parseInt(this.value, 10) || 0));
        bits = pesos.map(function (p) { var on = v >= p ? 1 : 0; if (on) v -= p; return on; });
        pintarBits();
      });
      pintarBits();

      // 2. Corte de la máscara
      var rango = c.querySelector('#w-rango');
      function pintarMascara() {
        var p = +rango.value, d = IP.datosSubred(0, p), os = IP.octetoYSalto(p), html = '';
        for (var o = 0; o < 4; o++) {
          html += '<span class="oct">';
          for (var b = 0; b < 8; b++) { var red = o * 8 + b < p; html += '<i class="' + (red ? 'r' : 'h') + '">' + (red ? 1 : 0) + '</i>'; }
          html += '</span>';
        }
        c.querySelector('#w-pref').textContent = '/' + p;
        c.querySelector('#w-mbits').innerHTML = html;
        c.querySelector('#w-mdatos').innerHTML = UI.datos([
          ['Máscara', d.mascara], ['Bits de host', '32 − ' + p + ' = ' + d.bitsHost],
          ['Direcciones', '2' + IP.sup(d.bitsHost) + ' = ' + d.tamano.toLocaleString('es-ES')],
          ['Hosts utilizables', d.hosts.toLocaleString('es-ES')],
          ['Salto', os.salto + ' (en el ' + os.nombre + ' octeto)']
        ]);
      }
      rango.addEventListener('input', pintarMascara);
      pintarMascara();

      // 3. La calle
      var calle = '';
      for (var i = 0; i < 16; i++) calle += '<span class="' + (i === 0 ? 'red' : i === 15 ? 'bc' : '') + '">.' + i + '</span>';
      c.querySelector('#w-calle').innerHTML = calle;

      // 4. ¿Misma red?
      var sel = c.querySelector('#w-p'), ops = '';
      for (var p = 8; p <= 30; p++) ops += '<option value="' + p + '"' + (p === 27 ? ' selected' : '') + '>/' + p + ' · ' + IP.mascara(p) + '</option>';
      sel.innerHTML = ops;
      function pintarMisma() {
        var a = IP.ipANumero(c.querySelector('#w-a').value), b = IP.ipANumero(c.querySelector('#w-b').value), pf = +sel.value;
        var caja = c.querySelector('#w-misma');
        if (a === null || b === null) { caja.innerHTML = UI.aviso('ojo', 'Revisa las IP', '<p>Escribe dos direcciones válidas, por ejemplo 192.168.1.10.</p>'); return; }
        var da = IP.datosSubred(a, pf), db = IP.datosSubred(b, pf), misma = da.red === db.red;
        var extra = '';
        if (a === b) extra = '<p>Ojo: las dos IP son iguales. Dos equipos no pueden tener la misma dirección.</p>';
        else if ([da.nRed, da.nBroadcast].indexOf(a) >= 0 || [db.nRed, db.nBroadcast].indexOf(b) >= 0) extra = '<p>Ojo: una de las IP es la dirección de red o el broadcast, y esas no se pueden poner a un equipo.</p>';
        caja.innerHTML = UI.datos([
          ['Red de PC1', da.red + '/' + pf], ['Red de PC2', db.red + '/' + pf], ['Rango de PC1', da.primero + ' – ' + da.ultimo]
        ]) + UI.aviso(misma ? 'ok' : 'mal', misma ? 'Misma red: se comunican directamente' : 'Redes distintas: necesitan un router',
          '<p>' + (misma ? 'Las dos direcciones caen en el mismo bloque.' : 'Cada una cae en un bloque distinto, aunque se parezcan mucho.') +
          ' Con /' + pf + ' los bloques van de ' + da.salto + ' en ' + da.salto + ' en el ' + IP.octetoYSalto(pf).nombre + ' octeto.</p>' + extra);
      }
      ['#w-a', '#w-b', '#w-p'].forEach(function (s) { c.querySelector(s).addEventListener('input', pintarMisma); });
      c.querySelectorAll('[data-caso]').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.dataset.caso.split(',');
          c.querySelector('#w-a').value = v[0]; c.querySelector('#w-b').value = v[1]; sel.value = v[2]; pintarMisma();
        });
      });
      pintarMisma();
    }
  });
})();
