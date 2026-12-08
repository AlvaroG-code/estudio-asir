/* Portada: una tarjeta por asignatura. */
(function () {
  'use strict';

  function tarjeta(a) {
    var banda = '<div class="asig-banda" style="background:linear-gradient(135deg,' + a.color + ',' + a.color2 + ')"><span>' + a.icono + '</span></div>';
    var etiquetas = (a.etiquetas || []).map(function (e) { return '<span class="chip">' + e + '</span>'; }).join(' ');
    if (a.pronto) {
      return '<div class="asig pronto">' + banda + '<div class="asig-cuerpo"><h3>' + a.nombre + '</h3>' +
        '<p class="suave">' + a.resumen + '</p><div class="asig-pie"><span class="chip ojo">Próximamente</span></div></div></div>';
    }
    var p = App.progreso(a), ultima = Almacen.get('ultima:' + a.id, a.id);
    if (!App.paginas[ultima]) ultima = a.id;
    var empezada = p.hechas > 0 || ultima !== a.id;
    return '<a class="asig" href="#/' + (empezada ? ultima : a.id) + '">' + banda + '<div class="asig-cuerpo"><h3>' + a.nombre + '</h3>' +
      '<p class="suave">' + a.resumen + '</p><div class="asig-etiquetas">' + etiquetas + '</div>' +
      '<div class="progreso"><span style="width:' + p.pct + '%;background:linear-gradient(90deg,' + a.color + ',' + a.color2 + ')"></span></div>' +
      '<div class="asig-pie"><small class="suave">' + p.hechas + ' de ' + p.total + ' lecciones hechas</small>' +
      '<span class="btn mini">' + (empezada ? 'Continuar →' : 'Empezar →') + '</span></div></div></a>';
  }

  App.pagina('inicio', {
    titulo: 'Inicio',
    render: function (c) {
      c.classList.add('ancha');
      c.innerHTML =
        '<div class="hero"><div class="ceja" style="color:#c7d2fe">1º ASIR · 1º trimestre</div>' +
        '<h1>Estudio exámenes finales ASIR</h1>' +
        '<p>Explicaciones cortas, ejercicios que se corrigen solos y guías paso a paso. Elige una asignatura para empezar.</p></div>' +
        '<h2>Asignaturas</h2><div class="asignaturas">' + App.asignaturas.map(tarjeta).join('') + '</div>' +
        '<h2>Cómo usar esta web</h2>' +
        UI.pasos([
          { t: 'Elige asignatura y sigue su guía', d: 'Cada asignatura tiene una guía de estudio con el orden recomendado.' },
          { t: 'Lee poco, practica mucho', d: 'Cada lección tiene algo para tocar y los ejercicios enseñan la solución paso a paso.' },
          { t: 'Marca lo que llevas hecho', d: 'El progreso se guarda en este navegador. No hace falta cuenta.' }
        ]);
    }
  });
})();
