/**
 * OVANDO CID — Portafolio Centralizado de Marcas
 * ---------------------------------------------------------------------------
 * Arquitectura escalable: Para agregar un nuevo licor, espirituoso o cerveza,
 * basta con añadir un nuevo objeto al arreglo `brands` respetando la estructura:
 *
 * Campos principales requeridos:
 * - id: string único (slug)
 * - name: nombre comercial de la marca
 * - subtitle: denominación o estilo (ej. "Aperitivo de Huesillo", "Estilo Whisky")
 * - category: 'Licores' | 'Espirituosos' | 'Cervezas'
 * - status: 'available' | 'coming_soon'
 * - statusLabel: texto visual de la etiqueta ('Disponible' | 'Próximamente' | 'En desarrollo')
 * - featured: boolean (si es true y status === 'available', se presenta como tarjeta destacada)
 * - tagline: frase corta editorial
 * - description: narrativa del producto en tarjeta
 * - story: narrativa del producto en ficha modal
 * - abv: graduación alcohólica (ej. '20° G.L.')
 * - volume: formato de botella/servicio (ej. '750 cc')
 * - image: ruta de imagen principal (o null para usar placeholder oscuro minimalista de la casa)
 * - tastingNotes: notas de cata definitivas (para productos disponibles)
 * - targetProfile: bloque único "Perfil buscado" (para productos en desarrollo)
 */

export const BRAND_CATEGORIES = ['Todos', 'Licores', 'Espirituosos', 'Cervezas']

