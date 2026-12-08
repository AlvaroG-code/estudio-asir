/* Comprueba el motor de cálculo con los ejercicios resueltos del material.
   Uso: node pruebas/ip.pruebas.js */
'use strict';
var assert = require('assert');
var IP = require('../js/nucleo/ip.js');

var hechas = 0;
function igual(a, b, msg) { assert.strictEqual(a, b, msg); hechas++; }
function n(ip) { return IP.ipANumero(ip); }

function comprobarVlsm(red, prefijo, lista, esperado, libre) {
  var r = IP.vlsm(n(red), prefijo, lista);
  esperado.forEach(function (e) {
    var s = r.subredes.filter(function (x) { return x.nombre === e[0]; })[0];
    igual('/' + s.prefijo, e[1], red + ' ' + e[0] + ' prefijo');
    igual(s.red, e[2], red + ' ' + e[0] + ' red');
    igual(s.primero, e[3], red + ' ' + e[0] + ' primero');
    igual(s.ultimo, e[4], red + ' ' + e[0] + ' último');
    igual(s.broadcast, e[5], red + ' ' + e[0] + ' broadcast');
  });
  igual(r.cabe, true, red + ' cabe');
  if (libre) igual(r.libre.desde + ' – ' + r.libre.hasta, libre, red + ' libre');
  return r;
}

// Básico
igual(IP.mascara(26), '255.255.255.192');
igual(IP.mascara(23), '255.255.254.0');
igual(IP.mascara(19), '255.255.224.0');
igual(IP.prefijoDeMascara('255.255.255.224'), 27);
igual(IP.prefijoDeMascara('255.255.255.254'), 31);
igual(IP.prefijoDeMascara('255.0.255.0'), null);
igual(IP.ipANumero('300.1.1.1'), null);
igual(IP.octetoYSalto(26).salto, 64);
igual(IP.octetoYSalto(23).salto, 2);
igual(IP.octetoYSalto(23).octeto, 3);
igual(IP.octetoYSalto(24).salto, 1);
igual(IP.prefijoParaHosts(30).prefijo, 27);
igual(IP.prefijoParaHosts(31).prefijo, 26);
igual(IP.prefijoParaHosts(2).prefijo, 30);
igual(IP.prefijoParaHosts(301).prefijo, 23);

// VLSM · Ejemplo 1
comprobarVlsm('192.168.1.0', 24, [
  { nombre: 'TI', hosts: 6 }, { nombre: 'Administración', hosts: 50 }, { nombre: 'RRHH', hosts: 12 }, { nombre: 'Finanzas', hosts: 25 }
], [
  ['Administración', '/26', '192.168.1.0', '192.168.1.1', '192.168.1.62', '192.168.1.63'],
  ['Finanzas', '/27', '192.168.1.64', '192.168.1.65', '192.168.1.94', '192.168.1.95'],
  ['RRHH', '/28', '192.168.1.96', '192.168.1.97', '192.168.1.110', '192.168.1.111'],
  ['TI', '/29', '192.168.1.112', '192.168.1.113', '192.168.1.118', '192.168.1.119']
], '192.168.1.120 – 192.168.1.255');

// VLSM · Ejemplo 2
var e2 = comprobarVlsm('172.16.0.0', 22, [
  { nombre: 'Producción', hosts: 300 }, { nombre: 'Oficinas', hosts: 120 }, { nombre: 'Almacén', hosts: 60 },
  { nombre: 'R1-R2', hosts: 2 }, { nombre: 'R1-R3', hosts: 2 }
], [
  ['Producción', '/23', '172.16.0.0', '172.16.0.1', '172.16.1.254', '172.16.1.255'],
  ['Oficinas', '/25', '172.16.2.0', '172.16.2.1', '172.16.2.126', '172.16.2.127'],
  ['Almacén', '/26', '172.16.2.128', '172.16.2.129', '172.16.2.190', '172.16.2.191'],
  ['R1-R2', '/30', '172.16.2.192', '172.16.2.193', '172.16.2.194', '172.16.2.195'],
  ['R1-R3', '/30', '172.16.2.196', '172.16.2.197', '172.16.2.198', '172.16.2.199']
], '172.16.2.200 – 172.16.3.255');
igual(e2.usadas, 712);
igual(e2.libre.total, 312);

