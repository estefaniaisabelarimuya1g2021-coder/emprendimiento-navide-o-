export const EXCHANGE_RATE = 3.75; // 1 USD = 3.75 PEN
export const FREE_SHIPPING_THRESHOLD_PEN = 150;
export const SHIPPING_COST_PEN = 15;

export const CATEGORIES = [
  'Todos',
  'Calzones',
  'Ropa de Dormir',
  'Blusas',
  'Vestidos',
  'Pantalones',
  'Medias',
];

export const PRODUCTS = [
  // Calzones
  {
    id: 1,
    name: 'Pack 3 Calzones Navideños de Encaje (Rojo, Verde y Amarillo)',
    category: 'Calzones',
    pricePEN: 49.90,
    oldPricePEN: 65.00,
    badge: '-23%',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Algodón suave con bordes de encaje festivo en rojo, verde y amarillo para atraer amor, salud y prosperidad.',
    image: './images/calzones-pack.jpg',
  },
  {
    id: 2,
    name: 'Calzón Clásico Rojo "Nochebuena" de Algodón',
    category: 'Calzones',
    pricePEN: 24.00,
    oldPricePEN: null,
    badge: 'Más Vendido',
    sizes: ['S', 'M', 'L'],
    description: 'Corte clásico ultra cómodo en rojo carmesí con pretina blanca elástica para un ajuste perfecto.',
    image: './images/calzon-rojo.png',
  },

  // Ropa de Dormir
  {
    id: 3,
    name: 'Pijama Polar Navideña Cuadros Escoceses (2 Piezas)',
    category: 'Ropa de Dormir',
    pricePEN: 119.00,
    oldPricePEN: 149.00,
    badge: '-20%',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Conjunto térmico de franela suave con estampado tartán rojo y verde, perfecto para la mañana de Navidad.',
    image: './images/pijama-escocesa.jpg',
  },
  {
    id: 4,
    name: 'Bata de Dormir "Estrella de Invierno" con Capucha',
    category: 'Ropa de Dormir',
    pricePEN: 95.00,
    oldPricePEN: null,
    badge: 'Nuevo',
    sizes: ['S', 'M', 'L'],
    description: 'Tela tipo peluche súper abrigadora con capucha y bolsillos en forma de estrella dorada.',
    image: './images/bata-estrella.jpg',
  },

  // Blusas
  {
    id: 5,
    name: 'Blusa de Terciopelo Carmesí Mangas Abullonadas',
    category: 'Blusas',
    pricePEN: 89.00,
    oldPricePEN: 110.00,
    badge: 'Oferta',
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Elegante blusa de terciopelo elástico con brillo sutil para lucir espectacular en la cena navideña.',
    image: './images/blusa-terciopelo.jpg',
  },
  {
    id: 6,
    name: 'Blusa Satinada Verde Esmeralda con Lazo',
    category: 'Blusas',
    pricePEN: 79.00,
    oldPricePEN: null,
    badge: 'Tendencia',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Caída fluida en satén verde esmeralda con cuello lazo elegante y mangas amplias.',
    image: './images/blusa-satinada.png',
  },

  // Vestidos
  {
    id: 7,
    name: 'Vestido Largo "Gala de Nochebuena" Rojo Vino',
    category: 'Vestidos',
    pricePEN: 169.00,
    oldPricePEN: 210.00,
    badge: '-20%',
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Vestido elegante con escote en V, cintura marcada y abertura frontal ideal para fiestas de gala.',
    image: './images/vestido-gala.jpg',
  },
  {
    id: 8,
    name: 'Vestido Tejido Navideño Cuello Alto Rojo Copo de Nieve',
    category: 'Vestidos',
    pricePEN: 135.00,
    oldPricePEN: null,
    badge: 'Exclusivo',
    sizes: ['S', 'M', 'L'],
    description: 'Tejido suave de punto fino color rojo navideño con diseño de copo de nieve blanco.',
    image: './images/vestido-tejido.jpg',
  },

  // Pantalones
  {
    id: 9,
    name: 'Pantalón Sastre Tiro Alto Verde Bosque',
    category: 'Pantalones',
    pricePEN: 115.00,
    oldPricePEN: 140.00,
    badge: 'Oferta',
    sizes: ['28', '30', '32', '34'],
    description: 'Corte recto estilizado de tiro alto en tono verde oliva/bosque, fácil de combinar con blusas festivas.',
    image: './images/pantalon-verde.jpg',
  },
  {
    id: 10,
    name: 'Jogger Navideño Estampado Árboles y Copos',
    category: 'Pantalones',
    pricePEN: 75.00,
    oldPricePEN: null,
    badge: 'Cómodo',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Algodón franela súper abrigador con estampado de pinos dorados, estrellas y copos de nieve.',
    image: './images/jogger-navideno.jpg',
  },

  // Medias
  {
    id: 11,
    name: 'Pack 4 Pares de Medias Térmicas Navideñas',
    category: 'Medias',
    pricePEN: 39.00,
    oldPricePEN: 52.00,
    badge: '-25%',
    sizes: ['Única (35-42)'],
    description: 'Diseños de galleta de jengibre, renos, Papá Noel y muñeco de nieve con interior afelpado.',
    image: './images/medias-pack.jpg',
  },
  {
    id: 12,
    name: 'Medias Largas de Punto Trenzado Color Crema',
    category: 'Medias',
    pricePEN: 29.00,
    oldPricePEN: null,
    badge: 'Regalo Ideal',
    sizes: ['Única (35-40)'],
    description: 'Ideales para usar con vestidos de invierno, botas o disfrutar frente al árbol de Navidad.',
    image: './images/medias-crema.jpg',
  },

  // Combo Especial
  {
    id: 99,
    name: 'Combo Look Completo "Nochebuena Mágica"',
    category: 'Ofertas',
    pricePEN: 199.00,
    oldPricePEN: 285.00,
    badge: '-30%',
    sizes: ['S', 'M', 'L'],
    description: 'Incluye: 1 Pijama Polar Escocesa + 1 Pack de 3 Calzones Navideños + 1 Pack de 4 Medias Térmicas.',
    image: './images/pijama-escocesa.jpg',
    isCombo: true,
  },
];
