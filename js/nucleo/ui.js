/* Componentes comunes: código copiable, avisos, tablas, test, tarjetas de memoria, pestañas. */
(function () {
  'use strict';
  var UI = window.UI = {};

  UI.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  var COMENTARIO = /(^\s*!.*$|\s+!\s.*$)/;

  /* Bloque de comandos con botón de copiar. Los comentarios (! ...) se ven, pero no se copian. */
  UI.codigo = function (texto, titulo) {
    var lineas = String(texto).replace(/^\n+|\s+$/g, '').split('\n').map(function (l) {
      return UI.esc(l).replace(COMENTARIO, '<span class="com">$1</span>');
    });
    return '<div class="codigo"><div class="codigo-cab"><span>' + UI.esc(titulo || 'Comandos') +
      '</span><button type="button" class="copiar">Copiar</button></div><pre>' + lineas.join('\n') + '</pre></div>';
  };

  /* Bloque de XML o XSD con colores y botón de copiar. */
  var TROZO = /(<!--[\s\S]*?-->)|(<\?[\s\S]*?\?>)|(<\/?)([\w:.-]+)|(\s)([\w:.-]+)(=)("[^"]*")|(\/?>)/g;
  UI.colorXml = function (texto) {
    var out = '', ult = 0, m;
    TROZO.lastIndex = 0;
    while ((m = TROZO.exec(texto))) {
      out += UI.esc(texto.slice(ult, m.index));
      if (m[1]) out += '<span class="com">' + UI.esc(m[1]) + '</span>';
      else if (m[2]) out += '<span class="x-pi">' + UI.esc(m[2]) + '</span>';
      else if (m[4]) out += '<span class="x-tag">' + UI.esc(m[3] + m[4]) + '</span>';
      else if (m[6]) out += m[5] + '<span class="x-atr">' + UI.esc(m[6]) + '</span>=<span class="x-val">' + UI.esc(m[8]) + '</span>';
      else out += '<span class="x-tag">' + UI.esc(m[9]) + '</span>';
      ult = TROZO.lastIndex;
    }
    return out + UI.esc(texto.slice(ult));
  };
  UI.xml = function (texto, titulo) {
    return '<div class="codigo"><div class="codigo-cab"><span>' + UI.esc(titulo || 'XSD') +
      '</span><button type="button" class="copiar" data-tal-cual="1">Copiar</button></div><pre>' +
      UI.colorXml(String(texto).replace(/^\n+|\s+$/g, '')) + '</pre></div>';
  };

  UI.aviso = function (tipo, titulo, html) {
    var ic = { tip: '💡', ojo: '⚠️', mal: '⛔', ok: '✅' }[tipo] || '';
    return '<div class="aviso ' + tipo + '"><b class="tit">' + ic + ' ' + titulo + '</b>' + html + '</div>';
  };

  UI.tabla = function (cab, filas, clase) {
    return '<div class="tabla-caja"><table class="t ' + (clase || '') + '"><thead><tr>' +
      cab.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
      filas.map(function (f) { return '<tr>' + f.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>';
  };

  UI.pasos = function (lista) {
    return '<ol class="pasos">' + lista.map(function (p) {
      return '<li>' + (p.t ? '<b class="t">' + p.t + '</b>' : '') + p.d + '</li>';
    }).join('') + '</ol>';
  };

  UI.datos = function (pares) {
    return '<div class="datos">' + pares.map(function (p) {
      return '<div class="dato"><small>' + p[0] + '</small><b class="mono">' + p[1] + '</b></div>';
    }).join('') + '</div>';
  };

  /* Lista de casillas que se guardan en el navegador. items: [{id, html}] */
  UI.casillas = function (items) {
    return '<ul class="casillas">' + items.map(function (it) {
      var h = Almacen.hecho(it.id);
      return '<li class="' + (h ? 'listo' : '') + '"><input type="checkbox" data-casilla="' + UI.esc(it.id) + '"' +
        (h ? ' checked' : '') + ' aria-label="Hecho"><span>' + it.html + '</span></li>';
    }).join('') + '</ul>';
  };

  /* Pestañas: lista [{id, titulo, render(el)}] */
  UI.pestanas = function (cont, lista, inicial) {
    var nav = document.createElement('div'); nav.className = 'pestanas';
    var cuerpo = document.createElement('div');
    cont.appendChild(nav); cont.appendChild(cuerpo);
    function abrir(id) {
      var p = lista.filter(function (x) { return x.id === id; })[0] || lista[0];
      nav.querySelectorAll('button').forEach(function (b) { b.classList.toggle('activo', b.dataset.id === p.id); });
      cuerpo.innerHTML = '';
      p.render(cuerpo);
    }
    lista.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn sec mini'; b.dataset.id = p.id; b.textContent = p.titulo;
      b.addEventListener('click', function () { abrir(p.id); });
      nav.appendChild(b);
    });
    abrir(inicial || lista[0].id);
  };

  /* Test. def: {id, preguntas: [{p, ops: [], ok: índice, exp}]} */
  UI.quiz = function (cont, def) {
    var total = def.preguntas.length, hechas = 0, bien = 0;
    var html = def.preguntas.map(function (q, i) {
      return '<div class="pregunta" data-i="' + i + '"><h3>' + (i + 1) + '. ' + q.p + '</h3>' +
        q.ops.map(function (o, j) {
          return '<button type="button" class="opcion" data-j="' + j + '"><b>' + 'ABCD'[j] + ')</b> ' + o + '</button>';
        }).join('') + '<div class="exp"></div></div>';
    }).join('');
    cont.innerHTML = html + '<div class="nota"><b class="marcador">0 / ' + total + '</b><span class="suave txt">Pulsa una respuesta en cada pregunta.</span>' +
      '<button type="button" class="btn sec mini repetir">Repetir test</button></div>';
    var marcador = cont.querySelector('.marcador'), txt = cont.querySelector('.txt');
    cont.querySelector('.repetir').addEventListener('click', function () { UI.quiz(cont, def); });
    cont.querySelectorAll('.pregunta').forEach(function (caja) {
      var q = def.preguntas[+caja.dataset.i];
      caja.querySelectorAll('.opcion').forEach(function (b) {
        b.addEventListener('click', function () {
          var j = +b.dataset.j, ok = j === q.ok;
          caja.querySelectorAll('.opcion').forEach(function (x) {
            x.disabled = true;
            if (+x.dataset.j === q.ok) x.classList.add('bien');
          });
          if (!ok) b.classList.add('mal');
          caja.querySelector('.exp').innerHTML = UI.aviso(ok ? 'ok' : 'mal', ok ? 'Correcto' : 'No es esa', '<p>' + q.exp + '</p>');
          hechas++; if (ok) bien++;
          marcador.textContent = bien + ' / ' + total;
          if (hechas === total) {
            txt.textContent = bien === total ? 'Perfecto, todas bien.' : (bien >= total * 0.7 ? 'Muy bien. Repasa las que has fallado.' : 'Repasa la lección y vuelve a intentarlo.');
            var mejor = Almacen.get('nota:' + def.id, 0);
            if (bien > mejor) Almacen.set('nota:' + def.id, bien);
          } else {
            txt.textContent = 'Llevas ' + hechas + ' de ' + total + ' preguntas.';
          }
        });
      });
    });
  };

  /* Tarjetas de memoria. lista: [{a, b}] */
  UI.tarjetas = function (cont, lista) {
    var orden = lista.slice(), i = 0, vuelta = false;
    cont.innerHTML = '<div class="flash" tabindex="0" role="button"></div><div class="botones">' +
      '<button type="button" class="btn sec ant">← Anterior</button><button type="button" class="btn sig">Siguiente →</button>' +
      '<button type="button" class="btn sec mez">Barajar</button><span class="suave pos"></span></div>';
    var caja = cont.querySelector('.flash'), pos = cont.querySelector('.pos');
    function pintar() {
      var t = orden[i];
      caja.classList.toggle('vuelta', vuelta);
      caja.innerHTML = '<div><small>' + (vuelta ? 'Respuesta' : 'Pregunta · pulsa para girar') + '</small>' + (vuelta ? t.b : t.a) + '</div>';
      pos.textContent = (i + 1) + ' de ' + orden.length;
    }
    function girar() { vuelta = !vuelta; pintar(); }
    caja.addEventListener('click', girar);
    caja.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); girar(); } });
    cont.querySelector('.ant').addEventListener('click', function () { i = (i - 1 + orden.length) % orden.length; vuelta = false; pintar(); });
    cont.querySelector('.sig').addEventListener('click', function () { i = (i + 1) % orden.length; vuelta = false; pintar(); });
    cont.querySelector('.mez').addEventListener('click', function () {
      orden.sort(function () { return Math.random() - 0.5; }); i = 0; vuelta = false; pintar();
    });
    pintar();
  };

  /* Clics globales: copiar código y casillas guardadas. */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.copiar');
    if (!b) return;
    var pre = b.closest('.codigo').querySelector('pre');
    var texto = b.dataset.talCual ? pre.textContent + '\n'
      : pre.textContent.split('\n').map(function (l) { return l.replace(COMENTARIO, ''); })
        .filter(function (l) { return l.trim() !== ''; }).join('\n');
    function listo() { b.textContent = 'Copiado ✓'; setTimeout(function () { b.textContent = 'Copiar'; }, 1500); }
    function plan2() {
      var ta = document.createElement('textarea'); ta.value = texto; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); listo(); } catch (err) { b.textContent = 'No se pudo copiar'; }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(listo, plan2); else plan2();
  });

  document.addEventListener('change', function (e) {
    var c = e.target;
    if (!c.dataset || !c.dataset.casilla) return;
    Almacen.marcar(c.dataset.casilla, c.checked);
    var li = c.closest('li'); if (li) li.classList.toggle('listo', c.checked);
  });
})();
