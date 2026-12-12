/* Navegación por secciones (#/redes/vlsm), menú lateral y tema claro/oscuro. */
(function () {
  'use strict';
  var App = window.App = { paginas: {}, asignaturas: [], orden: [] };

  App.pagina = function (ruta, def) { App.paginas[ruta] = def; };

  /* Páginas donde hay que calcular: llevan un botón para abrir el cuaderno. */
  var CON_CUADERNO = /^(redes\/(fundamentos|subnetting|vlsm|practica|test|montaje|repaso|generador)|hardware\/compresion|bbdd\/(er-cardinalidad|er-ejercicios|subconsultas|simulacro))$/;

  function leerHash() {
    var h = location.hash.replace(/^#\/?/, '');
    var partes = h.split('?');
    var params = {};
    (partes[1] || '').split('&').forEach(function (kv) {
      if (!kv) return;
      var p = kv.split('=');
      params[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || '');
    });
    return { ruta: partes[0] || 'inicio', params: params };
  }

  /* Asignatura a la que pertenece una ruta ('redes/vlsm' → redes). */
  App.asignaturaDe = function (ruta) {
    return App.asignaturas.filter(function (a) { return a.grupos && (ruta === a.id || ruta.indexOf(a.id + '/') === 0); })[0] || null;
  };

  function rutasDe(a) {
    var rutas = [];
    (a.grupos || []).forEach(function (g) { g.items.forEach(function (it) { rutas.push(it.ruta); }); });
    return rutas;
  }

  App.progreso = function (a) {
    var rutas = rutasDe(a);
    var hechas = rutas.filter(function (r) { return Almacen.hecho('pag:' + r); }).length;
    return { hechas: hechas, total: rutas.length, pct: rutas.length ? Math.round(hechas * 100 / rutas.length) : 0 };
  };

  /* El menú lateral solo enseña la asignatura en la que estamos. En la portada no hay menú. */
  function pintarMenu() {
    var menu = document.getElementById('menu'), actual = leerHash().ruta;
    var a = App.asignaturaDe(actual);
    document.body.classList.toggle('portada', !a);
    if (!a) { menu.innerHTML = ''; return; }
    var p = App.progreso(a);
    var html = '<a class="menu-volver" href="#/">← Todas las asignaturas</a>' +
      '<a class="menu-asig" href="#/' + a.id + '">' + a.icono + ' ' + a.nombre + '</a>' +
      '<div class="menu-prog"><div class="progreso"><span style="width:' + p.pct + '%"></span></div><small>' +
      p.hechas + ' de ' + p.total + ' lecciones hechas</small></div>';
    a.grupos.forEach(function (g) {
      html += '<div class="menu-grupo">' + g.nombre + '</div>';
      g.items.forEach(function (it) {
        html += '<a class="menu-item' + (it.ruta === actual ? ' activo' : '') + '" href="#/' + it.ruta + '">' +
          '<span class="ic">' + it.icono + '</span><span>' + it.titulo + '</span>' +
          (Almacen.hecho('pag:' + it.ruta) ? '<span class="hecho" title="Hecha">✓</span>' : '') + '</a>';
      });
    });
    menu.innerHTML = html;
  }

  function pie(cont, ruta) {
    var a = App.asignaturaDe(ruta);
    if (!a) return;
    var orden = rutasDe(a), i = orden.indexOf(ruta);
    if (i < 0) return;
    var ant = orden[i - 1], sig = orden[i + 1];
    var div = document.createElement('div'); div.className = 'pie';
    var hecha = Almacen.hecho('pag:' + ruta);
    div.innerHTML =
      (ant ? '<a class="btn sec" href="#/' + ant + '">← ' + App.paginas[ant].titulo + '</a>' : '<span></span>') +
      '<button type="button" class="btn ' + (hecha ? '' : 'sec') + ' marcar">' + (hecha ? '✓ Lección hecha' : 'Marcar como hecha') + '</button>' +
      (sig ? '<a class="btn" href="#/' + sig + '">' + App.paginas[sig].titulo + ' →</a>' : '<span></span>');
    div.querySelector('.marcar').addEventListener('click', function () {
      var h = !Almacen.hecho('pag:' + ruta);
      Almacen.marcar('pag:' + ruta, h);
      this.textContent = h ? '✓ Lección hecha' : 'Marcar como hecha';
      this.classList.toggle('sec', !h);
    });
    cont.appendChild(div);
  }

  function pintar() {
    var h = leerHash(), def = App.paginas[h.ruta];
    if (!def) { h.ruta = 'inicio'; def = App.paginas.inicio; }
    var vista = document.getElementById('vista');
    vista.innerHTML = '';
    var cont = document.createElement('div'); cont.className = 'pagina';
    vista.appendChild(cont);
    def.render(cont, h.params);
    if (window.Cuaderno && CON_CUADERNO.test(h.ruta)) {
      var ancla = cont.querySelector('.entrada') || cont.querySelector('h1');
      if (ancla) ancla.insertAdjacentHTML('afterend', Cuaderno.boton('Abrir el cuaderno para hacer cuentas'));
    }
    pie(cont, h.ruta);
    var asig = App.asignaturaDe(h.ruta);
    if (asig && Almacen.get('ultima:' + asig.id) !== h.ruta) Almacen.set('ultima:' + asig.id, h.ruta);
    document.title = (h.ruta === 'inicio' ? '' : def.titulo + ' · ') + 'Estudio exámenes finales ASIR · 1º trimestre';
    document.body.classList.remove('menu-abierto');
    window.scrollTo(0, 0);
    pintarMenu();
  }

  App.iniciar = function () {
    App.asignaturas.forEach(function (a) { App.orden = App.orden.concat(rutasDe(a)); });
    window.addEventListener('hashchange', pintar);
    document.addEventListener('progreso', pintarMenu);
    document.getElementById('btn-menu').addEventListener('click', function () { document.body.classList.toggle('menu-abierto'); });
    document.getElementById('btn-tema').addEventListener('click', function () {
      var raiz = document.documentElement;
      var oscuro = raiz.getAttribute('data-tema') ? raiz.getAttribute('data-tema') === 'oscuro'
        : window.matchMedia('(prefers-color-scheme: dark)').matches;
      var nuevo = oscuro ? 'claro' : 'oscuro';
      raiz.setAttribute('data-tema', nuevo);
      Almacen.set('tema', nuevo);
    });
    pintar();
  };
})();