export const brands = [
  {
    id: 'pupuya',
    name: 'PUPUYA',
    subtitle: 'Aperitivo de Huesillo',
    denomination: 'APERITIVO ARTESANAL · 100% HUESILLO',
    category: 'Licores',
    status: 'available',
    statusLabel: 'Disponible',
    featured: true,
    tagline: 'El sabor del huesillo chileno, llevado al mundo del aperitivo.',
    description:
      'Nuestro primer lanzamiento y carta de presentación. Pupuya es un aperitivo artesanal hecho 100% con huesillo secado al sol: dorado, fresco, aromático y muy versátil. Pensado para tomar solo con hielo o en cócteles simples como Spritz y Tonic.',
    story:
      'Elaborado en lotes acotados en La Vega de Pupuya mediante maceración paciente de huesillos seleccionados, sin colorantes, sin saborizantes y sin especias añadidas. Cada botella busca capturar el sabor directo de la fruta en un formato liviano, moderno y fácil de disfrutar en barra o en casa.',
    abv: '20° G.L.',
    volume: '750 cc',
    origin: 'Chile',
    websiteUrl: '/Pupuya/',
    websiteLabel: 'Visitar Web',
    image: './assets/pupuya-bottle-peaches.jpg',
    secondaryImage: './assets/pupuya-coastal-sunset.jpg',
    brandLogo: './assets/logo-pupuya-dark.png',
    brandLogoLight: './assets/logo-pupuya-light.png',
    gallery: [
      {
        src: './assets/pupuya-bottle-peaches.jpg',
        caption: 'Presentación oficial 750 cc envuelta en papel ilustrado de autor',
      },
      {
        src: './assets/pupuya-coastal-sunset.jpg',
        caption: 'Aperitivo costero al atardecer frente al Pacífico chileno',
      },
      {
        src: './assets/pupuya-spritz-cocktail.jpg',
        caption: 'Pupuya Spritz con hielo cristalino y botánicos frescos',
      },
      {
        src: './assets/pupuya-lifestyle-terrace.jpg',
        caption: 'Un formato dorado, fresco y fácil de disfrutar en terraza o mesa',
      },
      {
        src: './assets/pupuya-neon-bar.jpg',
        caption: 'Presencia en barras y sala de degustación de la casa',
      },
    ],
    tastingNotes: {
      color: 'Dorado brillante natural, obtenido únicamente de la fruta.',
      nose: 'Durazno deshidratado al sol, fruta madura, notas cálidas de carozo y un perfil naturalmente aromático.',
      palate:
        'Entrada amable y ligera, dulzor natural de la fruta equilibrado con una acidez fresca y un final limpio.',
      finish: 'Limpio, frutal y refrescante, invita al siguiente sorbo.',
    },
    technicalSheet: [
      { label: 'Categoría', value: 'Aperitivo Artesanal' },
      { label: 'Grado Alcohólico', value: '20° G.L. (20% Alc./Vol.)' },
      { label: 'Formato', value: 'Botella 750 cc con envoltorio ilustrado' },
      { label: 'Ingrediente', value: '100% huesillo chileno secado al sol' },
      {
        label: 'Elaboración',
        value: 'Maceración paciente en La Vega de Pupuya, sin colorantes, saborizantes ni especias añadidas',
      },
      { label: 'Temperatura Ideal', value: '6 °C a 8 °C o directo con hielo' },
      { label: 'Origen', value: 'La Vega de Pupuya · Navidad, Chile' },
    ],
    perfectServe: [
      {
        name: 'Pupuya Spritz',
        subtitle: 'Cóctel fresco de aperitivo',
        image: './assets/pupuya-spritz-cocktail.jpg',
        glassware: 'Copa balón amplia con abundante hielo',
        recipe: [
          '60 ml de Pupuya — Aperitivo de Huesillo',
          '90 ml de espumante Brut chileno bien frío',
          '30 ml de agua con gas',
          'Garnish: ramita de romero fresco o piel cítrica',
        ],
      },
      {
        name: 'Pupuya en las Rocas',
        subtitle: 'Servicio directo y simple',
        image: './assets/pupuya-lifestyle-toast.jpg',
        glassware: 'Vaso corto con hielo grande',
        recipe: [
          '75 ml de Pupuya — Aperitivo de Huesillo frío',
          'Abundante hielo en roca',
          'Opcional: piel de naranja o limón para resaltar su frescor',
        ],
      },
    ],
    pairings: [
      'Tablas de quesos suaves o maduros, frutos secos tostados y picoteos de terraza.',
      'Pescados blancos, ceviches, crudos costeros o entradas frescas con toque cítrico.',
      'Postres simples con fruta de estación, tartas de almendra o helado artesanal.',
    ],
  },
  {
    id: 'white-dog',
    name: 'WHITE DOG',
    subtitle: 'Estilo Whisky',
    denomination: 'PRÓXIMO LANZAMIENTO · PERFIL DE CEREAL PURO',
    category: 'Espirituosos',
    status: 'coming_soon',
    statusLabel: 'Próximamente',
    featured: false,
    tagline: 'El carácter original del grano pensado para coctelería contemporánea.',
    description:
      'Un proyecto en desarrollo que explora el lado más directo del destilado de cereal antes de pasar por madera. Buscamos un perfil limpio, franco y expresivo, pensado especialmente para coctelería contemporánea.',
    story:
      'Con White Dog queremos acercar a barras y curiosos el carácter original del grano sin ocultar nada detrás de largas guardas. Actualmente estamos ajustando receta y afinación en bodega para lograr un espirituoso versátil, con presencia en copa y gran rendimiento en cócteles de autor.',
    abv: '40° – 43° G.L. est.',
    volume: '750 cc',
    origin: 'Chile',
    image: './assets/white-dog-editorial.jpg',
    targetProfile:
      'Transparente, limpio y aromático, con foco en notas dulces de cereal, textura amable y un final seco y directo.',
    technicalSheet: [
      { label: 'Categoría', value: 'Espirituoso — Estilo Whisky sin madera' },
      { label: 'Estado', value: 'Próximo lanzamiento · Ajuste de receta y afinación en bodega' },
      { label: 'Graduación Estimada', value: '40° – 43° G.L. est.' },
      { label: 'Formato Estimado', value: '750 cc' },
    ],
  },
  {
    id: 'noctua',
    name: 'NOCTUA',
    subtitle: 'Licor de Hierbas',
    denomination: 'EN DESARROLLO · DIGESTIVO BOTÁNICO',
    category: 'Licores',
    status: 'coming_soon',
    statusLabel: 'Próximamente',
    featured: false,
    tagline: 'Equilibrio entre frescor herbal, amargor agradable y calidez para la sobremesa.',
    description:
      'Nuestro futuro digestivo herbal. Una maceración de hierbas, raíces amargas y cortezas diseñada para equilibrar frescor, amargor y calidez, tanto para la sobremesa como para coctelería clásica.',
    story:
      'Inspirado en el búho de nuestro emblema, Noctua es nuestra apuesta por un licor de hierbas con identidad propia. Estamos trabajando en pruebas de maceración que combinen amargor agradable, notas herbales frescas y un dulzor contenido que funcione solo con hielo o en tragos de barra.',
    abv: '32° G.L. est.',
    volume: '750 cc',
    origin: 'Chile',
    image: null,
    placeholderCode: 'LOTE BOTÁNICO · EN DESARROLLO',
    placeholderMonogram: 'N',
    targetProfile:
      'Color ámbar oscuro, aroma herbal y cítrico, con un balance limpio entre frescor botánico y final cálido.',
    technicalSheet: [
      { label: 'Categoría', value: 'Licor de Hierbas — Digestivo Botánico' },
      { label: 'Estado', value: 'En desarrollo · Pruebas de maceración en bodega' },
      { label: 'Graduación Estimada', value: '32° G.L. est.' },
      { label: 'Servicio Pensado', value: 'Solo con hielo en sobremesa o en tragos de barra' },
    ],
  },
  {
    id: 'linea-cervecera',
    name: 'LÍNEA CERVECERA',
    subtitle: 'Cervezas Ovando Cid',
    denomination: 'EN DESARROLLO · FERMENTACIÓN & BARRICA',
    category: 'Cervezas',
    status: 'coming_soon',
    statusLabel: 'En desarrollo',
    featured: false,
    tagline: 'Cervezas con carácter, buena tomabilidad y cruces con barrica de roble.',
    description:
      'La cerveza es el origen de nuestra historia. Hoy estamos desarrollando nuevas recetas pensadas para botella y barril, combinando estilos de inspiración europea con partidas reposadas en barrica de roble.',
    story:
      'Volvemos a nuestras raíces cerveceras con una nueva etapa enfocada en gastronomía y distribución. Estamos afinando recetas estables para formato botella y líneas de barril, manteniendo lo que siempre nos ha gustado hacer: cervezas con carácter, buena tomabilidad y cruces interesantes con la madera.',
    abv: '5.5° – 8.5° G.L.',
    volume: '330 cc · Barril On-Trade',
    origin: 'Chile',
    image: './assets/hero-goblet-chiaroscuro.jpg',
    secondaryImage: './assets/beers-trio-goblets.jpg',
    gallery: [
      {
        src: './assets/hero-goblet-chiaroscuro.jpg',
        caption: 'Servicio en copa grabada Ovando Cid — carácter maltoso y espuma cremosa',
      },
      {
        src: './assets/beers-trio-goblets.jpg',
        caption: 'Pruebas de recetas en bodega: estilos de inspiración europea y guarda',
      },
      {
        src: './assets/beer-amber-goblet.jpg',
        caption: 'Perfil ámbar pensado para buena tomabilidad y mesa',
      },
    ],
    targetProfile:
      'Estilos maltosos, estructurados y gastronómicos, desde recetas accesibles para acompañar la comida hasta partidas limitadas maduradas en roble.',
    technicalSheet: [
      { label: 'Categoría', value: 'Cervezas Ovando Cid · Botella & Barril' },
      { label: 'Estado', value: 'En desarrollo · Afinación de recetas estables' },
      { label: 'Graduación', value: '5.5° – 8.5° G.L.' },
      { label: 'Formatos', value: '330 cc · Barril On-Trade' },
    ],
  },
]

