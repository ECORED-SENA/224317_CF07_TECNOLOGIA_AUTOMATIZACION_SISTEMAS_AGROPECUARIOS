<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 1
        h1 Cultivos agrícolas y monitoreo de cultivos
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p.mb-0 El monitoreo agrícola parte de conocer el cultivo. Este capítulo reúne los tipos, fases y formas de establecimiento de los cultivos con las labores, variables y técnicas que permiten monitorearlos.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t1/img1.png', alt='' style="width: 500px").m-auto
      #t_1_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.1 Cultivos agrícolas: tipos, fases y establecimiento
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img2.png')})` }")
        .bloque-texto-g__texto.p-4
          p Monitorear una labor agrícola exige saber qué se está midiendo. Un sensor de humedad o una trampa de insectos solo tienen sentido si se conoce el cultivo, la fase en que se encuentra y lo que se espera de él en ese momento. Este tema presenta los tipos de cultivos, sus fases de desarrollo y los conceptos que definen su establecimiento, como la propagación, métodos y sistemas de siembra, densidad y calidad de la semilla.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Tipos de cultivos agrícolas
      p.mb-5 Los cultivos se clasifican según su duración, su uso y el ambiente en que se producen. Los #[b cultivos transitorios] o de ciclo corto completan su ciclo en menos de un año y deben sembrarse de nuevo en cada cosecha, como el maíz, el arroz, la papa o las hortalizas. Los #[b cultivos permanentes] o perennes producen durante varios años a partir de una misma siembra, como el café, el cacao, el aguacate, los cítricos o la palma de aceite. Según su uso, se habla de cultivos alimenticios, industriales, forrajeros, ornamentales y energéticos; según el ambiente, de cultivos a #[b campo abierto] y #[b bajo cubierta] o protegidos (invernaderos, casas de malla), en los que el control de variables es mayor y la automatización más frecuente.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 1.
            span Clasificación de los cultivos agrícolas
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Criterio
                  th.ajuste-border-tabla.texto-left Tipos
                  th.texto-left Ejemplos en Colombia
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Duración del ciclo
                  td.ajuste-border-tabla.texto-left Transitorios, permanentes
                  td.texto-left Maíz, papa (transitorios); café, cacao (permanentes)
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Uso
                  td.ajuste-border-tabla.texto-left Alimenticio, industrial, forrajero, ornamental
                  td.texto-left Arroz, caña de azúcar, pastos, flores
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Ambiente
                  td.ajuste-border-tabla.texto-left Campo abierto, bajo cubierta
                  td.texto-left Plátano; tomate y rosa en invernadero
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Sistema de riego
                  td.ajuste-border-tabla.texto-left Secano, riego
                  td.texto-left Maíz de secano; arroz de riego en el Tolima
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Fases del cultivo
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img4.png')})` }")
        .bloque-texto-g__texto.p-4
          p Toda planta pasa por fases o #[b etapas fenológicas], que son los estados de desarrollo que se reconocen por cambios evidentes, como la germinación o brotación, crecimiento vegetativo, floración, cuajado o formación del fruto, llenado y maduración. Cada fase tiene necesidades distintas de agua, nutrientes, luz y temperatura, y es susceptible a plagas y enfermedades diferentes. Por eso el monitoreo se programa según la fase; en la floración del café, por ejemplo, un déficit de agua puede reducir la cosecha, mientras que en la maduración importa vigilar la broca.
      p.mb-5 Cada fase del cultivo tiene prioridades de monitoreo propias, como se describe a continuación.
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img5.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t1/img6.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Germinación o establecimiento
                  p.mb-0.text-center Emergen las plántulas. En esta fase se monitorean humedad del suelo, porcentaje de emergencia.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t1/img7.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Vegetativa
                  p.mb-0.text-center Crecen hojas, tallos y raíces. En esta fase se monitorean nutrición, malezas, plagas del follaje.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t1/img8.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Floración
                  p.mb-0.text-center Se forman las flores. En esta fase se monitorean estrés hídrico, temperatura, polinización.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t1/img9.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Fructificación y llenado
                  p.mb-0.text-center Se forman y crecen los frutos. En esta fase se monitorean riego, nutrición, plagas del fruto.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t1/img10.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Maduración y cosecha
                  p.mb-0.text-center El producto alcanza su punto. En esta fase se monitorean índices de madurez, rendimiento.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Técnicas de siembra y propagación
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img11.png')})` }")
        .bloque-texto-g__texto.p-4
          p La #[b propagación] es la multiplicación de las plantas. La #[b propagación sexual] usa semillas y produce plantas con variabilidad genética; es la forma común en maíz, arroz y hortalizas. La #[b propagación asexual o vegetativa] usa partes de la planta (estacas, esquejes, colinos, tubérculos, injertos o cultivo de tejidos in vitro) y produce plantas idénticas a la madre, lo que garantiza uniformidad; se usa en plátano, papa, caña, aguacate injertado y flores de corte. Las #[b técnicas de siembra] pueden ser directas, cuando la semilla se deposita en el sitio definitivo, o indirectas, cuando se produce primero la plántula en semillero o vivero y luego se trasplanta.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Métodos de siembra y sistemas de plantación
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          p Los #[b métodos de siembra] describen cómo se distribuyen las semillas: 3[b al voleo] (esparcidas sobre la superficie, como en algunos pastos), #[b a chorrillo] o en surco continuo (arroz, trigo) y #[b por golpe o sitio] (varias semillas en un hueco, como el maíz tradicional). La siembra puede hacerse manualmente o con sembradoras mecánicas y neumáticas, algunas de ellas de dosis variable.
          .box___style_1(data-aos="fade-right")
            p.mb-0 Los #[b sistemas de plantación] definen la disposición geométrica de las plantas en el lote. En cuadro, las plantas forman cuadrados; en rectángulo, la distancia entre surcos es mayor que entre plantas; en tresbolillo o triángulo equilátero, cada planta queda en el vértice de un triángulo, lo que aprovecha mejor el terreno; y en curvas a nivel los surcos siguen el contorno de la pendiente para reducir la erosión, práctica común en la zona cafetera.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t1/img12.png', alt='' style="max-width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Densidad de siembra
      p.mb-5 La #[b densidad de siembra] es el número de plantas por unidad de área, normalmente por hectárea (10.000 m²). Una densidad adecuada aprovecha el espacio, la luz y los nutrientes sin generar competencia excesiva entre plantas. Su cálculo depende del sistema de plantación.
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img13.png')})` }")
        .bloque-texto-g__texto.p-4
          h5 Ejemplo resuelto
          br
          br
          p En cuadro de 3 m × 3 m, cada planta ocupa 9 m²: densidad = 10.000 / 9 ≈ 1.111 plantas/ha. En rectángulo de 2 m entre surcos y 1 m entre plantas: 10.000 / (2 × 1) = 5.000 plantas/ha. En tresbolillo con 3 m entre plantas, el área por planta es 3 × 3 × 0,866 ≈ 7,79 m², de modo que la densidad es 10.000 / 7,79 ≈ 1.283 plantas/ha, cerca de un 15 % más que en cuadro con la misma distancia.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Parámetros de calidad de semilla
      p.mb-5 Una semilla de calidad es la base de un cultivo uniforme y productivo. Sus parámetros principales son la #[b pureza física] (porcentaje de semilla del cultivo, libre de impurezas y semillas de otras especies), la #[b germinación] (porcentaje de semillas que producen plántulas normales), el #[b vigor] (capacidad de emerger con rapidez y uniformidad en condiciones de campo), la #[b sanidad] (ausencia de plagas y patógenos) y la #[b pureza genética] (correspondencia con la variedad declarada). En Colombia el Instituto Colombiano Agropecuario regula la producción y comercialización de semillas y exige que la semilla certificada cumpla estos atributos.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 2.
            span Parámetros de calidad de semilla
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Parámetro
                  th.ajuste-border-tabla.texto-left Qué indica
                  th.texto-left Efecto en el cultivo
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Pureza física
                  td.ajuste-border-tabla.texto-left Proporción de semilla limpia de la especie
                  td.texto-left Menos malezas introducidas
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Germinación
                  td.ajuste-border-tabla.texto-left Semillas que producen plántulas normales
                  td.texto-left Población de plantas esperada
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Vigor
                  td.ajuste-border-tabla.texto-left Rapidez y uniformidad de emergencia
                  td.texto-left Lote homogéneo y fácil de manejar
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Sanidad
                  td.ajuste-border-tabla.texto-left Ausencia de plagas y patógenos
                  td.texto-left Menor riesgo de brotes tempranos
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Pureza genética
                  td.ajuste-border-tabla.texto-left Correspondencia con la variedad
                  td.texto-left Rendimiento y calidad esperados
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 1.
            span Secuencia de establecimiento de un cultivo
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t1/img14.png', alt='Diagrama de flujo con cinco etapas para establecer un cultivo: tipo de cultivo, propagación, sistema de plantación, densidad y calidad de la semilla, hasta obtener un cultivo listo para monitorear.').m-auto
      Separador
      #t_1_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.2 Monitoreo de cultivos: labores, variables y parámetros
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p.mb-0 Una vez establecido el cultivo, las labores culturales lo mantienen y el monitoreo verifica que responda como se espera. Este tema presenta las labores culturales, las variables y parámetros técnicos que se miden, las técnicas de mantenimiento del cultivo, los estándares productivos y de sanidad vegetal, y las técnicas de monitoreo más usadas.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t1/img15.png', alt='' style="width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Labores culturales
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img16.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las #[b labores culturales] son las actividades que se realizan durante el ciclo para favorecer el desarrollo del cultivo, como la preparación del suelo, siembra o trasplante, riego, fertilización, control de malezas (desyerbe), aporque, tutorado, podas, raleo, control de plagas y enfermedades, y cosecha. Cada labor tiene un momento oportuno y un estándar de calidad; monitorear una labor significa verificar que se hizo a tiempo, en la cantidad correcta y con el resultado esperado.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Variables de monitoreo y parámetros técnicos
      p.mb-5 Una #[b variable de monitoreo] es una característica del cultivo o de su ambiente que cambia y se puede medir; un #[b parámetro técnico] es el valor o rango de referencia con el que se compara. Las variables se agrupan en ambientales (temperatura, humedad relativa, radiación, precipitación), de suelo y agua (humedad, conductividad eléctrica, pH), de la planta (altura, número de hojas, estado fenológico, contenido de clorofila) y sanitarias (incidencia y severidad de plagas y enfermedades).
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 3.
            span Variables de monitoreo agrícola y su medición
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Variable
                  th.ajuste-border-tabla.texto-left Unidad
                  th.ajuste-border-tabla.texto-left Instrumento
                  th.texto-left Uso en la decisión
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Temperatura del aire
                  td.ajuste-border-tabla.texto-left °C
                  td.ajuste-border-tabla.texto-left Termohigrómetro, estación meteorológica
                  td.texto-left Ventilación en invernadero
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Humedad relativa
                  td.ajuste-border-tabla.texto-left %
                  td.ajuste-border-tabla.texto-left Termohigrómetro
                  td.texto-left Riesgo de enfermedades fungosas
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Humedad del suelo
                  td.ajuste-border-tabla.texto-left % volumétrico o kPa
                  td.ajuste-border-tabla.texto-left Sensor capacitivo, tensiómetro
                  td.texto-left Momento y lámina de riego
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Conductividad eléctrica
                  td.ajuste-border-tabla.texto-left dS/m
                  td.ajuste-border-tabla.texto-left Conductivímetro
                  td.texto-left Concentración de la solución nutritiva
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold pH
                  td.ajuste-border-tabla.texto-left Unidades de pH
                  td.ajuste-border-tabla.texto-left pH-metro
                  td.texto-left Disponibilidad de nutrientes
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Radiación solar
                  td.ajuste-border-tabla.texto-left W/m²
                  td.ajuste-border-tabla.texto-left Piranómetro
                  td.texto-left Programación de riego y sombrío
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Técnicas de mantenimiento del cultivo
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p.mb-0 El #[b mantenimiento del cultivo] reúne las prácticas que conservan la productividad a lo largo del ciclo o de los años en cultivos permanentes, como la fertilización según análisis de suelo y foliar, podas de formación, sanitarias y de renovación, manejo de coberturas, control integrado de malezas, renovación por zoca o resiembra en el café, y mantenimiento de la infraestructura de riego y drenaje. El monitoreo indica cuándo aplicar cada práctica y permite evaluar su efecto.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t1/img17.png', alt='' style="width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Estándares productivos
      .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img18.png')})` }")
        .bloque-texto-g__texto.p-4
          p Un #[b estándar productivo] es el resultado esperado del cultivo bajo un manejo adecuado, expresado en indicadores como el rendimiento por hectárea, el número de frutos por planta, el porcentaje de producto de primera calidad o la duración del ciclo. Los estándares provienen de la experiencia de la finca, de gremios y centros de investigación, y permiten comparar lo registrado con lo esperado; por ejemplo, si el rendimiento de un lote está muy por debajo del estándar, el monitoreo debe buscar la causa.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Estándar de sanidad vegetal
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          p La #[b sanidad vegetal] es el estado de las plantas libre de plagas y enfermedades en niveles que afecten la producción o el comercio. El estándar de sanidad define los niveles aceptables de afectación y los umbrales a partir de los cuales es necesario actuar. En Colombia, el ICA es la autoridad de sanidad vegetal, que vigila plagas de control oficial, registra predios productores para exportación y exige buenas prácticas (Instituto Colombiano Agropecuario [ICA], 2020). Dos medidas básicas son la #[b incidencia], porcentaje de plantas o unidades afectadas, y la #[b severidad], porcentaje de tejido dañado en cada unidad afectada.
          .box___style_1.color___1(data-aos="fade-right")
            h5 Ejemplo resuelto
            p.mb-0 En un lote de tomate se revisan 50 plantas y 8 presentan síntomas de tizón. Incidencia = 8 / 50 × 100 = 16 %. En esas 8 plantas, el promedio de área foliar afectada es 12 %, que es la severidad. Si el umbral de acción definido por el técnico es 10 % de incidencia, el lote requiere intervención y un nuevo monitoreo en pocos días.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t1/img19.png', alt='' style="max-width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Técnicas de monitoreo de cultivos
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img20.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 Las técnicas de monitoreo van de lo manual a lo automatizado. La #[b inspección directa] con recorridos en zigzag o en "W" y registro en planillas es la base; las #[b trampas] (cromáticas amarillas o azules, de feromonas, de luz) capturan insectos y permiten contar poblaciones; los #[b sensores en campo] miden variables ambientales y de suelo de forma continua; las #[b estaciones meteorológicas] alimentan modelos de riesgo de enfermedades; y la #[b teledetección] con drones o imágenes satelitales calcula índices de vegetación, como el NDVI, que revelan diferencias de vigor dentro del lote.
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 4.
            span Técnicas de monitoreo de cultivos
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Técnica
                  th.ajuste-border-tabla.texto-left Información que entrega
                  th.texto-left Ventaja principal
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Inspección directa
                  td.ajuste-border-tabla.texto-left Síntomas, estado fenológico, daños
                  td.texto-left Bajo costo, detalle
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Trampas
                  td.ajuste-border-tabla.texto-left Población de insectos por fecha
                  td.texto-left Alerta temprana de plagas
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Sensores en campo
                  td.ajuste-border-tabla.texto-left Datos continuos de clima y suelo
                  td.texto-left Información en tiempo real
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Estación meteorológica
                  td.ajuste-border-tabla.texto-left Clima local
                  td.texto-left Modelos de riesgo y riego
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Drones y satélites
                  td.ajuste-border-tabla.texto-left Mapas de vigor y NDVI
                  td.texto-left Cobertura de todo el lote
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t1/img21.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .box___style_1.fit___box_1(data-aos="fade-left")
            h5 Para reflexionar
            p.mb-0 Conviene elegir un cultivo cercano y preguntarse: ¿en qué fase se encuentra?, ¿qué variable es más crítica en esa fase?, ¿con qué instrumento se mediría?, ¿cuál sería el parámetro de referencia y qué decisión se tomaría si la medida se sale de él?
      .row.justify-content-center.mb-0
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 2.
            span Ciclo del monitoreo de cultivos
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t1/img22.png', alt='Diagrama circular del monitoreo agrícola con cinco etapas conectadas: observar, medir, comparar, decidir y registrar, orientadas al seguimiento de variables del cultivo y la toma de decisiones. ').m-auto

</template>

<script>
export default {
  name: 'Tema1',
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
