<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 2
        h1 Producción pecuaria, agroindustria y poscosecha
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t2/img1.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            p.mb-0 El monitoreo se extiende a la producción animal y a la transformación de los productos del campo. Este capítulo aborda la producción pecuaria, la poscosecha y la agroindustria, con sus variables y sistemas automatizados.
      #t_2_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.1 Producción pecuaria
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img2.png')})` }")
        .bloque-texto-g__texto.p-4
          p La producción pecuaria cría y maneja animales para obtener carne, leche, huevos, miel, lana u otros productos. Al igual que en los cultivos, su eficiencia depende de mantener a los animales dentro de rangos adecuados de ambiente, alimentación, sanidad y bienestar, y la automatización aporta sistemas que monitorean y controlan esas condiciones de forma continua.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Conceptos y subsectores pecuarios
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t2/img3.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 La #[b producción pecuaria] es el conjunto de actividades de cría, levante, engorde, reproducción y aprovechamiento de animales domésticos con fines productivos. En Colombia, sus principales #[b subsectores] son el bovino (carne, leche y doble propósito), el avícola (pollo de engorde y huevo), el porcícola, el piscícola (tilapia, trucha, cachama), el apícola, el ovino-caprino y el equino.
      p.mb-5 Los principales subsectores pecuarios, sus productos y los sistemas automatizados más frecuentes se presentan enseguida.
      .bg___slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Bovino
                  p.mb-0 Su producto principal es leche, carne y entre sus sistemas automatizados frecuentes se encuentran ordeño mecánico, tanque de enfriamiento, collares de actividad.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img4.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Avícola
                  p.mb-0 Su producto principal es carne de pollo, huevo y entre sus sistemas automatizados frecuentes se encuentran control de ambiente, comederos y bebederos automáticos.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img5.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Porcícola
                  p.mb-0 Su producto principal es carne de cerdo y entre sus sistemas automatizados frecuentes se encuentran alimentación automática, control de temperatura en maternidad.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img6.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Piscícola
                  p.mb-0 Su producto principal es tilapia, trucha, cachama y entre sus sistemas automatizados frecuentes se encuentran monitoreo de oxígeno disuelto y aireadores.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img7.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Apícola
                  p.mb-0 Su producto principal es miel, polen y entre sus sistemas automatizados frecuentes se encuentran balanzas y sensores de temperatura en colmenas.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img8.png', alt='' style="max-width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Características y procesos productivos pecuarios
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p.mb-0 La producción pecuaria se caracteriza por trabajar con seres vivos sensibles al estrés, con ciclos biológicos definidos (gestación, crecimiento, postura), con exigencias de bienestar animal y con riesgos sanitarios que pueden afectar a todo un lote. Sus #[b procesos productivos] siguen una secuencia general que comprende la reproducción o adquisición de animales, cría, levante, producción o engorde, y aprovechamiento o comercialización. En una lechería, el proceso diario incluye alimentación, ordeño, enfriamiento y conservación de la leche, manejo sanitario y registro de producción por animal.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t2/img9.png', alt='' style="width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Variables de monitoreo y parámetros técnicos pecuarios
      p.mb-5 Las variables pecuarias se agrupan en ambientales (temperatura, humedad, concentración de amoníaco, ventilación), productivas (peso, ganancia diaria, conversión alimenticia, litros de leche, porcentaje de postura), sanitarias (mortalidad, morbilidad) y de comportamiento (actividad, rumia, consumo de agua).
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 5.
            span Variables y parámetros de monitoreo en producción pecuaria
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Variable
                  th.ajuste-border-tabla.texto-left Sistema
                  th.texto-left Parámetro orientativo
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Temperatura del galpón
                  td.ajuste-border-tabla.texto-left Pollo de engorde
                  td.texto-left Cerca de 32 °C en los primeros días de vida, desciende gradualmente hasta unos 21 °C
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Temperatura de la leche
                  td.ajuste-border-tabla.texto-left Lechería
                  td.texto-left Enfriar a 4 °C o menos tras el ordeño
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Oxígeno disuelto
                  td.ajuste-border-tabla.texto-left Piscicultura
                  td.texto-left Por encima de 4 mg/L en la mayoría de especies tropicales
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Conversión alimenticia
                  td.ajuste-border-tabla.texto-left Pollo, cerdo
                  td.texto-left Menor valor indica mayor eficiencia
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Consumo de agua
                  td.ajuste-border-tabla.texto-left Aves, cerdos
                  td.texto-left Cambios bruscos alertan problemas sanitarios
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Sistemas de monitoreo y control pecuario
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img10.png')})` }")
        .bloque-texto-g__texto.p-4
          p Los #[b sistemas de monitoreo y control] pecuario reúnen sensores, controladores y actuadores para mantener las condiciones dentro de los parámetros. En un galpón moderno, sensores de temperatura, humedad y amoníaco envían datos a un controlador que acciona ventiladores, cortinas, calefactores y nebulizadores, y envía alertas al celular del encargado. En ganadería se usan collares y podómetros que registran actividad y rumia para detectar celos o enfermedades, básculas electrónicas para seguimiento de peso e identificación electrónica de animales.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Equipos para la producción primaria y la transformación de primer nivel
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          p La #[b producción primaria] es la obtención directa del producto animal (leche, huevo, animal en pie); la #[b transformación de primer nivel] es el primer procesamiento que conserva o adecua el producto sin cambiar su naturaleza (enfriamiento de leche, clasificación y limpieza de huevo, eviscerado y refrigeración de pescado). Entre los equipos automatizados se encuentran la ordeñadora mecánica con medidores de leche, el tanque de enfriamiento con control de temperatura, las clasificadoras de huevo por peso, los comederos y bebederos automáticos, los aireadores con control por oxígeno disuelto y las básculas con registro electrónico.
          .box___style_1.color___1(data-aos="fade-right")
            h5 Ejemplo resuelto
            p.mb-0 Un galpón aloja 10.000 pollos. En el día 21 el lote consumió en total 19.500 kg de alimento acumulado y el peso vivo total es 9.750 kg (975 g por ave promedio). La conversión alimenticia acumulada es 19.500 / 9.750 = 2,0. Si el parámetro de la línea genética para esa edad es cercano a 1,4, el monitoreo indica un problema de desperdicio de alimento, ambiente o sanidad que debe investigarse.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t2/img11.png', alt='' style="max-width: 500px").m-auto
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 3.
            span Lazo de monitoreo y control en un galpón avícola
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t2/img12.png', alt='Diagrama de flujo con cinco componentes del control ambiental avícola: sensores de temperatura, humedad y amoníaco; controlador; actuadores; alertas y registro de datos para el bienestar animal.').m-auto
      Separador
      #t_2_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.2 Agroindustria y poscosecha
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p.mb-0 La cosecha no es el final del proceso: frutas, hortalizas, granos y productos pecuarios siguen vivos o son perecederos, y su calidad depende de lo que ocurra después. La poscosecha y la agroindustria conservan y transforman esos productos, y en ambas el monitoreo de variables como la temperatura, la humedad y el tiempo es decisivo.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t2/img13.png', alt='' style="width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Poscosecha: definición, características y tipos
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img14.png')})` }")
        .bloque-texto-g__texto.p-4
          p La #[b poscosecha] es el conjunto de actividades que se realizan desde que el producto se separa de la planta o del animal hasta que llega al consumidor o a la industria, con el fin de conservar su calidad e inocuidad y reducir pérdidas. Sus características son que trabaja con productos que respiran, pierden agua y se deterioran; que exige rapidez; y que depende del control de temperatura, humedad y manipulación. Según el producto, la poscosecha puede ser de frutas y hortalizas frescas, de granos (secado y almacenamiento), de flores de corte o de productos pecuarios.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Actividades y equipos de poscosecha
      p.mb-5 Las #[b actividades] típicas son recolección, acopio, preenfriamiento, limpieza y desinfección, selección y clasificación por tamaño y calidad, empaque, almacenamiento refrigerado y transporte. Los #[b equipos] incluyen canastillas, mesas de selección, lavadoras, clasificadoras por calibre o color, cuartos fríos, secadoras de granos, empacadoras y registradores de temperatura durante el transporte.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 6.
            span Actividades de poscosecha, equipos y variables a monitorear
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Actividad
                  th.ajuste-border-tabla.texto-left Equipo
                  th.texto-left Variable a monitorear
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Preenfriamiento
                  td.ajuste-border-tabla.texto-left Cuarto frío, túnel de aire forzado
                  td.texto-left Temperatura de pulpa del producto
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Selección y clasificación
                  td.ajuste-border-tabla.texto-left Clasificadora por peso, calibre o color
                  td.texto-left Porcentaje por categoría de calidad
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Secado de granos
                  td.ajuste-border-tabla.texto-left Secadora de aire caliente
                  td.texto-left Humedad del grano y temperatura del aire
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Almacenamiento
                  td.ajuste-border-tabla.texto-left Cuarto frío, silo
                  td.texto-left Temperatura, humedad relativa, tiempo
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Transporte
                  td.ajuste-border-tabla.texto-left Vehículo refrigerado, registrador
                  td.texto-left Temperatura durante el trayecto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Agroindustria: conceptos y características
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img15.png')})` }")
        .bloque-texto-g__texto.p-4
          p La #[b agroindustria] es la actividad económica que transforma materias primas de origen agropecuario en productos con mayor valor agregado, más duraderos o más fáciles de consumir. Se caracteriza por depender de la calidad y estacionalidad de la materia prima, por estar sujeta a exigentes requisitos sanitarios y por articular a productores rurales con mercados urbanos y de exportación. En Colombia, las plantas de alimentos deben cumplir los requisitos sanitarios y de buenas prácticas de manufactura establecidos por el Ministerio de Salud y vigilados por el Invima (Ministerio de Salud y Protección Social, 2013).
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Subsectores y procesos de transformación
      p.mb-5 Los principales #[b subsectores] agroindustriales son el lácteo, el cárnico, el de frutas y hortalizas procesadas, el cafetero, el panelero y azucarero, el de aceites y grasas, el de molinería y panificación, y el de alimentos balanceados para animales. Los #[b procesos de transformación] más comunes son la pasteurización y la esterilización (tratamiento térmico para eliminar microorganismos), la refrigeración y la congelación, la deshidratación, la fermentación, la molienda, la extracción y la concentración.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 7.
            span Procesos de transformación agroindustrial y variables críticas
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Proceso
                  th.ajuste-border-tabla.texto-left Producto
                  th.texto-left Variable crítica
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Pasteurización
                  td.ajuste-border-tabla.texto-left Leche, jugos
                  td.texto-left Temperatura y tiempo de sostenimiento
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Refrigeración
                  td.ajuste-border-tabla.texto-left Carne, lácteos
                  td.texto-left Temperatura de almacenamiento
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Deshidratación
                  td.ajuste-border-tabla.texto-left Frutas deshidratadas, café
                  td.texto-left Humedad final del producto
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Fermentación
                  td.ajuste-border-tabla.texto-left Yogur, cacao, café
                  td.texto-left Temperatura, pH, tiempo
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Evaporación y concentración
                  td.ajuste-border-tabla.texto-left Panela, pulpas
                  td.texto-left Grados Brix y temperatura
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Sistemas automatizados y variables de monitoreo en la agroindustria
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          p Los #[b sistemas automatizados] de la agroindustria controlan procesos que requieren precisión y registro, como pasteurizadores con control de temperatura y válvula de desviación de flujo, que devuelve el producto si no alcanzó la temperatura exigida; cuartos fríos con controladores y alarmas; secadores con control de temperatura del aire; básculas y dosificadores automáticos; y sistemas de supervisión que registran los datos de cada lote para garantizar la trazabilidad. Las variables de monitoreo más frecuentes son temperatura, tiempo, presión, caudal, pH, humedad, grados Brix y peso.
          .box___style_1(data-aos="fade-right")
            h5 Ejemplo resuelto
            p.mb-0 Una planta pasteuriza leche con el método rápido a 72 °C durante 15 segundos. El registrador indica que durante 3 minutos la temperatura bajó a 70 °C. Si la válvula de desviación funcionó, esa leche regresó al tanque para ser reprocesada; si no funcionó, el lote debe retenerse y analizarse. El registro automático es la evidencia que permite tomar la decisión.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t2/img16.png', alt='' style="max-width: 500px").m-auto
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 4.
            span De la cosecha al producto transformado
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t2/img17.png', alt='Diagrama de flujo sobre las etapas de manejo y transformación de productos agropecuarios, desde la cosecha y las actividades de poscosecha hasta el procesamiento agroindustrial y la obtención del producto final.').m-auto

</template>

<script>
export default {
  name: 'Tema2',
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
