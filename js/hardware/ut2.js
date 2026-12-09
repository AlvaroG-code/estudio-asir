/* UT2 · Software de utilidad y propósito general. */
(function () {
  'use strict';
  function k(t) { return '<code>' + UI.esc(t) + '</code>'; }

  /* ───────── Software y sistemas operativos ───────── */
  App.pagina('hardware/software', {
    titulo: 'Software y sistemas operativos',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">UT2 · 1 de 4</div><h1>Software y sistemas operativos</h1>' +
        '<p class="entrada">El software son los programas, datos e instrucciones que le dicen al hardware qué hacer. Aquí hay que saber clasificarlo de dos formas: por su función y por su licencia.</p>' +

        '<h2>1. Según su función</h2>' +
        UI.tabla(['Tipo', 'Para qué sirve', 'Ejemplos'], [
          ['<b>De sistema</b>', 'Gestiona el hardware y sirve de base a los demás', 'Sistema operativo, drivers, firmware/UEFI'],
          ['<b>De utilidad</b>', 'Mantiene, protege y optimiza el sistema', 'Antivirus, compresores, copias de seguridad, gestores de particiones'],
          ['<b>De aplicación</b>', 'Hace tareas concretas del usuario', 'Procesador de textos, navegador, ERP'],
          ['<b>De programación</b>', 'Sirve para crear otros programas', 'Compiladores, intérpretes, IDE, depuradores']
        ]) +
        UI.aviso('tip', 'Recuerda', '<p>El software de utilidad no hace falta para que el equipo arranque, pero sí para que funcione seguro y rápido con el tiempo.</p>') +
        '<p><b>Propósito general:</b> para muchos usuarios y tareas comunes (una hoja de cálculo). <b>Propósito específico</b> (a medida o vertical): para un sector o empresa concreta (el programa de una clínica dental).</p>' +

        '<h2>2. Según su licencia</h2><p>La licencia es el contrato que dice qué puedes hacer con el programa: usarlo, copiarlo, modificarlo o repartirlo.</p>' +
        UI.tabla(['Licencia', '¿Gratis?', '¿Código abierto?', 'La clave', 'Ejemplo'], [
          ['Propietario', 'No', 'No', 'Compras el derecho a usarlo, no el programa', 'Windows, Office'],
          ['Software libre', 'Puede', 'Sí', 'Las 4 libertades: usar, estudiar, distribuir y mejorar', 'GNU/Linux, LibreOffice'],
          ['Código abierto', 'Casi siempre', 'Sí', 'Destaca las ventajas técnicas de abrir el código', 'Firefox, Apache'],
          ['Freeware', 'Sí', 'No', 'Gratis pero cerrado', 'Adobe Reader'],
          ['Shareware', 'De prueba', 'No', 'Limitado en tiempo o funciones; luego se paga', 'WinRAR'],
          ['Adware', 'Sí', 'No', 'Se paga con publicidad', 'Muchas apps móviles'],
          ['Dominio público', 'Sí', 'Depende', 'Sin derechos de autor', 'Programas cuyo autor renunció a sus derechos']
        ]) +
        UI.aviso('ojo', 'Libre no es gratis', '<p>«Libre» habla de lo que puedes hacer con el programa, no del precio. <b>GPL</b> obliga a que las versiones modificadas sigan siendo libres (eso es el <b>copyleft</b>). MIT, BSD y Apache son más permisivas.</p>') +

        '<h2>3. El sistema operativo</h2><p>El entorno operativo es el ambiente que el sistema operativo ofrece para trabajar con el hardware. Sus funciones:</p>' +
        UI.tabla(['Función', 'Qué hace'], [
          ['Procesos', 'Decide qué programa usa la CPU y cuánto tiempo'], ['Memoria', 'Reparte la RAM; usa memoria virtual cuando falta'],
          ['Archivos', 'Organiza el disco con un sistema de archivos (NTFS, ext4, APFS, FAT32…)'], ['Dispositivos de E/S', 'Habla con el hardware mediante los drivers'],
          ['Seguridad y usuarios', 'Cuentas, permisos y accesos'], ['Interfaz', 'Permite al usuario dar órdenes']
        ]) +
        '<p><b>Capas</b>, de abajo arriba: hardware → <b>kernel</b> (núcleo, controla el hardware) → servicios y bibliotecas → shell y aplicaciones. Cada capa solo habla con la de al lado.</p>' +
        UI.tabla(['Interfaz', 'Cómo se usa', 'A favor', 'En contra', 'Ejemplo'], [
          ['CLI (comandos)', 'Escribiendo órdenes', 'Rápida, se automatiza, gasta poco', 'Hay que memorizar comandos', 'Bash, PowerShell, CMD'],
          ['GUI (gráfica)', 'Ventanas, iconos y ratón', 'Intuitiva', 'Gasta más recursos', 'Escritorio de Windows, GNOME, KDE'],
          ['Táctil / NUI', 'Gestos y voz', 'Natural en móviles', 'Menos precisa para tareas técnicas', 'Android, iOS']
        ]) +
        UI.tabla(['Se clasifican por…', 'Tipos'], [
          ['Usuarios', 'Monousuario o multiusuario (servidores)'], ['Tareas', 'Monotarea (MS-DOS) o multitarea (todos los actuales)'],
          ['Procesadores', 'Monoprocesador o multiprocesador'], ['Uso', 'Escritorio, servidor, móvil, embebido (routers, electrodomésticos) y tiempo real (RTOS)']
        ]) +
        UI.tabla(['Sistema', 'Licencia', 'Núcleo', 'Sistema de archivos', 'Uso'], [
          ['Windows 11 / Server', 'Propietaria', 'Windows NT (híbrido)', 'NTFS, ReFS', 'Escritorio y empresa; servidores con Active Directory'],
          ['GNU/Linux', 'Libre (GPL)', 'Linux (monolítico modular)', 'ext4, XFS, Btrfs', 'Servidores, nube, desarrollo'],
          ['macOS', 'Propietaria', 'XNU (híbrido, base Unix)', 'APFS', 'Escritorio y diseño en Apple'],
          ['Android', 'Código abierto + servicios propietarios', 'Linux', 'ext4, F2FS', 'Móviles y tabletas'],
          ['iOS / iPadOS', 'Propietaria', 'XNU', 'APFS', 'Móviles y tabletas Apple']
        ]) +
        UI.aviso('tip', 'Distribución de Linux', '<p>Una distribución es el núcleo Linux + herramientas GNU + un gestor de paquetes + un escritorio, todo empaquetado junto (Ubuntu, Debian, Red Hat…).</p>') +

        '<h2>4. Virtualización</h2><p>Ejecutar varios sistemas operativos (máquinas virtuales) en un mismo equipo físico gracias a un <b>hipervisor</b>.</p>' +
        UI.tabla(['Tipo', 'Dónde se instala', 'Ejemplos'], [
          ['Hipervisor tipo 1 (nativo, bare metal)', 'Directamente sobre el hardware', 'VMware ESXi, Proxmox VE, Hyper-V'],
          ['Hipervisor tipo 2 (alojado)', 'Encima de un sistema operativo', 'VirtualBox, VMware Workstation'],
          ['Contenedores', 'Comparten el núcleo del anfitrión y solo aíslan la aplicación', 'Docker']
        ]) +

        '<h2>5. Aplicaciones del mercado</h2>' +
        UI.tabla(['Categoría', 'Propietario', 'Libre o gratuito'], [
          ['Ofimática', 'Microsoft 365, Google Workspace', 'LibreOffice, OnlyOffice'], ['Navegador', 'Chrome, Edge, Safari', 'Firefox, Chromium'],
          ['Correo y comunicación', 'Outlook, Teams, Zoom', 'Thunderbird, Jitsi Meet'], ['Imagen', 'Photoshop, Illustrator', 'GIMP, Inkscape, Krita'],
          ['Multimedia', 'Premiere, Final Cut Pro', 'VLC, Audacity, Kdenlive, OBS'], ['3D y CAD', 'AutoCAD, SolidWorks', 'FreeCAD, Blender'],
          ['Bases de datos', 'Oracle, SQL Server, Access', 'MySQL, MariaDB, PostgreSQL, SQLite'], ['Empresa', 'SAP (ERP), Salesforce (CRM)', 'Odoo, Dolibarr'],
          ['PDF', 'Adobe Acrobat', 'Okular, SumatraPDF'], ['Programar', 'Visual Studio, IntelliJ IDEA Ultimate', 'Visual Studio Code, Eclipse'], ['Compresión', 'WinRAR', '7-Zip, PeaZip']
        ]) +
        UI.tabla(['Modelo', 'Qué es'], [
          ['Escritorio', 'Se instala y funciona sin conexión'], ['Web', 'Se usa desde el navegador, sin instalar'], ['SaaS', 'Suscripción y uso desde la nube (Microsoft 365, Canva)'],
          ['Portable', 'Se ejecuta sin instalar, por ejemplo desde un USB'], ['Tienda', 'Microsoft Store, App Store, Google Play, apt, Flatpak, Snap']
        ]) +
        '<p>Para elegir una aplicación hay que mirar: coste de licencias, compatibilidad (sistema y formatos), requisitos de hardware, soporte técnico y seguridad (que se actualice).</p>' +
        '<h2>Compruébalo</h2><div id="sw-quiz"></div>';

      UI.quiz(c.querySelector('#sw-quiz'), { id: 'hw-licencias', preguntas: [
        { p: 'WinRAR se puede usar gratis un tiempo y luego te pide pagar. ¿Qué licencia es?', ops: ['Freeware', 'Shareware', 'Software libre', 'Dominio público'], ok: 1, exp: 'Shareware: de prueba, limitado en tiempo o funciones, y después se paga.' },
        { p: '¿Cuál de estas afirmaciones es correcta?', ops: ['Todo el software libre es gratis', 'El freeware tiene el código abierto', 'Software libre se refiere a las libertades, no al precio', 'El shareware es software libre'], ok: 2, exp: 'Libre habla de lo que puedes hacer con el programa. Puede ser de pago.' },
        { p: 'VirtualBox instalado en tu Windows es un hipervisor…', ops: ['de tipo 1', 'de tipo 2', 'contenedor', 'bare metal'], ok: 1, exp: 'Va encima de un sistema operativo anfitrión: tipo 2. Los de tipo 1 van sobre el hardware.' },
        { p: '¿Qué parte del sistema operativo controla directamente el hardware?', ops: ['La shell', 'El kernel', 'La GUI', 'Los drivers del usuario'], ok: 1, exp: 'El kernel o núcleo está justo encima del hardware.' }
      ] });
    }
  });

  /* ───────── Malware y antivirus ───────── */
  App.pagina('hardware/malware', {
    titulo: 'Malware y antivirus',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">UT2 · 2 de 4</div><h1>Malware y antivirus</h1>' +
        '<p class="entrada">Malware es cualquier programa hecho para dañar, robar información o tomar el control de un equipo sin permiso. «Virus» es solo un tipo, aunque se use para todo.</p>' +

        '<h2>1. Cómo se propagan: virus, gusano y troyano</h2>' +
        UI.tabla(['Tipo', 'Cómo se propaga', '¿Necesita un archivo?', 'La clave'], [
          ['<b>Virus</b>', 'Se pega a un archivo y se activa al ejecutarlo', 'Sí', 'Necesita que el usuario lo ejecute; infecta otros archivos'],
          ['<b>Gusano</b>', 'Se copia solo por la red aprovechando fallos', 'No', 'Se replica solo y satura redes'],
          ['<b>Troyano</b>', 'Se disfraza de programa legítimo', 'No (es el propio programa)', 'No se replica; abre la puerta a otros ataques']
        ]) +
        UI.aviso('tip', 'Para memorizar', '<p>Virus: <b>necesita huésped y tu clic</b>. Gusano: <b>va solo por la red</b>. Troyano: <b>se disfraza</b>.</p>') +

        '<h2>2. Qué hacen una vez dentro</h2>' +
        UI.tabla(['Tipo', 'Qué hace', 'Cómo lo notas'], [
          ['Ransomware', 'Cifra tus archivos y pide un rescate', 'Extensiones raras y una nota de rescate'], ['Spyware', 'Espía y roba datos', 'Lentitud, tráfico de red raro'],
          ['Keylogger', 'Graba lo que tecleas para robar contraseñas', 'Casi no se nota'], ['Adware', 'Publicidad no deseada', 'Ventanas emergentes, cambios en el navegador'],
          ['Rootkit', 'Se esconde en lo más profundo del sistema', 'Difícil de ver con el sistema arrancado'], ['Backdoor', 'Acceso remoto saltándose la contraseña', 'Conexiones entrantes no autorizadas'],
          ['Bot / botnet', 'Convierte el equipo en un zombi controlado a distancia', 'Mucho uso de red y CPU sin motivo'], ['Cryptojacking', 'Usa tu CPU o GPU para minar criptomonedas', 'CPU al 100 %, ventiladores a tope'],
          ['Hijacker', 'Secuestra el navegador (inicio, buscador)', 'Los cambios vuelven aunque los quites'], ['Scareware', 'Te asusta con falsas infecciones para que pagues', 'Avisos alarmistas de un «antivirus» que no instalaste']
        ]) +
        '<p>Un mismo malware puede ser varias cosas a la vez: un troyano que instala un keylogger y mete el equipo en una botnet.</p>' +
        UI.tabla(['Virus según dónde se esconde', 'Qué infecta'], [
          ['De arranque (boot)', 'El sector de arranque (MBR): se carga antes que el sistema'], ['De archivo', 'Ejecutables (.exe, .com)'], ['De macro', 'Macros de documentos de Office'],
          ['Residente', 'Se queda en la RAM e infecta lo que abres'], ['Polimórfico', 'Cambia su código en cada infección para que no lo detecten por firma'], ['Multipartito', 'El arranque y los archivos a la vez']
        ]) +
        '<div class="dos"><div class="tarjeta"><h3>Por dónde entra</h3><ul><li>Correos con adjuntos o enlaces (phishing)</li><li>Descargas pirata o de webs no oficiales</li><li>Memorias USB</li><li>Fallos sin parchear</li><li>Webs comprometidas (drive-by download)</li><li>Wi-Fi públicas</li></ul></div>' +
        '<div class="tarjeta"><h3>Síntomas</h3><ul><li>Va mucho más lento sin motivo</li><li>Aparecen programas o barras que no instalaste</li><li>El antivirus o el firewall se desactivan solos</li><li>Archivos que desaparecen o no se abren</li><li>Actividad de disco o red sin usar el equipo</li><li>Tus contactos reciben mensajes que no enviaste</li></ul></div></div>' +
        UI.aviso('ojo', 'Ojo', '<p>El phishing y la ingeniería social <b>no son malware</b>: son engaños para que instales algo o des tus datos. El eslabón más débil suele ser la persona.</p>') +

        '<h2>3. El antivirus</h2><p>Previene, detecta y elimina malware de todo tipo (por eso también se llama antimalware; en empresas, EPP o EDR).</p>' +
        UI.tabla(['Componente', 'Qué hace'], [
          ['Motor de análisis', 'Examina archivos, memoria y procesos'], ['Base de firmas', 'Las «huellas» del malware conocido; se actualiza varias veces al día'],
          ['Protección en tiempo real', 'Vigila todo lo que se abre, descarga o ejecuta'], ['Escáner bajo demanda', 'El análisis que lanzas tú (rápido, completo o personalizado)'],
          ['Cuarentena', 'Zona aislada donde guarda lo sospechoso sin que pueda ejecutarse'], ['Actualización', 'Descarga firmas nuevas y mejoras del motor']
        ]) +
        UI.tabla(['Técnica de detección', 'Cómo funciona', 'A favor', 'En contra'], [
          ['Firmas', 'Compara el archivo con huellas (hash) conocidas', 'Rápida y muy fiable', 'No ve malware nuevo (día cero) ni polimórfico'],
          ['Heurística', 'Busca código con pinta de malware', 'Detecta variantes nuevas', 'Falsos positivos'],
          ['Comportamiento', 'Vigila lo que hace al ejecutarse (cifrar muchos archivos, tocar el registro)', 'Para malware desconocido', 'Actúa cuando ya se está ejecutando'],
          ['Sandbox', 'Lo ejecuta en un entorno aislado para ver qué hace', 'Sin riesgo', 'Más lento'],
          ['Nube e IA', 'Consulta la reputación y usa modelos entrenados', 'Muy actualizada', 'Necesita conexión']
        ]) +
        UI.aviso('tip', 'Falso positivo y falso negativo', '<p><b>Falso positivo:</b> marca como malware un archivo limpio. <b>Falso negativo:</b> deja pasar un malware real. Ningún antivirus detecta el 100 %.</p>') +
        '<p>Al encontrar algo puede <b>desinfectar</b> (quita el código malo y recupera el archivo), <b>poner en cuarentena</b> (se puede restaurar si era un falso positivo), <b>eliminar</b> o <b>ignorar</b> (solo si estás seguro).</p>' +
        UI.tabla(['Otra herramienta', 'Qué protege'], [
          ['Cortafuegos (firewall)', 'Filtra las conexiones de red según reglas'], ['Antispyware (Malwarebytes)', 'Complementa al antivirus'], ['Antispam', 'Correo no deseado y gran parte del phishing'],
          ['Filtros de navegación', 'Bloquean webs maliciosas'], ['Antivirus de rescate', 'Arranca desde USB para limpiar un sistema que no arranca o con rootkit'], ['Analizadores en línea (VirusTotal)', 'Pasan un archivo por decenas de motores a la vez']
        ]) +
        '<h3>Buenas prácticas</h3><ul><li>Todo actualizado: sistema, aplicaciones y antivirus.</li><li>Usar una cuenta estándar, no de administrador.</li><li>Desconfiar de adjuntos y enlaces inesperados.</li><li>Descargar solo de fuentes oficiales.</li>' +
        '<li>Copias de seguridad con la regla <b>3-2-1</b>: 3 copias, en 2 soportes distintos, 1 fuera de la oficina.</li><li>Nunca dos antivirus residentes a la vez.</li></ul>' +
        '<h2>¿Qué malware es?</h2><div id="mw-quiz"></div>';

      UI.quiz(c.querySelector('#mw-quiz'), { id: 'hw-malware-casos', preguntas: [
        { p: 'Todos tus documentos acaban en .locked y aparece una nota pidiendo bitcoins.', ops: ['Spyware', 'Ransomware', 'Adware', 'Gusano'], ok: 1, exp: 'Cifra los archivos y pide rescate: ransomware. Lo que salva es tener copias de seguridad 3-2-1 y el sistema actualizado.' },
        { p: 'El ventilador va a tope y la CPU está al 100 % aunque no estás haciendo nada.', ops: ['Cryptojacking', 'Keylogger', 'Hijacker', 'Virus de macro'], ok: 0, exp: 'Está usando tu procesador para minar criptomonedas.' },
        { p: 'Se descargó un «crack» de un juego y, desde entonces, alguien entra en el equipo de forma remota.', ops: ['Gusano', 'Troyano con backdoor', 'Scareware', 'Adware'], ok: 1, exp: 'Se disfrazó de programa legítimo (troyano) y abrió una puerta trasera.' },
        { p: 'Un malware se extiende por todos los equipos de la red sin que nadie abra nada.', ops: ['Virus', 'Troyano', 'Gusano', 'Rootkit'], ok: 2, exp: 'Se replica solo por la red: gusano. El virus necesita que alguien ejecute el archivo.' },
        { p: 'La página de inicio del navegador cambia sola a un buscador raro y vuelve aunque la quites.', ops: ['Hijacker', 'Ransomware', 'Botnet', 'Keylogger'], ok: 0, exp: 'Secuestra el navegador: hijacker.' },
        { p: 'Un malware cambia su código en cada infección y el antivirus por firmas no lo ve. ¿Qué técnica lo pillaría?', ops: ['Firmas actualizadas', 'Heurística y comportamiento', 'Desfragmentar', 'Cuarentena'], ok: 1, exp: 'Es polimórfico: no tiene una firma fija. Se detecta por lo que parece (heurística) o por lo que hace (comportamiento).' }
      ] });
    }
  });

  /* ───────── Mantenimiento y copias ───────── */
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

  App.pagina('hardware/mantenimiento', {
    titulo: 'Mantenimiento y copias',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">UT2 · 3 de 4</div><h1>Mantenimiento y copias</h1>' +
        '<p class="entrada">Las utilidades sirven para que el sistema vaya rápido, esté ordenado, seguro y se pueda recuperar. Muchas vienen con el propio sistema.</p>' +

        '<h2>1. Administración: Windows y Linux</h2>' +
        UI.tabla(['Tarea', 'Windows', 'Linux'], [
          ['Procesos y consumo', 'Administrador de tareas (Ctrl+Mayús+Esc), Monitor de recursos', k('top') + ', ' + k('htop') + ', ' + k('ps aux')],
          ['Servicios', k('services.msc'), k('systemctl status / start / stop')], ['Registros (logs)', 'Visor de eventos (' + k('eventvwr.msc') + ')', k('journalctl') + ', ' + k('/var/log')],
          ['Usuarios y grupos', k('lusrmgr.msc'), k('useradd') + ', ' + k('usermod') + ', ' + k('passwd')], ['Información del hardware', k('msinfo32') + ', ' + k('systeminfo'), k('lshw') + ', ' + k('lscpu') + ', ' + k('lsblk') + ', ' + k('uname -a')],
          ['Programas al iniciar', 'Administrador de tareas › Inicio', k('systemctl list-unit-files')]
        ]) +
        '<p>De terceros: <b>CPU-Z, HWiNFO, Speccy</b> (hardware), <b>CrystalDiskInfo</b> (salud del disco con S.M.A.R.T.) y <b>Sysinternals</b> (Process Explorer, Autoruns).</p>' +

        '<h2>2. Discos y particiones</h2>' +
        UI.tabla(['', 'MBR', 'GPT'], [['Particiones', 'Máximo 4 primarias', 'Hasta 128 en Windows'], ['Tamaño de disco', 'Hasta 2 TB', 'Discos enormes'], ['Arranque', 'BIOS clásica', 'Necesario con UEFI']]) +
        '<ul><li><b>Particionar:</b> dividir un disco en zonas independientes.</li><li><b>Formatear:</b> crear un sistema de archivos. El rápido solo borra el índice; el completo además revisa los sectores.</li>' +
        '<li>Herramientas: Administración de discos (' + k('diskmgmt.msc') + '), ' + k('diskpart') + '; en Linux ' + k('fdisk') + ', ' + k('parted') + ', GParted.</li></ul>' +

        '<h2>3. Mantenimiento</h2>' +
        UI.tabla(['Utilidad', 'Qué hace', 'Cuándo'], [
          ['Liberador de espacio', 'Borra temporales y cachés', 'Cuando falta espacio'], ['Desfragmentador', 'Junta los trozos de cada archivo para que el HDD los lea seguidos', 'De vez en cuando, <b>solo en HDD</b>'],
          ['TRIM', 'Le dice al SSD qué bloques ya no se usan', 'Automático en SSD'], ['Comprobar errores', 'Repara errores y sectores defectuosos (' + k('chkdsk /f /r') + ', ' + k('fsck') + ')', 'Tras apagones o fallos de lectura'],
          ['Actualizaciones', 'Corrigen fallos y agujeros (Windows Update, ' + k('apt update && apt upgrade') + ')', 'Siempre, programadas'], ['Desinstaladores', 'Quitan programas y sus restos', 'Al quitar software']
        ]) +
        UI.aviso('mal', 'Nunca desfragmentes un SSD', '<p>No va más rápido y gasta ciclos de escritura, así que dura menos. En SSD el sistema usa TRIM.</p>') +

        '<h2>4. Copias de seguridad</h2>' +
        UI.tabla(['Tipo', 'Qué copia', 'A favor', 'En contra'], [
          ['<b>Completa</b>', 'Todo', 'Restaurar es fácil', 'Lenta y ocupa mucho'],
          ['<b>Incremental</b>', 'Lo cambiado desde la <b>última copia de cualquier tipo</b>', 'La más rápida y pequeña', 'Para restaurar: la completa + <b>todas</b> las incrementales'],
          ['<b>Diferencial</b>', 'Lo cambiado desde la <b>última completa</b>', 'Para restaurar: la completa + <b>la última</b> diferencial', 'Crece cada día hasta la siguiente completa']
        ]) +
        '<div class="tarjeta"><h3>¿Qué copias necesito para restaurar?</h3><p>La completa se hace el domingo. Elige el tipo del resto de días y el día en que falla el disco.</p>' +
        '<div class="campos"><label class="campo">Resto de días<select id="cs-tipo"><option value="incremental">Incrementales</option><option value="diferencial">Diferenciales</option></select></label>' +
        '<label class="campo">Falla el disco el…<select id="cs-dia">' + DIAS.slice(1).map(function (d, i) { return '<option value="' + (i + 1) + '"' + (i === 4 ? ' selected' : '') + '>' + d + '</option>'; }).join('') + '</select></label></div><div id="cs-res"></div></div>' +
        '<p>Una <b>imagen de disco</b> (clonado) copia el disco entero, sistema incluido, sector a sector: Clonezilla, Macrium Reflect, ' + k('dd') + '. Para copiar carpetas en Linux, ' + k('rsync') + '.</p>' +

        '<h2>5. Reparación y recuperación</h2>' +
        UI.tabla(['Herramienta', 'Para qué'], [
          ['Puntos de restauración', 'Devuelven la configuración de Windows a un momento anterior, sin tocar tus documentos'], ['WinRE', 'Entorno de recuperación: reparar el inicio, consola, restablecer'],
          [k('sfc /scannow'), 'Repara archivos de Windows dañados'], [k('DISM /Online /Cleanup-Image /RestoreHealth'), 'Repara la imagen del sistema'],
          [k('bootrec') + ' / ' + k('grub-install') + ', ' + k('update-grub'), 'Reparar el arranque en Windows / Linux'], ['Live USB (Hiren\'s, SystemRescue)', 'Trabajar sobre un sistema que no arranca'],
          ['TestDisk / PhotoRec', 'Recuperar particiones / archivos borrados'], ['MemTest86, S.M.A.R.T., Prime95', 'Diagnosticar RAM, discos y estabilidad']
        ]) +
        UI.aviso('ojo', 'El orden ante un equipo que falla', '<p><b>Diagnosticar → copiar los datos → reparar → comprobar.</b> Nunca repares un disco dudoso sin haber salvado antes los datos.</p>');

      var tipo = c.querySelector('#cs-tipo'), dia = c.querySelector('#cs-dia'), res = c.querySelector('#cs-res');
      function calcular() {
        var ult = +dia.value - 1, hechos = DIAS.slice(0, ult + 1), hacen = HwAlgo.restaurar(tipo.value, hechos, ult);
        res.innerHTML = '<div class="copias">' + DIAS.map(function (d, i) {
          var cls = i > ult ? (i === ult + 1 ? 'falla' : 'nada') : (hacen.indexOf(d) >= 0 ? 'usa' : 'sobra');
          var et = i === 0 ? 'Completa' : i === ult + 1 ? '💥 Falla' : i > ult ? '—' : (tipo.value === 'incremental' ? 'Incremental' : 'Diferencial');
          return '<div class="copia ' + cls + '"><b>' + d + '</b><small>' + et + '</small></div>';
        }).join('') + '</div><p><b>Necesitas ' + hacen.length + (hacen.length === 1 ? ' copia' : ' copias') + ':</b> ' + hacen.join(', ') + '.</p>' +
          '<p class="suave">' + (tipo.value === 'incremental' ? 'Cada incremental solo tiene lo del día anterior: hacen falta todas, en orden.' : 'La última diferencial ya tiene todo lo cambiado desde el domingo: basta con ella y la completa.') + '</p>';
      }
      tipo.addEventListener('change', calcular); dia.addEventListener('change', calcular);
      calcular();
    }
  });

  /* ───────── Compresión ───────── */
  function arbolHtml(n) {
    if (!n) return '';
    if (n.hoja) return '<li><span class="nodo"><b>' + UI.esc(n.s) + '</b><small>' + n.f + '</small></span></li>';
    return '<li><span class="nodo"><span class="marca-comp">' + n.f + '</span></span><ul>' +
      (n.iz ? arbolHtml(n.iz).replace('<li>', '<li><small class="rama">0</small> ') : '') + (n.de ? arbolHtml(n.de).replace('<li>', '<li><small class="rama">1</small> ') : '') + '</ul></li>';
  }

  App.pagina('hardware/compresion', {
    titulo: 'Compresión: RLE y Huffman',
    render: function (c) {
      c.innerHTML =
        '<div class="ceja">UT2 · 4 de 4</div><h1>Compresión: RLE y Huffman</h1>' +
        '<p class="entrada">Comprimir es quitar la <b>redundancia</b>: la información repetida o que se puede adivinar. Así los archivos ocupan menos y se envían antes.</p>' +

        '<h2>1. Con pérdida y sin pérdida</h2>' +
        UI.tabla(['', 'Sin pérdida (lossless)', 'Con pérdida (lossy)'], [
          ['¿Recuperas el original exacto?', 'Sí, bit a bit', 'No: se tira información que apenas se nota'], ['Cuánto reduce', 'Moderado', 'Mucho'],
          ['Para qué', 'Documentos, programas, bases de datos, copias', 'Fotos, audio y vídeo'], ['Formatos', 'ZIP, 7z, RAR, gz, PNG, FLAC', 'JPEG, MP3, AAC, MP4']
        ]) +
        UI.aviso('tip', 'Recuerda', '<p>Los compresores de archivos (ZIP, 7z, RAR) siempre comprimen <b>sin pérdida</b>: un programa con un solo bit cambiado ya no funcionaría.</p>') +

        '<h2>2. RLE: contar repeticiones</h2><p>Cambia cada serie de símbolos iguales por <b>cuántos hay + el símbolo</b>. Va muy bien con muchas repeticiones seguidas y fatal si no las hay.</p>' +
        '<div class="tarjeta"><div class="campos"><label class="campo">Texto<input type="text" id="rl-in" class="mono" value="AAAAABBBCCCCCC" style="width:18rem"></label></div><div id="rl-res"></div></div>' +

        '<h2>3. Huffman: códigos cortos para lo que más se repite</h2>' +
        '<p>En ASCII cada letra ocupa 8 bits. Huffman da códigos <b>cortos</b> a las letras que más salen y <b>largos</b> a las que menos.</p>' +
        UI.pasos([
          { t: 'Cuenta', d: 'Cuántas veces aparece cada letra.' },
          { t: 'Junta las dos menores', d: 'Coge las dos letras (o grupos) con menos apariciones y únelas en un nodo que vale la suma.' },
          { t: 'Repite', d: 'Hasta que quede un solo nodo: la raíz del árbol.' },
          { t: 'Lee los códigos', d: 'Desde la raíz: izquierda = 0, derecha = 1. El camino hasta cada letra es su código.' }
        ]) +
        '<div class="tarjeta"><h3>Hazlo con cualquier palabra</h3><p>Hazlo primero en el cuaderno y después compruébalo aquí.</p>' +
        '<div class="campos"><label class="campo">Palabra<input type="text" id="hf-in" class="mono" value="ABRACADABRA" style="width:16rem"></label>' +
        '<button type="button" class="btn sec mini" data-hf="ABRACADABRA">ABRACADABRA</button><button type="button" class="btn sec mini" data-hf="MISSISSIPPI">MISSISSIPPI</button></div>' +
        '<label class="campo" style="flex-direction:row;align-items:center;gap:.4rem"><input type="checkbox" id="hf-ver"> Enseñar la solución</label><div id="hf-res"></div></div>' +
        UI.aviso('tip', 'Por qué no se lía al descomprimir', '<p>Ningún código es el principio de otro (es un <b>código prefijo</b>). Leyendo los bits seguidos, siempre se sabe dónde acaba cada letra.</p>') +
        UI.aviso('ojo', 'Si te sale otro código', '<p>Cuando hay empates, cada uno puede unir los nodos en otro orden y los códigos cambian. Lo que no cambia es el <b>total de bits</b>: si te da lo mismo, está bien.</p>') +

        '<h2>4. LZ77: referencias a lo ya escrito</h2><p>Busca trozos que ya han salido antes y, en vez de repetirlos, apunta «retrocede X posiciones y copia Y caracteres».</p>' +
        '<div class="tarjeta mono">el perro y el gato <mark>y el</mark> <mark>perro</mark></div>' +
        '<p>La segunda vez que salen «y el» y «perro» solo se guardan referencias (distancia, longitud). Por eso un texto se comprime mucho y un JPEG o un MP4 casi nada: ya están comprimidos y no les queda redundancia.</p>' +

        '<h2>5. Los formatos reales</h2>' +
        UI.tabla(['Formato', 'Algoritmo', 'Licencia', 'Lo que hay que saber'], [
          ['ZIP', 'DEFLATE = LZ77 + Huffman', 'Abierto', 'El más compatible: Windows y macOS lo abren sin instalar nada'],
          ['7z', 'LZMA / LZMA2', 'Libre (7-Zip)', 'Comprime más que ZIP; cifrado AES-256'], ['RAR', 'Propio', 'Propietario (WinRAR, shareware)', 'Registros de recuperación para archivos dañados'],
          ['gzip (.gz)', 'DEFLATE', 'Libre', 'Estándar en Linux; un solo archivo'], ['tar', 'Ninguno: solo empaqueta', 'Libre', 'Une varios archivos en uno; con gzip da .tar.gz'],
          ['bzip2 / xz / zstd', 'BWT + Huffman / LZMA2 / LZ77', 'Libre', 'Distinto equilibrio entre velocidad y compresión']
        ]) +
        UI.aviso('tip', 'Empaquetar no es comprimir', '<p>' + k('tar') + ' empaqueta y ' + k('gzip') + ' comprime. ' + k('tar -czvf copia.tar.gz carpeta/') + ' hace las dos cosas.</p>') +
        '<p>Extras de los compresores: archivos <b>autoextraíbles</b> (SFX), <b>volúmenes divididos</b> (.7z.001, .part1.rar), <b>cifrado</b> (AES-256 en 7z y RAR; el de ZIP clásico es débil) y <b>comprobación de integridad</b> (CRC32).</p>' +

        '<h2>6. Cuánto se ha comprimido</h2><p><b>Ahorro (%) = (1 − comprimido ÷ original) × 100</b>. Al elegir compresor se equilibran tres cosas: cuánto comprime, la velocidad y la memoria que usa.</p>' +
        '<div class="tarjeta"><div class="campos"><label class="campo">Original (MB)<input type="number" id="ah-o" value="50" style="width:7rem"></label><label class="campo">Comprimido (MB)<input type="number" id="ah-c" value="20" style="width:7rem"></label></div><div id="ah-res"></div></div>';

      var rin = c.querySelector('#rl-in'), rres = c.querySelector('#rl-res');
      function rleCalc() {
        var t = rin.value, r = HwAlgo.rle(t);
        rres.innerHTML = t ? '<p class="mono" style="font-size:1.2rem">' + UI.esc(t) + ' → <b>' + UI.esc(r) + '</b></p><p>' + t.length + ' caracteres → ' + r.length + '. ' +
          (r.length < t.length ? '<span class="chip ok">Ha comprimido</span>' : r.length > t.length ? '<span class="chip mal">¡Ha crecido!</span> Sin repeticiones, RLE empeora.' : '<span class="chip ojo">Igual</span>') + '</p>' : '';
      }
      rin.addEventListener('input', rleCalc); rleCalc();

      var hin = c.querySelector('#hf-in'), hver = c.querySelector('#hf-ver'), hres = c.querySelector('#hf-res');
      function hf() {
        var t = hin.value.replace(/\s+/g, '').toUpperCase();
        if (t.length < 2) { hres.innerHTML = '<p class="suave">Escribe una palabra de al menos dos letras.</p>'; return; }
        var r = HwAlgo.huffman(t);
        var frec = UI.tabla(['Letra', 'Veces'], r.tabla.map(function (x) { return ['<b class="mono">' + UI.esc(x.s) + '</b>', x.f]; }));
        if (!hver.checked) { hres.innerHTML = '<p><b>Paso 1:</b> así queda el recuento. Sigue tú en el cuaderno y marca «Enseñar la solución» para comprobar.</p>' + frec; return; }
        hres.innerHTML = '<p><b>Uniones, de la primera a la última:</b></p><ol>' + r.pasos.map(function (p) { return '<li>' + UI.esc(p.a) + ' (' + p.fa + ') + ' + UI.esc(p.b) + ' (' + p.fb + ') = <b>' + p.suma + '</b></li>'; }).join('') + '</ol>' +
          '<div class="dos"><div><p><b>Árbol</b> (0 a la izquierda, 1 a la derecha)</p><ul class="arbol">' + arbolHtml(r.arbol) + '</ul></div><div>' +
          UI.tabla(['Letra', 'Veces', 'Código', 'Bits'], r.tabla.map(function (x) { return ['<b class="mono">' + UI.esc(x.s) + '</b>', x.f, '<span class="mono">' + x.cod + '</span>', x.f + ' × ' + x.cod.length + ' = ' + x.bits]; }).concat([['<b>Total</b>', t.length, '', '<b>' + r.total + ' bits</b>']])) + '</div></div>' +
          UI.aviso('ok', 'Resultado', '<p>En ASCII: ' + t.length + ' × 8 = <b>' + r.ascii + ' bits</b>. Con Huffman: <b>' + r.total + ' bits</b>. Ahorras ' + (r.ascii - r.total) + ' bits, un ' + r.ahorro + ' %.</p>');
      }
      hin.addEventListener('input', hf); hver.addEventListener('change', hf);
      c.querySelectorAll('[data-hf]').forEach(function (b) { b.addEventListener('click', function () { hin.value = b.dataset.hf; hf(); }); });
      hf();

      var ao = c.querySelector('#ah-o'), ac = c.querySelector('#ah-c'), ares = c.querySelector('#ah-res');
      function ah() {
        var o = parseFloat(ao.value), cc = parseFloat(ac.value);
        if (!(o > 0) || !(cc >= 0)) { ares.innerHTML = ''; return; }
        ares.innerHTML = '<p>Ahorro: (1 − ' + cc + ' ÷ ' + o + ') × 100 = <b>' + HwAlgo.ahorro(o, cc) + ' %</b>. Ratio ' + (Math.round(o / cc * 10) / 10 || '∞') + ':1.</p>';
      }
      ao.addEventListener('input', ah); ac.addEventListener('input', ah); ah();
    }
  });
})();
