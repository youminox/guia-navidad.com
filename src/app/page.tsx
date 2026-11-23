import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientEffects from "@/components/ClientEffects";
import ArticleCard from "@/components/ArticleCard";
import ReadingProgress from "@/components/ReadingProgress";
import SplitHeading from "@/components/SplitHeading";
import OpenChatButton from "@/components/OpenChatButton";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { JsonLd } from "@/components/Breadcrumbs";
import Hero from "@/components/home/Hero";
import ScrollStory from "@/components/home/ScrollStory";
import GiftMatchFormulaSvg from "@/components/home/GiftMatchFormulaSvg";
import GiftCategoryOrbit, {
  type OrbitItem,
} from "@/components/home/GiftCategoryOrbit";
import MetricsCounters, {
  type MetricItem,
} from "@/components/home/MetricsCounters";
import BudgetGiftSlider from "@/components/home/BudgetGiftSlider";
import MomentsCarousel, { type Moment } from "@/components/home/MomentsCarousel";
import ChristmasGiftFinder, {
  type GiftTier,
} from "@/components/home/ChristmasGiftFinder";
import {
  getContextualAmazonProducts,
  AMAZON_TAG_US,
  AMAZON_TAG_ES,
} from "@/lib/amazon";
import {
  SITE_URL,
  OG_DEFAULT,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
  GIFT_DISCLAIMER,
  ambient,
  getAllContent,
  getArticlesIn,
  getByPath,
  getCategories,
  safeHref,
  type Article,
} from "@/lib/content";

export const metadata: Metadata = {
  title:
    "Guía de Navidad 2026: Regalos en Amazon EE. UU. por Edad, Intereses y Presupuesto (Menos de US$25 y Amigo Secreto)",
  description:
    "Guía en español para encontrar regalos de Navidad en Amazon Estados Unidos según la edad, los intereses y el presupuesto de cada persona. Incluye ideas de juguetes, tecnología y artículos para el hogar, con selecciones como «regalos por menos de US$25» o «ideas para el amigo secreto».",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title:
      "Guía de Navidad: Ideas de Regalos en Amazon Estados Unidos por Edad, Intereses y Presupuesto",
    description:
      "Más de 1,200 guías para acertar con tus regalos de Navidad en Amazon EE. UU.: juguetes por edad, tecnología, hogar, regalos por menos de US$25 e ideas para el amigo secreto.",
    images: [
      {
        url: OG_DEFAULT(),
        width: 1200,
        height: 675,
        alt: "Mesa de Navidad con regalos seleccionados de Amazon Estados Unidos según edad, intereses y presupuesto",
      },
    ],
  },
};

const FAQ = [
  {
    q: "¿Cuáles son los mejores regalos de Navidad por menos de US$25 en Amazon Estados Unidos?",
    a: "Por menos de US$25 en Amazon EE. UU. destacan regalos prácticos con miles de reseñas de 5 estrellas que nunca terminan olvidados en un cajón: la batería portátil rápida Anker Power Bank de 10.000 mAh (~US$19–$24, ideal para compañeros de oficina, jóvenes y viajeros), los estuches navideños de cuidado personal Burt's Bees (~US$13–$18), los juegos de cartas familiares como Taco Cat Goat Cheese Pizza o UNO (~US$10–$14), las tazas térmicas de acero inoxidable y los sets creativos de LEGO Classic.",
  },
  {
    q: "¿Qué regalar en el Amigo Secreto (Secret Santa) o White Elephant cuando no conozco bien los gustos?",
    a: "La regla de oro para un intercambio de Amigo Secreto o White Elephant es elegir un regalo unisex de uso diario que mejore la comodidad en la oficina, el auto o la casa. Las tres opciones con mayor tasa de éxito son: 1) Un vaso térmico aislado Stanley Quencher H2.0 u Owala FreeSip; 2) Un cargador portátil USB-C / MagSafe de Anker; 3) Una manta térmica suave o un juego de mesa rápido que divierta a todo el grupo la misma noche del intercambio.",
  },
  {
    q: "¿Cómo elegir juguetes de Navidad en Amazon según la edad exacta del niño o adolescente?",
    a: "Dividimos los juguetes por etapa de desarrollo real: para bebés y niños de 1 a 2 años priorizamos juguetes sensoriales Montessori sin piezas pequeñas; de 3 a 6 años triunfan los bloques magnéticos de construcción 3D como MAGNA-TILES (100 piezas); de 7 a 11 años destacan los sets de LEGO, kits de ciencia STEM y juegos de mesa familiares como Catan; y para preadolescentes y adolescentes de 12 a 17 años las opciones favoritas son la cámara instantánea Fujifilm Instax Mini 12, el altavoz inteligente Echo Dot (5.ª Gen), audífonos inalámbricos y accesorios gaming.",
  },
  {
    q: "¿Cuáles son los mejores regalos de tecnología y artículos para el hogar para padres, parejas y abuelos?",
    a: "En tecnología brillan el Amazon Echo Dot de 5.ª Generación (~US$25–$49, perfecto para escuchar música y usar Alexa en español), el lector Kindle Paperwhite con luz cálida ajustable (~US$149, ideal para padres y lectores porque permite agrandar la letra sin reflejos) y los localizadores Apple AirTag para viajeros. En hogar y confort, los favoritos son la cafetera compacta Keurig K-Express, la freidora de aire Ninja Air Fryer y el masajeador cervical Shiatsu con calor infrarrojo (~US$39).",
  },
  {
    q: "¿Cómo funciona el Recibo de Regalo (Gift Receipt) de Amazon EE. UU. para que no se vea el precio?",
    a: "Al añadir cualquier producto al carrito en Amazon.com, solo debes marcar la casilla «This is a gift» (Es un regalo) o «Add a gift receipt for easy returns». Amazon enviará el paquete sin mostrar jamás el precio en la boleta e incluirá un código QR de regalo y tu mensaje personalizado para que la persona pueda cambiarlo o devolverlo fácilmente si lo necesita.",
  },
  {
    q: "¿Hasta qué fecha puedo devolver o cambiar un regalo de Navidad comprado en Amazon Estados Unidos?",
    a: "Amazon Estados Unidos activa cada temporada su Política de Devoluciones Extendidas de Navidad (Extended Holiday Returns): casi todos los artículos comprados entre el 1 de noviembre y el 31 de diciembre pueden devolverse o cambiarse sin costo hasta el 31 de enero del año siguiente.",
  },
];

