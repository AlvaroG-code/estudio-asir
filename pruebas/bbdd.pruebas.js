/* Comprueba Bases de datos con SQLite (incluido en Node 22):
   - cada ejemplo de las lecciones devuelve exactamente las filas que se enseñan;
   - en cada pregunta del simulacro con consultas, la opción correcta da el resultado esperado
     y las incorrectas dan otro distinto (o tienen una razón escrita).
   Con «--generar» escribe js/bbdd/resultados.js con lo que devuelve cada opción, para la corrección. */
'use strict';
process.removeAllListeners('warning');
var fs = require('fs'), path = require('path');
var DatabaseSync = require('node:sqlite').DatabaseSync;
var D = require('../js/bbdd/datos.js');
var B = require('../js/bbdd/banco.js');
var n = 0, fallos = [];

function nueva() {
  var db = new DatabaseSync(':memory:');
  db.function('YEAR', { deterministic: true }, function (f) { return f == null ? null : +String(f).slice(0, 4); });
  db.exec('CREATE TABLE cliente (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, apellido1 TEXT NOT NULL, apellido2 TEXT, ciudad TEXT, categoria INTEGER);' +
    'CREATE TABLE comercial (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, apellido1 TEXT NOT NULL, apellido2 TEXT, comision REAL);' +
    'CREATE TABLE pedido (id INTEGER PRIMARY KEY, total REAL NOT NULL, fecha TEXT, id_cliente INTEGER NOT NULL REFERENCES cliente(id), id_comercial INTEGER NOT NULL REFERENCES comercial(id));');
  Object.keys(D.TABLAS).forEach(function (t) {
    var T = D.TABLAS[t], ins = db.prepare('INSERT INTO ' + t + ' VALUES (' + T.cols.map(function () { return '?'; }).join(',') + ')');
    T.filas.forEach(function (f) { ins.run.apply(ins, f); });
  });
  return db;
}
function limpia(v) { return typeof v === 'number' ? Math.round(v * 100) / 100 : v; }
function ejecuta(db, sql) {
  var partes = sql.split(';').map(function (s) { return s.trim(); }).filter(Boolean), filas = [];
  partes.forEach(function (s) {
    if (/^(SELECT|WITH)/i.test(s)) filas = db.prepare(s).all().map(function (o) { return Object.keys(o).map(function (k) { return limpia(o[k]); }); });
    else db.exec(s);
  });
  return filas;
}
function texto(filas) { return JSON.stringify(filas); }
/* Resumen corto de un resultado para enseñarlo en la corrección. */
function resumen(filas) {
  if (!filas.length) return 'ninguna fila';
  if (filas[0].length === 1) return filas.map(function (f) { return f[0] === null ? 'NULL' : f[0]; }).join(', ');
  return filas.map(function (f) { return '(' + f.map(function (x) { return x === null ? 'NULL' : x; }).join(', ') + ')'; }).join(' ');
}

// 1. Ejemplos de las lecciones
Object.keys(D.EJEMPLOS).forEach(function (id) {
  var e = D.EJEMPLOS[id], r;
  // «prueba»: consulta equivalente para lo que SQLite no tiene (ANY / ALL)
  try { r = ejecuta(nueva(), e.prueba || e.sql); } catch (err) { fallos.push('ejemplo ' + id + ': ' + err.message); return; }
  if (texto(r) !== texto(e.filas)) fallos.push('ejemplo ' + id + '\n  esperado ' + texto(e.filas) + '\n  sale     ' + texto(r));
  n++;
});

// 2. Banco de preguntas
var resultados = {}, ids = {};
if (B.PREGUNTAS.length < 50) fallos.push('el banco tiene menos de 50 preguntas: ' + B.PREGUNTAS.length);
B.PREGUNTAS.forEach(function (q) {
  if (ids[q.id]) fallos.push('id repetido ' + q.id); ids[q.id] = 1;
  if (q.ops.length !== 4 || q.ok < 0 || q.ok > 3) fallos.push(q.id + ': necesita 4 opciones y ok entre 0 y 3');
  n++;
  if (q.tipo === 'sql') {
    // Las opciones son consultas: se ejecutan todas
    var res = q.ops.map(function (s, i) {
      try { return ejecuta(nueva(), (q.antes || '') + s); } catch (err) { return { error: err.message }; }
    });
    var buena = res[q.ok];
    if (buena.error) { fallos.push(q.id + ': la correcta da error: ' + buena.error); return; }
    if (q.esperado && texto(buena) !== texto(q.esperado)) fallos.push(q.id + ': la correcta da ' + texto(buena) + ' y se esperaba ' + texto(q.esperado));
    res.forEach(function (r, i) {
      if (i === q.ok) return;
      var igual = !r.error && texto(r) === texto(buena);
      if (igual && !(q.mismas && q.mismas[i])) fallos.push(q.id + ': la opción ' + 'abcd'[i] + ' da lo mismo que la correcta y no explica por qué está mal');
      n++;
    });
    resultados[q.id] = res.map(function (r) { return r.error ? 'error de SQL' : resumen(r); });
  } else if (q.consulta) {
    // Una consulta y opciones con el resultado: la correcta tiene que ser lo que devuelve
    var r2;
    try { r2 = ejecuta(nueva(), q.consulta); } catch (err) { fallos.push(q.id + ': ' + err.message); return; }
    if (resumen(r2) !== q.ops[q.ok]) fallos.push(q.id + ': la consulta devuelve «' + resumen(r2) + '» y la opción correcta dice «' + q.ops[q.ok] + '»');
    q.ops.forEach(function (o, i) { if (i !== q.ok && o === q.ops[q.ok]) fallos.push(q.id + ': opción repetida'); });
  }
});

if (process.argv.indexOf('--generar') >= 0) {
  fs.writeFileSync(path.join(__dirname, '../js/bbdd/resultados.js'),
    '/* Generado por node pruebas/bbdd.pruebas.js --generar: lo que devuelve cada opción en la base ventas. */\n' +
    'window.BbddResultados = ' + JSON.stringify(resultados, null, 0).replace(/\],"/g, '],\n"') + ';\n');
  console.log('Escrito js/bbdd/resultados.js');
}

if (fallos.length) { console.log('FALLOS (' + fallos.length + '):\n- ' + fallos.join('\n- ')); process.exit(1); }
console.log('OK · ' + n + ' comprobaciones correctas (' + Object.keys(D.EJEMPLOS).length + ' ejemplos, ' + B.PREGUNTAS.length + ' preguntas)');
