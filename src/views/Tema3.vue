<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 3
        h1 Puntos de control, plan de monitoreo y plan de muestreo
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p Un monitoreo confiable requiere definir dónde, cuándo y cómo medir. Este capítulo desarrolla los puntos de control y el plan de monitoreo, junto con el plan de muestreo y las buenas prácticas que lo respaldan.
      #t_3_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.1 Puntos de control y sistema de monitoreo agrícola
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img2.png')})` }")
        .bloque-texto-g__texto.p-4
          p No es posible ni necesario medir todo en todas partes. Un sistema de monitoreo eficaz decide dónde, qué y cuándo medir. Para ello se apoya en los planos de la unidad productiva, identifica los puntos de control del proceso y organiza la información en un plan de monitoreo coherente con los estándares del cultivo y con la programación de la producción.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Planos de unidades productivas
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img3.png')})` }")
        .bloque-texto-g__texto.p-4
          p Los #[b planos de la unidad productiva] representan la finca o la planta con sus lotes, áreas, construcciones, fuentes de agua, redes de riego y eléctricas, vías y ubicación de equipos. Son la base para ubicar sensores, trampas y estaciones, planear recorridos de inspección y relacionar los datos con un lugar. Pueden elaborarse con levantamientos topográficos, con receptores GNSS o sobre imágenes satelitales o de dron en un sistema de información geográfica, y deben mantenerse actualizados con cada cambio en la infraestructura.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Puntos de control y factores intrínsecos del proceso
      p.mb-5 Un #[b punto de control] es un lugar o etapa del proceso en el que se mide una variable para verificar que se cumple un parámetro y actuar si no se cumple. Se eligen según los #[b factores intrínsecos] del proceso productivo, que son las condiciones propias de cada unidad, como el tipo de suelo, pendiente, microclima, variedad sembrada, fuente de agua, edad de los animales o capacidad de los equipos. Por ejemplo, en un sistema de riego, los puntos de control típicos son la salida de la bomba (presión y caudal), el cabezal de filtrado (presión diferencial), el inyector de fertilizantes (conductividad y pH) y el final de cada lateral (presión mínima).
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 8.
            span Puntos de control en un sistema de fertirriego
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Punto de control
                  th.ajuste-border-tabla.texto-left Variable
                  th.texto-left Problema que detecta
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Salida de la bomba
                  td.ajuste-border-tabla.texto-left Presión, caudal
                  td.texto-left Falla de la bomba o fugas
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Cabezal de filtrado
                  td.ajuste-border-tabla.texto-left Presión antes y después del filtro
                  td.texto-left Filtro saturado
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Inyector de fertilizante
                  td.ajuste-border-tabla.texto-left Conductividad eléctrica, pH
                  td.texto-left Dosis incorrecta
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Final del lateral
                  td.ajuste-border-tabla.texto-left Presión
                  td.texto-left Obstrucciones o diseño deficiente
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Suelo en la zona de raíces
                  td.ajuste-border-tabla.texto-left Humedad
                  td.texto-left Riego insuficiente o excesivo
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Metodologías de inspección
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p.mb-0 Una #[b metodología de inspección] define cómo se revisa un punto o un lote, es decir, con qué frecuencia, qué recorrido se sigue, qué se revisa o mide, qué instrumento se usa y cómo se registra. Las más comunes son la inspección por #[b recorridos sistemáticos] (en zigzag, en "W" o por surcos alternos), la inspección por #[b listas de chequeo], la inspección #[b por puntos fijos] georreferenciados y la inspección remota a partir de datos de sensores e imágenes. Combinar inspección #[b remota] con verificación en campo permite reducir recorridos sin perder confiabilidad.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t3/img4.png', alt='' style="width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Procedimiento de programación de la producción y monitoreo
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img5.png')})` }")
        .bloque-texto-g__texto.p-4
          p El monitoreo debe integrarse con la #[b programación de la producción], que define qué labores se harán, cuándo y con qué recursos. El procedimiento general consiste en tomar el calendario de siembras y fases del cultivo, identificar para cada fase las variables críticas, asignar puntos de control y frecuencias de medición, programar los recursos (personas, equipos, transporte de muestras) y definir cómo se usarán los resultados para ajustar las labores programadas.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Sistema de monitoreo agrícola: tipos
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1(data-aos="fade-right")
            p.mb-0 Un #[b sistema de monitoreo agrícola] es el conjunto organizado de personas, métodos, equipos y registros que recolecta y analiza información del cultivo para apoyar decisiones. Según su grado de tecnología puede ser #[b manual] (inspección y planillas), #[b semiautomatizado] (sensores con lectura manual o descarga periódica) o #[b automatizado] (sensores conectados que transmiten datos en tiempo real a una plataforma). Según su propósito puede ser #[b fitosanitario, nutricional, hídrico, climático o de rendimiento].
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t3/img6.png', alt='' style="max-width: 500px").m-auto
      p.mb-5 Los sistemas de monitoreo agrícola se diferencian por los medios que utilizan, como se explica a continuación.
      .row.justify-content-center.mb-5
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .box___card_sinbordes.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t3/img7.png', alt="" ).m-auto
              h4.text-center Manual
              .box___card_sinbordes_p
                p.mb-0 Se apoya en recorridos y planillas. Su ventaja es bajo costo, revisión directa, y su limitación, frecuencia limitada, errores de digitación.
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .box___card_sinbordes.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t3/img8.png', alt="" ).m-auto
              h4.text-center Semiautomatizado
              .box___card_sinbordes_p
                p.mb-0 Se apoya en registradores con descarga periódica. Su ventaja es datos continuos a bajo costo, y su limitación, información con retraso.
        .col-xl-4.col-md-9(data-aos="fade-left")
          .box___card_sinbordes.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t3/img9.png', alt="" ).m-auto
              h4.text-center Automatizado
              .box___card_sinbordes_p
                p.mb-0 Se apoya en sensores conectados y plataforma. Su ventaja es tiempo real y alertas, y su limitación, inversión, mantenimiento, conectividad.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Factores de manejo que inciden en el rendimiento y estándares productivos
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p.mb-0 El rendimiento de un cultivo depende de #[b factores de manejo] que el productor puede controlar, como la fecha y densidad de siembra, variedad, fertilización, riego, control de plagas, enfermedades y malezas, oportunidad de la cosecha y manejo poscosecha. El sistema de monitoreo debe concentrarse en los factores que más influyen en el rendimiento de cada cultivo y compararlos con los #[b estándares productivos] para detectar brechas a tiempo.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t3/img10.png', alt='' style="width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Estructura y formulación del plan de monitoreo
      p.mb-5 El #[b plan de monitoreo] es el documento que organiza el sistema. Su estructura básica incluye objetivo, cultivo y lotes, variables y parámetros, puntos de control y su ubicación, métodos e instrumentos, frecuencia, responsables, formatos de registro, umbrales de acción y forma de reporte. Para formularlo se parte de los objetivos productivos, se identifican los riesgos principales, se seleccionan las variables que los reflejan y se define la forma más eficiente de medirlas.
      .row.justify-content-center.mb-5
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 9.
            span Extracto de un plan de monitoreo de un cultivo de aguacate
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Variable
                  th.ajuste-border-tabla.texto-left Punto o método
                  th.ajuste-border-tabla.texto-left Frecuencia
                  th.ajuste-border-tabla.texto-left Umbral de acción
                  th.texto-left Responsable
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Humedad del suelo
                  td.ajuste-border-tabla.texto-left 3 sensores por lote
                  td.ajuste-border-tabla.texto-left Continua
                  td.ajuste-border-tabla.texto-left Fuera del rango definido
                  td.texto-left Técnico de riego
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Trips en flor
                  td.ajuste-border-tabla.texto-left 20 árboles por lote, recorrido en W
                  td.ajuste-border-tabla.texto-left Semanal en floración
                  td.ajuste-border-tabla.texto-left Según umbral técnico
                  td.texto-left Monitor fitosanitario
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Pudrición radical
                  td.ajuste-border-tabla.texto-left Inspección directa de árboles
                  td.ajuste-border-tabla.texto-left Mensual
                  td.ajuste-border-tabla.texto-left Primer árbol afectado
                  td.texto-left Asistente técnico
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Temperatura y lluvia
                  td.ajuste-border-tabla.texto-left Estación meteorológica
                  td.ajuste-border-tabla.texto-left Continua
                  td.ajuste-border-tabla.texto-left Lluvias intensas prolongadas
                  td.texto-left Administrador
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 5.
            span Formulación del plan de monitoreo
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t3/img11.png', alt='Esquema sobre la organización del monitoreo agrícola mediante la identificación de variables, selección de puntos de control, programación de mediciones y registro de resultados.').m-auto
      Separador
      #t_3_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.2 Plan de muestreo y buenas prácticas
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img12.png')})` }")
        .bloque-texto-g__texto.p-4
          p Monitorear implica a menudo tomar muestras: de suelo, de agua, de tejido vegetal, de insectos, de leche o de producto terminado. Como no se puede analizar todo, el muestreo permite conocer el conjunto a partir de una parte, siempre que se haga con un método correcto. Además, el monitoreo se enmarca en las buenas prácticas agrícolas, pecuarias y de manufactura, que establecen qué se debe vigilar y registrar.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Plan de muestreo: concepto y estructura
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t3/img13.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            p.mb-0 Un #[b plan de muestreo] es el documento que define cómo se seleccionarán, tomarán, manejarán y analizarán las muestras para que representen fielmente la población de interés. Su estructura incluye el objetivo, la población y el área de estudio, la #[b unidad de muestra], el número de muestras, el método de selección, los procedimientos de toma, identificación, conservación y transporte, el laboratorio o método de análisis y la forma de presentar los resultados.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Unidad de muestra y tipos de muestreo
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1(data-aos="fade-right")
            p.mb-0 La #[b unidad de muestra] es el elemento individual que se evalúa o se toma, como una planta, una hoja, un árbol, un metro lineal de surco, una submuestra de suelo o un animal. Los tipos de muestreo más usados son el aleatorio simple, en el que todas las unidades tienen la misma probabilidad de ser elegidas; el sistemático, en el que se toman unidades a intervalos regulares, como cada décimo árbol; el estratificado, en el que el lote se divide en zonas homogéneas y se muestrea cada una; y el muestreo en grilla georreferenciada, base de la agricultura de precisión, en el que el lote se divide en celdas y se toma una muestra por celda.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t3/img14.png', alt='' style="max-width: 500px").m-auto
      p.mb-5 Los tipos de muestreo más usados en actividades agropecuarias son los siguientes.
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-5
            .col-xl-3.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
              .card___icon.h-100
                .row.justify-content-center.mb-3
                  .col-7
                    figure.mb-4(data-aos="fade-right")
                      img(src='@/assets/curso/temas/t3/img15.svg', alt="" style="max-width: 90px").m-auto
                  h4.text-center Aleatorio simple
                  p.mb-0.text-center Unidades elegidas al azar. Por ejemplo, plantas para medir altura.
            .col-xl-3.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
              .card___icon.h-100
                .row.justify-content-center.mb-3
                  .col-7
                    figure.mb-4(data-aos="fade-right")
                      img(src='@/assets/curso/temas/t3/img16.svg', alt="" style="max-width: 90px").m-auto
                  h4.text-center Sistemático
                  p.mb-0.text-center Unidades a intervalos fijos. Por ejemplo, cada décimo árbol en un recorrido.
            .col-xl-3.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
              .card___icon.h-100
                .row.justify-content-center.mb-3
                  .col-7
                    figure.mb-4(data-aos="fade-left")
                      img(src='@/assets/curso/temas/t3/img17.svg', alt="" style="max-width: 90px").m-auto
                  h4.text-center Estratificado
                  p.mb-0.text-center Muestreo separado por zonas homogéneas. Por ejemplo, suelo por lote de pendiente distinta.
            .col-xl-3.col-md-9(data-aos="zoom-in")
              .card___icon.h-100
                .row.justify-content-center.mb-3
                  .col-7
                    figure.mb-4(data-aos="fade-left")
                      img(src='@/assets/curso/temas/t3/img18.svg', alt="" style="max-width: 90px").m-auto
                  h4.text-center En grilla georreferenciada
                  p.mb-0.text-center Una muestra por celda con coordenadas. Por ejemplo, mapa de fertilidad para dosis variable.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Procedimientos y protocolos de toma y manejo de muestras
      .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img19.png')})` }")
        .bloque-texto-g__texto.p-4
          p Un #[b protocolo de toma de muestras] describe paso a paso cómo recolectarlas para que no se alteren; en suelos, por ejemplo, se toman varias submuestras a la misma profundidad recorriendo el lote en zigzag, se mezclan en un balde limpio para formar una muestra compuesta, se retira alrededor de un kilogramo, se empaca en bolsa limpia y se rotula con finca, lote, fecha, profundidad y coordenadas. El #[b manejo] incluye la conservación (refrigeración para muestras biológicas, secado a la sombra para suelos cuando lo indique el laboratorio), la cadena de custodia y el envío oportuno al laboratorio.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Técnicas de análisis de datos de muestreo y margen de error
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          p Los resultados del muestreo se analizan con estadística descriptiva (promedios, rangos, desviación estándar), comparándolos con los valores de referencia y, cuando hay coordenadas, representándolos en mapas. Toda muestra tiene un #[b margen de error], que es la diferencia probable entre el valor estimado y el valor real de la población; disminuye al aumentar el número de muestras y al mejorar la homogeneidad de los estratos (Walpole et al., 2012).
          .box___style_1.color___1(data-aos="fade-right")
            h5 Ejemplo resuelto
            p.mb-0 Se mide la altura de 25 plantas de maíz elegidas al azar: la media es 1,80 m y la desviación estándar 0,20 m. El error estándar de la media es 0,20 / √25 = 0,04 m. Con un nivel de confianza aproximado del 95 %, el margen de error es cercano a 2 × 0,04 = 0,08 m, de modo que la altura media del lote está entre 1,72 y 1,88 m. Con 100 plantas el margen se reduciría a la mitad, 0,04 m.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t3/img20.png', alt='' style="max-width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Protocolo de presentación de análisis y resultados de muestreo
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t3/img21.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            p.mb-0 Los resultados se presentan en un informe que contiene la identificación del muestreo (lote, fecha, responsable, método), la tabla de resultados con unidades, la comparación con valores de referencia, gráficos o mapas cuando aplique, la interpretación y las recomendaciones. Presentar los resultados sin indicar cómo se obtuvieron impide evaluar su confiabilidad.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Buenas prácticas agrícolas, pecuarias y agroindustriales
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img22.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las #[b buenas prácticas] son conjuntos de principios y requisitos que buscan producir alimentos inocuos, proteger la salud de trabajadores y consumidores, cuidar el ambiente y garantizar el bienestar animal. Las #[b Buenas Prácticas Agrícolas (BPA)] en Colombia se certifican ante el ICA, que establece requisitos sobre registros, manejo de agua, suelo, agroquímicos, cosecha, bienestar de los trabajadores y trazabilidad (ICA, 2020). Las #[b Buenas Prácticas Ganaderas (BPG)] aplican principios similares en la producción pecuaria, con énfasis en sanidad, medicamentos veterinarios, alimentación y bienestar animal. Las #[b Buenas Prácticas de Manufactura (BPM)] rigen las plantas de alimentos (Ministerio de Salud y Protección Social, 2013).
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Técnicas de implementación y alternativas de manejo de suelo, agua y cultivo
      p.mb-5 La implementación de buenas prácticas se apoya en diagnóstico inicial, plan de acción, capacitación, adecuación de infraestructura (bodega de agroquímicos, área de mezclas, unidades sanitarias), registros y auditorías internas. Entre las #[b alternativas de manejo] que promueven se encuentran la conservación del suelo con coberturas, labranza mínima y siembra en curvas a nivel; el uso eficiente del agua con riego tecnificado y programación por sensores; el manejo integrado de plagas, que prioriza el monitoreo y el control biológico antes que el químico; y la rotación y diversificación de cultivos.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 10.
            span Buenas prácticas y su relación con el monitoreo
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Buenas prácticas
                  th.ajuste-border-tabla.texto-left Ámbito
                  th.texto-left Qué exigen monitorear y registrar
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold BPA
                  td.ajuste-border-tabla.texto-left Predios agrícolas
                  td.texto-left Calidad del agua, aplicaciones de agroquímicos, cosecha, capacitación
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold BPG
                  td.ajuste-border-tabla.texto-left Predios pecuarios
                  td.texto-left Sanidad, tratamientos veterinarios, alimentación, bienestar animal
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold BPM
                  td.ajuste-border-tabla.texto-left Plantas de alimentos
                  td.texto-left Temperaturas, limpieza y desinfección, control de plagas, trazabilidad de lotes
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 6.
            span Ruta de un muestreo confiable
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t3/img23.png', alt='Diagrama sobre la planificación del muestreo agropecuario, que incluye selección de puntos, recolección de muestras, identificación, conservación y análisis de resultados.').m-auto

</template>

<script>
export default {
  name: 'Tema3',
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