export const HOUSE_PILLARS = [
  {
    number: '01',
    title: 'Origen',
    subtitle: 'Ingredientes reales, sin atajos',
    description:
      'Partimos de materias primas chilenas con sabor propio: fruta deshidratada al sol, granos y botánicos elegidos por su calidad, sin esencias artificiales que disfracen el producto.',
  },
  {
    number: '02',
    title: 'Oficio',
    subtitle: 'Aprendizaje técnico y lotes acotados',
    description:
      'Combinamos métodos clásicos de maceración, fermentación y guarda en roble con control en planta, priorizando la consistencia de cada lote por sobre el volumen.',
  },
  {
    number: '03',
    title: 'Visión',
    subtitle: 'Bebidas para compartir y volver a pedir',
    description:
      'Queremos crear etiquetas con personalidad clara, pensadas para funcionar igual de bien en una carta de coctelería que en una mesa con amigos.',
  },
]

export const CREST_VALUES = [
  {
    id: 'respeto',
    number: '01',
    name: 'Respeto',
    subtitle: 'Honestidad con el ingrediente',
    definition:
      'Cuidamos cada materia prima desde el origen y dejamos que su sabor sea el protagonista, sin colorantes, saborizantes ni atajos. Queremos que lo que pruebas en la copa refleje fielmente lo que dice la etiqueta.',
    commitment: 'Ingredientes reales, procesos limpios y transparencia en cada botella.',
    startAngle: 136,
    endAngle: 176,
  },
  {
    id: 'innovacion',
    number: '02',
    name: 'Innovación',
    subtitle: 'Mirada nueva sobre sabores conocidos',
    definition:
      'Buscamos llevar sabores parte de la memoria chilena a formatos actuales de aperitivo, coctelería y cerveza. Para nosotros innovar no es complicar la receta, sino animarse a explorar nuevas maceraciones y fermentaciones con sentido.',
    commitment: 'Recetas propias y ganas constantes de explorar entre licorería y cervecería.',
    startAngle: 200,
    endAngle: 253,
  },
  {
    id: 'paciencia',
    number: '03',
    name: 'Paciencia',
    subtitle: 'Respetar el ritmo de cada receta',
    definition:
      'Sabemos que un buen aroma y un sabor redondo no se consiguen a la rápida. Damos espacio a cada maceración, fermentación y reposo en bodega hasta que la bebida llega al punto que buscamos.',
    commitment: 'Fermentaciones sin apuro, maceraciones largas y reposo real.',
    startAngle: 287,
    endAngle: 338,
  },
  {
    id: 'constancia',
    number: '04',
    name: 'Constancia',
    subtitle: 'Disciplina lote tras lote',
    definition:
      'La confianza en una marca se gana con hechos, no con discursos. Trabajamos con orden, trazabilidad y rigor en cada partida para que cada botella que salga de nuestra planta mantenga siempre el mismo nivel.',
    commitment: 'Trabajo serio en planta, control por lote y mejora continua.',
    startAngle: -5,
    endAngle: 47,
  },
]

export const CONTACT_INQUIRY_TYPES = [
  'Bar / Restaurante / Hotel (Canal On-Trade)',
  'Botillería / Tienda Especializada (Canal Off-Trade)',
  'Distribuidor Comercial',
  'Muestras & Condiciones Comerciales — Pupuya',
  'Prensa, Eventos y Colaboraciones',
]
