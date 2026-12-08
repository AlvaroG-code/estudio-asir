/* Comprueba con un validador real (el de .NET, desde PowerShell) que:
   - cada XSD de js/marcas/datos.js es un esquema correcto,
   - cada XML de ejemplo es válido contra su XSD,
   - cada «fallo para provocar» del ejercicio tipo examen deja el XML no válido.
   Uso: node pruebas/marcas.pruebas.js   (necesita Windows con PowerShell) */
'use strict';
var fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
var D = require('../js/marcas/datos.js');

var dir = fs.mkdtempSync(path.join(os.tmpdir(), 'marcas-'));
var casos = [];
function caso(nombre, xsd, xml, valido) {
  var base = path.join(dir, 'c' + casos.length);
  fs.writeFileSync(base + '.xsd', xsd, 'utf8');
  fs.writeFileSync(base + '.xml', xml, 'utf8');
  casos.push({ nombre: nombre, base: base, valido: valido });
}

D.ejercicios.concat([D.rentacar]).forEach(function (e) { caso(e.id + ': XML de ejemplo', e.xsd, e.xml, true); });
D.rentacar.errores.forEach(function (f) {
  if (D.rentacar.xml.indexOf(f[1]) < 0) throw new Error('No encuentro el texto a cambiar: ' + f[0]);
  caso('fallo: ' + f[0], D.rentacar.xsd, D.rentacar.xml.replace(f[1], f[2]), false);
});

var ps = [
  'param($lista)',
  '$r = @()',
  'foreach ($b in (Get-Content $lista)) {',
  '  $err = New-Object System.Collections.ArrayList',
  '  try {',
  '    $s = New-Object System.Xml.XmlReaderSettings',
  '    $s.ValidationType = [System.Xml.ValidationType]::Schema',
  '    [void]$s.Schemas.Add($null, "$b.xsd")',
  '    $s.add_ValidationEventHandler({ param($o, $e) [void]$err.Add($e.Message) })',
  '    $x = [System.Xml.XmlReader]::Create("$b.xml", $s)',
  '    while ($x.Read()) { }',
  '    $x.Close()',
  '  } catch { [void]$err.Add("EXCEPCION: " + $_.Exception.Message) }',
  '  $r += ($err.Count.ToString() + "|" + ($err -join " // "))',
  '}',
  '$r'
].join('\n');
fs.writeFileSync(path.join(dir, 'validar.ps1'), ps, 'utf8');
fs.writeFileSync(path.join(dir, 'lista.txt'), casos.map(function (c) { return c.base; }).join('\n'), 'utf8');

var salida = cp.execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(dir, 'validar.ps1'), path.join(dir, 'lista.txt')], { encoding: 'utf8' });
var lineas = salida.split(/\r?\n/).filter(function (l) { return l.trim() !== ''; });
var fallos = 0;
casos.forEach(function (c, i) {
  var partes = (lineas[i] || '?|sin respuesta').split('|');
  var n = parseInt(partes[0], 10), esValido = n === 0;
  var bien = esValido === c.valido && partes.slice(1).join('|').indexOf('EXCEPCION') < 0;
  if (!bien) fallos++;
  console.log((bien ? 'ok   ' : 'MAL  ') + c.nombre + (esValido ? '' : '  →  ' + partes.slice(1).join('|').slice(0, 150)));
});
fs.rmSync(dir, { recursive: true, force: true });
if (fallos) { console.log('\n' + fallos + ' comprobaciones han fallado'); process.exit(1); }
console.log('\nOK · ' + casos.length + ' comprobaciones correctas');
