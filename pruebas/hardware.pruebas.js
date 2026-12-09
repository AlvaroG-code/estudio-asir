/* Comprueba los cálculos de Fundamentos de hardware con los ejemplos resueltos del tema. */
'use strict';
var assert = require('assert');
var H = require('../js/hardware/algoritmos.js');
var n = 0;
function igual(a, b, txt) { assert.deepStrictEqual(a, b, txt); n++; }

// RLE (UT2, apartado 6.2 a)
igual(H.rle('AAAAABBBCCCCCC'), '5A3B6C', 'RLE del tema');
igual(H.rle('ABCD'), '1A1B1C1D', 'RLE que crece');

// Huffman con ABRACADABRA (UT2, apartado 6.2 b): mismos códigos y 23 bits
var h = H.huffman('ABRACADABRA');
var cod = {}; h.tabla.forEach(function (t) { cod[t.s] = t.cod; });
igual(cod, { A: '0', B: '110', R: '111', C: '100', D: '101' }, 'códigos de ABRACADABRA');
igual(h.total, 23, 'bits de ABRACADABRA');
igual(h.ascii, 88, 'ASCII de ABRACADABRA');
igual(h.ahorro, 74, 'ahorro de ABRACADABRA');

// Huffman con MISSISSIPPI (autoevaluación): 21 bits frente a 88
var m = H.huffman('MISSISSIPPI');
igual(m.total, 21, 'bits de MISSISSIPPI');
igual(m.ascii - m.total, 67, 'bits ahorrados en MISSISSIPPI');
// Ningún código es prefijo de otro
[h, m].forEach(function (r) {
  r.tabla.forEach(function (x) { r.tabla.forEach(function (y) { if (x !== y) { assert.ok(y.cod.indexOf(x.cod) !== 0, 'prefijo ' + x.cod); n++; } }); });
});

// Copias (autoevaluación): completa el domingo, de lunes a jueves; falla el viernes
var dias = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves'];
igual(H.restaurar('incremental', dias, 4), dias, 'incrementales');
igual(H.restaurar('diferencial', dias, 4), ['domingo', 'jueves'], 'diferenciales');

// Ahorro de compresión (apartado 6.4): 50 MB → 20 MB = 60 %
igual(H.ahorro(50, 20), 60, 'ahorro 50 → 20');
// 1 GB por USB 2.0 (480 Mbps) tarda unos 16,7 s teóricos
igual(Math.round(H.tiempo(1, 0.48) * 10) / 10, 16.7, 'tiempo USB 2.0');

console.log('OK · ' + n + ' comprobaciones correctas');