const CLAIMS = [
  "Regalos por Menos de US$25 en Amazon EE. UU.",
  "Ideas Originales para el Amigo Secreto (Secret Santa)",
  "Juguetes por Edad: Bebés, Niños (3–12) y Adolescentes",
  "Tecnología Superventas: Echo Dot · Kindle · AirTag · Instax",
  "Hogar y Cocina: Keurig · Ninja Air Fryer · Stanley · Masajeador",
  "Explicamos Para Quién es Ideal Cada Recomendación",
  "Detalles por Menos de US$15 (Stocking Stuffers)",
  "Enlaces Verificados en Amazon.com y Amazon.es",
];

const CLAIMS_2 = [
  "Anker Power Bank 10.000 mAh (< US$25 · Unisex)",
  "MAGNA-TILES 100 Piezas & LEGO Botanicals / Classic",
  "Fujifilm Instax Mini 12 (#1 Regalo para Teens)",
  "Stanley Quencher H2.0 & Owala FreeSip (Amigo Secreto)",
  "Amazon Kindle Paperwhite (Luz Cálida Antirreflejos)",
  "Masajeador Cervical Shiatsu con Calor (< US$45)",
  "Envío Rápido Amazon Prime + Recibo de Regalo sin Precio",
  "Más de 1,200 Guías Sin Canibalización en Español",
];

