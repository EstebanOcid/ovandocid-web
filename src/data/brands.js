/**
 * OVANDO CID — Portafolio Centralizado de Marcas
 * ---------------------------------------------------------------------------
 * Arquitectura escalable: Para agregar un nuevo licor, espirituoso o cerveza,
 * basta con añadir un nuevo objeto al arreglo `brands` respetando la estructura:
 *
 * Campos principales requeridos:
 * - id: string único (slug)
 * - name: nombre comercial de la marca
 * - subtitle: denominación o estilo (ej. "Licor de Huesillo", "Estilo Whisky")
 * - category: 'Licores' | 'Espirituosos' | 'Cervezas'
 * - status: 'available' | 'coming_soon'
 * - statusLabel: texto visual de la etiqueta ('Disponible' | 'Próximamente' | 'En desarrollo')
 * - featured: boolean (si es true y status === 'available', se presenta como tarjeta destacada)
 * - tagline: frase corta editorial
 * - description: narrativa evocadora del producto
 * - abv: graduación alcohólica (ej. '20° G.L.')
 * - volume: formato de botella/servicio (ej. '750 cc')
 * - image: ruta de imagen principal (o null para usar placeholder oscuro minimalista de la casa)
 */

export const BRAND_CATEGORIES = ['Todos', 'Licores', 'Espirituosos', 'Cervezas']

