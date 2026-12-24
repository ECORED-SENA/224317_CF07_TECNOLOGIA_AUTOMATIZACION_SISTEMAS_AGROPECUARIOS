<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          p Un cultivo de aguacate que recibe agua solo cuando el suelo la necesita, un galpón que ajusta su ventilación a la edad de los pollos o un lote de maíz fertilizado con más dosis donde el suelo es más pobre tienen algo en común, pues detrás de cada decisión hay un sistema que mide, registra, analiza y controla. El monitoreo de labores agropecuarias convierte la información del campo en datos confiables y esos datos en acciones oportunas, lo que permite producir más, con menos insumos y con menor impacto sobre el ambiente.
          .box___style_1(data-aos="fade-right")
            p.mb-0 Este componente reúne los conceptos y principios necesarios para implementar un sistema automatizado de adquisición de datos, procesar la información que genera, controlar las variables del proceso y verificar sus resultados. Recorre los cultivos, la producción pecuaria, la agroindustria y la poscosecha; los puntos de control, el plan de monitoreo, el muestreo y las buenas prácticas; la seguridad en el trabajo; los instrumentos de medición, los sistemas GNSS y los equipos de agricultura de precisión; los sistemas de información geográfica y la variabilidad espacial; los datos, la estadística descriptiva y la ciencia de datos; la instrumentación de control y la mejora de procesos.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/intro/img1.png', alt='' style="max-width: 500px").m-auto
      .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/intro/img2.png')})` }")
        .bloque-texto-g__texto.p-4
          p Dominar estos saberes permite seleccionar y configurar sensores con criterio, ubicar los puntos de medición donde realmente aportan información, interpretar mapas y estadísticas del lote, configurar los actuadores que corrigen las desviaciones y reportar con datos los resultados de la operación. Cada tema incluye tablas de síntesis y ejemplos resueltos con cifras del contexto colombiano.
      .row.justify-content-center
        .col-xl-10
          .box___color-text-iconleft(data-aos="flip-up").mb-0
            .row.align-items-center
              .col-xl-auto.col-md-2.mb-3.mb-lg-0.mb-md-0(data-aos="fade-right")
                figure
                  img(src='@/assets/curso/temas/intro/img3.svg', alt='' style="width: 85px").m-auto
              .col-xl.col-md-10
                p.mb-0 El tema de instrumentación de control y mejora de procesos se desarrolla en un anexo del componente formativo.

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