// VLSM · Ejercicio A
comprobarVlsm('192.168.20.0', 24, [
  { nombre: 'Ventas', hosts: 100 }, { nombre: 'Marketing', hosts: 50 }, { nombre: 'Soporte', hosts: 20 },
  { nombre: 'Dirección', hosts: 10 }, { nombre: 'Enlace', hosts: 2 }
], [
  ['Ventas', '/25', '192.168.20.0', '192.168.20.1', '192.168.20.126', '192.168.20.127'],
  ['Marketing', '/26', '192.168.20.128', '192.168.20.129', '192.168.20.190', '192.168.20.191'],
  ['Soporte', '/27', '192.168.20.192', '192.168.20.193', '192.168.20.222', '192.168.20.223'],
  ['Dirección', '/28', '192.168.20.224', '192.168.20.225', '192.168.20.238', '192.168.20.239'],
  ['Enlace', '/30', '192.168.20.240', '192.168.20.241', '192.168.20.242', '192.168.20.243']
], '192.168.20.244 – 192.168.20.255');

// VLSM · Ejercicio B
comprobarVlsm('10.10.0.0', 23, [
  { nombre: 'Aulas', hosts: 200 }, { nombre: 'Profesorado', hosts: 100 }, { nombre: 'Secretaría', hosts: 30 },
  { nombre: 'Enlace 1', hosts: 2 }, { nombre: 'Enlace 2', hosts: 2 }
], [
  ['Aulas', '/24', '10.10.0.0', '10.10.0.1', '10.10.0.254', '10.10.0.255'],
  ['Profesorado', '/25', '10.10.1.0', '10.10.1.1', '10.10.1.126', '10.10.1.127'],
  ['Secretaría', '/27', '10.10.1.128', '10.10.1.129', '10.10.1.158', '10.10.1.159'],
  ['Enlace 1', '/30', '10.10.1.160', '10.10.1.161', '10.10.1.162', '10.10.1.163'],
  ['Enlace 2', '/30', '10.10.1.164', '10.10.1.165', '10.10.1.166', '10.10.1.167']
], '10.10.1.168 – 10.10.1.255');

// VLSM · Red de la guía (equipos + 1 por el router)
comprobarVlsm('10.37.12.0', 22, [
  { nombre: 'Ventas', hosts: 301 }, { nombre: 'Administración', hosts: 31 }, { nombre: 'Soporte', hosts: 20 },
  { nombre: 'R1-R2', hosts: 2 }, { nombre: 'R2-R3', hosts: 2 }
], [
  ['Ventas', '/23', '10.37.12.0', '10.37.12.1', '10.37.13.254', '10.37.13.255'],
  ['Administración', '/26', '10.37.14.0', '10.37.14.1', '10.37.14.62', '10.37.14.63'],
  ['Soporte', '/27', '10.37.14.64', '10.37.14.65', '10.37.14.94', '10.37.14.95'],
  ['R1-R2', '/30', '10.37.14.96', '10.37.14.97', '10.37.14.98', '10.37.14.99'],
  ['R2-R3', '/30', '10.37.14.100', '10.37.14.101', '10.37.14.102', '10.37.14.103']
], '10.37.14.104 – 10.37.15.255');

// Prácticas de repaso
comprobarVlsm('192.168.50.0', 24, [
  { nombre: 'Ventas', hosts: 50 }, { nombre: 'Técnica', hosts: 25 }, { nombre: 'Servidores', hosts: 10 },
  { nombre: 'R1-R2', hosts: 2 }, { nombre: 'R1-R3', hosts: 2 }
], [
  ['Ventas', '/26', '192.168.50.0', '192.168.50.1', '192.168.50.62', '192.168.50.63'],
  ['Técnica', '/27', '192.168.50.64', '192.168.50.65', '192.168.50.94', '192.168.50.95'],
  ['Servidores', '/28', '192.168.50.96', '192.168.50.97', '192.168.50.110', '192.168.50.111'],
  ['R1-R2', '/30', '192.168.50.112', '192.168.50.113', '192.168.50.114', '192.168.50.115'],
  ['R1-R3', '/30', '192.168.50.116', '192.168.50.117', '192.168.50.118', '192.168.50.119']
], '192.168.50.120 – 192.168.50.255');
comprobarVlsm('200.0.30.0', 24, [
  { nombre: 'Oficina', hosts: 50 }, { nombre: 'Troncal', hosts: 20 }, { nombre: 'Servidores', hosts: 10 }
], [
  ['Oficina', '/26', '200.0.30.0', '200.0.30.1', '200.0.30.62', '200.0.30.63'],
  ['Troncal', '/27', '200.0.30.64', '200.0.30.65', '200.0.30.94', '200.0.30.95'],
  ['Servidores', '/28', '200.0.30.96', '200.0.30.97', '200.0.30.110', '200.0.30.111']
], '200.0.30.112 – 200.0.30.255');

