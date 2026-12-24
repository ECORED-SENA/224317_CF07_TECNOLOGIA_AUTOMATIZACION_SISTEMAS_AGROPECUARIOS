<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 7
        h1 Estadística descriptiva y ciencia de datos
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t7/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p Los datos del monitoreo solo generan valor cuando se analizan. Este capítulo desarrolla la estadística descriptiva aplicada y las herramientas de la ciencia de datos en el sector agropecuario.
      #t_7_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 7.1 Estadística descriptiva aplicada al monitoreo
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t7/img2.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            p.mb-0 La estadística descriptiva resume y presenta los datos para que puedan interpretarse. Con unas pocas medidas y gráficos es posible saber si un lote es homogéneo, si la temperatura de un cuarto frío se mantuvo estable o si una plaga está aumentando. Es la herramienta básica para convertir los datos del monitoreo en un informe útil.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Concepto de estadística descriptiva
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t7/img3.png')})` }")
        .bloque-texto-g__texto.p-4
          p La #[b estadística descriptiva] es la rama de la estadística que organiza, resume y presenta un conjunto de datos mediante tablas, gráficos y medidas numéricas, sin pretender generalizar más allá de esos datos. Se diferencia de la #[b estadística inferencial], que usa una muestra para sacar conclusiones sobre una población con un margen de error conocido (Walpole et al., 2012). En el monitoreo, ambas se complementan, pues la descriptiva resume lo medido y la inferencial estima lo que ocurre en todo el lote a partir de la muestra.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Medidas de tendencia central
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          p Las #[b medidas de tendencia] central indican el valor alrededor del cual se agrupan los datos. La media o promedio es la suma de los valores dividida entre el número de datos; la mediana es el valor central cuando los datos se ordenan, y es menos sensible a valores extremos; la moda es el valor más frecuente.
          .box___style_1(data-aos="fade-right")
            h5 Ejemplo resuelto
            p.mb-0 Siete trampas registran 4, 6, 5, 7, 5, 6 y 30 insectos. Media = 63 / 7 = 9. Ordenados: 4, 5, 5, 6, 6, 7, 30; mediana = 6. Moda: 5 y 6 (bimodal). La media se eleva por la trampa con 30 capturas, mientras que la mediana representa mejor lo que ocurre en la mayoría del lote; la trampa de 30 indica un foco que debe revisarse en campo.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t7/img4.png', alt='' style="max-width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Medidas de dispersión
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img20.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 Las #[b medidas de dispersión] indican qué tan separados están los datos. El rango es la diferencia entre el máximo y el mínimo; la varianza es el promedio de los cuadrados de las diferencias respecto a la media; la #[b desviación estándar] es la raíz cuadrada de la varianza y se expresa en las mismas unidades de los datos; y el #[b coeficiente de variación] es la desviación estándar dividida entre la media, en porcentaje, y permite comparar la variabilidad de variables distintas. En agricultura de precisión, un coeficiente de variación alto de una variable dentro de un lote sugiere que vale la pena un manejo diferenciado.
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t7/img5.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .box___style_1.color___1.fit___box_1(data-aos="fade-left")
            h5 Ejemplo resuelto
            p.mb-0 Cinco sensores de humedad de un lote registran 22, 25, 28, 25 y 30 %. Media = 130 / 5 = 26 %. Diferencias con la media: −4, −1, 2, −1 y 4; sus cuadrados suman 16 + 1 + 4 + 1 + 16 = 38. Varianza muestral = 38 / 4 = 9,5; desviación estándar ≈ 3,1 %. Coeficiente de variación = 3,1 / 26 × 100 ≈ 11,9 %. El rango es 30 − 22 = 8 puntos, lo que sugiere revisar si el sensor de 22 % está en una zona más seca o mal instalado.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 24.
            span Medidas descriptivas y su interpretación en el monitoreo
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Medida
                  th.ajuste-border-tabla.texto-left Cálculo
                  th.texto-left Qué indica en el monitoreo
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Media
                  td.ajuste-border-tabla.texto-left Suma / número de datos
                  td.texto-left Valor típico de la variable
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Mediana
                  td.ajuste-border-tabla.texto-left Valor central de los datos ordenados
                  td.texto-left Valor típico sin influencia de extremos
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Moda
                  td.ajuste-border-tabla.texto-left Valor más frecuente
                  td.texto-left Situación más común
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Rango
                  td.ajuste-border-tabla.texto-left Máximo − mínimo
                  td.texto-left Amplitud de la variación
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Desviación estándar
                  td.ajuste-border-tabla.texto-left Raíz de la varianza
                  td.texto-left Dispersión alrededor de la media
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Coeficiente de variación
                  td.ajuste-border-tabla.texto-left Desviación / media × 100
                  td.texto-left Homogeneidad del lote o del proceso
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Tipos de gráficos
      p.mb-5 Cada tipo de gráfico responde a una pregunta. El #[b gráfico de líneas] representa la evolución en el tiempo (temperatura diaria de un invernadero); el #[b gráfico de barras] compara categorías (capturas por lote); el histograma representa la distribución de una variable continua (frecuencia de valores de humedad); el #[b diagrama de caja] resume mediana, cuartiles y atípicos y permite comparar lotes; el #[b diagrama de dispersión] representa la relación entre dos variables (lámina de riego y rendimiento); y el #[b gráfico circular] representa proporciones de un total, aunque debe usarse con pocas categorías.
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 25.
            span Selección del gráfico según la pregunta del monitoreo
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Gráfico
                  th.ajuste-border-tabla.texto-left Pregunta que responde
                  th.texto-left Ejemplo
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Líneas
                  td.ajuste-border-tabla.texto-left ¿Cómo cambió en el tiempo?
                  td.texto-left Humedad del suelo durante un mes
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Barras
                  td.ajuste-border-tabla.texto-left ¿Cómo se comparan las categorías?
                  td.texto-left Incidencia de plaga por lote
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Histograma
                  td.ajuste-border-tabla.texto-left ¿Cómo se distribuyen los valores?
                  td.texto-left Pesos de pollos a los 35 días
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Caja
                  td.ajuste-border-tabla.texto-left ¿Qué tan diferentes son los grupos?
                  td.texto-left Rendimiento por variedad
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Dispersión
                  td.ajuste-border-tabla.texto-left ¿Hay relación entre dos variables?
                  td.texto-left Conductividad del suelo y rendimiento
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Etapas de normalización de datos para el análisis
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t7/img6.png')})` }")
        .bloque-texto-g__texto.p-4
          p Antes de calcular y graficar conviene seguir unas #[b etapas de preparación y normalización]: revisar la estructura de la tabla (una fila por observación y una columna por variable), unificar unidades y formatos, depurar errores, verificar la distribución de cada variable con un histograma, transformar o escalar las variables cuando se vayan a comparar o combinar, y documentar cada cambio realizado para que el análisis pueda repetirse.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Estadística espacial y tipos de análisis
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img20.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 La #[b estadística espacial] analiza datos que tienen ubicación y considera que los valores cercanos suelen parecerse más entre sí que los lejanos, lo que se conoce como #[b autocorrelación espacial]. Sus tipos de análisis incluyen la #[b descripción espacial] (media, dispersión y patrones de los puntos en el mapa), el #[b análisis de patrones de puntos] (si los focos de una plaga están agrupados o dispersos), el #[b análisis de la estructura espacial] mediante el semivariograma y la #[b interpolación] para obtener superficies continuas (Oliver, 2010).
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 13.
            span Del dato depurado al resumen estadístico
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t7/img7.png', alt='Diagrama sobre el análisis estadístico de datos agropecuarios, que incluye organización de registros, medidas de tendencia central, medidas de dispersión y representación gráfica de resultados.').m-auto
      Separador
      #t_7_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 7.2 Ciencia de datos en el monitoreo agropecuario
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t7/img8.png')})` }")
        .bloque-texto-g__texto.p-4
          p Cuando los datos crecen en volumen, velocidad y variedad, la estadística descriptiva se complementa con la ciencia de datos, que combina estadística, programación y conocimiento del sector para encontrar patrones, predecir comportamientos y automatizar decisiones. Este tema presenta sus herramientas y aplicaciones principales en el monitoreo agropecuario.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Concepto y herramientas de la ciencia de datos
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t7/img9.png')})` }")
        .bloque-texto-g__texto.p-4
          p La ciencia de datos es el campo que extrae conocimiento útil de los datos mediante un proceso que incluye formular la pregunta, obtener y preparar los datos, explorarlos, modelarlos, evaluar los resultados y comunicarlos. Sus herramientas van desde las hojas de cálculo hasta lenguajes de programación como Python y R, con bibliotecas especializadas en análisis, representación gráfica y aprendizaje automático; entornos gratuitos en la nube como Google Colab permiten ejecutar Python desde el navegador sin instalar programas, lo que facilita el aprendizaje autónomo.
      p.mb-5 Las herramientas de ciencia de datos más útiles para el monitoreo se describen a continuación.
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t7/img10.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t7/img11.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Hoja de cálculo
                  p.mb-0.text-center Herramienta de análisis básico. En el monitoreo se usa para tablas dinámicas y gráficos de sensores.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t7/img12.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Python con Google Colab
                  p.mb-0.text-center Herramienta de programación en la nube. En el monitoreo se usa para limpieza de datos y modelos predictivos.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t7/img13.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text R
                  p.mb-0.text-center Herramienta de programación estadística. En el monitoreo se usa para análisis estadístico y geoestadístico.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t7/img14.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text QGIS
                  p.mb-0.text-center Herramienta de SIG libre. En el monitoreo se usa para análisis espacial e interpolación.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t7/img15.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Tableros de indicadores
                  p.mb-0.text-center Herramienta de representación gráfica. En el monitoreo se usa para paneles con indicadores en tiempo real.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Representación gráfica de datos
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t7/img16.png')})` }")
        .bloque-texto-g__texto.p-4
          p La #[b representación gráfica] de datos organiza la información de forma gráfica para facilitar su comprensión. En el monitoreo se usan tableros o paneles que presentan, en una sola pantalla, los valores actuales de los sensores, sus tendencias, los mapas del lote y los indicadores con semáforos. Una buena representación gráfica destaca lo importante, usa escalas y colores coherentes y evita elementos decorativos que distraen.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Análisis predictivo
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          p El #[b análisis predictivo] usa datos históricos para estimar lo que probablemente ocurrirá. Ejemplos agropecuarios son la predicción del rendimiento a partir del clima y del estado del cultivo, la estimación del momento óptimo de cosecha, la predicción del riesgo de una enfermedad según la humedad y la temperatura acumuladas, o la anticipación de la demanda de agua para programar el riego. La predicción no es una certeza, pues siempre tiene un error que debe estimarse y comunicarse.
          .box___style_1.color___1(data-aos="fade-right")
            h5 Ejemplo resuelto
            p.mb-0 Con los datos de cinco ciclos de un cultivo se encuentra que por cada 10 mm adicionales de riego en floración el rendimiento aumentó, en promedio, 0,3 t/ha, dentro del rango de 50 a 150 mm aplicado. Un modelo lineal sencillo permite estimar que pasar de 80 a 110 mm aumentaría el rendimiento en cerca de 0,9 t/ha. Fuera del rango registrado el modelo no es confiable, porque el exceso de agua puede reducir el rendimiento.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t7/img17.png', alt='' style="max-width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Aprendizaje automático e inteligencia artificial
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t7/img18.png')})` }")
        .bloque-texto-g__texto.p-4
          p La #[b inteligencia artificial] es el campo que desarrolla sistemas capaces de realizar tareas que requieren capacidades asociadas a la inteligencia humana, como reconocer imágenes o tomar decisiones. El aprendizaje automático es una de sus ramas, en la que los algoritmos aprenden patrones a partir de datos en lugar de programarse con reglas fijas. En el aprendizaje supervisado el modelo aprende de ejemplos etiquetados (fotos de hojas marcadas como sanas o enfermas) para clasificar casos nuevos; en el no supervisado agrupa datos sin etiquetas, por ejemplo, para definir zonas de manejo similares.
      p.mb-5 La inteligencia artificial ya tiene aplicaciones concretas en el monitoreo agropecuario, que se explican a continuación.
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t7/img19.png", alt="" style="width: 350px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Detección de enfermedades en hojas").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Usa aprendizaje supervisado (clasificación) a partir de imágenes etiquetadas.
            .row(titulo="Conteo de frutos o plantas").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Usa aprendizaje supervisado (visión artificial) a partir de imágenes de dron.
            .row(titulo="Zonificación del lote").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Usa aprendizaje no supervisado (agrupamiento) a partir de suelo, elevación, rendimiento.
            .row(titulo="Predicción de rendimiento").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Usa aprendizaje supervisado (regresión) a partir de clima, sensores, históricos.
            .row(titulo="Detección de celo en bovinos").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Usa aprendizaje supervisado a partir de actividad registrada por collares.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Big data
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t7/img20.png')})` }")
        .bloque-texto-g__texto.p-4
          p El #[b big data] o macrodatos designa conjuntos de datos tan grandes, rápidos o variados que requieren tecnologías especiales para almacenarlos y procesarlos. Se describe con las "V": volumen (gran cantidad), velocidad (datos que llegan de forma continua), variedad (sensores, imágenes, texto, clima), veracidad (confiabilidad) y valor (utilidad para decidir). En el agro, una empresa con miles de sensores, imágenes semanales de satélite y datos de maquinaria genera macrodatos; una finca pequeña quizás no, pero puede aprovechar servicios que procesan datos masivos, como las plataformas de imágenes satelitales gratuitas.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Aplicaciones y límites de la ciencia de datos en el agro
      p.mb-5 A continuación, se presenta un pódcast sobre los beneficios que la ciencia de datos aporta al monitoreo agropecuario y los límites que deben considerarse antes de confiar en un modelo para tomar decisiones en la finca.
      .row.align-items-center.m-0.mb-5
        .col-xl
          .row.align-items-center.justify-content-center.box___podcast(data-aos="zoom-in")
            .col-auto.mb-4.mb-lg-0
              figure(data-aos="fade-right")
                img(src="@/assets/curso/temas/t7/img21.svg" style="max-width: 220px").m-auto
            .col
              h4.mb-4 Pódcast
              TarjetaAudio.color-acento-contenido.mb-4(
                  texto="&quot;Aplicaciones y límites de la ciencia de datos en el agro&quot;"
                  :audio="audio1"
                  @audio-hover="mostrarIndicadorTarjetaAudio = false"
                )
                  .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
        .col-xl-auto.d-none.d-xl-block
          figure(data-aos="fade-left")
            img(src="@/assets/curso/temas/t7/img22.png" style="max-width: 510px").m-auto
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t7/img23.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            h5 Para reflexionar
            p.mb-0 Conviene preguntarse, antes de adoptar una herramienta de inteligencia artificial: ¿qué decisión va a mejorar?, ¿con qué datos fue entrenada y se parecen a los de la finca?, ¿cómo se verificará que acierta?, ¿qué pasa si se equivoca?
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 14.
            span Ciclo de la ciencia de datos en el monitoreo
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t7/img24.png', alt='Diagrama cíclico sobre ciencia de datos aplicada al monitoreo agropecuario, con formulación de preguntas, obtención y preparación de datos, exploración, modelamiento, evaluación y comunicación de resultados.').m-auto
      .call___to_action(data-aos="flip-up").mb-3
        .row.align-items-center
          .col-xl-auto.mb-4.mb-lg-0(data-aos="fade-right")
            figure
              img(src='@/assets/curso/temas/t7/img25.svg', alt='' style="max-width: 85px").m-auto
          .col-xl.mb-4.mb-lg-0
            h4 Instrumentación de control y mejora de procesos
            p.mb-0 Los invitamos a consultar el anexo: Instrumentación de control y mejora de procesos, en el que podrán profundizar en el funcionamiento de sensores, controladores y actuadores, así como en las técnicas de configuración y mantenimiento de sistemas automatizados
          .col-xl-2
            a.boton.color-acento-botones.texto-negro(:href="obtenerLink('/downloads/Anexos/Anexo_01_Instrumentacion_de_control.pdf')" target="_blank" type="application/pdf")
              span Descargar
              i.fas.fa-file-download
      .call___to_action(data-aos="flip-up").mb-0
        .row.align-items-center
          .col-xl-auto.mb-4.mb-lg-0(data-aos="fade-right")
            figure
              img(src='@/assets/curso/temas/t7/img25.svg', alt='' style="max-width: 85px").m-auto
          .col-xl.mb-4.mb-lg-0
            h4 Recursos de apoyo para el monitoreo y control automatizado
            p.mb-0 Los invitamos a explorar el documento: Recursos de apoyo para el monitoreo y control automatizado, que reúne videos y materiales de consulta relacionados con el monitoreo agrícola y pecuario, los equipos de medición, los sistemas de información geográfica y el análisis de datos.
          .col-xl-2
            a.boton.color-acento-botones.texto-negro(:href="obtenerLink('/downloads/Anexos/Anexo_02_Videos_recursos_de_apoyo.pdf')" target="_blank" type="application/pdf")
              span Descargar
              i.fas.fa-file-download

</template>

<script>
import audio1 from '@/assets/curso/temas/t7/audios/Podcast_Aplicaciones_limites_ciencia_datos_agro.mp3'
export default {
  name: 'Tema7',
  data: () => ({
    audio1,
    mostrarIndicadorTarjetaAudio: true,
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
