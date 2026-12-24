export default {
  global: {
    Name: 'Monitoreo y control automatizado de labores agropecuarias',
    Description:
      'Desarrolla los conceptos para monitorear labores agrícolas, pecuarias y agroindustriales, como las variables y parámetros de producción, los puntos de control, el muestreo, las buenas prácticas, los instrumentos, los GNSS, la agricultura de precisión, los SIG, la variabilidad espacial, los datos, la estadística, la ciencia de datos, la instrumentación de control y la mejora de procesos.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Cultivos agrícolas y monitoreo de cultivos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Cultivos agrícolas: tipos, fases y establecimiento',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Monitoreo de cultivos: labores, variables y parámetros',
            hash: 't_1_2',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Producción pecuaria, agroindustria y poscosecha',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Producción pecuaria',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Agroindustria y poscosecha',
            hash: 't_2_2',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Puntos de control, plan de monitoreo y plan de muestreo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Puntos de control y sistema de monitoreo agrícola',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Plan de muestreo y buenas prácticas',
            hash: 't_3_2',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Seguridad en el trabajo y equipos de medición',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Seguridad y salud en el trabajo durante el monitoreo',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Equipos e instrumentos de medición',
            hash: 't_4_2',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo:
          'Sistemas GNSS, agricultura de precisión y sistemas de información geográfica',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Sistemas GNSS y equipos de agricultura de precisión',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Sistemas de información geográfica',
            hash: 't_5_2',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Variabilidad espacial y temporal y datos del monitoreo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo: 'Variabilidad espacial y temporal',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Datos del monitoreo',
            hash: 't_6_2',
          },
        ],
      },
      {
        nombreRuta: 'tema7',
        numero: '7',
        titulo: 'Estadística descriptiva y ciencia de datos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '7.1',
            titulo: 'Estadística descriptiva aplicada al monitoreo',
            hash: 't_7_1',
          },
          {
            numero: '7.2',
            titulo: 'Ciencia de datos en el monitoreo agropecuario',
            hash: 't_7_2',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Actuador',
      significado:
        'Dispositivo que ejecuta la orden del controlador y modifica el proceso, como una electroválvula o un motor.',
    },
    {
      termino: 'Aprendizaje automático',
      significado:
        'rama de la inteligencia artificial en la que los algoritmos aprenden patrones a partir de datos.',
    },
    {
      termino: 'Coeficiente de variación',
      significado:
        'relación entre la desviación estándar y la media, expresada en porcentaje, que permite evaluar la variabilidad relativa de los datos.',
    },
    {
      termino: 'Depuración de datos',
      significado:
        'proceso de identificar y corregir datos duplicados, valores faltantes, errores y valores atípicos.',
    },
    {
      termino: 'Fenología',
      significado:
        'estudio de las fases de desarrollo de las plantas y su relación con las condiciones ambientales.',
    },
    {
      termino: 'GNSS',
      significado:
        'sistema global de navegación por satélite que permite determinar la posición, la velocidad y el tiempo.',
    },
    {
      termino: 'IDW',
      significado:
        'método de interpolación espacial que pondera los valores medidos según el inverso de la distancia entre los puntos.',
    },
    {
      termino: 'Incidencia',
      significado:
        'porcentaje de plantas o unidades evaluadas que presentan una plaga o enfermedad.',
    },
    {
      termino: 'Kriging',
      significado:
        'método geoestadístico de interpolación basado en el semivariograma que permite estimar valores espaciales y cuantificar la incertidumbre de las estimaciones.',
    },
    {
      termino: 'Plan de muestreo',
      significado:
        'documento que establece los procedimientos para seleccionar, recolectar, manejar y analizar muestras representativas.',
    },
    {
      termino: 'Punto de control',
      significado:
        'lugar o etapa de un proceso donde se mide una variable para verificar el cumplimiento de un parámetro establecido.',
    },
    {
      termino: 'Ráster',
      significado:
        'modelo de datos espaciales que representa el territorio mediante una cuadrícula de celdas, cada una con un valor asociado.',
    },
    {
      termino: 'RTK',
      significado:
        'técnica de posicionamiento GNSS en tiempo real que permite alcanzar precisiones del orden de uno a dos centímetros en condiciones adecuadas.',
    },
    {
      termino: 'Severidad',
      significado:
        'porcentaje de tejido afectado por una enfermedad en cada unidad evaluada.',
    },
    {
      termino: 'SIG',
      significado:
        'sistema de información geográfica que permite capturar, almacenar, analizar y representar datos asociados a una ubicación geográfica.',
    },
  ],
  referencias: [
    {
      referencia:
        'Creus, A. (2010). Instrumentación industrial (8.ª ed.). Marcombo.',
      link: '',
    },
    {
      referencia:
        'GPS.gov. (s. f.). GPS overview. Gobierno de los Estados Unidos. ',
      link: 'https://www.gps.gov/gps',
    },
    {
      referencia:
        'Heizer, J. y Render, B. (2014). Principios de administración de operaciones (9.ª ed.). Pearson Educación.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2020). Resolución 082394 de 2020, requisitos para la certificación en Buenas Prácticas Agrícolas. ',
      link: '',
    },
    {
      referencia:
        'Instituto Geográfico Agustín Codazzi. (2020). Resolución 471 de 2020, especificaciones técnicas mínimas de los productos de la cartografía básica oficial. ',
      link: '',
    },
    {
      referencia:
        'Ministerio de Salud y Protección Social. (2013). Resolución 2674 de 2013, requisitos sanitarios para personas naturales y jurídicas que fabrican alimentos. ',
      link: '',
    },
    {
      referencia:
        'Ministerio del Trabajo. (2015). Decreto 1072 de 2015, Decreto Único Reglamentario del Sector Trabajo. ',
      link: '',
    },
    {
      referencia:
        'Oliver, M. A. (Ed.). (2010). Geostatistical applications for precision agriculture. Springer. ',
      link: '',
    },
    {
      referencia: 'QGIS Project. (s. f.). Una introducción amable a los SIG. ',
      link: '',
    },
    {
      referencia:
        'Walpole, R. E., Myers, R. H., Myers, S. L. y Ye, K. (2012). Probabilidad y estadística para ingeniería y ciencias (9.ª ed.). Pearson Educación.',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06. Responsable del ecosistema virtual de recursos educativos digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: '',
          cargo: 'Experta temática',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Paola Alexandra Moya Peralta',
          cargo: 'Evaluadora instruccional',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Jorge David Barbosa Losada',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Robinson Javier Ordoñez Barreiro',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristhian Giovanni Gordillo Segura',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Juan Pablo Rojas Polania',
          cargo: 'Animador y productor audiovisual',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada',
          cargo: 'Animador y productor audiovisual',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Maria Carolina Tamayo Lopez',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Ricardo Oliveros Zambrano',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Aixa Natalia Sendoya Fernández',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Anyerson Wilfredo Pizo Ossa',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