export const brands = [
  {
    id: 'pupuya',
    name: 'PUPUYA',
    subtitle: 'Licor de Huesillo',
    denomination: 'Aperitivo & Licor de Autor · Original y Natural',
    category: 'Licores',
    status: 'available',
    statusLabel: 'Disponible',
    featured: true,
    tagline: 'La memoria solar del huesillo chileno, elevada a la alta coctelería.',
    description:
      'Inspirado en la brisa salina de la costa central y en la tradición más entrañable del verano chileno, Pupuya transforma el huesillo secado al sol en un licor de autor luminoso, sedoso y profundamente aromático. Una creación honesta y contemporánea, concebida tanto para el ritual del aperitivo como para la sobremesa.',
    story:
      'Elaborado en lotes acotados por Casa Ovando Cid mediante maceración paciente de duraznos deshidratados seleccionados y notas botánicas sutiles. Cada botella, envuelta a mano en papel ilustrado inspirado en la flora costera de Pupuya, celebra el encuentro entre patrimonio culinario chileno y oficio licorero moderno.',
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
        caption: 'Ritual costero al atardecer frente al Pacífico chileno',
      },
      {
        src: './assets/pupuya-spritz-cocktail.jpg',
        caption: 'Pupuya Spritz Costero con romero fresco y flor de lavanda',
      },
      {
        src: './assets/pupuya-lifestyle-terrace.jpg',
        caption: 'El nuevo carácter dorado del aperitivo chileno contemporáneo',
      },
      {
        src: './assets/pupuya-neon-bar.jpg',
        caption: 'Presencia en barras de autor y sala de degustación de la casa',
      },
    ],
    tastingNotes: {
      color: 'Ámbar dorado brillante con destellos cobrizos y lágrima delicada.',
      nose: 'Durazno deshidratado al sol, miel de ulmo suave, caramelo rubio, piel de damasco y un fondo floral sutil.',
      palate:
        'Entrada sedosa y envolvente; dulzor equilibrado por una acidez frutal natural, notas de carozo tostado, canela fina y especias cálidas.',
      finish:
        'Largo, limpio y fragante, dejando un recuerdo persistente a fruta de verano confitada.',
    },
    technicalSheet: [
      { label: 'Categoría', value: 'Licor / Aperitivo de Autor' },
      { label: 'Grado Alcohólico', value: '20° G.L. (20% Alc./Vol.)' },
      { label: 'Formato', value: 'Botella 750 cc con envoltorio ilustrado' },
      { label: 'Ingrediente Noble', value: 'Huesillo chileno seleccionado (durazno deshidratado)' },
      { label: 'Elaboración', value: 'Maceración natural en pequeños lotes, sin esencias artificiales' },
      { label: 'Temperatura Ideal', value: '6 °C a 8 °C o sobre hielo cristalino en roca grande' },
      { label: 'Origen', value: 'Producido y embotellado en Chile por Casa Ovando Cid' },
    ],
    perfectServe: [
      {
        name: 'Pupuya Spritz Costero',
        subtitle: 'Cóctel insignia de aperitivo',
        image: './assets/pupuya-spritz-cocktail.jpg',
        glassware: 'Copa balón amplia con abundante hielo cristalino',
        recipe: [
          '60 ml de Pupuya — Licor de Huesillo',
          '90 ml de espumante Brut chileno bien frío',
          '30 ml de agua con gas de burbuja fina',
          'Garnish: ramita de romero fresco y flor de lavanda',
        ],
      },
      {
        name: 'Pupuya en las Rocas & Piel Cítrica',
        subtitle: 'Servicio puro de sobremesa',
        image: './assets/pupuya-lifestyle-toast.jpg',
        glassware: 'Vaso corto Old Fashioned con cubo de hielo macizo',
        recipe: [
          '75 ml de Pupuya — Licor de Huesillo frío',
          '1 roca grande de hielo translúcido',
          'Aceites esenciales expresados de piel de naranja o limón sutil',
        ],
      },
    ],
    pairings: [
      'Tabla de quesos maduros de cabra, brie horneado con frutos secos o queso mantecoso artesanal.',
      'Crudos costeros, tiradito de pesca blanca o entradas con notas ahumadas y cítricas.',
      'Postres de repostería chilena contemporánea, tartas de almendra, helado de vainilla natural o chocolate amargo 70%.',
    ],
  },
  {
    id: 'white-dog',
    name: 'WHITE DOG',
    subtitle: 'Estilo Whisky',
    denomination: 'Espirituoso Estilo Whisky · Carácter Puro',
    category: 'Espirituosos',
    status: 'coming_soon',
    statusLabel: 'Próximamente',
    featured: false,
    tagline: 'Carácter crudo, franco y auténtico inspirado en la pureza del grano.',
    description:
      'Propuesta de estilo whisky con perfil directo, limpio y sin concesiones. Una expresión honesta trabajada en bodega mediante reposo controlado y afinación precisa para resaltar las notas primarias de cereal.',
    story:
      'White Dog explora la vertiente más indómita del estilo whisky antes de las largas guardas en madera. Una edición pensada para barras contemporáneas, coctelería de autor y paladares que buscan un carácter franco y expresivo bajo el sello de Casa Ovando Cid.',
    abv: '40° – 43° G.L. (Est.)',
    volume: '750 cc / Growler',
    origin: 'Chile',
    image: './assets/white-dog-editorial.jpg',
    tastingNotes: {
      color: 'Cristalino absoluto, brillante y de densidad limpia.',
      nose: 'Maíz dulce y cebada malteada, pan recién horneado, pimienta blanca y notas minerales.',
      palate: 'Ataque vibrante y cálido; dulzor natural del cereal, textura sedosa y especia viva.',
      finish: 'Seco, franco y persistente, con eco de grano tostado.',
    },
    technicalSheet: [
      { label: 'Categoría', value: 'Espirituoso — Estilo White Dog Whisky' },
      { label: 'Estado', value: 'En reposo y afinación de bodega · Próximo lanzamiento' },
      { label: 'Graduación Estimada', value: '40° – 43° G.L.' },
      { label: 'Perfil', value: 'Carácter puro de grano · Reposo controlado sin madera' },
    ],
  },
  {
    id: 'noctua',
    name: 'NOCTUA',
    subtitle: 'Licor de Hierbas',
    denomination: 'Maceración Botánica Nocturna · Digestivo de Casa',
    category: 'Licores',
    status: 'coming_soon',
    statusLabel: 'Próximamente',
    featured: false,
    tagline: 'Complejidad botánica concebida para la quietud de la noche y la sobremesa.',
    description:
      'Una arquitectura secreta de hierbas nativas, raíces amargas, cortezas y flores maceradas lentamente en oscuridad. Noctua nace como el gran digestivo botánico de Ovando Cid: profundo, balsámico y magnético.',
    story:
      'Bautizado en honor al búho que custodia el silencio de nuestra bodega, Noctua equilibra amargor elegante, frescor herbal y calidez especiada mediante reposo paciente para cerrar la mesa o estructurar coctelería clásica de autor.',
    abv: '32° G.L. (Est.)',
    volume: '750 cc',
    origin: 'Chile',
    // Sin fotografía de botella adjunta: utiliza el placeholder oscuro, sobrio y minimalista de la casa
    image: null,
    placeholderCode: 'LOTE BOTÁNICO · N° 03',
    placeholderMonogram: 'N',
    tastingNotes: {
      color: 'Caoba profundo con reflejos verde oliva y ámbar oscuro.',
      nose: 'Hierbas de monte, raíz de genciana, piel de naranja amarga, anís estrellado y resina.',
      palate: 'Equilibrio tenso entre dulzor sedoso y amargor botánico noble, con capas mentoladas y especiadas.',
      finish: 'Balsámico, largo y reconfortante, ideal para la sobremesa.',
    },
    technicalSheet: [
      { label: 'Categoría', value: 'Licor de Hierbas & Amaro de Autor' },
      { label: 'Estado', value: 'En reposo y maduración botánica · Próximamente' },
      { label: 'Graduación Estimada', value: '32° G.L.' },
      { label: 'Servicio Sugerido', value: 'Puro a temperatura de cava, sobre roca o en alta coctelería' },
    ],
  },
  {
    id: 'linea-cervecera',
    name: 'LÍNEA CERVECERA',
    subtitle: 'Cervezas de Casa Ovando Cid',
    denomination: 'Fermentaciones de Autor & Maduración en Barrica',
    category: 'Cervezas',
    status: 'coming_soon',
    statusLabel: 'En desarrollo',
    featured: false,
    tagline: 'Maltas de carácter, fermentación paciente y maduración junto a nuestras barricas.',
    description:
      'La expresión cervecera de Ovando Cid explora estilos de inspiración europea y experimental: desde ales cobrizas y stouts sedosas hasta lotes reposados y madurados en las barricas de roble que habitan nuestra bodega.',
    story:
      'En Casa Ovando Cid la cervecería y la bodega de maceración y crianza comparten techo, filosofía y rigor técnico. Actualmente en desarrollo de recetas definitivas para formato botella y líneas exclusivas de barril para gastronomía.',
    abv: '5.5° – 8.5° G.L.',
    volume: '330 cc · Barril On-Trade',
    origin: 'Chile',
    image: './assets/hero-goblet-chiaroscuro.jpg',
    secondaryImage: './assets/beers-trio-goblets.jpg',
    gallery: [
      {
        src: './assets/hero-goblet-chiaroscuro.jpg',
        caption: 'Servicio en copa oficial Ovando Cid — perfil rubí y espuma cremosa',
      },
      {
        src: './assets/beers-trio-goblets.jpg',
        caption: 'Trilogía experimental en desarrollo: Amber, Dark Stout y Red Ale de guarda',
      },
      {
        src: './assets/beer-amber-goblet.jpg',
        caption: 'Expresión ámbar de cuerpo equilibrado y carácter maltoso',
      },
    ],
    tastingNotes: {
      color: 'Gama desde ámbar cobrizo profundo hasta caoba oscuro con espuma marfil persistente.',
      nose: 'Maltas tostadas, caramelo fino, frutos secos, ésteres nobles y sutiles notas de roble.',
      palate: 'Cuerpo estructurado, carbonatación fina y final gastronómico limpio.',
      finish: 'Equilibrado, complejo y diseñado para el maridaje en mesa.',
    },
    technicalSheet: [
      { label: 'Categoría', value: 'Cervezas Artesanales de Autor & Guarda' },
      { label: 'Estado', value: 'En desarrollo · Lotes piloto de bodega' },
      { label: 'Estilos en Estudio', value: 'Amber de Guarda, Barrel-Aged Dark Ale & Red Experimental' },
      { label: 'Formatos Futuros', value: 'Botella gastronómica y embarrilado selecto' },
    ],
  },
]

