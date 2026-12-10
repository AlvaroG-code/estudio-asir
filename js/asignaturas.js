/* Índice de asignaturas. Cada bloque es una tarjeta de la portada.
   Para añadir una asignatura: rellena sus «grupos» (el menú), quita «pronto»
   y crea su carpeta en js/<id>/ con las páginas (App.pagina('<id>/...', {...})). */
(function () {
  'use strict';
  window.Redes = {};

  App.asignaturas.push({
    id: 'redes',
    icono: '🌐', color: '#6366f1', color2: '#0ea5e9',
    etiquetas: ['Subnetting', 'VLSM', 'Packet Tracer'],
    nombre: 'Planificación y administración de redes',
    resumen: 'UD2 · Subnetting, VLSM y montar una red completa en Packet Tracer.',
    grupos: [
      { nombre: 'Empieza aquí', items: [
        { ruta: 'redes', icono: '🧭', titulo: 'Guía de estudio' }
      ] },
      { nombre: 'Calcular', items: [
        { ruta: 'redes/fundamentos', icono: '🔢', titulo: 'Lo básico: IP y máscara' },
        { ruta: 'redes/subnetting', icono: '✂️', titulo: 'Subnetting fácil' },
        { ruta: 'redes/vlsm', icono: '📐', titulo: 'VLSM paso a paso' }
      ] },
      { nombre: 'Practicar', items: [
        { ruta: 'redes/practica', icono: '🏋️', titulo: 'Ejercicios' },
        { ruta: 'redes/test', icono: '✅', titulo: 'Test' }
      ] },
      { nombre: 'Packet Tracer', items: [
        { ruta: 'redes/montaje', icono: '🛠️', titulo: 'Montar la red' },
        { ruta: 'redes/repaso', icono: '📋', titulo: 'Prácticas de repaso' },
        { ruta: 'redes/generador', icono: '⚙️', titulo: 'Generador de red' },
        { ruta: 'redes/comandos', icono: '⌨️', titulo: 'Chuleta de comandos' },
        { ruta: 'redes/cli', icono: '💻', titulo: 'Entrenador de CLI' }
      ] },
      { nombre: 'Teoría', items: [
        { ruta: 'redes/teoria', icono: '📚', titulo: 'Teoría del tema' },
        { ruta: 'redes/diagnostico', icono: '🩺', titulo: 'Diagnóstico y checklist' }
      ] }
    ]
  });

  App.asignaturas.push({
    id: 'marcas',
    icono: '🏷️', color: '#ec4899', color2: '#f97316',
    nombre: 'Lenguajes de marcas',
    resumen: 'UD1 y UD2 · XML, DTD y XML Schema (XSD): del enunciado al esquema y al XML válido.',
    etiquetas: ['XML', 'DTD', 'XSD', 'Tests UD1 y UD2'],
    grupos: [
      { nombre: 'Empieza aquí', items: [
        { ruta: 'marcas', icono: '🧭', titulo: 'Guía de estudio' }
      ] },
      { nombre: 'Aprender', items: [
        { ruta: 'marcas/base', icono: '🧱', titulo: 'XSD desde cero' },
        { ruta: 'marcas/estructura', icono: '🌳', titulo: 'Estructura: orden y repeticiones' },
        { ruta: 'marcas/tipos', icono: '🔒', titulo: 'Tipos y restricciones' }
      ] },
      { nombre: 'Examen', items: [
        { ruta: 'marcas/examen', icono: '🚗', titulo: 'Ejercicio tipo examen' },
        { ruta: 'marcas/traductor', icono: '🪄', titulo: 'Del enunciado al código' },
        { ruta: 'marcas/ejercicios', icono: '🏋️', titulo: 'Ejercicios resueltos' }
      ] },
      { nombre: 'Repasar', items: [
        { ruta: 'marcas/chuleta', icono: '📄', titulo: 'Chuleta de XSD' },
        { ruta: 'marcas/test', icono: '✅', titulo: 'Test y tarjetas' }
      ] },
      { nombre: 'Tests por unidad', items: [
        { ruta: 'marcas/test-ud1', icono: '📝', titulo: 'Test UD1 · XML' },
        { ruta: 'marcas/test-ud2', icono: '📝', titulo: 'Test UD2 · DTD y XSD' }
      ] }
    ]
  });

  /* Preparada para más adelante: todavía sin contenido. */
  App.asignaturas.push({
    id: 'bbdd', pronto: true,
    icono: '🗄️', color: '#10b981', color2: '#14b8a6',
    nombre: 'Bases de datos',
    resumen: 'Pendiente de añadir el material.',
    etiquetas: []
  });

  App.asignaturas.push({
    id: 'hardware',
    icono: '🖥️', color: '#f59e0b', color2: '#ef4444',
    nombre: 'Fundamentos de hardware',
    resumen: 'UT1 y UT2 · Arquitectura, componentes, software, malware, mantenimiento y compresión.',
    etiquetas: ['Componentes', 'Malware', 'Huffman', 'Proyectos'],
    grupos: [
      { nombre: 'Empieza aquí', items: [
        { ruta: 'hardware', icono: '🧭', titulo: 'Guía de estudio' }
      ] },
      { nombre: 'UT1 · Hardware', items: [
        { ruta: 'hardware/arquitectura', icono: '🧠', titulo: 'Arquitectura del ordenador' },
        { ruta: 'hardware/componentes', icono: '🔌', titulo: 'Componentes y conectores' }
      ] },
      { nombre: 'UT2 · Software', items: [
        { ruta: 'hardware/software', icono: '💿', titulo: 'Software y sistemas operativos' },
        { ruta: 'hardware/malware', icono: '🦠', titulo: 'Malware y antivirus' },
        { ruta: 'hardware/mantenimiento', icono: '🧰', titulo: 'Mantenimiento y copias' },
        { ruta: 'hardware/compresion', icono: '🗜️', titulo: 'Compresión: RLE y Huffman' }
      ] },
      { nombre: 'Proyectos', items: [
        { ruta: 'hardware/proyectos', icono: '📝', titulo: 'Los 3 proyectos' }
      ] },
      { nombre: 'Repasar', items: [
        { ruta: 'hardware/test', icono: '✅', titulo: 'Test, tarjetas y preguntas' }
      ] }
    ]
  });
})();
