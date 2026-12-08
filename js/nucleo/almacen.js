/* Guarda el progreso en el navegador (localStorage). */
(function () {
  'use strict';
  var CLAVE = 'estudio-asir';
  var datos = {};
  try { datos = JSON.parse(localStorage.getItem(CLAVE) || '{}') || {}; } catch (e) { datos = {}; }

  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (e) { /* sin almacenamiento */ }
    document.dispatchEvent(new CustomEvent('progreso'));
  }

  window.Almacen = {
    get: function (k, def) { return Object.prototype.hasOwnProperty.call(datos, k) ? datos[k] : def; },
    set: function (k, v) { datos[k] = v; guardar(); },
    hecho: function (id) { return !!(datos.hechos && datos.hechos[id]); },
    marcar: function (id, v) {
      datos.hechos = datos.hechos || {};
      if (v) datos.hechos[id] = 1; else delete datos.hechos[id];
      guardar();
    },
    sumar: function (k) { datos[k] = (datos[k] || 0) + 1; guardar(); return datos[k]; },
    borrar: function () { var t = datos.tema; datos = {}; if (t) datos.tema = t; guardar(); }
  };
})();
