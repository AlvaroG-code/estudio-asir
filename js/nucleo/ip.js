/* Motor de cálculo IPv4: red, broadcast, subnetting fijo y VLSM.
   Funciones puras. Sirve en el navegador (window.IP) y en Node (require). */
(function (raiz) {
  'use strict';

  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  var NOMBRE_OCTETO = ['primer', 'segundo', 'tercer', 'cuarto'];

  function sup(n) { return String(n).split('').map(function (c) { return SUP[c]; }).join(''); }

  function ipANumero(t) {
    if (typeof t !== 'string') return null;
    var m = t.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (!m) return null;
    var n = 0;
    for (var i = 1; i <= 4; i++) {
      var o = +m[i];
      if (o > 255) return null;
      n = n * 256 + o;
    }
    return n;
  }

  function octetos(n) {
    return [Math.floor(n / 16777216) % 256, Math.floor(n / 65536) % 256, Math.floor(n / 256) % 256, n % 256];
  }

  function numeroAIp(n) { return octetos(n).join('.'); }

  function tamano(prefijo) { return Math.pow(2, 32 - prefijo); }

  function mascara(prefijo) { return numeroAIp(4294967296 - tamano(prefijo)); }

  /* Convierte una máscara decimal en prefijo. Devuelve null si no es válida. */
  function prefijoDeMascara(texto) {
    var n = ipANumero(texto);
    if (n === null) return null;
    for (var p = 0; p <= 32; p++) if (4294967296 - tamano(p) === n) return p;
    return null;
  }

  /* "192.168.1.10/26" -> {ip, n, prefijo} o null */
  function parseCidr(t) {
    if (typeof t !== 'string') return null;
    var m = t.trim().match(/^([\d.]+)\s*\/\s*(\d{1,2})$/);
    if (!m) return null;
    var n = ipANumero(m[1]), p = +m[2];
    if (n === null || p < 1 || p > 32) return null;
    return { ip: numeroAIp(n), n: n, prefijo: p };
  }

  /* Octeto "interesante" (el primero de la máscara que no vale 255) y salto en ese octeto. */
  function octetoYSalto(prefijo) {
    var o = Math.max(1, Math.ceil(prefijo / 8));
    return { octeto: o, salto: Math.pow(2, o * 8 - prefijo), nombre: NOMBRE_OCTETO[o - 1] };
  }

  function datosSubred(n, prefijo) {
    var t = tamano(prefijo);
    var red = Math.floor(n / t) * t, bc = red + t - 1;
    var os = octetoYSalto(prefijo);
    return {
      prefijo: prefijo, mascara: mascara(prefijo), bitsHost: 32 - prefijo, tamano: t, hosts: Math.max(0, t - 2),
      salto: os.salto, octeto: os.octeto,
      nRed: red, nBroadcast: bc,
      red: numeroAIp(red), broadcast: numeroAIp(bc), primero: numeroAIp(red + 1), ultimo: numeroAIp(bc - 1)
    };
  }

  /* Menor bloque en el que caben "hosts" direcciones utilizables: 2^n - 2 >= hosts. */
  function prefijoParaHosts(hosts) {
    var n = 2;
    while (Math.pow(2, n) - 2 < hosts) n++;
    return { bits: n, prefijo: 32 - n, tamano: Math.pow(2, n), hosts: Math.pow(2, n) - 2 };
  }

  /* Subnetting de tamaño fijo: al menos "cuantas" subredes iguales. */
  function subnettingFijo(n, prefijo, cuantas) {
    var bits = 0;
    while (Math.pow(2, bits) < cuantas) bits++;
    var nuevo = prefijo + bits;
    if (nuevo > 30) return { error: 'No caben tantas subredes: el prefijo pasaría de /30.' };
    var base = datosSubred(n, prefijo).nRed, t = tamano(nuevo), os = octetoYSalto(nuevo);
    return {
      bits: bits, prefijo: nuevo, mascara: mascara(nuevo), salto: os.salto, octeto: os.octeto, nombreOcteto: os.nombre,
      total: Math.pow(2, bits), tamano: t, hosts: t - 2, bitsHost: 32 - nuevo,
      subred: function (i) { return datosSubred(base + (i - 1) * t, nuevo); } // i empieza en 1
    };
  }

  /* VLSM. lista: [{nombre, hosts}]. Ordena de mayor a menor y asigna desde la primera dirección libre. */
  function vlsm(n, prefijo, lista) {
    var base = datosSubred(n, prefijo), fin = base.nRed + base.tamano, cursor = base.nRed;
    var orden = lista.map(function (x, i) { return { nombre: x.nombre, hosts: x.hosts, indice: i }; });
    orden.sort(function (a, b) { return b.hosts - a.hosts || a.indice - b.indice; });
    var todoCabe = true;
    var subredes = orden.map(function (x) {
      var b = prefijoParaHosts(x.hosts);
      var inicio = Math.ceil(cursor / b.tamano) * b.tamano;
      var d = datosSubred(inicio, b.prefijo);
      d.nombre = x.nombre; d.necesarios = x.hosts; d.indice = x.indice;
      d.cabe = d.nBroadcast < fin;
      if (!d.cabe) todoCabe = false;
      d.siguiente = numeroAIp(inicio + b.tamano);
      d.pasos = explicarBloque(x.hosts, d);
      cursor = inicio + b.tamano;
      return d;
    });
    return {
      base: base, subredes: subredes, cabe: todoCabe, usadas: cursor - base.nRed, total: base.tamano,
      libre: cursor < fin ? { desde: numeroAIp(cursor), hasta: numeroAIp(fin - 1), total: fin - cursor } : null
    };
  }

  /* Líneas de cálculo de una subred VLSM, con el mismo formato que los ejercicios resueltos. */
  function explicarBloque(hosts, d) {
    var n = d.bitsHost, l = [];
    if (n > 2) l.push({ txt: '2' + sup(n - 1) + ' − 2 = ' + (Math.pow(2, n - 1) - 2) + ' → insuficiente', tipo: 'no' });
    l.push({ txt: '2' + sup(n) + ' − 2 = ' + d.hosts + ' → suficiente', tipo: 'si' });
    l.push({ txt: 'Bits de host = ' + n + ' → prefijo 32 − ' + n + ' = /' + d.prefijo + ' (' + d.mascara + ')' });
    l.push({ txt: 'Bloque = 2' + sup(n) + ' = ' + d.tamano + ' direcciones' });
    l.push({ txt: 'Red: ' + d.red + ' · Hosts: ' + d.primero + ' – ' + d.ultimo + ' · Broadcast: ' + d.broadcast });
    var extra = d.tamano >= 256 ? ' (' + d.tamano + ' ÷ 256 = ' + (d.tamano / 256) + ' → sumamos ' + (d.tamano / 256) + ' al tercer octeto)' : '';
    l.push({ txt: 'Siguiente dirección libre: ' + d.red + ' + ' + d.tamano + ' = ' + d.siguiente + extra });
    return l;
  }

  /* Explicación en frases de cómo sacar red, broadcast y hosts de una IP con su prefijo. */
  function explicarSubred(n, prefijo) {
    var d = datosSubred(n, prefijo), os = octetoYSalto(prefijo), oct = octetos(n), pasos = [];
    pasos.push({ t: 'La máscara', d: '/' + prefijo + ' es ' + d.mascara + ' (' + prefijo + ' bits a 1).' });
    if (prefijo % 8 === 0) {
      pasos.push({ t: 'El corte', d: 'La máscara acaba justo al final del ' + os.nombre + ' octeto. Lo de la izquierda es red y lo de la derecha es host.' });
      pasos.push({ t: 'La red', d: 'Copiamos la parte de red y ponemos lo demás a 0: ' + d.red + '.' });
      pasos.push({ t: 'El broadcast', d: 'Lo mismo, pero poniendo lo demás a 255: ' + d.broadcast + '.' });
    } else {
      var m = 256 - os.salto, v = oct[os.octeto - 1], ini = Math.floor(v / os.salto) * os.salto;
      var cuantos = 256 / os.salto, lista;
      if (cuantos <= 8) {
        lista = [];
        for (var i = 0; i < cuantos; i++) lista.push(i * os.salto);
        lista = lista.join(', ');
      } else {
        lista = (ini - os.salto >= 0 ? '…, ' + (ini - os.salto) + ', ' : '') + ini + (ini + os.salto < 256 ? ', ' + (ini + os.salto) + ', …' : '');
      }
      pasos.push({ t: 'El número mágico', d: 'Miramos el ' + os.nombre + ' octeto de la máscara, que vale ' + m + '. Salto = 256 − ' + m + ' = ' + os.salto + '.' });
      pasos.push({ t: 'Los bloques', d: 'Las redes empiezan de ' + os.salto + ' en ' + os.salto + ' en ese octeto: ' + lista + '.' });
      pasos.push({ t: '¿En cuál cae la IP?', d: 'En la IP ese octeto vale ' + v + '. El inicio de bloque igual o justo por debajo es ' + ini + '.' });
      pasos.push({ t: 'La red', d: 'Ponemos ' + ini + ' en ese octeto' + (os.octeto < 4 ? ' y 0 en lo que queda a la derecha' : '') + ': ' + d.red + '.' });
      pasos.push({ t: 'El broadcast', d: 'La siguiente red empieza en ' + numeroAIp(d.nBroadcast + 1) + '. El broadcast es la dirección de justo antes: ' + d.broadcast + '.' });
    }
    pasos.push({
      t: 'Los hosts',
      d: 'Primer host = red + 1 = ' + d.primero + '. Último host = broadcast − 1 = ' + d.ultimo + '. Caben 2' + sup(d.bitsHost) + ' − 2 = ' + d.hosts + ' equipos.'
    });
    return pasos;
  }

  var IP = {
    sup: sup, ipANumero: ipANumero, numeroAIp: numeroAIp, octetos: octetos, tamano: tamano, mascara: mascara,
    prefijoDeMascara: prefijoDeMascara, parseCidr: parseCidr, octetoYSalto: octetoYSalto, datosSubred: datosSubred,
    prefijoParaHosts: prefijoParaHosts, subnettingFijo: subnettingFijo, vlsm: vlsm, explicarSubred: explicarSubred
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = IP;
  else raiz.IP = IP;
})(typeof window !== 'undefined' ? window : this);