export const HOUSE_PILLARS = [
  {
    number: '01',
    title: 'Origen',
    subtitle: 'Identidad territorial sin artificios',
    description:
      'Seleccionamos materias primas nobles que narran un paisaje: frutas secadas al sol de nuestros valles, botánicos con memoria local, granos y aguas tratadas con respeto absoluto por su pureza.',
  },
  {
    number: '02',
    title: 'Oficio',
    subtitle: 'Rigor técnico y paciencia de bodega',
    description:
      'Unimos métodos tradicionales de maceración, fermentación y guarda en roble con control contemporáneo en pequeños lotes, privilegiando la precisión sensorial por sobre el volumen.',
  },
  {
    number: '03',
    title: 'Carácter',
    subtitle: 'Licores y cervezas con firma propia',
    description:
      'Cada etiqueta nacida bajo el sello Ovando Cid posee una personalidad reconocible en copa: honesta, gastronómica y pensada para perdurar en la conversación y en la memoria.',
  },
]

export const CREST_VALUES = [
  {
    id: 'respeto',
    number: '01',
    name: 'Respeto',
    subtitle: 'Honestidad con el origen y la materia prima',
    definition:
      'Trabajamos y cuidamos el origen de la materia prima, privilegiando los sabores honestos y naturales, sin artificios, esencias sintéticas ni atajos. Respetamos los ciclos de la tierra, la nobleza de cada fruto, grano y botánico seleccionado, y la identidad territorial de Navidad, Chile, donde nace nuestra casa.',
    commitment: 'Ingredientes reales, procesos limpios y expresión fiel del origen en cada botella.',
    startAngle: 136,
    endAngle: 176,
  },
  {
    id: 'innovacion',
    number: '02',
    name: 'Innovación',
    subtitle: 'Mirada creativa desde nuestra tradición',
    definition:
      'Reinterpretamos sabores con memoria chilena desde una perspectiva contemporánea y gastronómica. Innovar, para Casa Ovando Cid, no es disfrazar el ingrediente, sino explorar nuevas maceraciones, fermentaciones de autor y métodos de crianza que den vida a licores y cervezas con carácter propio.',
    commitment: 'Recetas originales de autor y diálogo constante entre licorería y cervecería.',
    startAngle: 200,
    endAngle: 253,
  },
  {
    id: 'paciencia',
    number: '03',
    name: 'Paciencia',
    subtitle: 'El tiempo como ingrediente irremplazable',
    definition:
      'Entendemos que la verdadera complejidad aromática nunca se fuerza. Custodiamos en silencio cada extracción natural, cada fermentación lenta y cada etapa de reposo y maduración en bodega y barricas de roble, esperando el instante exacto en que cada creación alcanza plenitud y equilibrio.',
    commitment: 'Fermentaciones sin prisa, reposo prolongado y maduración cuidada en bodega.',
    startAngle: 287,
    endAngle: 338,
  },
  {
    id: 'constancia',
    number: '04',
    name: 'Constancia',
    subtitle: 'Rigor y oficio en cada pequeño lote',
    definition:
      'El prestigio de una casa productora se construye día a día. La constancia guía la disciplina técnica de nuestra bodega, la precisión en cada proceso y el cuidado lote tras lote, asegurando que toda botella que lleva el emblema de Ovando Cid mantenga intacta nuestra promesa de calidad.',
    commitment: 'Disciplina diaria en bodega, trazabilidad por lote y excelencia intransable.',
    startAngle: -5,
    endAngle: 47,
  },
]

export const CONTACT_INQUIRY_TYPES = [
  'Bar / Restaurante / Hotel (Canal On-Trade)',
  'Botillería / Tienda Especializada (Canal Off-Trade)',
  'Distribuidor Comercial',
  'Compra Directa — Pupuya',
  'Prensa, Eventos y Colaboraciones',
]
