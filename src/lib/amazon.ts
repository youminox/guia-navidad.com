export const AMAZON_TAG_US = "guia-navidad-20";
export const AMAZON_TAG_ES = "guia-navidad-21";

export type AmazonStoreRegion = "US" | "ES";

export type AmazonCategoryType =
  | "under-25"
  | "secret-santa"
  | "toys-age"
  | "tech-gadgets"
  | "home-kitchen"
  | "comfort-wellness"
  | "stocking-stuffer";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  rating: string;
  reviewsCount: string;
  categoryType: AmazonCategoryType;
  specs?: {
    budget: string;
    ageAndInterest: string;
    idealRecipient: string;
    occasionPrime: string;
  };
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Genera el enlace oficial de afiliado Amazon según la región:
 * - EE. UU. / Latinoamérica / Global (US - Predeterminado): amazon.com con tag=guia-navidad-20
 * - España / Europa (ES): amazon.es con tag=guia-navidad-21
 */
export function buildAmazonUrl(
  product: AmazonProductRecommendation,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detecta automáticamente la región del visitante.
 * Por defecto prioriza Amazon Estados Unidos ("US") y activa "ES" si navega desde España/Europa.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const saved = window.localStorage.getItem("gn_amazon_region");
    if (saved === "US" || saved === "ES") return saved;
  } catch {
    // ignore
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  ECHO_DOT_5TA_GEN: {
    id: "echo-dot-5ta-gen",
    badge: "🎁 #1 Regalo Tecnológico < US$50 · Para Toda la Familia",
    title: "Amazon Echo Dot (5.ª Generación) — Altavoz Inteligente con Alexa, Sonido Mejorado y Sensor de Temperatura",
    subtitle:
      "¿Para quién es una buena opción? Ideal para padres, jóvenes, parejas o abuelos que disfrutan escuchar música, controlar luces con la voz en español, programar alarmas o consultar el clima y temporizadores de cocina sin usar las manos.",
    features: [
      "Configuración en 2 minutos con Alexa en español e inglés: reproduce Spotify, Apple Music, Amazon Music y podcasts con bajos el doble de potentes",
      "Sensor de temperatura interior integrado y rutinas automáticas para encender enchufes o luces inteligentes al entrar a casa",
      "Botón físico para desactivar los micrófonos y diseño esférico compacto que luce bien en cualquier mesa de noche, sala o cocina",
    ],
    rating: "4.8",
    reviewsCount: "145.000+",
    categoryType: "tech-gadgets",
    specs: {
      budget: "~US$24.99–$49.99",
      ageAndInterest: "12 a 80+ años · Tecnología, Música y Hogar Inteligente",
      idealRecipient: "Padres, Jóvenes, Parejas, Abuelos o Amigo Secreto VIP",
      occasionPrime: "Navidad, Intercambio Familiar · Envío Prime + Gift Receipt",
    },
    queryUS: "Amazon Echo Dot 5th Gen Smart Speaker with Alexa",
    queryES: "Amazon Echo Dot 5a generacion altavoz inteligente Alexa",
    ctaLabel: "Ver Precio y Oferta de Echo Dot en Amazon",
  },
  STANLEY_OWALA_TUMBLER: {
    id: "stanley-quencher-40oz",
    badge: "🤫 #1 Regalo Amigo Secreto & Tendencia · Unisex",
    title: "Stanley Quencher H2.0 FlowState (30/40 oz) & Owala FreeSip — Vaso Térmico de Acero Inoxidable con Asa",
    subtitle:
      "¿Para quién es una buena opción? Es la elección número uno para el Amigo Secreto de oficina, mujeres, hombres, universitarios y amantes del fitness: mantiene el agua helada hasta 48 horas y su base estrecha encaja en el portavasos del auto.",
    features: [
      "Aislamiento térmico al vacío de doble pared en acero inoxidable reciclado 18/8 libre de BPA y apto para lavavajillas",
      "Tapa giratoria FlowState de 3 posiciones (pajita reutilizable antifugas, boquilla directa y cierre completo para transporte)",
      "Disponible en más de 25 colores de temporada navideña que agradan tanto a quienes van al gimnasio como a quienes trabajan en escritorio",
    ],
    rating: "4.8",
    reviewsCount: "98.400+",
    categoryType: "secret-santa",
    specs: {
      budget: "~US$27.99–$45.00",
      ageAndInterest: "13 a 65 años · Oficina, Fitness, Viajes y Uso Diario",
      idealRecipient: "Amigo Secreto, Compañeros de Trabajo, Pareja o Hermanos",
      occasionPrime: "Secret Santa, White Elephant · Envío Prime Rápido",
    },
    queryUS: "Stanley Quencher H2.0 FlowState Stainless Steel Vacuum Insulated Tumbler",
    queryES: "Stanley Quencher H2.0 vaso termico acero inoxidable",
    ctaLabel: "Consultar Precio de Stanley / Owala en Amazon",
  },
  ANKER_POWERBANK_UNDER25: {
    id: "anker-maggo-powerbank",
    badge: "💵 Mejor Regalo Útil por Menos de US$25 · Acierto 100% Seguro",
    title: "Anker Power Bank Portátil 10.000 mAh / Cargador Rápido USB-C y MagSafe de Bolsillo",
    subtitle:
      "¿Para quién es una buena opción? Perfecto cuando tienes un presupuesto de menos de US$25 o no conoces a fondo los gustos del destinatario (Amigo Secreto, adolescentes, viajeros o compañeros de oficina), porque todo el mundo usa smartphone a diario.",
    features: [
      "Capacidad real de 10.000 mAh en tamaño ultradelgado que cabe en cualquier bolsillo o cartera y ofrece hasta 2 cargas completas de iPhone o Samsung",
      "Puerto bidireccional USB-C de carga rápida PowerIQ con protección térmica MultiProtect aprobada para llevar en cabina de avión",
      "Uno de los regalos por menos de US$25 con menor tasa de devolución y mayor satisfacción práctica en Amazon Estados Unidos",
    ],
    rating: "4.8",
    reviewsCount: "72.400+",
    categoryType: "under-25",
    specs: {
      budget: "~US$17.99–$24.99 (Menos de US$25)",
      ageAndInterest: "14 a 75 años · Gadgets Útiles, Viajes y Trabajo",
      idealRecipient: "Amigo Secreto (< US$25), Adolescentes, Papá o Compañeros",
      occasionPrime: "Regalos < US$25, Intercambio Oficina · Envío Prime",
    },
    queryUS: "Anker Portable Charger Power Bank USB C 10000mAh",
    queryES: "Anker Power Bank Bateria Externa 10000mAh USB C",
    ctaLabel: "Ver Anker Power Bank (< US$25) en Amazon",
  },
  LEGO_BOTANICALS_CLASSIC: {
    id: "lego-icons-ramo-flores",
    badge: "🧸 #1 Juguete & Colección Creativa · Niños, Teens y Adultos",
    title: "LEGO Botanicals Ramo de Flores / LEGO Classic Caja Grande de Ladrillos Creativos",
    subtitle:
      "¿Para quién es una buena opción? El LEGO Classic es ideal para niños y niñas de 4 a 11 años que aman construir sin límites, mientras que la colección LEGO Botanicals (Ramo de Flores, Orquídea o Plantas Pequeñas) fascina a adolescentes, madres y parejas.",
    features: [
      "Experiencia relajante para construir en familia la tarde de Navidad, lejos de las pantallas y con piezas de precisión que duran toda la vida",
      "Los sets LEGO Botanicals incluyen tallos y pétalos ajustables que decoran cualquier escritorio o sala sin necesitar agua ni mantenimiento",
      "Los sets LEGO Classic incluyen caja organizadora rígida, ruedas, ventanas, ojos e ideas paso a paso para niños desde los 4 años",
    ],
    rating: "4.9",
    reviewsCount: "64.200+",
    categoryType: "toys-age",
    specs: {
      budget: "~US$27.99–$49.99",
      ageAndInterest: "4 a 12 años (Classic) y 13 a 70+ años (Botanicals)",
      idealRecipient: "Niños, Adolescentes, Novia, Esposa, Mamá o Familias",
      occasionPrime: "Regalo Bajo el Árbol · Envío Prime Garantizado",
    },
    queryUS: "LEGO Icons Flower Bouquet and LEGO Classic Large Creative Brick Box",
    queryES: "LEGO Icons Ramo de Flores y LEGO Classic Caja Ladrillos",
    ctaLabel: "Ver Sets de LEGO en Oferta en Amazon",
  },
  MAGNA_TILES_STEM_100: {
    id: "magna-tiles-set-100",
    badge: "👶 #1 Juguete Educativo STEM (3 a 9 Años) · Superventas Amazon",
    title: "MAGNA-TILES / PicassoTiles Set de 100 Bloques Magnéticos de Construcción 3D Translúcidos",
    subtitle:
      "¿Para quién es una buena opción? El regalo número uno recomendado por pediatras y educadores para niños y niñas de 3 a 9 años: despierta la creatividad arquitectónica y la motricidad fina, y permite que hermanos de distintas edades jueguen juntos.",
    features: [
      "100 piezas magnéticas translúcidas de colores vivos (cuadrados y triángulos) que se unen con un clic suave desde cualquier ángulo",
      "Plástico ABS de grado alimenticio libre de BPA, ftalatos y látex, con remaches metálicos de seguridad que impiden que los imanes se suelten",
      "Juguete abierto (open-ended play) que crece con el niño: a los 3 años arman torres planas y a los 8 años construyen castillos y circuitos 3D",
    ],
    rating: "4.9",
    reviewsCount: "88.500+",
    categoryType: "toys-age",
    specs: {
      budget: "~US$39.99–$84.99",
      ageAndInterest: "3 a 9 años · Juguetes STEM, Montessori y Construcción",
      idealRecipient: "Niños y Niñas de Preescolar y Primaria (3 a 9 Años)",
      occasionPrime: "Navidad Infantil · Empaque Listo para Regalar en Amazon",
    },
    queryUS: "MAGNA-TILES Classic 100-Piece Magnetic Construction Set",
    queryES: "MAGNA-TILES Bloques Magneticos Construccion Ninos 100 Piezas",
    ctaLabel: "Ver Bloques Magnéticos STEM en Amazon",
  },
  INSTAX_MINI_12_BUNDLE: {
    id: "instax-mini-12-kit",
    badge: "📸 #1 Regalo Favorito para Niños (8–12) y Adolescentes (13–18)",
    title: "Fujifilm Instax Mini 12 — Cámara Instantánea con Espejo Selfie, Modo Primer Plano y Pack de Películas",
    subtitle:
      "¿Para quién es una buena opción? La mejor sorpresa para preadolescentes (8–12 años), adolescentes (13–18 años) y jóvenes: les permite imprimir y regalar recuerdos físicos al instante durante la cena de Nochebuena y decorar su habitación.",
    features: [
      "Exposición y flash automáticos: ajusta la luz por sí sola en interiores navideños o exteriores para que cada foto salga nítida a la primera",
      "Espejo frontal junto al lente para selfies perfectos y modo Close-Up girando el objetivo para fotografías cercanas sin desenfoque",
      "Imprime fotografías del tamaño de una tarjeta de crédito en solo 5 segundos (disponible en colores Lila, Azul Pastel, Rosa, Verde Menta y Blanco)",
    ],
    rating: "4.8",
    reviewsCount: "53.900+",
    categoryType: "toys-age",
    specs: {
      budget: "~US$69.99–$89.99",
      ageAndInterest: "8 a 24 años · Fotografía, Creatividad, Redes y Recuerdos",
      idealRecipient: "Hijas, Hijos, Sobrinos, Adolescentes y Jóvenes",
      occasionPrime: "Regalo Estrella para Teens · Envío Prime en Amazon",
    },
    queryUS: "Fujifilm Instax Mini 12 Instant Camera Holiday Bundle",
    queryES: "Fujifilm Instax Mini 12 Camara Instantanea Pack",
    ctaLabel: "Ver Fujifilm Instax Mini 12 en Amazon",
  },
  KINDLE_PAPERWHITE_READER: {
    id: "kindle-paperwhite-16gb",
    badge: "📚 Mejor Regalo para Lectores, Padres, Parejas y Abuelos",
    title: "Amazon Kindle Paperwhite (16 GB) / Kindle Básico — Pantalla Antirreflejos de 300 ppp con Luz Cálida Ajustable",
    subtitle:
      "¿Para quién es una buena opción? Un regalo inolvidable para cualquier persona a la que le guste leer antes de dormir o viajar, así como para padres y abuelos (permite agrandar el tamaño de la letra con un toque sin cansar la vista).",
    features: [
      "Pantalla de tinta electrónica de 6.8\"/7\" sin reflejos que se lee igual que el papel real incluso bajo el sol y con luz cálida ámbar para la noche",
      "Batería de hasta 10 semanas con una sola carga por USB-C y certificación IPX8 resistente al agua para leer junto a la piscina o en la bañera",
      "Almacena miles de libros en español e inglés con acceso inmediato a Kindle Unlimited y diccionarios integrados",
    ],
    rating: "4.8",
    reviewsCount: "112.000+",
    categoryType: "tech-gadgets",
    specs: {
      budget: "~US$99.99–$149.99",
      ageAndInterest: "15 a 85+ años · Lectura, Viajes, Cultura y Relax",
      idealRecipient: "Mamá, Papá, Esposa, Esposo, Abuelos y Lectores",
      occasionPrime: "Regalo Principal Premium · Opción de Envío como Regalo",
    },
    queryUS: "Amazon Kindle Paperwhite 16GB Glare-Free Display",
    queryES: "Amazon Kindle Paperwhite 16GB Lector Libros Electronicos",
    ctaLabel: "Ver Amazon Kindle Paperwhite en Amazon",
  },
  KEURIG_NINJA_HOME_KITCHEN: {
    id: "keurig-ninja-hogar",
    badge: "🏠 #1 Regalo para el Hogar y Cocina · Café & Recetas Fáciles",
    title: "Cafetera Compacta Keurig K-Express / Freidora de Aire Ninja Air Fryer Pro 4-en-1",
    subtitle:
      "¿Para quién es una buena opción? Excelente para amantes del café, padres, parejas que estrenan departamento o familias que buscan ahorrar tiempo en la cocina: ocupa mínimo espacio en la encimera y se usa todos los días del año.",
    features: [
      "La Keurig K-Express prepara tazas de café recién hecho de 8, 10 o 12 oz en menos de 60 segundos con botón Strong Brew para café intenso",
      "La Ninja Air Fryer cocina con hasta 75% menos de grasa a 400 °F con cesta antiadherente cerámica apta para lavavajillas",
      "Diseño moderno y esbelto que cabe en cocinas pequeñas, apartamentos o rincones de café de oficina",
    ],
    rating: "4.8",
    reviewsCount: "91.300+",
    categoryType: "home-kitchen",
    specs: {
      budget: "~US$59.99–$119.99",
      ageAndInterest: "22 a 75+ años · Café, Cocina Práctica y Hogar",
      idealRecipient: "Mamá, Papá, Parejas, Suegros y Amantes del Café",
      occasionPrime: "Regalo Familiar para el Hogar · Envío Prime",
    },
    queryUS: "Keurig K-Express Single Serve Coffee Maker and Ninja Air Fryer",
    queryES: "Cafetera Monodosis Compacta y Ninja Freidora de Aire",
    ctaLabel: "Ver Cafetera Keurig y Ninja Air Fryer en Amazon",
  },
  SHIATSU_MASSAGER_HEATED_BLANKET: {
    id: "masajeador-manta-confort",
    badge: "💆‍♂️ Mejor Regalo de Bienestar y Relax (< US$45) · Mamá, Papá y Abuelos",
    title: "Masajeador Cervical Shiatsu 3D con Calor Infrarrojo / Manta Térmica Eléctrica de Franela y Sherpa",
    subtitle:
      "¿Para quién es una buena opción? El regalo más agradecido por mamás, papás, abuelos y personas que sufren estrés o dolor de cuello tras trabajar en oficina: brinda alivio muscular y calor reconfortante desde la primera noche de Navidad.",
    features: [
      "8 rodillos de amasamiento profundo bidireccional Shiatsu con calor terapéutico regulable y apagado automático de seguridad a los 15 minutos",
      "La manta térmica eléctrica combina franela aterciopelada y borreguillo Sherpa lavable a máquina con 6 niveles de temperatura",
      "Precio accesible por debajo de US$45 que transmite una sensación de regalo de lujo y cuidado personal",
    ],
    rating: "4.7",
    reviewsCount: "84.600+",
    categoryType: "comfort-wellness",
    specs: {
      budget: "~US$29.99–$44.99",
      ageAndInterest: "25 a 85+ años · Descanso, Salud, Confort y Hogar",
      idealRecipient: "Mamá, Papá, Abuelos, Esposos y Trabajadores de Oficina",
      occasionPrime: "Regalo Cálido de Invierno · Envío Prime + Gift Receipt",
    },
    queryUS: "Shiatsu Neck and Back Massager with Soothing Heat Electric Heated Throw Blanket",
    queryES: "Masajeador Cervical Shiatsu con Calor y Manta Electrica Sherpa",
    ctaLabel: "Ver Masajeador Shiatsu y Manta Térmica en Amazon",
  },
  BURTS_BEES_CARD_GAME_UNDER15: {
    id: "burts-bees-stocking-kit",
    badge: "🧦 Mejor Detalle por Menos de US$15 · Stocking Stuffer & Juegos",
    title: "Set de Regalo Navideño Burt's Bees Classics (5 Piezas) / Juego de Cartas Familiar Taco Cat Goat Cheese Pizza & UNO",
    subtitle:
      "¿Para quién es una buena opción? La solución perfecta cuando buscas regalos por menos de US$15 para rellenar calcetines navideños (Stocking Stuffers), tener un detalle con profesores, vecinos o compañeros, o animar la sobremesa familiar.",
    features: [
      "El estuche festivo Burt's Bees incluye 5 productos naturales de cera de abejas y vitamina E para labios, manos y pies en empaque listo para regalar",
      "Los juegos de cartas familiares se aprenden en 2 minutos y hacen reír a niños desde 7 años, adolescentes, padres y abuelos juntos en Nochebuena",
      "Por menos de US$15 en Amazon EE. UU., permiten comprar varios sets para que nadie se quede sin regalo en Navidad",
    ],
    rating: "4.9",
    reviewsCount: "118.000+",
    categoryType: "stocking-stuffer",
    specs: {
      budget: "~US$9.99–$14.99 (Menos de US$15)",
      ageAndInterest: "7 a 80+ años · Stocking Stuffers, Autocuidado y Juegos",
      idealRecipient: "Profesores, Amigos, Niños, Calcetines Navideños y Oficina",
      occasionPrime: "Detalles < US$15 · Compra Múltiple con Amazon Prime",
    },
    queryUS: "Burts Bees Holiday Gift Set and Taco Cat Goat Cheese Pizza Card Game",
    queryES: "Burts Bees Set de Regalo Navidad y Juegos de Cartas Familiares",
    ctaLabel: "Ver Regalos por Menos de US$15 en Amazon",
  },
  APPLE_AIRTAG_JBL_TECH: {
    id: "apple-airtag-jbl-flip",
    badge: "🎵 Favorito de Viajeros, Hombres y Amantes de la Música",
    title: "Apple AirTag (1 o Pack de 4) / Altavoz Bluetooth Impermeable JBL Flip 6 & JBL Go 4",
    subtitle:
      "¿Para quién es una buena opción? Para quienes viajan en fiestas (localiza maletas, llaves o mochilas desde el iPhone con AirTag) o para quienes disfrutan llevar su música a reuniones, playa o jardín con el sonido potente e impermeable de JBL.",
    features: [
      "El Apple AirTag se configura con un solo toque en iPhone/iPad y utiliza la red Buscar de millones de dispositivos Apple con batería reemplazable de 1 año",
      "Los altavoces JBL Flip 6 y JBL Go 4 cuentan con certificación IP67 resistente al agua y al polvo y hasta 12 horas de autonomía continua",
      "El Pack de 4 AirTags permite dividirlo en 4 regalos individuales de menos de US$20 cada uno",
    ],
    rating: "4.8",
    reviewsCount: "134.000+",
    categoryType: "tech-gadgets",
    specs: {
      budget: "~US$24.00–$99.00",
      ageAndInterest: "14 a 70 años · Viajes, Música, Deportes y Apple",
      idealRecipient: "Novio, Esposo, Papá, Hermanos, Viajeros y Jóvenes",
      occasionPrime: "Regalo Tecnológico Seguro · Envío Prime en Amazon",
    },
    queryUS: "Apple AirTag 4 Pack and JBL Flip 6 Go 4 Waterproof Bluetooth Speaker",
    queryES: "Apple AirTag Pack 4 y JBL Flip 6 Go 4 Altavoz Bluetooth",
    ctaLabel: "Ver Apple AirTag y Altavoces JBL en Amazon",
  },
};