// Subnetting fijo · ejemplos y ejercicios
var f1 = IP.subnettingFijo(n('192.168.0.0'), 24, 3);
igual(f1.prefijo, 26); igual(f1.salto, 64); igual(f1.hosts, 62); igual(f1.total, 4);
igual(f1.subred(3).red, '192.168.0.128'); igual(f1.subred(3).broadcast, '192.168.0.191');
var f2 = IP.subnettingFijo(n('172.16.0.0'), 16, 5);
igual(f2.prefijo, 19); igual(f2.mascara, '255.255.224.0'); igual(f2.salto, 32); igual(f2.octeto, 3); igual(f2.hosts, 8190);
igual(f2.subred(1).broadcast, '172.16.31.255'); igual(f2.subred(5).red, '172.16.128.0'); igual(f2.subred(8).ultimo, '172.16.255.254');
var fa = IP.subnettingFijo(n('192.168.50.0'), 24, 6);
igual(fa.prefijo, 27); igual(fa.salto, 32); igual(fa.hosts, 30);
igual(fa.subred(6).red, '192.168.50.160'); igual(fa.subred(6).broadcast, '192.168.50.191'); igual(fa.subred(8).red, '192.168.50.224');
var fb = IP.subnettingFijo(n('172.20.0.0'), 16, 10);
igual(fb.prefijo, 20); igual(fb.mascara, '255.255.240.0'); igual(fb.salto, 16); igual(fb.hosts, 4094);
igual(fb.subred(10).red, '172.20.144.0'); igual(fb.subred(10).broadcast, '172.20.159.255'); igual(fb.subred(16).red, '172.20.240.0');

// Test de subnetting (respuestas B, D, B, A, C, D, B, A, A, C)
var q1 = IP.datosSubred(n('192.168.36.146'), 26);
igual(q1.red, '192.168.36.128'); igual(q1.broadcast, '192.168.36.191');                       // 1 B
igual(IP.prefijoParaHosts(63).prefijo, 25);                                                    // 2 D
igual(IP.subnettingFijo(n('172.18.0.0'), 16, 8).subred(5).red, '172.18.128.0');                // 3 B
assert.notStrictEqual(IP.datosSubred(n('192.168.50.62'), 27).red, IP.datosSubred(n('192.168.50.65'), 27).red); hechas++; // 4 A
igual(IP.vlsm(n('192.168.80.0'), 24, [{ nombre: 'a', hosts: 100 }, { nombre: 'b', hosts: 50 }, { nombre: 'c', hosts: 20 }]).subredes[2].red, '192.168.80.192'); // 5 C
igual(IP.datosSubred(n('10.20.48.0'), 20).ultimo, '10.20.63.254');                             // 6 D
igual(IP.subnettingFijo(n('192.168.100.0'), 24, 10).prefijo, 28);                              // 7 B
var q8 = IP.vlsm(n('172.16.20.0'), 24, [{ nombre: 'a', hosts: 100 }, { nombre: 'b', hosts: 60 }, { nombre: 'c', hosts: 30 }, { nombre: 'd', hosts: 12 }]);
igual(q8.cabe, true); igual(q8.libre.total, 16);                                               // 8 A
var q9 = IP.datosSubred(n('192.168.10.96'), 28);
igual(q9.primero + ' – ' + q9.ultimo, '192.168.10.97 – 192.168.10.110');                       // 9 A
igual(IP.vlsm(n('10.10.4.0'), 24, [{ nombre: 'a', hosts: 60 }, { nombre: 'b', hosts: 25 }, { nombre: 'e1', hosts: 2 }, { nombre: 'e2', hosts: 2 }]).subredes[3].red, '10.10.4.100'); // 10 C

// Explicaciones: que no fallen y tengan contenido
igual(IP.explicarSubred(n('192.168.36.146'), 26).length > 4, true);
igual(IP.explicarSubred(n('172.16.25.30'), 16).length > 3, true);
igual(IP.explicarSubred(n('10.37.13.7'), 23).length > 4, true);

console.log('OK · ' + hechas + ' comprobaciones correctas');
