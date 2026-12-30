<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 4
        h1 Seguridad en el trabajo y equipos de medición
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p.mb-0 Medir en campo implica riesgos para las personas y exige instrumentos confiables. Este capítulo trata la seguridad y salud en el trabajo durante el monitoreo y los equipos e instrumentos de medición.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t4/img1.png', alt='' style="width: 500px").m-auto
      #t_4_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.1 Seguridad y salud en el trabajo durante el monitoreo
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t4/img2.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las labores de monitoreo llevan a las personas a recorrer lotes con pendiente, entrar a invernaderos recién fumigados, manipular equipos eléctricos, subir a estructuras para instalar sensores o permanecer largas horas frente a un computador procesando datos. Todas estas actividades implican riesgos que deben prevenirse con elementos de protección personal y con buenas prácticas posturales.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Normativa de seguridad y salud en el trabajo
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t4/img3.png')})` }")
        .bloque-texto-g__texto.p-4
          p En Colombia, el Sistema de Gestión de la Seguridad y Salud en el Trabajo es obligatorio para todos los empleadores y exige identificar peligros, evaluar riesgos y aplicar controles según la jerarquía de eliminación, sustitución, controles de ingeniería, controles administrativos y, finalmente, elementos de protección personal (Ministerio del Trabajo, 2015). En el monitoreo, esto se traduce en respetar los periodos de reingreso después de aplicaciones de agroquímicos, desenergizar tableros antes de intervenirlos y planear recorridos seguros.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Tipos de elementos de protección personal
      p.mb-5 Los #[b elementos de protección personal (EPP)] protegen al trabajador de un riesgo que no pudo eliminarse. Se seleccionan según la actividad de monitoreo que se realiza.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 11.
            span Elementos de protección personal en actividades de monitoreo
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Actividad de monitoreo
                  th.ajuste-border-tabla.texto-left Riesgo principal
                  th.texto-left EPP recomendado
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Recorridos en campo
                  td.ajuste-border-tabla.texto-left Radiación solar, picaduras, caídas
                  td.texto-left Sombrero de ala ancha, camisa manga larga, botas
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Muestreo tras aplicaciones
                  td.ajuste-border-tabla.texto-left Exposición a agroquímicos
                  td.texto-left Guantes de nitrilo, respirador, gafas, overol
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Instalación de sensores en altura
                  td.ajuste-border-tabla.texto-left Caídas
                  td.texto-left Casco, arnés y línea de vida según altura
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Revisión de tableros eléctricos
                  td.ajuste-border-tabla.texto-left Contacto eléctrico
                  td.texto-left Guantes dieléctricos, gafas, calzado dieléctrico
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Monitoreo en galpones
                  td.ajuste-border-tabla.texto-left Polvo, amoníaco, zoonosis
                  td.texto-left Tapabocas o respirador, overol, botas
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Métodos de uso de los EPP
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t4/img4.png')})` }")
        .bloque-texto-g__texto.p-4
          p Un EPP solo protege si se usa bien. Los métodos de uso incluyen seleccionar la talla adecuada, inspeccionarlo antes de cada uso, colocarlo y retirarlo en el orden correcto para no contaminarse (por ejemplo, retirar los guantes al final y lavarse las manos), limpiarlo y guardarlo en un lugar seco y separado de los agroquímicos, y reemplazarlo cuando se deteriora o termina su vida útil. Los filtros de los respiradores, en particular, tienen una duración limitada y deben cambiarse según las indicaciones del fabricante.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Higiene postural
      p.mb-5 La #[b higiene postural] es el conjunto de normas para mantener posiciones correctas del cuerpo en reposo y en movimiento, con el fin de prevenir lesiones musculares y articulares. En el monitoreo agrícola es importante al agacharse para revisar plantas, al cargar muestras o equipos y al trabajar en el computador. Las recomendaciones básicas son flexionar las rodillas en lugar de la espalda al levantar cargas, mantener la carga cerca del cuerpo, evitar giros del tronco con peso, alternar posturas, hacer pausas activas y, frente al computador, ubicar la pantalla a la altura de los ojos con la espalda apoyada.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 12.
            span Recomendaciones de higiene postural en el monitoreo
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Situación
                  th.ajuste-border-tabla.texto-left Error frecuente
                  th.texto-left Postura correcta
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Revisar plantas bajas
                  td.ajuste-border-tabla.texto-left Doblar la espalda con piernas rectas
                  td.texto-left Agacharse flexionando rodillas o apoyar una rodilla
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Cargar muestras de suelo
                  td.ajuste-border-tabla.texto-left Levantar lejos del cuerpo
                  td.texto-left Carga cerca del cuerpo, espalda recta
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Trabajo en computador
                  td.ajuste-border-tabla.texto-left Pantalla baja, espalda sin apoyo
                  td.texto-left Pantalla a la altura de los ojos, pies apoyados
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Recorridos largos
                  td.ajuste-border-tabla.texto-left Jornadas sin pausa
                  td.texto-left Pausas activas e hidratación
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 7.
            span Seguridad y salud en el monitoreo agropecuario
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t4/img5.png', alt='Esquema sobre seguridad y salud en las labores de monitoreo agropecuario, con identificación de riesgos, elementos de protección personal, higiene postural y medidas preventivas.').m-auto
      Separador
      #t_4_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.2 Equipos e instrumentos de medición
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p.mb-0 Los datos del monitoreo son tan buenos como los instrumentos que los producen. Un sensor mal instalado, sin calibrar o mal configurado genera datos que llevan a decisiones equivocadas. Este tema presenta los tipos de equipos e instrumentos de medición, sus componentes y accesorios, y los procedimientos para usarlos, mantenerlos, verificarlos, configurarlos y ajustarlos.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t4/img6.png', alt='' style="width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Tipos de equipos e instrumentos de medición
      p.mb-5 Los instrumentos de medición agropecuarios se clasifican según la variable que miden y la forma en que entregan el dato. Los #[b instrumentos portátiles] se llevan al campo para mediciones puntuales (pH-metro, conductivímetro, refractómetro, penetrómetro, medidor de clorofila); los #[b instrumentos fijos] permanecen instalados y miden de forma continua (estaciones meteorológicas, sensores de humedad de suelo, caudalímetros, termómetros de cuarto frío); y los #[b registradores de datos] (dataloggers) almacenan mediciones a intervalos para su descarga posterior (Creus, 2010).
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 13.
            span Instrumentos de medición en el monitoreo agropecuario
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Instrumento
                  th.ajuste-border-tabla.texto-left Variable
                  th.texto-left Aplicación
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Tensiómetro
                  td.ajuste-border-tabla.texto-left Tensión de humedad del suelo (kPa)
                  td.texto-left Programación del riego
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Sensor capacitivo de humedad
                  td.ajuste-border-tabla.texto-left Contenido volumétrico de agua
                  td.texto-left Monitoreo continuo del suelo
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Refractómetro
                  td.ajuste-border-tabla.texto-left Grados Brix
                  td.texto-left Madurez de frutas, jugos, panela
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold pH-metro y conductivímetro
                  td.ajuste-border-tabla.texto-left pH y conductividad eléctrica
                  td.texto-left Solución nutritiva, agua de riego
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Estación meteorológica
                  td.ajuste-border-tabla.texto-left Temperatura, humedad, lluvia, viento, radiación
                  td.texto-left Clima local, modelos de riesgo
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Caudalímetro
                  td.ajuste-border-tabla.texto-left Caudal y volumen
                  td.texto-left Agua aplicada por sector
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Oxímetro
                  td.ajuste-border-tabla.texto-left Oxígeno disuelto
                  td.texto-left Estanques piscícolas
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Componentes y accesorios
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t4/img7.png')})` }")
        .bloque-texto-g__texto.p-4
          p Un sistema de medición tiene por lo general un #[b elemento sensor] o primario, que responde a la variable física; un #[b transductor o transmisor], que convierte esa respuesta en una señal eléctrica normalizada (por ejemplo, 4–20 mA, 0–10 V o una señal digital); un #[b acondicionador o procesador], que filtra, escala y convierte la señal; y una #[b interfaz] de indicación, registro o comunicación. Los #[b accesorios] incluyen cables y conectores, soportes y mástiles, carcasas de protección contra lluvia y radiación, fuentes de alimentación y paneles solares, baterías y módulos de comunicación (Creus, 2010).
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Métodos de uso y mantenimiento preventivo
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t4/img8.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            p.mb-0 Los #[b métodos de uso] se describen en el manual de cada equipo e incluyen la instalación correcta (profundidad y contacto del sensor de suelo con el terreno, altura del sensor de temperatura dentro de su abrigo, distancia a obstáculos de la estación), el encendido, la lectura y el registro. El #[b mantenimiento preventivo] evita fallas: limpieza de sensores y electrodos, revisión de cables y conectores, cambio de baterías, protección contra roedores e insectos, almacenamiento adecuado de electrodos de pH en su solución y revisión de la carcasa.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Procedimientos de verificación, configuración, parametrización y ajuste
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          p La #[b verificación] comprueba que el instrumento mide dentro de su tolerancia comparándolo con un patrón o valor conocido, por ejemplo, un pH-metro con soluciones tampón de pH 4 y 7. La configuración establece los parámetros de funcionamiento del equipo, como las unidades, intervalo de registro, fecha y hora, dirección de comunicación. La #[b parametrización] define los valores con los que el equipo interpreta y reacciona, como el rango de medición, escalamiento de la señal, umbrales de alarma. El #[b ajuste] corrige la desviación encontrada en la verificación, modificando el cero o la pendiente del instrumento.
          .box___style_1.color___1(data-aos="fade-right")
            h5 Ejemplo resuelto
            p.mb-0 Un transmisor de humedad de suelo entrega 4–20 mA para un rango de 0 a 50 % de humedad volumétrica. Si la señal leída es 12 mA, la humedad es (12 − 4) / 16 × 50 = 25 %. Al verificarlo con una muestra de suelo secada en laboratorio se obtiene 28 %; la diferencia de 3 puntos supera la tolerancia de ±2 definida, de modo que se ajusta la calibración del sensor para ese tipo de suelo.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t4/img9.png', alt='' style="max-width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Manuales de operación y fichas técnicas
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img20.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 El #[b manual de operación] explica cómo instalar, configurar, usar, mantener y solucionar problemas del equipo; la #[b ficha técnica] resume sus especificaciones, como el rango, exactitud, resolución, tiempo de respuesta, señal de salida, alimentación, grado de protección contra agua y polvo (IP) y condiciones de operación. Antes de seleccionar un instrumento, se compara su ficha técnica con las necesidades del monitoreo; por ejemplo, un sensor con exactitud de ±5 % no sirve si la decisión requiere detectar cambios de 2 %.
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 14.
            span Lectura de una ficha técnica de sensor
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Especificación
                  th.ajuste-border-tabla.texto-left Valor de ejemplo
                  th.texto-left Interpretación
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Rango
                  td.ajuste-border-tabla.texto-left 0 a 60 %
                  td.texto-left Valores que puede medir
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Exactitud
                  td.ajuste-border-tabla.texto-left ±3 %
                  td.texto-left Error máximo esperado
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Resolución
                  td.ajuste-border-tabla.texto-left 0,1 %
                  td.texto-left Menor cambio que detecta
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Salida
                  td.ajuste-border-tabla.texto-left 4–20 mA
                  td.texto-left Señal para el controlador
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Alimentación
                  td.ajuste-border-tabla.texto-left 12–24 V c.c.
                  td.texto-left Fuente requerida
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Grado de protección
                  td.ajuste-border-tabla.texto-left IP68
                  td.texto-left Apto para enterrarse y sumergirse
      .row.justify-content-center.mb-0
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 8.
            span Ciclo de vida de un instrumento de medición
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t4/img10.png', alt='Diagrama sobre el uso de instrumentos de medición agropecuaria, que comprende selección, configuración, verificación, mantenimiento y registro de datos.').m-auto

</template>

<script>
export default {
  name: 'Tema4',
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