export interface ContextualAmazonBundle {
  sectionTitle: string;
  sectionSubtitle: string;
  products: [
    AmazonProductRecommendation,
    AmazonProductRecommendation,
    AmazonProductRecommendation,
  ];
  vsCompetitor?: AmazonProductRecommendation;
}

/**
 * Selecciona los 3 productos de Amazon más relevantes según el slug, categoría y título de la página,
 * garantizando recomendaciones exactas según la edad, los intereses y el presupuesto en dólares (US$),
 * explicando en cada tarjeta para quién es una buena opción.
 */
export function getContextualAmazonProducts(
  slug: string,
  category: string,
  title?: string
): ContextualAmazonBundle {
  const text = `${slug} ${category} ${title || ""}`.toLowerCase();

  // 1. Regalos por menos de US$10 o US$15 / Stocking Stuffers
  if (
    text.includes("menos-de-10") ||
    text.includes("menos-de-15") ||
    text.includes("10-dolares") ||
    text.includes("15-dolares") ||
    text.includes("stocking") ||
    text.includes("calcetin") ||
    text.includes("barato") ||
    text.includes("economico")
  ) {
    return {
      sectionTitle: "Selección Amazon: Los 3 Mejores Regalos de Navidad por Menos de US$15 y US$25",
      sectionSubtitle:
        "Detalles útiles, juegos familiares y gadgets con miles de reseñas de 5 estrellas que nunca parecen baratos (con explicación de para quién es cada uno).",
      products: [
        CATALOG.BURTS_BEES_CARD_GAME_UNDER15,
        CATALOG.ANKER_POWERBANK_UNDER25,
        CATALOG.STANLEY_OWALA_TUMBLER,
      ],
      vsCompetitor: CATALOG.ANKER_POWERBANK_UNDER25,
    };
  }

  // 2. Regalos por menos de US$20, US$25 o US$30 / Amigo Secreto / White Elephant
  if (
    category === "regalos-por-presupuesto" ||
    category === "amigo-secreto-e-intercambios" ||
    text.includes("menos-de-20") ||
    text.includes("menos-de-25") ||
    text.includes("menos-de-30") ||
    text.includes("25-dolares") ||
    text.includes("amigo-secreto") ||
    text.includes("secret-santa") ||
    text.includes("white-elephant") ||
    text.includes("intercambio") ||
    text.includes("oficina")
  ) {
    return {
      sectionTitle: "Top 3 en Amazon EE. UU.: Regalos por Menos de US$25 e Ideas para el Amigo Secreto",
      sectionSubtitle:
        "Opciones unisex y superventas para oficina, familia y amigos: explicamos para quién es ideal cada regalo según su edad, intereses y presupuesto.",
      products: [
        CATALOG.ANKER_POWERBANK_UNDER25,
        CATALOG.STANLEY_OWALA_TUMBLER,
        CATALOG.BURTS_BEES_CARD_GAME_UNDER15,
      ],
      vsCompetitor: CATALOG.STANLEY_OWALA_TUMBLER,
    };
  }

  // 3. Juguetes y Regalos para Adolescentes (12 a 18 años)
  if (
    text.includes("adolescente") ||
    text.includes("teen") ||
    text.includes("12-anos") ||
    text.includes("13-anos") ||
    text.includes("14-anos") ||
    text.includes("15-anos") ||
    text.includes("16-anos") ||
    text.includes("17-anos") ||
    text.includes("instax")
  ) {
    return {
      sectionTitle: "Los 3 Regalos Favoritos en Amazon para Adolescentes y Jóvenes (12 a 18+ Años)",
      sectionSubtitle:
        "Tendencias verificadas que realmente usan: fotografía instantánea, vasos térmicos virales, audio Bluetooth y tecnología.",
      products: [
        CATALOG.INSTAX_MINI_12_BUNDLE,
        CATALOG.STANLEY_OWALA_TUMBLER,
        CATALOG.ECHO_DOT_5TA_GEN,
      ],
      vsCompetitor: CATALOG.ECHO_DOT_5TA_GEN,
    };
  }

  // 4. Juguetes y Regalos por Edad (Bebés y Niños de 0 a 11 años)
  if (
    category === "juguetes-y-regalos-por-edad" ||
    text.includes("juguete") ||
    text.includes("nino") ||
    text.includes("nina") ||
    text.includes("bebe") ||
    text.includes("lego") ||
    text.includes("magna-tiles") ||
    text.includes("stem") ||
    text.includes("montessori")
  ) {
    return {
      sectionTitle: "Los 3 Mejores Juguetes de Navidad por Edad en Amazon Estados Unidos",
      sectionSubtitle:
        "Seleccionados por etapa de desarrollo, durabilidad y horas de juego creativo sin pantallas (de 3 a 14+ años).",
      products: [
        CATALOG.MAGNA_TILES_STEM_100,
        CATALOG.LEGO_BOTANICALS_CLASSIC,
        CATALOG.INSTAX_MINI_12_BUNDLE,
      ],
      vsCompetitor: CATALOG.LEGO_BOTANICALS_CLASSIC,
    };
  }

  // 5. Lectores, Kindle y Libros
  if (
    text.includes("kindle") ||
    text.includes("paperwhite") ||
    text.includes("lector") ||
    text.includes("leer") ||
    text.includes("libro")
  ) {
    return {
      sectionTitle: "Selección en Amazon para Amantes de la Lectura, Padres y Viajeros",
      sectionSubtitle:
        "Compara el Kindle Paperwhite con luz cálida frente a los accesorios de confort más regalados para leer en invierno.",
      products: [
        CATALOG.KINDLE_PAPERWHITE_READER,
        CATALOG.SHIATSU_MASSAGER_HEATED_BLANKET,
        CATALOG.ECHO_DOT_5TA_GEN,
      ],
      vsCompetitor: CATALOG.ECHO_DOT_5TA_GEN,
    };
  }

  // 6. Tecnología, Gadgets, Audio y Gaming
  if (
    category === "regalos-de-tecnologia-y-gadgets" ||
    text.includes("tecnologia") ||
    text.includes("gadget") ||
    text.includes("echo") ||
    text.includes("alexa") ||
    text.includes("airtag") ||
    text.includes("jbl") ||
    text.includes("audifono") ||
    text.includes("bocina") ||
    text.includes("altavoz") ||
    text.includes("gamer") ||
    text.includes("gaming")
  ) {
    return {
      sectionTitle: "Los 3 Regalos de Tecnología y Gadgets Más Vendidos en Amazon EE. UU.",
      sectionSubtitle:
        "Para jóvenes y adultos apasionados por el audio inteligente, los viajes y la lectura digital, desde US$24 hasta US$149.",
      products: [
        CATALOG.ECHO_DOT_5TA_GEN,
        CATALOG.APPLE_AIRTAG_JBL_TECH,
        CATALOG.KINDLE_PAPERWHITE_READER,
      ],
      vsCompetitor: CATALOG.APPLE_AIRTAG_JBL_TECH,
    };
  }

  // 7. Hogar, Cocina, Café y Confort
  if (
    category === "regalos-para-el-hogar-y-cocina" ||
    text.includes("hogar") ||
    text.includes("cocina") ||
    text.includes("cafe") ||
    text.includes("cafetera") ||
    text.includes("keurig") ||
    text.includes("ninja") ||
    text.includes("freidora") ||
    text.includes("manta") ||
    text.includes("masajeador") ||
    text.includes("anfitrion")
  ) {
    return {
      sectionTitle: "Los 3 Mejores Regalos para el Hogar, la Cocina y el Descanso en Amazon",
      sectionSubtitle:
        "Artículos prácticos y acogedores que toda familia disfruta a diario: café recién hecho, recetas saludables y confort invernal.",
      products: [
        CATALOG.KEURIG_NINJA_HOME_KITCHEN,
        CATALOG.SHIATSU_MASSAGER_HEATED_BLANKET,
        CATALOG.STANLEY_OWALA_TUMBLER,
      ],
      vsCompetitor: CATALOG.SHIATSU_MASSAGER_HEATED_BLANKET,
    };
  }

  // 8. Regalos para Mamá, Papá, Abuelos, Parejas y Por Persona
  if (
    category === "regalos-por-persona-e-intereses" ||
    text.includes("mama") ||
    text.includes("papa") ||
    text.includes("abuelo") ||
    text.includes("novio") ||
    text.includes("novia") ||
    text.includes("esposa") ||
    text.includes("esposo") ||
    text.includes("mujer") ||
    text.includes("hombre") ||
    text.includes("pareja")
  ) {
    return {
      sectionTitle: "Regalos con Sentido para Mamá, Papá, Pareja y Abuelos en Amazon EE. UU.",
      sectionSubtitle:
        "Opciones pensadas para emocionar y usarse todos los días: bienestar en casa, lectura sin cansar la vista y flores eternas de colección.",
      products: [
        CATALOG.SHIATSU_MASSAGER_HEATED_BLANKET,
        CATALOG.KINDLE_PAPERWHITE_READER,
        CATALOG.LEGO_BOTANICALS_CLASSIC,
      ],
      vsCompetitor: CATALOG.KINDLE_PAPERWHITE_READER,
    };
  }

  // 9. Default: Top 3 Superventas Generales de Navidad en Amazon EE. UU. (Tecnología + Menos de US$25 / Amigo Secreto + Juguetes/Hogar)
  return {
    sectionTitle: "Los 3 Regalos de Navidad Más Recomendados en Amazon EE. UU. (Por Edad, Intereses y Presupuesto)",
    sectionSubtitle:
      "Cada recomendación explica para quién es una buena opción y te lleva directo a consultar el precio y envío Prime en Amazon.",
    products: [
      CATALOG.ECHO_DOT_5TA_GEN,
      CATALOG.ANKER_POWERBANK_UNDER25,
      CATALOG.LEGO_BOTANICALS_CLASSIC,
    ],
    vsCompetitor: CATALOG.STANLEY_OWALA_TUMBLER,
  };
}
