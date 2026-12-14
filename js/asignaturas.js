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
      { nombre: 'Tests por unidad', items: [
        { ruta: 'marcas/test-ud1', icono: '1️⃣', titulo: 'Test unidad 1' },
        { ruta: 'marcas/test-ud2', icono: '2️⃣', titulo: 'Test unidad 2' }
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
      ] }
    ]
  });

  App.asignaturas.push({
    id: 'bbdd',
    icono: '🗄️', color: '#10b981', color2: '#14b8a6',
    nombre: 'Bases de datos',
    resumen: 'Modelo entidad-relación y SQL (MySQL) · Tipo test de 50 preguntas con −1/3.',
    etiquetas: ['E-R', 'SQL', 'JOIN', 'Subconsultas', 'Simulacro'],
    grupos: [
      { nombre: 'Empieza aquí', items: [
        { ruta: 'bbdd', icono: '🧭', titulo: 'Guía de estudio' },
        { ruta: 'bbdd/conceptos', icono: '💡', titulo: 'Conceptos básicos' }
      ] },
      { nombre: 'Modelo entidad-relación', items: [
        { ruta: 'bbdd/er-basico', icono: '🔷', titulo: 'Entidades, atributos y relaciones' },
        { ruta: 'bbdd/er-cardinalidad', icono: '🔢', titulo: 'Cardinalidades' },
        { ruta: 'bbdd/er-avanzado', icono: '🧩', titulo: 'E-R avanzado' },
        { ruta: 'bbdd/er-tablas', icono: '🔁', titulo: 'Del E-R a tablas' },
        { ruta: 'bbdd/er-ejercicios', icono: '✏️', titulo: 'Ejercicios E-R resueltos' }
      ] },
      { nombre: 'SQL', items: [
        { ruta: 'bbdd/ventas', icono: '🛒', titulo: 'La base de datos ventas' },
        { ruta: 'bbdd/tablas', icono: '🏗️', titulo: 'Crear tablas' },
        { ruta: 'bbdd/insert', icono: '➕', titulo: 'INSERT' },
        { ruta: 'bbdd/modificar', icono: '✂️', titulo: 'UPDATE, DELETE, TRUNCATE y DROP' },
        { ruta: 'bbdd/select', icono: '🔍', titulo: 'SELECT y WHERE' },
        { ruta: 'bbdd/join', icono: '🔗', titulo: 'JOIN: unir tablas' },
        { ruta: 'bbdd/agrupar', icono: '📊', titulo: 'GROUP BY y HAVING' },
        { ruta: 'bbdd/subconsultas', icono: '🪆', titulo: 'Subconsultas' }
      ] },
      { nombre: 'Examen', items: [
        { ruta: 'bbdd/consejos', icono: '🎯', titulo: 'Consejos para el tipo test' },
        { ruta: 'bbdd/examenes', icono: '📄', titulo: 'Los exámenes del profesor' },
        { ruta: 'bbdd/simulacro', icono: '⏱️', titulo: 'Simulacro de 50 preguntas' },
        { ruta: 'bbdd/repaso', icono: '🃏', titulo: 'Tarjetas y chuleta' }
      ] }
    ]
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
        { ruta: 'hardware/test', icono: '✅', titulo: 'Test 1 · Repaso general' },
        { ruta: 'hardware/test2', icono: '🧠', titulo: 'Test 2 · Procesador, memoria y buses' },
        { ruta: 'hardware/test3', icono: '🔌', titulo: 'Test 3 · Componentes y conectores' },
        { ruta: 'hardware/test4', icono: '🦠', titulo: 'Test 4 · Software, SO y malware' },
        { ruta: 'hardware/test5', icono: '🗜️', titulo: 'Test 5 · Mantenimiento y compresión' },
        { ruta: 'hardware/mixto-a', icono: '🎲', titulo: 'Test mixto A · 50 preguntas' },
        { ruta: 'hardware/mixto-b', icono: '🎯', titulo: 'Test mixto B · 50 preguntas' }
      ] }
    ]
  });
})();
