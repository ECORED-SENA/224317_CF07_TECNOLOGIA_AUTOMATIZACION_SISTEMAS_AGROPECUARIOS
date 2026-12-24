<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 5
        h1 Sistemas GNSS, agricultura de precisión y sistemas de información geográfica
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p.mb-0 La ubicación es una variable clave del monitoreo moderno. Este capítulo presenta los sistemas GNSS, los equipos de agricultura de precisión y los sistemas de información geográfica.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t5/img1.png', alt='' style="width: 500px").m-auto
      #t_5_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 5.1 Sistemas GNSS y equipos de agricultura de precisión
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t5/img2.png')})` }")
        .bloque-texto-g__texto.p-4
          p La agricultura de precisión reconoce que un lote no es homogéneo, pues tiene zonas con más o menos fertilidad, humedad o plagas, y cada una merece un manejo diferente. Para aplicarla es indispensable saber exactamente dónde se toma cada dato y dónde se ejecuta cada labor. Ese es el aporte de los sistemas de navegación global por satélite y de los equipos que se guían con ellos.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Sistemas GNSS: características y tipos
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img20.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 Un #[b sistema global de navegación por satélite (GNSS)] es una constelación de satélites que emiten señales con las que un receptor en tierra calcula su posición, su velocidad y la hora exacta. El receptor mide el tiempo que tarda la señal de cada satélite en llegar y, con al menos cuatro satélites, determina latitud, longitud, altura y la corrección de su reloj. Los sistemas globales en operación son #[b GPS] (Estados Unidos), #[b GLONASS] (Rusia), #[b Galileo] (Unión Europea) y #[b BeiDou] (China); existen además sistemas regionales como QZSS (Japón) y NavIC (India). Los receptores modernos combinan varias constelaciones, lo que mejora la disponibilidad y la precisión.
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 15.
            span Constelaciones GNSS en operación
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Sistema
                  th.ajuste-border-tabla.texto-left Operador
                  th.texto-left Alcance
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold GPS
                  td.ajuste-border-tabla.texto-left Estados Unidos
                  td.texto-left Global
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold GLONASS
                  td.ajuste-border-tabla.texto-left Rusia
                  td.texto-left Global
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Galileo
                  td.ajuste-border-tabla.texto-left China
                  td.texto-left Global
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold BeiDou
                  td.ajuste-border-tabla.texto-left China
                  td.texto-left Global
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold QZSS
                  td.ajuste-border-tabla.texto-left Japón
                  td.texto-left Regional (Asia y Oceanía)
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold NavIC
                  td.ajuste-border-tabla.texto-left India
                  td.texto-left Regional (India y alrededores)
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Segmentos de un sistema GNSS
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1(data-aos="fade-right")
            p.mb-0 Todo GNSS tiene tres segmentos. El #[b segmento espacial] está formado por los satélites; en el caso del GPS, una constelación de al menos 24 satélites operativos en órbitas a unos 20.200 km de altura. El #[b segmento de control] lo integran estaciones terrestres que siguen a los satélites, corrigen sus órbitas y relojes y actualizan los datos que transmiten. El #[b segmento de usuario] lo conforman todos los receptores que captan las señales, desde un teléfono celular hasta el receptor de un tractor con piloto automático (GPS.gov, s.f.).
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t5/img3.png', alt='' style="max-width: 500px").m-auto
      p.mb-5 Un sistema GNSS está formado por tres segmentos que funcionan de manera coordinada.
      .row.justify-content-center.mb-5
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .box___card_sinbordes.h-100.color___2
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t5/img4.png', alt="" ).m-auto
              h4.text-center Segmento espacial
              .box___card_sinbordes_p
                p.mb-0 Está formado por constelación de satélites y su función es emitir señales con su posición y hora.
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .box___card_sinbordes.h-100.color___2
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t5/img5.png', alt="" ).m-auto
              h4.text-center Segmento de control
              .box___card_sinbordes_p
                p.mb-0 Está formado por estaciones de monitoreo y control en tierra y su función es seguir, corregir y actualizar los satélites.
        .col-xl-4.col-md-9(data-aos="fade-left")
          .box___card_sinbordes.h-100.color___2
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t5/img6.png', alt="" ).m-auto
              h4.text-center Segmento de usuario
              .box___card_sinbordes_p
                p.mb-0 Está formado por receptores GNSS y su función es calcular posición, velocidad y tiempo.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Usos, vulnerabilidades e interferencias
      p.mb-5 A continuación, se presenta un video sobre los usos de los sistemas GNSS en la producción agropecuaria, los factores que afectan la calidad de su señal y las interferencias que pueden comprometer la precisión del posicionamiento.
      figure(data-aos="zoom-in").mb-5
        .video
          iframe(width="560" height="315" src="https://www.youtube.com/embed/2L91WMqw96A" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
        figcaption.fit___figcaption-video Video. Usos y vulnerabilidades de los sistemas GNSS en el agro
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Sistemas de aumentación y precisión
      p.mb-5 Un receptor autónomo puede tener un error de algunos metros. Los #[b sistemas de aumentación] mejoran la precisión enviando correcciones. Los #[b SBAS] (sistemas de aumentación basados en satélites, como WAAS o EGNOS) transmiten correcciones regionales; el #[b DGPS] usa una estación base de coordenadas conocidas para corregir al receptor móvil y logra precisiones submétricas; y el #[b RTK] (cinemático en tiempo real) usa las mediciones de fase de la señal y una base cercana o una red de estaciones permanentes para alcanzar precisiones de uno a dos centímetros, necesarias para guiado de siembra y trazado de camas.
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 16.
            span Niveles de precisión GNSS y aplicaciones agropecuarias
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Modo
                  th.ajuste-border-tabla.texto-left Precisión aproximada
                  th.texto-left Aplicación
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Autónomo
                  td.ajuste-border-tabla.texto-left Algunos metros
                  td.texto-left Ubicación de lotes, rastreo de animales
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold SBAS o DGPS
                  td.ajuste-border-tabla.texto-left Submétrica
                  td.texto-left Muestreo de suelos en grilla, fumigación
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold RTK
                  td.ajuste-border-tabla.texto-left 1 a 2 cm
                  td.texto-left Siembra guiada, trazado de camas y drenajes
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Equipos de captura y procesamiento de datos
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p.mb-0 Para capturar datos georreferenciados en campo se usan #[b navegadores GNSS] de mano, #[b PDA] y colectores #[b handheld] robustos, y hoy también teléfonos y tabletas con aplicaciones de captura como QField. Los #[b procesadores y controladores] son las unidades electrónicas que integran la posición con los mandos de la máquina, y los monitores o terminales en cabina presentan mapas, guías y prescripciones al operador.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t5/img7.png', alt='' style="width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Equipos de agricultura de precisión
      p.mb-5 Los #[b monitores de rendimiento] miden durante la cosecha el flujo de grano y su humedad y, junto con la posición GNSS, generan mapas de rendimiento. Los pilotos automáticos conducen el tractor sobre líneas guía con precisión RTK, reducen traslapes y fatiga del operador. Las sembradoras de dosis variable cambian la densidad de siembra según un mapa de prescripción. Los equipos de pulverización con control de secciones cierran boquillas en zonas ya aplicadas, y las cosechadoras modernas integran sensores de rendimiento, calidad y humedad.
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 17.
            span Equipos de agricultura de precisión y su aporte
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Equipo
                  th.ajuste-border-tabla.texto-left Función
                  th.texto-left Beneficio
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Monitor de rendimiento
                  td.ajuste-border-tabla.texto-left Mide flujo y humedad del grano durante la cosecha
                  td.texto-left Mapa de rendimiento por zona
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Piloto automático
                  td.ajuste-border-tabla.texto-left Guía la maquinaria con GNSS
                  td.texto-left Menos traslapes y fallas
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Sembradora de dosis variable
                  td.ajuste-border-tabla.texto-left Ajusta la densidad según prescripción
                  td.texto-left Semilla donde más rinde
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Pulverizadora con control de secciones
                  td.ajuste-border-tabla.texto-left Cierra boquillas en zonas aplicadas
                  td.texto-left Ahorro de agroquímicos
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Receptor RTK
                  td.ajuste-border-tabla.texto-left Posición centimétrica
                  td.texto-left Operaciones repetibles año a año
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Fertirriego, válvulas especiales y firmware
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t5/img8.png')})` }")
        .bloque-texto-g__texto.p-4
          p Los #[b sistemas de fertirriego] aplican los fertilizantes disueltos en el agua de riego mediante inyectores (tipo Venturi, bombas dosificadoras) controlados según conductividad eléctrica y pH. Emplean #[b válvulas especiales] como las electroválvulas hidráulicas de control, las reguladoras de presión, las válvulas de aire (ventosas) que evitan golpes de ariete y las de retrolavado de filtros. El firmware es el programa interno de controladores, monitores y receptores; su manejo incluye verificar la versión instalada, actualizarla con los archivos oficiales del fabricante, respaldar la configuración antes de hacerlo y comprobar el funcionamiento después, porque una actualización interrumpida o incompatible puede dejar el equipo inoperante.
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 9.
            span Ciclo de la agricultura de precisión con GNSS
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t5/img9.png', alt='Diagrama cíclico sobre agricultura de precisión mediante sistemas GNSS, con georreferenciación, captura de datos, análisis espacial, decisiones de manejo y aplicación diferenciada de insumos.').m-auto 
      Separador
      #t_5_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 5.2 Sistemas de información geográfica
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t5/img10.png')})` }")
        .bloque-texto-g__texto.p-4
          p Los datos del monitoreo cobran su mayor valor cuando se ubican en un mapa. Un sistema de información geográfica permite identificar dónde se concentra una plaga, qué zonas del lote tienen menor humedad o cómo se relaciona el rendimiento con el tipo de suelo. Este tema presenta los conceptos básicos de los SIG y sus operaciones principales.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Introducción a los SIG
      .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t5/img11.png')})` }")
        .bloque-texto-g__texto.p-4
          p Un #[b sistema de información geográfica (SIG)] es un conjunto de programas, datos, métodos y personas que permite capturar, almacenar, editar, analizar y representar información referida a una ubicación en la superficie terrestre (QGIS Project, s.f.). Su característica central es que cada dato tiene dos componentes: la geometría, que indica dónde está y qué forma tiene, y los atributos, que describen sus características. Así, un punto de muestreo tiene coordenadas y, asociados, valores de pH, materia orgánica o fecha de toma.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 #[i Software] de escritorio y aplicaciones de captura
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t5/img12.png')})` }")
        .bloque-texto-g__texto.p-4
          p Entre los programas de escritorio, #[b QGIS] es un SIG libre y gratuito, con versiones para diferentes sistemas operativos y una amplia comunidad en español, lo que lo hace adecuado para el estudio autónomo; existen además programas comerciales de uso extendido. Para la captura en campo se usan aplicaciones móviles como #[b QField], que abre proyectos preparados en QGIS en el celular, permite registrar puntos, líneas y polígonos con el GNSS del teléfono o un receptor externo, diligenciar formularios y trabajar sin conexión, para sincronizar después.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Representación de objetos espaciales y atributos
      p.mb-5 Los objetos del mundo real se representan en un SIG como puntos (un sensor, un árbol, una trampa), líneas (una tubería, un canal, una vía) o polígonos (un lote, un potrero, un invernadero). Cada objeto tiene una fila en la tabla de atributos, con columnas para sus características. Los atributos pueden ser numéricos (humedad, rendimiento), de texto (variedad, responsable) o de fecha, y permiten consultar, filtrar y simbolizar los datos.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 18.
            span Representación de objetos agropecuarios en un SIG
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Objeto
                  th.ajuste-border-tabla.texto-left Geometría
                  th.texto-left Atributos típicos
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Sensor de humedad
                  td.ajuste-border-tabla.texto-left Punto
                  td.texto-left Código, profundidad, fecha de instalación, última lectura
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Trampa de insectos
                  td.ajuste-border-tabla.texto-left Punto
                  td.texto-left Tipo, fecha de revisión, número de capturas
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Red de riego
                  td.ajuste-border-tabla.texto-left Línea
                  td.texto-left Diámetro, material, sector
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Lote de cultivo
                  td.ajuste-border-tabla.texto-left Polígono
                  td.texto-left Nombre, área, variedad, fecha de siembra
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Potrero
                  td.ajuste-border-tabla.texto-left Polígono
                  td.texto-left Área, especie de pasto, días de descanso
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Modelos de datos: vectorial y ráster
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img20.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 El #[b modelo vectorial] representa los objetos con puntos, líneas y polígonos definidos por coordenadas; es preciso para límites y objetos discretos. El #[b modelo ráster] representa el espacio como una grilla de celdas o píxeles, cada una con un valor; es adecuado para fenómenos continuos como la elevación, la temperatura o los índices de vegetación de una imagen de dron. La resolución de un ráster es el tamaño de cada celda en el terreno; por ejemplo, una imagen de dron con píxeles de 5 cm registra plantas individuales, mientras que una imagen satelital de 10 m refleja el comportamiento general del lote.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 19.
            span Comparación entre modelos vectorial y ráster
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Aspecto
                  th.ajuste-border-tabla.texto-left Vectorial
                  th.texto-left Ráster
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Representación
                  td.ajuste-border-tabla.texto-left Puntos, líneas y polígonos
                  td.texto-left Grilla de celdas
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Adecuado para
                  td.ajuste-border-tabla.texto-left Objetos con límites definidos
                  td.texto-left Fenómenos continuos
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Ejemplo
                  td.ajuste-border-tabla.texto-left Lotes, sensores, tuberías
                  td.texto-left Elevación, NDVI, mapa interpolado de humedad
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Formatos comunes
                  td.ajuste-border-tabla.texto-left Shapefile, GeoPackage, GeoJSON
                  td.texto-left GeoTIFF
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Edición y representación de datos espaciales
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t5/img13.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            p.mb-0 La #[b edición] permite crear y modificar geometrías y atributos: digitalizar el contorno de un lote sobre una imagen, mover un punto mal ubicado o corregir un atributo. La representación define cómo se presentan los datos, por ejemplo, con simbología por categorías (colores por variedad), por rangos graduados (tonos según el nivel de humedad), etiquetas, transparencias y el orden de las capas. Un mapa bien simbolizado comunica de inmediato dónde está el problema.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Consulta, recuperación, análisis y modelamiento
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          p La consulta selecciona objetos que cumplen una condición, por ejemplo, las trampas con más de 20 capturas; la recuperación extrae esa información para reportarla. El análisis espacial relaciona capas entre sí, por ejemplo, mediante áreas de influencia alrededor de fuentes de agua, superposición de lotes con tipos de suelo, conteo de puntos por polígono o estadísticas de un ráster dentro de cada lote. El modelamiento combina varios análisis para representar un proceso, como identificar zonas de manejo a partir de rendimiento, conductividad del suelo y elevación.
          .box___style_1.color___1(data-aos="fade-right")
            h5 Ejemplo resuelto
            p.mb-0 Un técnico carga en QGIS la capa de lotes (polígonos) y la de trampas de mosca de la fruta (puntos) con el número de capturas de la semana. Con una consulta selecciona las trampas con más de 10 capturas; con la herramienta de conteo de puntos en polígonos obtiene cuántas trampas críticas hay por lote; y simboliza los lotes con rangos de color. El mapa resultante revela que dos lotes del borde de la finca concentran el problema, lo que orienta la acción de control.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t5/img14.png', alt='' style="max-width: 500px").m-auto
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 10.
            span Flujo de trabajo en un SIG para el monitoreo
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t5/img15.png', alt='Diagrama de flujo sobre el uso de sistemas de información geográfica en el monitoreo agropecuario, con captura de datos georreferenciados, organización de capas, análisis espacial y elaboración de mapas para apoyar decisiones.').m-auto

</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
