/* Bases de datos: piezas comunes (bloques SQL, tablas de resultado, diagramas E-R y el test con penalización). */
(function () {
  'use strict';
  var B = window.Bbdd = {};

  B.k = function (t) { return '<code>' + UI.esc(t) + '</code>'; };
  B.sql = function (texto, titulo) { return UI.codigo(texto, titulo || 'SQL'); };

  function celda(v) { return v === null ? '<span class="nulo">NULL</span>' : UI.esc(String(v)); }
  B.resultado = function (cab, filas) {
    if (!filas.length) return '<p class="suave">(ninguna fila)</p>';
    return UI.tabla(cab.map(UI.esc), filas.map(function (f) { return f.map(celda); }), 'res');
  };
  /* Ejemplo de datos.js: la consulta, su resultado (comprobado con SQLite) y una nota. */
  B.ejemplo = function (id, titulo) {
    var e = BbddDatos.EJEMPLOS[id];
    return '<div class="ejemplo-sql">' + B.sql(e.sql, titulo) +
      '<div class="res-cab">Resultado · ' + e.filas.length + (e.filas.length === 1 ? ' fila' : ' filas') + '</div>' +
      B.resultado(e.cab, e.filas) + (e.nota ? '<p class="suave">👉 ' + e.nota + '</p>' : '') + '</div>';
  };
  /* Tabla de la base ventas. */
  B.tablaVentas = function (nombre) {
    var T = BbddDatos.TABLAS[nombre];
    return B.resultado(T.cols, T.filas);
  };

  /* ───────── Diagramas E-R (notación de Chen) ─────────
     def = { w, h, nodos: [{id, tipo:'e'|'r'|'a'|'isa', x, y, t, debil, clave, multi, deriv, opc, total}],
             enlaces: [{a, b, card, doble}] }
     En un enlace entidad–relación, card es Card(entidad, relación): cuántas veces participa CADA entidad.
     modo 'origen': el par se escribe junto a su entidad (como en el examen).
     modo 'destino': se escribe junto a la otra entidad (como en los apuntes). */
  function ancho(n) {
    if (n.tipo === 'p' || n.tipo === 'txt') return 2;
    if (n.tipo === 'e') return Math.max(104, n.t.length * 8.4 + 26);
    if (n.tipo === 'r') return Math.max(96, n.t.length * 8.4 + 44);
    if (n.tipo === 'isa') return 40;
    return Math.max(56, n.t.length * 6.9 + 22);
  }
  function alto(n) { return n.tipo === 'p' || n.tipo === 'txt' ? 2 : n.tipo === 'e' ? 40 : n.tipo === 'r' ? 54 : n.tipo === 'isa' ? 34 : 30; }
  function salida(n, dx, dy) {
    var w = ancho(n) / 2, h = alto(n) / 2, ax = Math.abs(dx) || 1e-9, ay = Math.abs(dy) || 1e-9;
    var s = n.tipo === 'e' ? Math.min(w / ax, h / ay) : 1 / (ax / w + ay / h);
    return [n.x + dx * s, n.y + dy * s];
  }
  B.er = function (def, modo) {
    var N = {}; def.nodos.forEach(function (n) { N[n.id] = n; });
    var lineas = '', formas = '', textos = '';
    (def.cajas || []).forEach(function (k) {
      formas += '<rect class="caja" x="' + k.x + '" y="' + k.y + '" width="' + k.w + '" height="' + k.h + '" rx="6"/>';
      if (k.t) textos += '<text class="caja-t" x="' + (k.x + 8) + '" y="' + (k.y + 14) + '">' + UI.esc(k.t) + '</text>';
    });
    // Pares de las relaciones binarias, para poder cambiarlos de lado
    var porRel = {};
    def.enlaces.forEach(function (l) {
      if (l.card && N[l.b].tipo === 'r') (porRel[l.b] = porRel[l.b] || []).push(l);
    });
    def.enlaces.forEach(function (l) {
      var a = N[l.a], b = N[l.b];
      var cls = l.doble ? 'doble' : '';
      var pts = [[a.x, a.y]].concat(l.via || [], [[b.x, b.y]]);
      lineas += '<polyline class="' + cls + '" points="' + pts.map(function (q) { return q.join(','); }).join(' ') + '"/>';
      if (!l.card) return;
      var donde = l, lista = porRel[l.b];
      if (modo === 'destino' && lista && lista.length === 2 && lista[0].a !== lista[1].a) donde = lista[0] === l ? lista[1] : lista[0];
      var e = N[donde.a], r = donde.via ? { x: donde.via[0][0], y: donde.via[0][1] } : N[donde.b], dx = r.x - e.x, dy = r.y - e.y, L = Math.sqrt(dx * dx + dy * dy) || 1;
      var p = salida(e, dx / L, dy / L), ux = dx / L, uy = dy / L;
      var px = p[0] + ux * 24 - uy * 12, py = p[1] + uy * 24 + ux * 12;
      if (Math.abs(uy) > 0.85) { px = p[0] + 26; py = p[1] + uy * 16; }
      textos += '<text class="card" x="' + px.toFixed(1) + '" y="' + py.toFixed(1) + '">' + l.card + '</text>';
    });
    def.nodos.forEach(function (n) {
      var w = ancho(n), h = alto(n), x = n.x - w / 2, y = n.y - h / 2;
      if (n.tipo === 'p') return;
      if (n.tipo === 'txt') { textos += '<text class="rol" x="' + n.x + '" y="' + n.y + '">' + UI.esc(n.t) + '</text>'; return; }
      if (n.tipo === 'e') {
        formas += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3"/>';
        if (n.debil) formas += '<rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="2"/>';
      } else if (n.tipo === 'r') {
        var pts = function (k) { return [n.x, y + k, x + w - 2 * k, n.y, n.x, y + h - k, x + 2 * k, n.y].join(' '); };
        formas += '<polygon points="' + pts(0) + '"/>';
        if (n.debil) formas += '<polygon points="' + pts(5) + '"/>';
      } else if (n.tipo === 'isa') {
        formas += '<polygon points="' + [n.x, y, x + w, y + h, x, y + h].join(' ') + '"/>';
      } else {
        formas += '<ellipse class="' + (n.deriv ? 'disc' : '') + '" cx="' + n.x + '" cy="' + n.y + '" rx="' + w / 2 + '" ry="' + h / 2 + '"/>';
        if (n.multi) formas += '<ellipse cx="' + n.x + '" cy="' + n.y + '" rx="' + (w / 2 - 4) + '" ry="' + (h / 2 - 4) + '"/>';
      }
      var t = n.tipo === 'isa' ? n.t : UI.esc(n.t);
      textos += '<text class="' + (n.tipo === 'a' ? 'atr' : 'nom') + '" x="' + n.x + '" y="' + (n.tipo === 'isa' ? n.y + 6 : n.y) + '">' + t + '</text>';
      if (n.clave || n.alt) {
        var lw = n.t.length * 6.4;
        textos += '<line class="sub' + (n.alt ? ' disc' : '') + '" x1="' + (n.x - lw / 2) + '" y1="' + (n.y + 8) + '" x2="' + (n.x + lw / 2) + '" y2="' + (n.y + 8) + '"/>';
      }
    });
    return '<svg class="er" viewBox="0 0 ' + def.w + ' ' + def.h + '" role="img" aria-label="Diagrama entidad-relación">' + lineas + formas + textos + '</svg>';
  };
  /* Diagrama con botones para ver los pares junto al origen o junto al destino. */
  B.erConModo = function (def, pie) {
    var id = 'er' + Math.random().toString(36).slice(2, 8);
    setTimeout(function () {
      var caja = document.getElementById(id); if (!caja) return;
      caja.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-modo]'); if (!b) return;
        caja.querySelector('.er-lienzo').innerHTML = B.er(def, b.dataset.modo);
        caja.querySelectorAll('[data-modo]').forEach(function (x) { x.classList.toggle('activo', x === b); });
      });
    });
    return '<div class="tarjeta er-caja" id="' + id + '"><div class="botones er-modos">' +
      '<button type="button" class="btn sec mini activo" data-modo="origen">Pares junto al origen (examen)</button>' +
      '<button type="button" class="btn sec mini" data-modo="destino">Pares junto al destino (apuntes)</button></div>' +
      '<div class="er-lienzo">' + B.er(def, 'origen') + '</div>' + (pie ? '<p class="suave">' + pie + '</p>' : '') + '</div>';
  };
  B.erFijo = function (def, pie, modo) {
    return '<div class="tarjeta er-caja"><div class="er-lienzo">' + B.er(def, modo || 'origen') + '</div>' + (pie ? '<p class="suave">' + pie + '</p>' : '') + '</div>';
  };

  /* ───────── Test ─────────
     opciones: { id, preguntas, modo: 'practica' | 'examen', minutos, barajar }
     En modo examen: acierto +1, fallo −1/3, en blanco 0 (como el profesor). */
  function barajar(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  B.barajar = barajar;
  /* En las opciones SQL, marca las líneas que son iguales en las 4 (para ver solo lo que cambia). */
  function textoOpcion(q, o) {
    if (q.tipo !== 'sql') return '<span>' + UI.esc(o) + '</span>';
    var limpia = function (l) { return l.trim().replace(/\s+/g, ' '); };
    var comunes = q.ops.map(function (x) { return x.split('\n').map(limpia); });
    return '<pre class="op-sql">' + o.split('\n').map(function (l) {
      var igual = comunes.every(function (ls) { return ls.indexOf(limpia(l)) >= 0; });
      return '<span class="' + (igual ? 'igual' : 'cambia') + '">' + UI.esc(l) + '</span>';
    }).join('\n') + '</pre>';
  }
  function devuelve(q, orden) {
    var r = window.BbddResultados && BbddResultados[q.id];
    if (!r) return '';
    return '<div class="devuelve"><b>Lo que devuelve cada opción en la base ventas:</b><ul>' + orden.map(function (j, i) {
      return '<li><b>' + 'ABCD'[i] + ')</b> ' + UI.esc(r[j]) + (j === q.ok ? ' ✅' : '') + (q.mismas && q.mismas[j] ? ' (hoy coincide, pero falla con otros datos)' : '') + '</li>';
    }).join('') + '</ul></div>';
  }
  B.test = function (cont, op) {
    var modo = op.modo || 'practica';
    cont.classList.remove('resaltar');
    var lista = op.preguntas.map(function (q) {
      var orden = [0, 1, 2, 3];
      if (op.barajar) barajar(orden);
      return { q: q, orden: orden, elegida: null };
    });
    var total = lista.length, entregado = false, reloj = null;
    var html = lista.map(function (it, i) {
      var q = it.q;
      return '<div class="pregunta" data-i="' + i + '">' +
        '<h3><span class="num-p">' + (i + 1) + '.</span> ' + q.p + '</h3>' + (q.consulta ? B.sql(q.consulta, 'Consulta') : '') +
        it.orden.map(function (j, k) {
          return '<button type="button" class="opcion" data-k="' + k + '"><b>' + 'abcd'[k] + ')</b> ' + textoOpcion(q, q.ops[j]) + '</button>';
        }).join('') +
        (modo === 'examen' ? '<button type="button" class="btn sec mini blanco">Dejar en blanco</button>' : '') +
        '<div class="exp"></div></div>';
    }).join('');
    var pie = modo === 'examen'
      ? '<div class="nota"><b class="marcador">0 de ' + total + ' contestadas</b><span class="suave txt reloj"></span>' +
        '<button type="button" class="btn entregar">Entregar y corregir</button><button type="button" class="btn sec mini repetir">Otro simulacro</button></div>'
      : '<div class="nota"><b class="marcador">0 / ' + total + '</b><span class="suave txt">Pulsa una respuesta en cada pregunta.</span><button type="button" class="btn sec mini repetir">Repetir</button></div>';
    var hayS = lista.some(function (it) { return it.q.tipo === 'sql'; });
    cont.innerHTML = (hayS ? '<label class="resaltar-op"><input type="checkbox"> Resaltar solo lo que cambia entre las opciones SQL</label>' : '') + html + pie;
    if (hayS) cont.querySelector('.resaltar-op input').addEventListener('change', function (ev) { cont.classList.toggle('resaltar', ev.target.checked); });
    var marcador = cont.querySelector('.marcador'), txt = cont.querySelector('.txt');

    function corregir(caja, it, mostrarElegida) {
      var q = it.q, ok = it.elegida !== null && it.orden[it.elegida] === q.ok;
      caja.querySelectorAll('.opcion').forEach(function (x) {
        var k = +x.dataset.k;
        x.disabled = true;
        if (it.orden[k] === q.ok) x.classList.add('bien');
        else if (k === it.elegida) x.classList.add('mal');
      });
      var bl = caja.querySelector('.blanco'); if (bl) bl.remove();
      var tit = it.elegida === null ? 'En blanco · 0' : ok ? 'Correcto' + (modo === 'examen' ? ' · +1' : '') : 'No es esa' + (modo === 'examen' ? ' · −0,33' : '');
      var buena = 'abcd'[it.orden.indexOf(q.ok)];
      caja.querySelector('.exp').innerHTML = UI.aviso(ok ? 'ok' : it.elegida === null ? 'tip' : 'mal', tit,
        (ok ? '' : '<p>La correcta es la <b>' + buena + ')</b>.</p>') + '<p>' + q.exp + '</p>' + devuelve(q, it.orden) +
        (q.trampa ? '<p class="suave">Trampa: ' + q.trampa + '</p>' : ''));
      return ok;
    }

    cont.querySelector('.repetir').addEventListener('click', function () {
      if (reloj) clearInterval(reloj);
      (op.otra || function () { B.test(cont, op); })();
      cont.scrollIntoView({ behavior: 'smooth' });
    });

    if (modo === 'practica') {
      var hechas = 0, bien = 0;
      cont.querySelectorAll('.pregunta').forEach(function (caja) {
        var it = lista[+caja.dataset.i];
        caja.querySelectorAll('.opcion').forEach(function (b) {
          b.addEventListener('click', function () {
            if (it.elegida !== null) return;
            it.elegida = +b.dataset.k;
            if (corregir(caja, it)) bien++;
            hechas++;
            marcador.textContent = bien + ' / ' + total;
            txt.textContent = hechas === total ? (bien === total ? 'Perfecto, todas bien.' : 'Repasa las que has fallado.') : 'Llevas ' + hechas + ' de ' + total + '.';
            if (hechas === total && op.id && bien > Almacen.get('nota:' + op.id, 0)) Almacen.set('nota:' + op.id, bien);
          });
        });
      });
      return;
    }

    // Modo examen
    function contar() {
      var n = lista.filter(function (it) { return it.elegida !== null; }).length;
      if (!entregado) marcador.textContent = n + ' de ' + total + ' contestadas';
    }
    cont.querySelectorAll('.pregunta').forEach(function (caja) {
      var it = lista[+caja.dataset.i];
      caja.querySelectorAll('.opcion').forEach(function (b) {
        b.addEventListener('click', function () {
          if (entregado) return;
          it.elegida = +b.dataset.k;
          caja.querySelectorAll('.opcion').forEach(function (x) { x.classList.toggle('elegida', x === b); });
          contar();
        });
      });
      caja.querySelector('.blanco').addEventListener('click', function () {
        it.elegida = null;
        caja.querySelectorAll('.opcion').forEach(function (x) { x.classList.remove('elegida'); });
        contar();
      });
    });
    function entregar() {
      if (entregado) return;
      entregado = true;
      if (reloj) clearInterval(reloj);
      var bien = 0, mal = 0, blanco = 0;
      cont.querySelectorAll('.pregunta').forEach(function (caja) {
        var it = lista[+caja.dataset.i];
        caja.querySelectorAll('.opcion').forEach(function (x) { x.classList.remove('elegida'); });
        if (it.elegida === null) blanco++;
        else if (corregir(caja, it)) bien++; else mal++;
        if (it.elegida === null) corregir(caja, it);
      });
      var puntos = Math.max(0, bien - mal / 3), nota = puntos * 10 / total;
      marcador.textContent = 'Nota: ' + nota.toFixed(2).replace('.', ',') + ' / 10';
      txt.textContent = bien + ' bien · ' + mal + ' mal · ' + blanco + ' en blanco → ' + puntos.toFixed(2).replace('.', ',') + ' puntos de ' + total;
      cont.querySelector('.entregar').remove();
      if (op.id && Math.round(nota * 100) > Almacen.get('nota:' + op.id, 0)) Almacen.set('nota:' + op.id, Math.round(nota * 100));
      if (op.alEntregar) op.alEntregar({ bien: bien, mal: mal, blanco: blanco, nota: nota });
    }
    cont.querySelector('.entregar').addEventListener('click', function () {
      var sin = lista.filter(function (it) { return it.elegida === null; }).length;
      if (sin && !confirm('Te quedan ' + sin + ' preguntas en blanco (cuentan 0). ¿Entregar ya?')) return;
      entregar();
    });
    if (op.minutos) {
      var fin = Date.now() + op.minutos * 60000;
      var pinta = function () {
        if (!document.body.contains(cont)) { clearInterval(reloj); return; }
        var s = Math.max(0, Math.round((fin - Date.now()) / 1000));
        txt.textContent = '⏱️ ' + Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2);
        if (!s) entregar();
      };
      reloj = setInterval(pinta, 1000); pinta();
    }
  };

  /* Algunas preguntas del banco por id, en modo práctica (para el final de cada lección). */
  B.mini = function (cont, id, ids) {
    var P = BbddBanco.PREGUNTAS.filter(function (q) { return ids.indexOf(q.id) >= 0; });
    P.sort(function (a, b) { return ids.indexOf(a.id) - ids.indexOf(b.id); });
    B.test(cont, { id: id, preguntas: P, modo: 'practica' });
  };
})();
