/**
 * OVANDO CID — Directorio Centralizado de Puntos de Venta ("Dónde Encontrarnos")
 * ------------------------------------------------------------------------------
 * Estructura escalable para administrar tiendas especializadas, botillerías,
 * bares de coctelería y restaurantes donde están disponibles los productos de
 * Casa Ovando Cid.
 *
 * Para agregar un nuevo punto de venta, añade un objeto a `storeLocations` con:
 * - id: identificador único
 * - name: nombre del establecimiento
 * - channel: 'Botillerías & Tiendas' | 'Bares & Restaurantes' | 'Costa & Experiencias'
 * - badge: etiqueta breve ('Venta de Botellas' | 'Coctelería & Copa' | 'Territorio Pupuya')
 * - city: ciudad o región
 * - zone: barrio o sector
 * - address: dirección referencial o exacta
 * - schedule: horario de atención
 * - products: arreglo de etiquetas disponibles en el punto
 * - mapQuery: consulta o coordenadas para centrar Google Maps automáticamente
 * - zoom: nivel de acercamiento del mapa (13 a 16)
 * - coordinatesLabel: coordenadas editoriales decorativas
 */

/**
 * Cambia `SHOW_STORE_LOCATOR` a `true` cuando tengas puntos de venta activos
 * para volver a mostrar automáticamente la sección "¿Dónde Encontrarnos?" con
 * Google Maps y sus enlaces en el Navbar, Footer y ficha de Pupuya.
 */
export const SHOW_STORE_LOCATOR = false

export const STORE_CHANNELS = [
  'Todos',
  'Botillerías & Tiendas',
  'Bares & Restaurantes',
  'Costa & Experiencias',
]

export const storeLocations = [
  {
    id: 'barrio-italia-emporio',
    name: 'Emporio & Cava Barrio Italia',
    channel: 'Botillerías & Tiendas',
    badge: 'Venta de Botellas',
    city: 'Santiago',
    zone: 'Barrio Italia · Providencia',
    address: 'Av. Italia 1439, Providencia, Santiago',
    schedule: 'Mar a Dom · 11:00 a 20:30 hrs',
    products: ['Pupuya — Licor de Huesillo 750 cc'],
    mapQuery: 'Av. Italia 1439, Providencia, Santiago, Chile',
    zoom: 16,
    coordinatesLabel: '33°26′S · 70°37′O',
  },
  {
    id: 'vitacura-cava-autor',
    name: 'Cava de Autor Alonso de Córdova',
    channel: 'Botillerías & Tiendas',
    badge: 'Venta de Botellas',
    city: 'Santiago',
    zone: 'Vitacura',
    address: 'Av. Alonso de Córdova 4120, Vitacura, Santiago',
    schedule: 'Lun a Sáb · 10:30 a 20:30 hrs',
    products: ['Pupuya — Licor de Huesillo 750 cc', 'Ediciones de Regalo'],
    mapQuery: 'Av. Alonso de Cordova 4120, Vitacura, Santiago, Chile',
    zoom: 15,
    coordinatesLabel: '33°24′S · 70°35′O',
  },
  {
    id: 'providencia-barra-botanica',
    name: 'Barra Botánica Orrego Luco',
    channel: 'Bares & Restaurantes',
    badge: 'Coctelería & Copa',
    city: 'Santiago',
    zone: 'Providencia',
    address: 'Orrego Luco 054, Providencia, Santiago',
    schedule: 'Mar a Sáb · 18:30 a 01:30 hrs',
    products: ['Pupuya Spritz Costero en Carta', 'Servicio Puro en Copa'],
    mapQuery: 'Orrego Luco 54, Providencia, Santiago, Chile',
    zoom: 16,
    coordinatesLabel: '33°25′S · 70°36′O',
  },
  {
    id: 'lastarria-mesa-chilena',
    name: 'Mesa & Barra Patrimonial Lastarria',
    channel: 'Bares & Restaurantes',
    badge: 'Coctelería & Copa',
    city: 'Santiago',
    zone: 'Barrio Lastarria',
    address: 'José Victorino Lastarria 288, Santiago Centro',
    schedule: 'Lun a Dom · 13:00 a 23:30 hrs',
    products: ['Pupuya — Aperitivo & Bajativo', 'Maridaje Gastronómico'],
    mapQuery: 'Jose Victorino Lastarria 288, Santiago, Chile',
    zoom: 16,
    coordinatesLabel: '33°26′S · 70°38′O',
  },
  {
    id: 'pupuya-costa-central',
    name: 'Terraza Costera Pupuya & Matanzas',
    channel: 'Costa & Experiencias',
    badge: 'Territorio de Origen',
    city: 'Navidad · Sexta Región',
    zone: 'Pupuya · Matanzas',
    address: 'Camino Costero Pupuya - Matanzas, Navidad, Región de O’Higgins',
    schedule: 'Jue a Dom · 12:30 a 22:00 hrs',
    products: ['Pupuya — Licor de Huesillo 750 cc', 'Pupuya Spritz frente al mar'],
    mapQuery: 'Pupuya, Navidad, Chile',
    zoom: 13,
    coordinatesLabel: '33°59′S · 71°51′O',
  },
  {
    id: 'valparaiso-cerro-alegre',
    name: 'Botillería Boutique Cerro Alegre',
    channel: 'Botillerías & Tiendas',
    badge: 'Venta de Botellas',
    city: 'Valparaíso',
    zone: 'Cerro Alegre',
    address: 'Almirante Montt 416, Cerro Alegre, Valparaíso',
    schedule: 'Mié a Dom · 12:00 a 21:00 hrs',
    products: ['Pupuya — Licor de Huesillo 750 cc'],
    mapQuery: 'Almirante Montt 416, Valparaiso, Chile',
    zoom: 16,
    coordinatesLabel: '33°02′S · 71°37′O',
  },
]