export default function Home() {
  const cats = getCategories();
  const all = getAllContent();
  const heroImg = ambient("home-hero-navidad", "/img/ambiente/home-hero-navidad.webp");

  const orbit: OrbitItem[] = [
    {
      k: "menos25",
      name: "Regalos < US$25",
      img: null,
      icon: "💵",
      role: "El rango más buscado en Amazon EE. UU. (Útiles y bien valorados)",
      d: "Para quién es buena opción: compañeros de trabajo, amigos, jóvenes y familiares cuando quieres regalar algo práctico de marca reconocida (Anker, Burt's Bees, LEGO, juegos de mesa) sin superar los US$25.",
      href: safeHref("/regalos-por-presupuesto/regalos-de-navidad-por-menos-de-25-dolares-amazon/"),
    },
    {
      k: "amigosecreto",
      name: "Amigo Secreto",
      img: null,
      icon: "🤫",
      role: "Secret Santa · White Elephant · Intercambios de Oficina y Familia",
      d: "Para quién es buena opción: intercambios donde necesitas acertar con un regalo unisex que todos quieran robarse en el juego (vasos térmicos Stanley/Owala, baterías MagSafe, mantas térmicas o juegos rápidos).",
      href: safeHref("/amigo-secreto-e-intercambios/ideas-de-regalos-para-el-amigo-secreto-por-menos-de-25-dolares/"),
    },
    {
      k: "juguetesedad",
      name: "Juguetes por Edad",
      img: null,
      icon: "🧸",
      role: "0 a 2 años · 3 a 5 años · 6 a 8 años · 9 a 12 años · Teens 13–17",
      d: "Para quién es buena opción: padres, tíos, padrinos y abuelos que buscan el juguete exacto para la etapa del niño (bloques magnéticos Magna-Tiles, sets de LEGO, kits STEM y cámaras instantáneas Instax Mini 12).",
      href: safeHref("/juguetes-y-regalos-por-edad/mejores-juguetes-de-navidad-por-edad-amazon-estados-unidos/"),
    },
    {
      k: "tecnologia",
      name: "Tecnología y Gadgets",
      img: null,
      icon: "🎧",
      role: "Echo Dot 5.ª Gen · Kindle Paperwhite · AirTag · JBL · Gaming",
      d: "Para quién es buena opción: adolescentes, novios, esposos, padres y amantes de la música o la lectura que disfrutan gadgets modernos con garantía oficial en Amazon Estados Unidos.",
      href: safeHref("/regalos-de-tecnologia-y-gadgets/mejores-regalos-de-tecnologia-y-gadgets-navidad-amazon/"),
    },
    {
      k: "hogarcocina",
      name: "Hogar y Cocina",
      img: null,
      icon: "🏠",
      role: "Cafeteras Keurig · Freidoras Ninja · Masajeadores · Mantas Sherpa",
      d: "Para quién es buena opción: mamás, papás, abuelos, parejas que estrenan casa y anfitriones de la cena de Navidad que valoran regalos acogedores y útiles los 365 días del año.",
      href: safeHref("/regalos-para-el-hogar-y-cocina/mejores-regalos-para-el-hogar-y-cocina-navidad-amazon/"),
    },
    {
      k: "stocking",
      name: "Menos de US$15 (Stockings)",
      img: null,
      icon: "🧦",
      role: "Calcetines Navideños (Stocking Stuffers) · Detalles para Profesores",
      d: "Para quién es buena opción: rellenar los calcetines de Navidad de toda la familia, agradecer a maestros, vecinos o repartidores y acompañar un regalo principal sin gastar más de US$10 a US$15.",
      href: safeHref("/regalos-por-presupuesto/regalos-de-navidad-por-menos-de-15-dolares-stocking-stuffers/"),
    },
    {
      k: "porpersona",
      name: "Para Mamá, Papá y Pareja",
      img: null,
      icon: "💝",
      role: "Selecciones por Relación Familiar y Hobbies Personales",
      d: "Para quién es buena opción: cuando buscas un regalo con valor emocional pensado específicamente para mamá, papá, novio, novia, esposo, esposa, abuelos o amantes del café, viajes y fitness.",
      href: safeHref("/regalos-por-persona-e-intereses/mejores-regalos-de-navidad-para-mama-papa-y-pareja-amazon/"),
    },
    {
      k: "enviosprime",
      name: "Última Hora Amazon Prime",
      img: null,
      icon: "📦",
      role: "Envío Rápido 24/48h · Gift Receipt sin Precio · Devolución a Enero",
      d: "Para quién es buena opción: compradores que necesitan entrega garantizada antes del 24 de diciembre en Estados Unidos, envío directo a familiares con envoltura de regalo o tarjetas de regalo digitales.",
      href: safeHref("/compras-y-envios-amazon-navidad/como-comprar-regalos-de-navidad-en-amazon-estados-unidos-guia/"),
    },
  ];

  const metrics: MetricItem[] = [
    {
      v: 1212,
      dec: 0,
      u: "guías",
      l: "Artículos en español sin canibalización",
      pct: 100,
      note: "1,000 guías transaccionales Amazon + 200 guías SEO + 12 hubs",
    },
    {
      v: 25,
      dec: 0,
      u: "US$",
      l: "Presupuesto estrella de Amigo Secreto",
      pct: 96,
      note: "El tope más popular en intercambios de oficina y familia",
    },
    {
      v: 15,
      dec: 0,
      u: "US$",
      l: "Selección Stocking Stuffers y detalles",
      pct: 92,
      note: "Ideas útiles por menos de US$15 con envío Amazon Prime",
    },
    {
      v: 4.8,
      dec: 1,
      u: "★",
      l: "Valoración media mínima recomendada",
      pct: 96,
      note: "Productos verificados con miles de reseñas en Amazon EE. UU.",
    },
    {
      v: 3,
      dec: 0,
      u: "filtros",
      l: "Edad + Intereses + Presupuesto en US$",
      pct: 100,
      note: "Cada recomendación explica para quién es una buena opción",
    },
    {
      v: 31,
      dec: 0,
      u: "Ene",
      l: "Devolución navideña extendida en Amazon",
      pct: 98,
      note: "Compras de Nov y Dic pueden cambiarse hasta el 31 de enero",
    },
  ];

  const moments: Moment[] = [
    {
      img: ambient("home-menos-de-25", heroImg),
      t: "Regalos por Menos de US$25",
      d: "Las 25 ideas mejor valoradas en Amazon EE. UU. que sorprenden por su utilidad y calidad sin pasar de 25 dólares.",
      href: safeHref("/regalos-por-presupuesto/regalos-de-navidad-por-menos-de-25-dolares-amazon/"),
      alt: "Selección de regalos de Navidad por menos de 25 dólares en Amazon Estados Unidos",
    },
    {
      img: ambient("home-amigo-secreto", heroImg),
      t: "Ideas para el Amigo Secreto",
      d: "Regalos unisex para Secret Santa y White Elephant en oficina o familia, explicando para quién acierta cada uno.",
      href: safeHref("/amigo-secreto-e-intercambios/ideas-de-regalos-para-el-amigo-secreto-por-menos-de-25-dolares/"),
      alt: "Intercambio de regalos de amigo secreto en Navidad con cajas y lazos dorados",
    },
    {
      img: ambient("home-juguetes-edad", heroImg),
      t: "Juguetes de Navidad por Edad",
      d: "Desde bloques magnéticos STEM (3–6 años) y LEGO (7–11 años) hasta cámaras Instax Mini 12 para adolescentes.",
      href: safeHref("/juguetes-y-regalos-por-edad/mejores-juguetes-de-navidad-por-edad-amazon-estados-unidos/"),
      alt: "Juguetes educativos de Navidad organizados por edad junto al árbol navideño",
    },
    {
      img: ambient("home-tecnologia-gadgets", heroImg),
      t: "Tecnología y Gadgets Top",
      d: "Echo Dot 5.ª Gen, Kindle Paperwhite, Apple AirTag, baterías MagSafe y bocinas JBL explicados por perfil y precio.",
      href: safeHref("/regalos-de-tecnologia-y-gadgets/mejores-regalos-de-tecnologia-y-gadgets-navidad-amazon/"),
      alt: "Regalos tecnológicos de Navidad: altavoz inteligente, lector electrónico y audífonos",
    },
    {
      img: ambient("home-hogar-cocina", heroImg),
      t: "Artículos para el Hogar y Cocina",
      d: "Cafeteras compactas Keurig, freidoras de aire Ninja, vasos Stanley y mantas térmicas que toda familia disfruta.",
      href: safeHref("/regalos-para-el-hogar-y-cocina/mejores-regalos-para-el-hogar-y-cocina-navidad-amazon/"),
      alt: "Regalos de Navidad para el hogar y la cocina sobre encimera acogedora",
    },
    {
      img: ambient("home-para-quien-regalar", heroImg),
      t: "Regalos para Mamá, Papá y Pareja",
      d: "Guía por destinatario e intereses para emocionar a las personas más importantes de tu vida en Nochebuena.",
      href: safeHref("/regalos-por-persona-e-intereses/mejores-regalos-de-navidad-para-mama-papa-y-pareja-amazon/"),
      alt: "Familia abriendo regalos personalizados de Navidad en la sala de casa",
    },
    {
      img: ambient("home-stocking-stuffers", heroImg),
      t: "Stocking Stuffers (< US$15)",
      d: "Pequeños grandes detalles por menos de 15 dólares para calcetines navideños, maestros y compañeros.",
      href: safeHref("/regalos-por-presupuesto/regalos-de-navidad-por-menos-de-15-dolares-stocking-stuffers/"),
      alt: "Calcetines navideños rellenos de pequeños regalos y detalles junto a la chimenea",
    },
  ];

  const finderOptions: GiftTier[] = [
    {
      key: "menos-25-amigo-secreto",
      label: "Menos de US$25 & Amigo Secreto",
      budgetUsd: "~US$15–$24.99",
      ageGroup: "Jóvenes y Adultos (14 a 70+ años)",
      interests: "Oficina, Viajes, Gadgets Útiles y Uso Diario",
      img: ambient("home-menos-de-25", heroImg),
      alt: "Regalos por menos de 25 dólares para amigo secreto en Amazon",
      idealFor:
        "Compañeros de oficina, intercambios de Amigo Secreto (Secret Santa / White Elephant), jóvenes o familiares cuando buscas un regalo unisex 100 % útil por menos de US$25 que nadie deja olvidado.",
      reviewHref: safeHref("/regalos-por-presupuesto/regalos-de-navidad-por-menos-de-25-dolares-amazon/"),
      productKey: "ANKER_POWERBANK_UNDER25",
    },
    {
      key: "juguetes-ninos-teens",
      label: "Juguetes por Edad (Niños y Teens)",
      budgetUsd: "~US$27–$84.99",
      ageGroup: "Niños (3 a 12 años) y Adolescentes (13 a 17)",
      interests: "Construcción STEM, LEGO, Creatividad y Juegos en Familia",
      img: ambient("home-juguetes-edad", heroImg),
      alt: "Juguetes educativos y bloques magnéticos de construcción para Navidad",
      idealFor:
        "Niños y niñas de 3 a 9 años que aprenden construyendo en 3D con bloques magnéticos MAGNA-TILES, o niños mayores y adolescentes que disfrutan armar sets de LEGO y tomar fotos instantáneas con amigos.",
      reviewHref: safeHref("/juguetes-y-regalos-por-edad/mejores-juguetes-de-navidad-por-edad-amazon-estados-unidos/"),
      productKey: "MAGNA_TILES_STEM_100",
    },
    {
      key: "tecnologia-gadgets",
      label: "Tecnología y Gadgets (< US$50–$149)",
      budgetUsd: "~US$24.99–$149.99",
      ageGroup: "Adolescentes, Adultos, Padres y Abuelos",
      interests: "Música, Casa Inteligente con Alexa, Lectura y Viajes",
      img: ambient("home-tecnologia-gadgets", heroImg),
      alt: "Altavoz inteligente Echo Dot y lector Kindle para regalar en Navidad",
      idealFor:
        "Padres, parejas, jóvenes o abuelos que quieren escuchar su música favorita, pedir temporizadores de cocina o controlar luces con la voz en español mediante Alexa, sin complicaciones técnicas.",
      reviewHref: safeHref("/regalos-de-tecnologia-y-gadgets/mejores-regalos-de-tecnologia-y-gadgets-navidad-amazon/"),
      productKey: "ECHO_DOT_5TA_GEN",
    },
    {
      key: "hogar-cocina-confort",
      label: "Hogar, Cocina y Bienestar",
      budgetUsd: "~US$34.99–$119.99",
      ageGroup: "Adultos, Mamá, Papá, Parejas y Abuelos",
      interests: "Café Gourmet, Recetas Prácticas, Relax y Descanso",
      img: ambient("home-hogar-cocina", heroImg),
      alt: "Cafetera compacta y artículos de confort para el hogar en Navidad",
      idealFor:
        "Mamás, papás, parejas recién mudadas y amantes del café o la cocina práctica que disfrutan preparar una taza recién hecha en 60 segundos o relajarse en casa durante las fiestas.",
      reviewHref: safeHref("/regalos-para-el-hogar-y-cocina/mejores-regalos-para-el-hogar-y-cocina-navidad-amazon/"),
      productKey: "KEURIG_NINJA_HOME_KITCHEN",
    },
  ];

  const POPULAR_PATHS = [
    "/regalos-por-presupuesto/regalos-de-navidad-por-menos-de-25-dolares-amazon/",
    "/amigo-secreto-e-intercambios/ideas-de-regalos-para-el-amigo-secreto-por-menos-de-25-dolares/",
    "/juguetes-y-regalos-por-edad/mejores-juguetes-de-navidad-por-edad-amazon-estados-unidos/",
    "/regalos-de-tecnologia-y-gadgets/mejores-regalos-de-tecnologia-y-gadgets-navidad-amazon/",
    "/regalos-para-el-hogar-y-cocina/mejores-regalos-para-el-hogar-y-cocina-navidad-amazon/",
    "/regalos-por-presupuesto/regalos-de-navidad-por-menos-de-15-dolares-stocking-stuffers/",
  ];
  const popular: Article[] = POPULAR_PATHS.map((p) => getByPath(p)).filter(
    Boolean
  ) as Article[];
  for (const a of all) {
    if (popular.length >= 6) break;
    if (!a.isPillar && !popular.includes(a)) popular.push(a);
  }

  const homeAmazon = getContextualAmazonProducts(
    "home",
    "regalos-por-presupuesto",
    "Regalos de Navidad en Amazon Estados Unidos por Edad, Intereses y Presupuesto"
  );

  return (
    <>
      <ReadingProgress />
      <Header variant="dark" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${SITE_URL}/#webpage`,
              url: `${SITE_URL}/`,
              name: "Guía de Navidad 2026: Regalos en Amazon EE. UU. por Edad, Intereses y Presupuesto (Menos de US$25 y Amigo Secreto)",
              inLanguage: "es",
              isPartOf: { "@id": `${SITE_URL}/#website` },
              primaryImageOfPage: `${SITE_URL}${heroImg}`,
            },
            {
              "@type": "FAQPage",
              "@id": `${SITE_URL}/#faq`,
              mainEntity: FAQ.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />
      <main>
        {/* 1–2. Hero 3D Tilt + Partículas + Buscador */}
        <Hero heroImage={heroImg} />

        {/* 3. Doble Cinta Marquee en sentido opuesto */}
        <div className="relative border-b border-[var(--line)] bg-white py-5">
          <div className="marquee">
            {[0, 1].map((k) => (
              <div
                key={k}
                className="marquee-track font-display text-lg font-bold text-fxink/80"
                aria-hidden={k === 1}
              >
                {CLAIMS.map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-3 whitespace-nowrap"
                  >
                    <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-fxlime to-fxblue" />
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="marquee reverse mt-3" aria-hidden>
            {[0, 1].map((k) => (
              <div
                key={k}
                className="marquee-track text-sm font-semibold uppercase tracking-[0.14em] text-prune/80"
              >
                {CLAIMS_2.map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-3 whitespace-nowrap"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-drinklight" />
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 4. ¿Cómo encontrar el regalo de Navidad ideal en Amazon? + Mosaico Spotlight (.spot) */}
        <section id="como-funciona" className="wrap py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Guía de Regalos en Español para Amazon Estados Unidos
              </span>
              <SplitHeading
                text="Cada regalo explicado según"
                accent={{
                  text: "la edad, los intereses y el presupuesto de cada persona",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
              <p className="mt-5 text-lg text-[var(--muted)]" data-reveal>
                Elegir un regalo de Navidad que realmente emocione y se use todo
                el año es sencillo cuando combinas tres criterios claros:{" "}
                <strong className="text-fxink">
                  la etapa de edad del destinatario, sus intereses cotidianos
                  (juguetes, tecnología o artículos para el hogar) y tu
                  presupuesto exacto en dólares
                </strong>
                . En cada recomendación te explicamos{" "}
                <strong className="text-fxblue">
                  para quién es una buena opción
                </strong>{" "}
                y te damos acceso directo para consultar el precio en Amazon.
              </p>
              <div
                className="mt-6 rounded-2xl border border-amber-300/60 bg-amber-50/70 p-5"
                data-reveal
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-900">
                  🎁 Selecciones más buscadas en Guia-Navidad.com
                </p>
                <ul className="mt-2 space-y-1.5 text-[0.95rem] text-fxink">
                  <li>
                    • <strong>Regalos por menos de US$15 y US$25:</strong>{" "}
                    baterías portátiles <strong>Anker Power Bank</strong>,
                    estuches navideños <strong>Burt&apos;s Bees</strong>, juegos
                    familiares y detalles para calcetines (<em>Stocking Stuffers</em>).
                  </li>
                  <li>
                    • <strong>Ideas para el Amigo Secreto y White Elephant:</strong>{" "}
                    vasos térmicos <strong>Stanley Quencher H2.0</strong> y{" "}
                    <strong>Owala FreeSip</strong>, gadgets de escritorio y
                    regalos unisex para oficina.
                  </li>
                  <li>
                    • <strong>Juguetes por edad (0 a 17 años):</strong> bloques
                    magnéticos <strong>MAGNA-TILES</strong> (3–8 años), sets de{" "}
                    <strong>LEGO Classic y Botanicals</strong> y cámaras{" "}
                    <strong>Fujifilm Instax Mini 12</strong> para adolescentes.
                  </li>
                  <li>
                    • <strong>Tecnología y Hogar para la familia:</strong>{" "}
                    altavoces con Alexa <strong>Echo Dot (5.ª Gen)</strong>,
                    lectores <strong>Kindle Paperwhite</strong>, cafeteras{" "}
                    <strong>Keurig</strong>, freidoras <strong>Ninja</strong> y
                    masajeadores cervicales Shiatsu.
                  </li>
                </ul>
              </div>
              <div className="mt-7 flex flex-wrap gap-3" data-reveal>
                <Link
                  href="/regalos-por-presupuesto/regalos-de-navidad-por-menos-de-25-dolares-amazon/"
                  className="btn btn-buy shine"
                  data-magnetic
                >
                  Regalos por Menos de US$25
                </Link>
                <Link
                  href="/amigo-secreto-e-intercambios/ideas-de-regalos-para-el-amigo-secreto-por-menos-de-25-dolares/"
                  className="btn btn-ghost"
                  data-magnetic
                >
                  Ideas para el Amigo Secreto
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div
                className="relative col-span-2 aspect-[16/8] overflow-hidden rounded-3xl shadow-[0_30px_60px_-35px_rgba(30,15,5,0.6)]"
                data-reveal
              >
                <Image
                  src={ambient("home-para-quien-regalar", heroImg)}
                  alt="Sala iluminada en Navidad con regalos seleccionados por edad, intereses y presupuesto para toda la familia"
                  fill
                  sizes="(max-width:1024px) 100vw, 600px"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-fxink">
                  De detalles de US$15 a regalos principales para toda la familia
                </span>
              </div>
              {[
                [
                  "💵",
                  "Por Presupuesto en US$",
                  "Listas exactas por menos de US$15, menos de US$25, menos de US$50 y opciones premium en Amazon EE. UU.",
                ],
                [
                  "🧸",
                  "Por Edad Exacta",
                  "Juguetes y regalos filtrados para bebés, niños de 3 a 12 años, adolescentes, adultos y abuelos.",
                ],
                [
                  "🎧",
                  "Por Intereses y Gustos",
                  "Tecnología, gaming, cocina y café, lectura, hogar acogedor, fitness, viajes y cuidado personal.",
                ],
                [
                  "🎯",
                  "¿Para Quién es Ideal?",
                  "Cada tarjeta explica por qué ese regalo encaja con esa persona y enlaza directo a Amazon Prime.",
                ],
              ].map(([e, t, d], i) => (
                <div
                  key={t}
                  className="card spot p-5"
                  data-reveal
                  data-reveal-delay={String(i)}
                >
                  <p className="text-2xl" aria-hidden>
                    {e}
                  </p>
                  <p className="mt-2 font-display text-lg font-bold leading-tight">
                    {t}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. ScrollStory: Los 4 pasos del comprador navideño inteligente */}
        <ScrollStory />

        {/* 6. La Fórmula del Regalo Perfecto (GiftMatchFormulaSvg) */}
        <section className="relative isolate overflow-hidden bg-[#07110b] py-24 text-white">
          <div className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-fxblue/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-prune/40 blur-3xl" />
          <div className="hero-grid opacity-50" />
          <div className="wrap relative grid items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="eyebrow !text-fxlime" data-reveal>
                Metodología Anti-Devoluciones en Navidad
              </span>
              <SplitHeading
                text="Por qué explicamos siempre"
                accent={{
                  text: "para quién es una buena opción cada regalo",
                  className: "text-gradient",
                }}
                className="section-title mt-3"
              />
              <p className="mt-5 text-lg text-white/75" data-reveal>
                Más del 60 % de los regalos navideños genéricos terminan sin
                usarse porque se compran sin cruzar tres datos simples:{" "}
                <strong className="text-white">la edad real</strong>,{" "}
                <strong className="text-white">
                  la rutina o afición diaria
                </strong>{" "}
                de quien lo recibe y{" "}
                <strong className="text-white">
                  el rango de precio donde cada categoría ofrece su mejor
                  calidad
                </strong>
                .
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3" data-reveal>
                {[
                  ["👶", "Edad Exacta"],
                  ["🎮", "Interés Real"],
                  ["💵", "Presupuesto US$"],
                ].map(([e, t]) => (
                  <div key={t} className="glass p-4 text-center">
                    <p className="text-2xl" aria-hidden>
                      {e}
                    </p>
                    <p className="mt-1 text-sm font-semibold">{t}</p>
                  </div>
                ))}
              </div>
              <div className="glass mt-6 p-5 text-sm text-white/75" data-reveal>
                <strong className="text-white">
                  ¿Cómo enviar un regalo directo desde Amazon EE. UU. sin que se
                  vea cuánto costó?
                </strong>{" "}
                Marca la opción <code>This is a gift</code> en el checkout de
                Amazon. El paquete incluirá un{" "}
                <strong>Gift Receipt (recibo de regalo sin precio)</strong> y
                además podrás activar <code>Hide what&apos;s inside</code> para
                que llegue dentro de una caja discreta de Amazon.
              </div>
              <div className="mt-7 flex flex-wrap gap-3" data-reveal>
                <Link
                  href={safeHref(
                    "/como-elegir-el-regalo-perfecto/como-elegir-regalos-de-navidad-segun-edad-intereses-y-presupuesto/"
                  )}
                  className="btn btn-glass"
                  data-magnetic
                >
                  Guía: Cómo elegir por edad e intereses
                </Link>
                <Link
                  href={safeHref(
                    "/compras-y-envios-amazon-navidad/como-usar-gift-receipt-recibo-de-regalo-amazon-sin-precio/"
                  )}
                  className="btn btn-glass"
                  data-magnetic
                >
                  Cómo usar el Gift Receipt de Amazon
                </Link>
              </div>
            </div>
            <div data-reveal>
              <GiftMatchFormulaSvg />
            </div>
          </div>
        </section>

        {/* 7. Órbita interactiva de las 8 selecciones de regalos */}
        <section className="wrap py-24">
          <GiftCategoryOrbit items={orbit} center={heroImg} />
        </section>

        {/* 8. Contadores animados + Tabla comparativa por Presupuesto, Edad y Para Quién es Ideal */}
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#0b1c12] via-[#07110b] to-[#260b0e] py-24 text-white">
          <div className="hero-aurora opacity-40" />
          <div className="wrap relative grid items-start gap-12 lg:grid-cols-[1.18fr_1fr]">
            <div>
              <span className="eyebrow !text-fxlime" data-reveal>
                Curaduría por Presupuesto, Edad e Intereses
              </span>
              <SplitHeading
                text="Compara los regalos #1 antes de"
                accent={{
                  text: "comprar en Amazon Estados Unidos",
                  className: "text-gradient",
                }}
                className="section-title mt-3"
              />
              <p className="mt-4 max-w-xl text-white/70" data-reveal>
                Analizamos el rango de precio en dólares, el tramo de edad o
                perfil de destinatario y por qué cada producto se ha convertido
                en superventas navideño en Amazon EE. UU.
              </p>
              <div className="mt-8">
                <MetricsCounters data={metrics} />
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/regalos-por-presupuesto/regalos-de-navidad-por-menos-de-25-dolares-amazon/"
                  className="btn btn-lime shine text-sm"
                  data-magnetic
                >
                  Top Regalos por Menos de US$25
                </Link>
                <Link
                  href="/juguetes-y-regalos-por-edad/mejores-juguetes-de-navidad-por-edad-amazon-estados-unidos/"
                  className="btn btn-glass text-sm"
                  data-magnetic
                >
                  Tabla de Juguetes por Edad (0 a 17 Años)
                </Link>
              </div>
            </div>

            <div
              className="rounded-3xl border border-white/15 bg-white/95 p-5 sm:p-6 text-fxink shadow-2xl"
              data-reveal
            >
              <span className="inline-block rounded-full bg-fxsky px-3 py-1 text-xs font-extrabold text-fxbluedeep">
                📊 Tabla Rápida de Regalos Estrella Amazon EE. UU.
              </span>
              <h3 className="mt-2 font-display text-xl font-extrabold">
                Top 6 Recomendaciones por Presupuesto y Destinatario
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--line)] bg-fxsky text-fxink font-display">
                      <th className="p-2.5">Regalo en Amazon</th>
                      <th className="p-2.5">¿Para quién es ideal?</th>
                      <th className="p-2.5">Categoría</th>
                      <th className="p-2.5">Presupuesto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)]">
                    <tr>
                      <td className="p-2.5 font-bold">Burt&apos;s Bees / Cartas UNO</td>
                      <td className="p-2.5 font-semibold text-emerald-800">Stockings, Maestros, Familia</td>
                      <td className="p-2.5">Detalles / Juegos</td>
                      <td className="p-2.5 font-bold">&lt; US$15</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Anker Power Bank USB-C</td>
                      <td className="p-2.5 font-semibold text-rose-800">Amigo Secreto, Oficina, Teens</td>
                      <td className="p-2.5">Tecnología Útil</td>
                      <td className="p-2.5 font-bold">&lt; US$25</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Stanley Quencher / Owala</td>
                      <td className="p-2.5 font-semibold text-rose-800">Mujeres, Hombres, Gym, Auto</td>
                      <td className="p-2.5">Hogar / Tendencia</td>
                      <td className="p-2.5 font-bold">~US$30–$45</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Echo Dot (5.ª Gen) Alexa</td>
                      <td className="p-2.5 font-semibold text-indigo-800">Padres, Jóvenes, Abuelos</td>
                      <td className="p-2.5">Smart Home</td>
                      <td className="p-2.5 font-bold">~US$25–$49</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">MAGNA-TILES / LEGO</td>
                      <td className="p-2.5 font-semibold text-amber-800">Niños (3–12) y Coleccionistas</td>
                      <td className="p-2.5">Juguetes STEM</td>
                      <td className="p-2.5 font-bold">~US$28–$85</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Instax Mini 12 / Kindle</td>
                      <td className="p-2.5 font-semibold text-purple-800">Adolescentes, Pareja, Lectores</td>
                      <td className="p-2.5">Foto / Lectura</td>
                      <td className="p-2.5 font-bold">~US$75–$149</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[11px] text-[var(--muted)]">
                Nota: todos los productos cuentan con{" "}
                <strong>Envío Rápido Amazon Prime</strong> y opción de{" "}
                <strong>Gift Receipt (recibo de regalo sin precio)</strong>.
              </p>
            </div>
          </div>
        </section>

        {/* 9. Comparador interactivo Antes ↔ Después (Detalle Amigo Secreto < US$25 vs Regalo Principal Estrella) */}
        <section className="wrap py-24">
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Comparador Visual por Nivel de Presupuesto
              </span>
              <SplitHeading
                text="Desliza para comparar regalos de"
                accent={{
                  text: "menos de US$25 (Amigo Secreto) vs regalos familiares de US$50 a US$150",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
            </div>
            <p className="text-lg text-[var(--muted)]" data-reveal>
              Arrastra el control para ver qué tipo de regalos destacan cuando
              buscas un{" "}
              <strong className="text-fxink">
                detalle inteligente por menos de US$25
              </strong>{" "}
              frente a cuando eliges el{" "}
              <strong className="text-fxink">
                regalo principal debajo del árbol
              </strong>{" "}
              para tus hijos, pareja o padres.
            </p>
          </div>
          <div data-reveal>
            <BudgetGiftSlider />
          </div>
        </section>

        {/* 10. MomentsCarousel 4:5 */}
        <section className="overflow-hidden bg-fxsky py-24">
          <div className="wrap">
            <div className="mb-10 max-w-2xl">
              <span className="eyebrow" data-reveal>
                Colecciones Especiales de Navidad
              </span>
              <SplitHeading
                text="Explora nuestras selecciones"
                accent={{
                  text: "por edad, intereses y tope de precio",
                  className: "text-fxbluedeep",
                }}
                className="section-title mt-3"
              />
            </div>
            <MomentsCarousel items={moments} />
          </div>
        </section>

        {/* 11. Recomendador Interactivo por Presupuesto, Edad e Intereses */}
        <section id="buscador-regalos" className="wrap py-24">
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Buscador Interactivo de Regalos en Amazon EE. UU.
              </span>
              <SplitHeading
                text="Descubre qué regalar hoy"
                accent={{
                  text: "y para quién es ideal cada recomendación",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
            </div>
            <ul className="grid gap-2 text-[var(--muted)] text-sm" data-reveal>
              {[
                "Filtra entre Menos de US$25, Juguetes por Edad, Tecnología y Hogar",
                "Explicación clara de para quién es una buena opción cada producto",
                "Enlaces oficiales a Amazon.com (EE. UU.) y Amazon.es (España)",
                "Asesor de Regalos IA en vivo (modelo mini rápido) para dudas específicas",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-fxlime/25 text-sm text-[#14532d]">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <ChristmasGiftFinder options={finderOptions} />
          </div>

          {/* Vitrina Amazon Showcase en la Home */}
          <div className="mt-12" data-reveal>
            <AmazonAffiliateBox
              variant="showcase"
              sectionTitle={homeAmazon.sectionTitle}
              sectionSubtitle={homeAmazon.sectionSubtitle}
              products={homeAmazon.products}
              source="home"
            />
          </div>
        </section>

        {/* 12. Bento Grid de los 12 Silos + Las 6 Guías Más Consultadas */}
        <section className="bg-gradient-to-b from-white to-fxsky py-24">
          <div className="wrap">
            <div className="mb-10 max-w-2xl">
              <span className="eyebrow" data-reveal>
                Arquitectura de 12 Silos Temáticos · 1,212 Guías
              </span>
              <SplitHeading
                text="Explora nuestras 1,212 guías de Navidad"
                accent={{
                  text: "1,000 selecciones Amazon + 200 guías SEO sin canibalización",
                  className: "text-fxbluedeep",
                }}
                className="section-title mt-3"
              />
            </div>
            <div className="grid auto-rows-[minmax(190px,auto)] gap-5 md:grid-cols-2 lg:grid-cols-4">
              {cats.map((c, i) => {
                const count = getArticlesIn(c.slug).length;
                const big = i === 0;
                const wide = i === 1 || i === 2;
                const isTrans = i < 8;
                return (
                  <Link
                    key={c.slug}
                    href={`/${c.slug}/`}
                    className={`card spot group flex flex-col p-6 sm:p-7 ${
                      big
                        ? "spot-dark border-transparent bg-gradient-to-br from-[#0b1c12] via-[#14532d] to-[#991b1b] text-white md:col-span-2 lg:row-span-2"
                        : ""
                    } ${wide ? "lg:col-span-2" : ""}`}
                    data-reveal
                    data-reveal-delay={String(i % 4)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`grid h-12 w-12 place-items-center rounded-2xl text-2xl ${
                          big ? "bg-white/15" : "bg-fxsky"
                        }`}
                        aria-hidden
                      >
                        {c.icon || "🎁"}
                      </span>
                      <div className="flex items-center gap-2">
                        {isTrans && (
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                              big
                                ? "bg-amber-400 text-slate-950"
                                : "bg-amber-100 text-amber-900"
                            }`}
                          >
                            🎁 Selección Amazon
                          </span>
                        )}
                        <span
                          className={`text-xs font-bold uppercase tracking-wider ${
                            big ? "text-fxlime" : "text-fxbluedeep"
                          }`}
                        >
                          {count} guías
                        </span>
                      </div>
                    </div>
                    <h3
                      className={`mt-5 font-display font-extrabold ${
                        big ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"
                      }`}
                    >
                      {c.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm ${
                        big ? "text-white/80" : "text-[var(--muted)]"
                      }`}
                    >
                      {c.description}
                    </p>
                    {big && (
                      <ul className="mt-6 space-y-2 text-sm text-white/85">
                        {getArticlesIn(c.slug)
                          .slice(0, 6)
                          .map((a) => (
                            <li key={a.path}>→ {a.title}</li>
                          ))}
                      </ul>
                    )}
                    <span
                      className={`mt-auto pt-5 text-sm font-semibold ${
                        big ? "text-fxlime" : "text-fxbluedeep"
                      }`}
                    >
                      Explorar categoría completa →
                    </span>
                  </Link>
                );
              })}
            </div>

            {popular.length > 0 && (
              <div className="mt-16">
                <h3
                  className="font-display text-2xl font-extrabold sm:text-3xl"
                  data-reveal
                >
                  Las 6 selecciones de regalos más consultadas esta semana
                </h3>
                <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {popular.slice(0, 6).map((a) => (
                    <div key={a.path} data-reveal>
                      <ArticleCard a={a} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 13. Criterio Editorial E-E-A-T de CARLOS LINGAN BORJA */}
        <section className="wrap py-24">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Curaduría Honesta & Transparencia
              </span>
              <SplitHeading
                text="Recomendaciones pensadas por edad, gustos y bolsillo,"
                accent={{
                  text: "para compradores en Amazon Estados Unidos",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
              <p className="mt-5 text-lg text-[var(--muted)]" data-reveal>
                Dirigido por <strong className="text-fxink">{LEGAL_OWNER}</strong>{" "}
                ({LEGAL_LOCATION} ·{" "}
                <a
                  href={`mailto:${LEGAL_EMAIL}`}
                  className="text-fxblue underline"
                >
                  {LEGAL_EMAIL}
                </a>
                ), en Guia-Navidad.com seleccionamos juguetes, gadgets
                tecnológicos, artículos para el hogar e ideas para el amigo
                secreto explicando siempre{" "}
                <strong className="text-fxink">
                  para quién es una buena opción
                </strong>{" "}
                y facilitando el enlace directo para consultar su precio actual
                en Amazon.
              </p>
              <div className="mt-7 flex flex-wrap gap-3" data-reveal>
                <Link
                  href="/politica-editorial/"
                  className="btn btn-ghost"
                  data-magnetic
                >
                  Nuestra metodología de selección
                </Link>
                <Link
                  href="/sobre-nosotros/"
                  className="btn btn-ghost"
                  data-magnetic
                >
                  Sobre Carlos Lingan Borja
                </Link>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card spot p-6" data-reveal>
                <span className="inline-flex rounded-full bg-fxlime/25 px-3 py-1 text-xs font-bold text-[#14532d]">
                  ✓ Lo que evaluamos en cada regalo
                </span>
                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                  <li>• Explicación clara de para quién es una buena opción</li>
                  <li>• Adecuación por tramo de edad (bebés, niños, teens, adultos)</li>
                  <li>• Clasificación real por presupuesto (&lt;US$15, &lt;US$25, &lt;US$50)</li>
                  <li>• Valoraciones verificadas y envío Amazon Prime</li>
                </ul>
              </div>
              <div
                className="card spot p-6"
                data-reveal
                data-reveal-delay="1"
              >
                <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                  🎁 Transparencia Amazon Associates
                </span>
                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                  <li>• Enlaces directos a Amazon.com ({AMAZON_TAG_US})</li>
                  <li>• Soporte dual para Amazon.es ({AMAZON_TAG_ES})</li>
                  <li>• Guía de Gift Receipt y devoluciones hasta el 31 de enero</li>
                  <li>• Nota legal: {GIFT_DISCLAIMER}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 14. FAQ */}
        <section className="wrap pb-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Preguntas frecuentes
              </span>
              <SplitHeading
                text="Todo lo que debes saber para acertar con tus regalos de Navidad en Amazon"
                className="section-title mt-3"
              />
              <p className="mt-4 text-[var(--muted)]" data-reveal>
                ¿Buscas ideas por menos de US$25, un regalo para el Amigo
                Secreto o un juguete para una edad específica? Nuestro Asesor de
                Regalos IA te ayuda al instante.
              </p>
              <div className="mt-6 flex flex-wrap gap-3" data-reveal>
                <OpenChatButton
                  label="Preguntar al Asesor IA"
                  className="btn btn-buy"
                />
                <Link
                  href="/regalos-por-presupuesto/"
                  className="btn btn-ghost"
                >
                  Ver regalos por presupuesto
                </Link>
              </div>
            </div>
            <div className="space-y-3">
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="card card-static group p-5 open:shadow-lg"
                  data-reveal
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                    {f.q}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-fxsky text-fxbluedeep transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[var(--muted)]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 15. CTA Aurora Final */}
        <section className="wrap pb-6">
          <div className="relative isolate overflow-hidden rounded-[36px] bg-gradient-to-br from-[#0b1c12] via-[#14532d] to-[#991b1b] px-6 py-14 text-white sm:px-14 sm:py-20">
            <Image
              src={heroImg}
              alt=""
              fill
              sizes="1200px"
              className="-z-[2] object-cover opacity-20 mix-blend-luminosity"
            />
            <div className="hero-grid opacity-60" />
            <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-drinklight/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 left-10 h-80 w-80 rounded-full bg-fxlime/25 blur-3xl" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.35fr_1fr]">
              <div className="text-center lg:text-left">
                <SplitHeading
                  text="Encuentra hoy el regalo de Navidad perfecto"
                  accent={{
                    text: "por edad, intereses y presupuesto en Amazon EE. UU.",
                    className: "text-fxlime",
                  }}
                  className="text-4xl font-extrabold sm:text-5xl"
                />
                <p className="mt-4 text-lg text-white/85">
                  Explora nuestras selecciones con precios actualizados,
                  explicación de para quién es ideal cada regalo y envío rápido
                  en Amazon Estados Unidos (<code>{AMAZON_TAG_US}</code>) y
                  Amazon España (<code>{AMAZON_TAG_ES}</code>).
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                  <Link
                    href="/regalos-por-presupuesto/regalos-de-navidad-por-menos-de-25-dolares-amazon/"
                    className="btn btn-lime shine text-base"
                    data-magnetic
                  >
                    💵 Regalos por Menos de US$25
                  </Link>
                  <OpenChatButton
                    label="Pedir ideas al Asesor IA"
                    className="btn btn-glass text-base"
                    magnetic
                  />
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-[340px]">
                <div className="absolute inset-[12%] rounded-full bg-white/20 blur-3xl" />
                <div className="float-y relative aspect-[4/3] overflow-hidden rounded-3xl border-2 border-white/25 shadow-2xl">
                  <Image
                    src={heroImg}
                    alt="Regalos de Navidad recomendados en Amazon Estados Unidos"
                    fill
                    sizes="340px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ClientEffects stickySource="home-sticky" />
    </>
  );
}
