/* Fundamentos de hardware: cálculos que se hacen en el tema (Huffman, RLE, copias de seguridad).
   Se comprueban con node pruebas/hardware.pruebas.js */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else raiz.HwAlgo = fabrica();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* RLE: AAAAABBB → 5A3B */
  function rle(texto) {
    var out = '', i = 0;
    while (i < texto.length) {
      var j = i;
      while (j < texto.length && texto[j] === texto[i]) j++;
      out += (j - i) + texto[i];
      i = j;
    }
    return out;
  }

  /* Huffman. Para desempatar: primero la frecuencia menor; si empatan, las hojas antes que los
     nodos y, entre hojas, la que aparece antes en la palabra. El primero que se coge va a la izquierda (0). */
  function huffman(texto) {
    var frec = {}, orden = [];
    texto.split('').forEach(function (c) { if (!frec[c]) { frec[c] = 0; orden.push(c); } frec[c]++; });
    var vivos = orden.map(function (c, i) { return { s: c, f: frec[c], hoja: true, n: i }; });
    var pasos = [], creados = orden.length;
    function menor(a, b) { return a.f - b.f || (a.hoja === b.hoja ? a.n - b.n : (a.hoja ? -1 : 1)); }
    if (vivos.length === 1) vivos = [{ f: vivos[0].f, hoja: false, n: 1, iz: vivos[0], de: null, s: vivos[0].s }];
    while (vivos.length > 1) {
      vivos.sort(menor);
      var a = vivos.shift(), b = vivos.shift();
      var nodo = { f: a.f + b.f, hoja: false, n: creados++, iz: a, de: b, s: (a.s || '') + (b.s || '') };
      pasos.push({ a: a.s, fa: a.f, b: b.s, fb: b.f, suma: nodo.f });
      vivos.push(nodo);
    }
    var raizArbol = vivos[0], codigos = {};
    (function bajar(n, cod) {
      if (!n) return;
      if (n.hoja) { codigos[n.s] = cod || '0'; return; }
      bajar(n.iz, cod + '0'); bajar(n.de, cod + '1');
    })(raizArbol, '');
    var tabla = orden.slice().sort(function (x, y) { return frec[y] - frec[x] || orden.indexOf(x) - orden.indexOf(y); }).map(function (c) {
      return { s: c, f: frec[c], cod: codigos[c], bits: frec[c] * codigos[c].length };
    });
    var total = tabla.reduce(function (s, t) { return s + t.bits; }, 0);
    return { tabla: tabla, pasos: pasos, total: total, ascii: texto.length * 8, arbol: raizArbol,
      ahorro: Math.round((1 - total / (texto.length * 8)) * 100) };
  }

  /* Copias de seguridad: qué copias hacen falta para restaurar.
     dias: lista de nombres; la primera copia es completa y el resto del tipo indicado. */
  function restaurar(tipo, dias, ultima) {
    var hasta = dias.slice(0, ultima + 1);
    if (tipo === 'completa') return [hasta[hasta.length - 1]];
    if (tipo === 'incremental') return hasta;
    return hasta.length === 1 ? hasta : [hasta[0], hasta[hasta.length - 1]];
  }

  /* Ahorro de compresión en %. */
  function ahorro(original, comprimido) { return Math.round((1 - comprimido / original) * 1000) / 10; }

  /* Tiempo teórico en segundos para pasar un archivo (GB) a una velocidad (Gbps). */
  function tiempo(gb, gbps) { return gb * 8 / gbps; }

  return { rle: rle, huffman: huffman, restaurar: restaurar, ahorro: ahorro, tiempo: tiempo };
});
