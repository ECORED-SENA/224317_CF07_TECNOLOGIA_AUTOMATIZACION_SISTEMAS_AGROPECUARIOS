<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 6
        h1 Variabilidad espacial y temporal y datos del monitoreo
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t6/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p Los lotes y los procesos cambian en el espacio y en el tiempo, y esos cambios se registran como datos. Este capítulo aborda la variabilidad espacial y temporal y el manejo de los datos del monitoreo.
      #t_6_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.1 Variabilidad espacial y temporal
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t6/img2.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las variables agropecuarias cambian de un lugar a otro dentro de un mismo lote y de un momento a otro a lo largo del ciclo. Comprender esa variabilidad es la base de la agricultura de precisión, porque permite pasar de un manejo uniforme a uno diferenciado por zonas y por momentos, y requiere herramientas para representar, estimar e interpretar los datos en el espacio.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Conceptos y tipos de variabilidad
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t6/img3.png')})` }")
        .bloque-texto-g__texto.p-4
          p La #[b variabilidad espacial] es la diferencia en el valor de una variable entre distintos puntos de un área en un mismo momento, como la fertilidad del suelo dentro de un lote. La #[b variabilidad temporal] es el cambio de una variable en un mismo punto a lo largo del tiempo, como la humedad del suelo durante el día o la población de una plaga durante la temporada. Según su origen, la variabilidad puede ser natural (tipo de suelo, relieve, microclima) o inducida por el manejo (antiguos linderos, compactación por maquinaria, aplicaciones desiguales).
      p.mb-5 Los tipos de variabilidad y su implicación en el manejo se detallan enseguida.
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Espacial natural")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t6/img4.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Espacial natural
              p.mb-0 Por ejemplo, suelos arenosos y arcillosos en un mismo lote. En el manejo se traduce en dosis de riego y fertilizante por zona.
        .py-3.py-md-4(titulo="Espacial inducida")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t6/img5.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Espacial inducida
              p.mb-0 Por ejemplo, compactación en cabeceras. En el manejo se traduce en labranza localizada.
        .py-3.py-md-4(titulo="Temporal diaria")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t6/img6.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Temporal diaria
              p.mb-0 Por ejemplo, temperatura en invernadero. En el manejo se traduce en ventilación automática por horario.
        .py-3.py-md-4(titulo="Temporal estacional")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t6/img7.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Temporal estacional
              p.mb-0 Por ejemplo, lluvias bimodales. En el manejo se traduce en programación de siembras y riego.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Interpretación y simulación de la variabilidad
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t6/img8.png')})` }")
        .bloque-texto-g__texto.p-4
          p #[b Interpretar] la variabilidad es explicar sus causas y decidir si es relevante para el manejo; por ejemplo, una diferencia de rendimiento que se repite año tras año en la misma zona sugiere una causa estable, como el suelo, y justifica un manejo diferenciado; una diferencia que cambia cada año puede deberse al clima o a eventos puntuales. La simulación genera escenarios posibles de la distribución de una variable a partir de los datos medidos, lo que permite estimar la incertidumbre de los mapas y evaluar riesgos antes de decidir (Oliver, 2010).
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Representación de objetos espaciales para la agricultura y la ganadería
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t6/img9.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            p.mb-0 La variabilidad se representa con mapas de puntos simbolizados por valor, mapas de superficie continua obtenidos por interpolación, mapas de índices de vegetación a partir de imágenes, mapas de rendimiento y, en ganadería, mapas de recorridos y concentración de animales obtenidos con collares GNSS, que revelan zonas de sobrepastoreo o potreros subutilizados.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Métodos geoestadísticos de interpolación
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          p La #[b interpolación] estima el valor de una variable en lugares donde no se midió a partir de los puntos medidos. El método de #[b distancia inversa ponderada (IDW)] asigna a cada punto medido un peso mayor cuanto más cerca está del lugar que se estima; es sencillo y rápido. El #[b kriging] es un método geoestadístico que usa el #[b semivariograma], una función que describe cómo cambia la semejanza entre puntos con la distancia, para calcular pesos óptimos y, además, estimar el error de cada predicción (Oliver, 2010).
          .box___style_1.color___1(data-aos="fade-right")
            h5 Ejemplo resuelto
            p.mb-0 Se quiere estimar el pH en un punto P con IDW de potencia 2 a partir de dos muestras: A, a 10 m, con pH 5,0, y B, a 20 m, con pH 6,0. Pesos: 1/10² = 0,010 para A y 1/20² = 0,0025 para B. pH estimado = (0,010 × 5,0 + 0,0025 × 6,0) / (0,010 + 0,0025) = (0,05 + 0,015) / 0,0125 = 5,2. El valor queda más cerca del de la muestra A porque está más próxima.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t6/img10.png', alt='' style="max-width: 500px").m-auto
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 20.
            span Comparación entre IDW y kriging
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Aspecto
                  th.ajuste-border-tabla.texto-left IDW
                  th.texto-left Kriging
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Base
                  td.ajuste-border-tabla.texto-left Distancia a los puntos medidos
                  td.texto-left Estructura espacial (semivariograma)
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Complejidad
                  td.ajuste-border-tabla.texto-left Baja
                  td.texto-left Media a alta
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Estima el error
                  td.ajuste-border-tabla.texto-left No
                  td.texto-left Sí
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Número de muestras recomendado
                  td.ajuste-border-tabla.texto-left Pocas o muchas
                  td.texto-left Suficientes para el semivariograma
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Uso típico
                  td.ajuste-border-tabla.texto-left Mapas rápidos de sensores
                  td.texto-left Mapas de fertilidad para dosis variable
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Manejo de capas, proyectos y formatos
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t6/img11.png')})` }")
        .bloque-texto-g__texto.p-4
          p En un SIG, cada conjunto de datos es una capa con sus propiedades: fuente, sistema de coordenadas, simbología, etiquetas, filtros y escala de representación. El proyecto guarda la combinación de capas, estilos y configuraciones para abrirse de nuevo. Los formatos más comunes son el shapefile, formato vectorial tradicional compuesto por varios archivos que deben conservarse juntos; el GeoPackage, archivo único y abierto que almacena varias capas vectoriales y ráster; el GeoJSON, formato de texto usado en aplicaciones web; y las grillas ráster, como el GeoTIFF.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Sistemas de coordenadas
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          p Un #[b sistema de coordenadas] de referencia define cómo se relacionan las coordenadas con la superficie de la Tierra. Las #[b coordenadas geográficas] usan latitud y longitud en grados; las #[b coordenadas proyectadas] transforman la superficie curva en un plano y usan metros, lo que facilita medir distancias y áreas. En Colombia el marco de referencia oficial es MAGNA-SIRGAS, y el Instituto Geográfico Agustín Codazzi adoptó el Origen Nacional como sistema de proyección cartográfica único para el país (Instituto Geográfico Agustín Codazzi [IGAC], 2020). Mezclar capas con sistemas de coordenadas distintos sin transformarlas produce desplazamientos y errores en áreas y distancias.
          .box___style_1.color___1(data-aos="fade-right")
            h5 Para reflexionar
            p.mb-0 Conviene preguntarse, antes de interpolar: ¿cuántos puntos hay y cómo están distribuidos?, ¿todas las capas están en el mismo sistema de coordenadas?, ¿el mapa resultante coincide con lo que se encuentra en campo? Un mapa atractivo no es necesariamente un mapa correcto.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t6/img12.png', alt='' style="max-width: 500px").m-auto
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 11.
            span Del muestreo al mapa de variabilidad
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t6/img13.png', alt='Diagrama de flujo sobre la representación de la variabilidad espacial en un lote agrícola, desde la toma de muestras georreferenciadas y el procesamiento de datos hasta la interpolación y elaboración de mapas.').m-auto
      Separador
      #t_6_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.2 Datos del monitoreo
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p.mb-0 Un sistema automatizado de monitoreo puede producir miles de registros por día, porque cada sensor, cada cinco minutos, durante meses. Si esos datos no se recolectan, conservan, consolidan y depuran de forma ordenada, se convierten en un problema en lugar de una ayuda. Este tema presenta el concepto de dato, sus tipos y las técnicas para gestionarlos desde su captura hasta su disponibilidad para el análisis.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t6/img14.png', alt='' style="width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Concepto y tipos de datos
      p.mb-5 Un dato es un registro de un hecho, una medición u observación, que por sí solo tiene poco significado; se convierte en información cuando se organiza y se interpreta en un contexto. Los datos pueden ser cuantitativos, cuando se expresan con números (continuos, como la temperatura, o discretos, como el número de insectos), o cualitativos, cuando describen categorías (nominales, como la variedad, u ordinales, como un grado de severidad de 1 a 5). Según su estructura, pueden ser estructurados (tablas con filas y columnas), semiestructurados (archivos JSON de un sensor) o no estructurados (fotografías, audios, notas de campo). Además, en el monitoreo son frecuentes los datos espaciales (con coordenadas) y las series de tiempo (con fecha y hora).
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 21.
            span Tipos de datos en el monitoreo agropecuario
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Tipo
                  th.ajuste-border-tabla.texto-left Subtipo
                  th.texto-left Ejemplo
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Cuantitativo
                  td.ajuste-border-tabla.texto-left Continuo
                  td.texto-left Humedad del suelo 27,4 %
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Cuantitativo
                  td.ajuste-border-tabla.texto-left Discreto
                  td.texto-left 12 trips por flor
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Cualitativo
                  td.ajuste-border-tabla.texto-left Nominal
                  td.texto-left Variedad Hass
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Cualitativo
                  td.ajuste-border-tabla.texto-left Ordinal
                  td.texto-left Severidad grado 3 de 5
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Espacial
                  td.ajuste-border-tabla.texto-left Con coordenadas
                  td.texto-left Punto de muestreo con latitud y longitud
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Serie de tiempo
                  td.ajuste-border-tabla.texto-left Con fecha y hora
                  td.texto-left Temperatura cada 10 minutos
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold No estructurado
                  td.ajuste-border-tabla.texto-left Imagen, audio, texto
                  td.texto-left Foto de una hoja con síntomas
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Técnicas de recolección de datos
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img20.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 Los datos del monitoreo se recolectan de forma manual, con planillas en papel o formularios digitales en el celular; automática, mediante sensores conectados a registradores, controladores o plataformas en la nube; por teledetección, con imágenes de drones y satélites; y por integración de fuentes externas, como estaciones meteorológicas públicas. La recolección debe definir de antemano el formato, las unidades, la frecuencia y el identificador de cada dato (sensor, lote, fecha y hora), para que después puedan unirse sin confusiones.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 22.
            span Técnicas de recolección de datos y sus características
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Técnica
                  th.ajuste-border-tabla.texto-left Frecuencia típica
                  th.texto-left Cuidado principal
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Planilla en papel
                  td.ajuste-border-tabla.texto-left Diaria o semanal
                  td.texto-left Digitación sin errores y archivo de soportes
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Formulario digital
                  td.ajuste-border-tabla.texto-left Por recorrido
                  td.texto-left Listas desplegables para evitar variaciones de escritura
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Sensores automáticos
                  td.ajuste-border-tabla.texto-left Minutos
                  td.texto-left Sincronización de fecha y hora, energía y conectividad
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Imágenes de dron o satélite
                  td.ajuste-border-tabla.texto-left Semanal o quincenal
                  td.texto-left Georreferenciación y condiciones de luz comparables
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Fuentes externas
                  td.ajuste-border-tabla.texto-left Diaria
                  td.texto-left Verificar la fuente y la unidad de medida
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Herramientas de registro y técnicas de conservación
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t6/img15.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las #[b herramientas de registro] incluyen planillas, hojas de cálculo, formularios digitales (como los de QField u otras aplicaciones de encuestas), registradores de datos, controladores con memoria y plataformas de monitoreo. La #[b conservación] de los datos exige almacenarlos en formatos abiertos y documentados (CSV, GeoPackage), hacer #[b copias de seguridad] periódicas en al menos dos lugares distintos, controlar las versiones, proteger el acceso con usuarios y contraseñas, y documentar el significado de cada campo en un #[b diccionario de datos].
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Técnicas de consolidación de datos
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t6/img16.png')})` }")
        .bloque-texto-g__texto.p-4
          p La #[b consolidación] reúne datos de distintas fuentes en un solo conjunto coherente; por ejemplo, unir las lecturas de seis sensores de humedad, los registros de riego del controlador y los datos de lluvia de la estación en una tabla por fecha. Para consolidar se unifican los formatos de fecha y hora, las unidades y los nombres de los campos; se usan claves comunes (identificador del lote o del sensor); y se agregan los datos a una misma escala temporal, por ejemplo, promedios horarios o diarios.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Técnicas de depuración de datos
      p.mb-5 La #[b depuración] o limpieza identifica y corrige errores antes del análisis. Incluye eliminar #[b registros duplicados], tratar los datos faltantes (dejarlos en blanco, estimarlos o excluir el periodo, según el caso), detectar valores atípicos o imposibles (una humedad de suelo de 150 % o una temperatura de −40 °C en un invernadero tropical), corregir errores de digitación y unidades, y verificar la consistencia entre variables (no puede haber riego registrado si la bomba estaba apagada).
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 23.
            span Errores frecuentes en datos de monitoreo y su tratamiento
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Error
                  th.ajuste-border-tabla.texto-left Cómo se detecta
                  th.texto-left Tratamiento
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Duplicados
                  td.ajuste-border-tabla.texto-left Misma fecha, hora y sensor repetidos
                  td.texto-left Eliminar la copia
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Faltantes
                  td.ajuste-border-tabla.texto-left Celdas vacías o periodos sin datos
                  td.texto-left Marcar, estimar o excluir según el análisis
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Valores imposibles
                  td.ajuste-border-tabla.texto-left Fuera del rango físico del sensor
                  td.texto-left Eliminar y revisar el sensor
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Atípicos
                  td.ajuste-border-tabla.texto-left Muy alejados del comportamiento usual
                  td.texto-left Verificar en campo antes de decidir
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Unidades mezcladas
                  td.ajuste-border-tabla.texto-left Valores en °F junto a valores en °C
                  td.texto-left Convertir a una sola unidad
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Normalización de datos
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          p La #[b normalización] tiene dos sentidos. En bases de datos, significa organizar las tablas para evitar redundancias, de modo que cada dato se guarde una sola vez (por ejemplo, la información del lote en una tabla y las lecturas en otra, relacionadas por el código del lote). En análisis, significa llevar variables con escalas distintas a una escala común para compararlas; un método sencillo es la normalización mínimo-máximo, que transforma cada valor a un número entre 0 y 1 con la fórmula (valor − mínimo) / (máximo − mínimo).
          .box___style_1(data-aos="fade-right")
            h5 Ejemplo resuelto
            p.mb-0 Las lecturas de conductividad eléctrica de cinco puntos son 1,2; 1,8; 2,4; 1,5 y 3,0 dS/m. Mínimo 1,2 y máximo 3,0; rango 1,8. El valor 2,4 se normaliza como (2,4 − 1,2) / 1,8 = 0,67. Así puede compararse con otra variable, como la elevación, que también se lleva a la escala de 0 a 1 antes de combinar ambas en un mapa de zonas de manejo.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t6/img17.png', alt='' style="max-width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Sistemas de información de datos
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t6/img18.png')})` }")
        .bloque-texto-g__texto.p-4
          p Un #[b sistema de información de datos] integra el almacenamiento, la gestión y la consulta de los datos del monitoreo. Puede ir desde una carpeta organizada de hojas de cálculo hasta una #[b base de datos] relacional o espacial, una plataforma de internet de las cosas que recibe los datos de los sensores o un sistema de gestión de la finca que relaciona labores, costos y resultados. Su valor está en que los datos sean #[b accesibles, confiables, seguros y trazables] para quien debe tomar decisiones.
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 12.
            span Ciclo de gestión de los datos del monitoreo
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t6/img19.png', alt='Esquema sobre el manejo de datos agropecuarios, con etapas de recolección, registro, almacenamiento, consolidación, depuración y preparación de información para su análisis.').m-auto

</template>

<script>
export default {
  name: 'Tema6',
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
