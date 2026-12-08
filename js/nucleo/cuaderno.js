/* Cuaderno: una hoja blanca al lado de la página para hacer cuentas a mano
   con el ratón, el dedo o un lápiz. Se guarda en el navegador. */
(function () {
  'use strict';
  var CLAVE = 'estudio-asir-cuaderno';
  var ANCHO = 1100, ALTO = 1700;                       // tamaño de la hoja, en píxeles
  var COLORES = ['#111827', '#2563eb', '#dc2626', '#16a34a', '#d97706'];
  var GROSORES = [[2, 'Fino'], [4, 'Medio'], [8, 'Grueso']];

  var est = { hojas: [[]], hoja: 0, papel: 'cuadros', ancho: 460 };
  try {
    var g = JSON.parse(localStorage.getItem(CLAVE) || 'null');
    if (g && Array.isArray(g.hojas) && g.hojas.length) est = g;
  } catch (e) { /* sin datos guardados */ }

  var panel, lienzo, ctx, caja, herramienta = 'lapiz', color = COLORES[0], grosor = 4, trazo = null, rehacer = [], temporizador;

  function guardar() {
    clearTimeout(temporizador);
    temporizador = setTimeout(function () {
      try { localStorage.setItem(CLAVE, JSON.stringify(est)); aviso(''); }
      catch (e) { aviso('El cuaderno está lleno: borra alguna hoja para que se siga guardando.'); }
    }, 400);
  }
  function aviso(t) { var a = panel && panel.querySelector('.cu-aviso'); if (a) a.textContent = t; }
  function trazos() { return est.hojas[est.hoja]; }

  function pintarTrazo(c, t) {
    var p = t.p;
    c.globalCompositeOperation = t.g ? 'destination-out' : 'source-over';
    c.strokeStyle = t.c; c.fillStyle = t.c; c.lineWidth = t.w; c.lineCap = 'round'; c.lineJoin = 'round';
    if (p.length === 2) { c.beginPath(); c.arc(p[0], p[1], t.w / 2, 0, 6.3); c.fill(); return; }
    c.beginPath(); c.moveTo(p[0], p[1]);
    for (var i = 2; i < p.length - 2; i += 2) c.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2);
    c.lineTo(p[p.length - 2], p[p.length - 1]);
    c.stroke();
  }
  function repintar() {
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, ANCHO, ALTO);
    trazos().forEach(function (t) { pintarTrazo(ctx, t); });
    ctx.globalCompositeOperation = 'source-over';
    panel.querySelector('.cu-num').textContent = 'Hoja ' + (est.hoja + 1) + ' de ' + est.hojas.length;
    lienzo.className = 'cu-lienzo ' + est.papel + (herramienta === 'mano' ? ' mano' : '');
  }

  function punto(e) {
    var r = lienzo.getBoundingClientRect();
    return [Math.round((e.clientX - r.left) * ANCHO / r.width), Math.round((e.clientY - r.top) * ALTO / r.height)];
  }
  function empezar(e) {
    if (herramienta === 'mano' || (e.button && e.button !== 0)) return;
    e.preventDefault();
    try { lienzo.setPointerCapture(e.pointerId); } catch (err) { /* no pasa nada */ }
    var borra = herramienta === 'goma';
    trazo = { c: color, w: borra ? grosor * 6 : grosor, p: punto(e) };
    if (borra) trazo.g = 1;
    pintarTrazo(ctx, trazo);
  }
  function mover(e) {
    if (!trazo) return;
    var eventos = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    if (!eventos.length) eventos = [e];
    eventos.forEach(function (ev) {
      var q = punto(ev), p = trazo.p, n = p.length;
      if (q[0] === p[n - 2] && q[1] === p[n - 1]) return;
      ctx.globalCompositeOperation = trazo.g ? 'destination-out' : 'source-over';
      ctx.strokeStyle = trazo.c; ctx.lineWidth = trazo.w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(p[n - 2], p[n - 1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
      p.push(q[0], q[1]);
    });
  }
  function terminar() {
    if (!trazo) return;
    trazos().push(trazo); trazo = null; rehacer = [];
    repintar(); guardar();
  }

  function deshacer() { var t = trazos().pop(); if (t) { rehacer.push(t); repintar(); guardar(); } }
  function volver() { var t = rehacer.pop(); if (t) { trazos().push(t); repintar(); guardar(); } }
  function irHoja(i) { est.hoja = Math.max(0, Math.min(est.hojas.length - 1, i)); rehacer = []; repintar(); guardar(); caja.scrollTop = 0; caja.scrollLeft = 0; }

  function descargar() {
    var c = document.createElement('canvas'); c.width = ANCHO; c.height = ALTO;
    var x = c.getContext('2d'), capa = document.createElement('canvas'); capa.width = ANCHO; capa.height = ALTO;
    var y = capa.getContext('2d');
    trazos().forEach(function (t) { pintarTrazo(y, t); });
    x.fillStyle = '#fff'; x.fillRect(0, 0, ANCHO, ALTO); x.drawImage(capa, 0, 0);
    var a = document.createElement('a'); a.download = 'cuaderno-hoja-' + (est.hoja + 1) + '.png'; a.href = c.toDataURL('image/png');
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }

  function marcar() {
    panel.querySelectorAll('[data-h]').forEach(function (b) { b.classList.toggle('activo', b.dataset.h === herramienta); });
    panel.querySelectorAll('[data-c]').forEach(function (b) { b.classList.toggle('activo', b.dataset.c === color && herramienta === 'lapiz'); });
    panel.querySelectorAll('[data-g]').forEach(function (b) { b.classList.toggle('activo', +b.dataset.g === grosor); });
    panel.querySelectorAll('[data-p]').forEach(function (b) { b.classList.toggle('activo', b.dataset.p === est.papel); });
    lienzo.className = 'cu-lienzo ' + est.papel + (herramienta === 'mano' ? ' mano' : '');
  }

  function crear() {
    panel = document.createElement('aside');
    panel.id = 'cuaderno'; panel.setAttribute('aria-label', 'Cuaderno para hacer cuentas');
    panel.innerHTML =
      '<div class="cu-tirador" title="Arrastra para cambiar el ancho"></div>' +
      '<div class="cu-cab"><b>✏️ Cuaderno</b><span class="cu-num"></span><span class="hueco"></span>' +
      '<button type="button" data-a="grande" title="Hacerlo grande o pequeño">⤢</button><button type="button" data-a="cerrar" title="Cerrar (se guarda solo)">✕</button></div>' +
      '<div class="cu-barra">' +
      '<button type="button" data-h="lapiz" title="Lápiz">✏️</button><button type="button" data-h="goma" title="Goma">🧽</button><button type="button" data-h="mano" title="Mover la hoja">✋</button><i></i>' +
      COLORES.map(function (c) { return '<button type="button" class="cu-color" data-c="' + c + '" style="--c:' + c + '" title="Color"></button>'; }).join('') + '<i></i>' +
      GROSORES.map(function (g) { return '<button type="button" class="cu-grosor" data-g="' + g[0] + '" title="' + g[1] + '"><span style="height:' + g[0] + 'px"></span></button>'; }).join('') + '<i></i>' +
      '<button type="button" data-a="deshacer" title="Deshacer (Ctrl+Z)">↶</button><button type="button" data-a="rehacer" title="Rehacer (Ctrl+Y)">↷</button>' +
      '<button type="button" data-a="limpiar" title="Borrar toda la hoja">🗑️</button></div>' +
      '<div class="cu-caja"><canvas class="cu-lienzo"></canvas></div>' +
      '<div class="cu-pie"><button type="button" data-a="ant" title="Hoja anterior">‹</button><button type="button" data-a="sig" title="Hoja siguiente">›</button>' +
      '<button type="button" data-a="nueva">+ Hoja</button><button type="button" data-a="quitar" title="Quitar esta hoja">− Hoja</button><span class="hueco"></span>' +
      '<button type="button" data-p="blanco" title="Hoja en blanco">▭</button><button type="button" data-p="cuadros" title="Hoja de cuadros">▦</button><button type="button" data-p="rayas" title="Hoja de rayas">☰</button>' +
      '<button type="button" data-a="png" title="Descargar la hoja como imagen">⬇</button></div><div class="cu-aviso"></div>';
    document.body.appendChild(panel);
    caja = panel.querySelector('.cu-caja'); lienzo = panel.querySelector('canvas');
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    lienzo.width = ANCHO * dpr; lienzo.height = ALTO * dpr; lienzo.style.width = ANCHO + 'px'; lienzo.style.height = ALTO + 'px';
    ctx = lienzo.getContext('2d'); ctx.scale(dpr, dpr);

    lienzo.addEventListener('pointerdown', empezar);
    lienzo.addEventListener('pointermove', mover);
    lienzo.addEventListener('pointerup', terminar);
    lienzo.addEventListener('pointercancel', terminar);
    lienzo.addEventListener('lostpointercapture', terminar);

    panel.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.h) { herramienta = b.dataset.h; marcar(); }
      else if (b.dataset.c) { color = b.dataset.c; herramienta = 'lapiz'; marcar(); }
      else if (b.dataset.g) { grosor = +b.dataset.g; marcar(); }
      else if (b.dataset.p) { est.papel = b.dataset.p; marcar(); guardar(); }
      else switch (b.dataset.a) {
        case 'cerrar': Cuaderno.cerrar(); break;
        case 'grande': document.body.classList.toggle('cuaderno-grande'); break;
        case 'deshacer': deshacer(); break;
        case 'rehacer': volver(); break;
        case 'limpiar': if (trazos().length && confirm('¿Borrar todo lo que hay en esta hoja?')) { est.hojas[est.hoja] = []; rehacer = []; repintar(); guardar(); } break;
        case 'ant': irHoja(est.hoja - 1); break;
        case 'sig': irHoja(est.hoja + 1); break;
        case 'nueva': est.hojas.push([]); irHoja(est.hojas.length - 1); break;
        case 'quitar':
          if (trazos().length && !confirm('¿Quitar esta hoja con lo que tiene escrito?')) break;
          if (est.hojas.length === 1) est.hojas[0] = []; else est.hojas.splice(est.hoja, 1);
          irHoja(Math.min(est.hoja, est.hojas.length - 1)); break;
        case 'png': descargar(); break;
      }
    });

    /* Cambiar el ancho arrastrando el borde izquierdo. */
    var tirador = panel.querySelector('.cu-tirador'), tirando = false;
    tirador.addEventListener('pointerdown', function (e) { tirando = true; tirador.setPointerCapture(e.pointerId); e.preventDefault(); });
    tirador.addEventListener('pointermove', function (e) {
      if (!tirando) return;
      est.ancho = Math.max(300, Math.min(window.innerWidth - 320, window.innerWidth - e.clientX));
      document.documentElement.style.setProperty('--cuaderno', est.ancho + 'px');
    });
    tirador.addEventListener('pointerup', function () { tirando = false; guardar(); });

    document.addEventListener('keydown', function (e) {
      if (!document.body.classList.contains('cuaderno-abierto')) return;
      if (e.key === 'Escape' && document.body.classList.contains('cuaderno-grande')) { document.body.classList.remove('cuaderno-grande'); return; }
      if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || ''))) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) volver(); else deshacer(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); volver(); }
    });
    marcar(); repintar();
  }

  var Cuaderno = window.Cuaderno = {
    abrir: function () {
      if (!panel) crear();
      document.documentElement.style.setProperty('--cuaderno', est.ancho + 'px');
      document.body.classList.add('cuaderno-abierto');
      var b = document.getElementById('btn-cuaderno'); if (b) b.classList.add('activo');
    },
    cerrar: function () {
      document.body.classList.remove('cuaderno-abierto', 'cuaderno-grande');
      var b = document.getElementById('btn-cuaderno'); if (b) b.classList.remove('activo');
    },
    alternar: function () { if (document.body.classList.contains('cuaderno-abierto')) Cuaderno.cerrar(); else Cuaderno.abrir(); },
    /* Botón para poner dentro de una página. */
    boton: function (texto) {
      return '<div class="cu-llamada"><button type="button" class="btn sec" data-cuaderno>✏️ ' + (texto || 'Abrir el cuaderno') +
        '</button><span class="suave">Una hoja al lado para hacer las cuentas a mano. Se guarda sola.</span></div>';
    }
  };

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-cuaderno], #btn-cuaderno');
    if (b) Cuaderno.alternar();
  });
})();
