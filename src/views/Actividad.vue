<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Cuestionario de monitoreo y control automatizado de labores agropecuarias',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> verificar la comprensión de los conceptos de variables de producción, puntos de control, muestreo, instrumentos, GNSS, SIG, variabilidad espacial, análisis de datos, instrumentación de control y mejora de procesos en el monitoreo agropecuario.',
      barajarPreguntas: false,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Qué tipo de cultivo es el café según la duración de su ciclo?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Permanente.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Transitorio.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Forrajero.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'De secano exclusivo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto:
            'En la floración de un cultivo, ¿qué variables tienen prioridad de monitoreo?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Índices de madurez.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Estrés hídrico, temperatura y polinización.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Porcentaje de emergencia.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Rendimiento final.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto: '¿Qué mide la incidencia de una plaga?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El porcentaje de tejido afectado.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La temperatura del cultivo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El porcentaje de plantas o unidades afectadas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La humedad del suelo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto:
            '¿Qué variable se monitorea en la producción piscícola para controlar los aireadores?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Humedad relativa.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Conductividad eléctrica.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Grados Brix.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Oxígeno disuelto.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto: '¿Qué es un punto de control?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Un lugar o etapa del proceso donde se mide una variable para verificar un parámetro.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Un sensor sin conexión.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Una zona sin cultivo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Un informe mensual.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto: '¿Qué ventaja tiene un sistema de monitoreo automatizado?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Bajo costo inicial.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Información en tiempo real y alertas.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'No requiere mantenimiento.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'No depende de la conectividad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto: '¿En qué consiste el muestreo estratificado?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Elegir unidades al azar en todo el lote.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Tomar cada décima planta.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Muestrear por separado zonas homogéneas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Tomar una muestra por celda con coordenadas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto:
            '¿Qué EPP se recomienda para muestrear después de aplicar agroquímicos?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo sombrero de ala ancha.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Casco y arnés.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Guantes dieléctricos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Guantes de nitrilo, respirador, gafas y overol.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto:
            '¿Qué documento resume rango, exactitud y resolución de un sensor?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La ficha técnica.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El plan de muestreo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El informe de gestión.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El mapa de rendimiento.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto:
            '¿Qué segmento GNSS calcula la posición, la velocidad y el tiempo?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El segmento espacial.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El segmento de usuario.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'El segmento de control.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El segmento de aumentación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto: '¿Qué precisión aproximada ofrece la técnica RTK?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Entre 5 y 10 m.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Submétrica.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'De uno a dos centímetros.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Mayor de 50 m.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto: '¿Qué interferencia envía señales GNSS falsas al receptor?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El multitrayecto.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El retraso ionosférico.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La interferencia deliberada (jamming).',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La suplantación (spoofing).',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto:
            '¿Qué modelo de datos representa el territorio como una grilla de celdas?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Ráster.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Vectorial.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Tabular.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Relacional.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto:
            '¿Qué método de interpolación estima también el error de la predicción?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'IDW.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Kriging.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Promedio simple.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Vecino más cercano.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto:
            '¿Qué tipo de dato es la severidad de una enfermedad expresada como grado 3 de 5?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Cuantitativo continuo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Espacial.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Cualitativo ordinal.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Serie de tiempo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto:
            'Siete trampas registraron 4, 5, 5, 6, 6, 7 y 30 insectos. ¿Cuál es la mediana?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '9.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '5.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '7.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '6.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto:
            '¿Qué gráfico representa la evolución de una variable en el tiempo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El gráfico de líneas.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El histograma.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El gráfico circular.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El diagrama de dispersión.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto:
            '¿Qué tipo de aprendizaje se usa para la zonificación de un lote?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Supervisado de clasificación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'No supervisado (agrupamiento).',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Supervisado de regresión.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Por refuerzo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto:
            '¿Qué actuador mantiene la presión de consigna de la red de riego mediante control PID?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La electroválvula.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El aireador.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El variador de frecuencia.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La bomba dosificadora.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto:
            '¿Qué herramienta de mejora ayuda a priorizar las causas más frecuentes de falla?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Los cinco porqués.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El ciclo PHVA.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El kaizen.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El diagrama de Pareto.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
