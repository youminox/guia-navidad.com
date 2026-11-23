import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-sync-key",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY") || "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY =
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const SITE = "https://guia-navidad.com";
const ALLOWED_MODELS = ["gpt-4o-mini", "gpt-4o"];
const AMAZON_TAG_US = "guia-navidad-20";
const AMAZON_TAG_ES = "guia-navidad-21";

export interface ArticleRow {
  slug: string;
  title: string;
  category: string;
  category_name: string;
  excerpt: string | null;
  featured_image: string | null;
  read_time: string | null;
  search_text: string | null;
}

export interface ArticleCard {
  slug: string;
  title: string;
  category: string;
  categoryName: string;
  url: string;
  image: string;
  readTime: string;
  excerpt: string;
}

export interface AmazonProductCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  rating: string;
  reviewsCount: string;
  urlUS: string;
  urlES: string;
}

const AMAZON_PRODUCTS: Record<string, AmazonProductCard> = {
  "echo-dot-5ta-gen": {
    id: "echo-dot-5ta-gen",
    badge: "🎁 #1 Regalo Tecnológico < US$50 · Para Toda la Familia",
    title: "Amazon Echo Dot (5.ª Generación) — Altavoz Inteligente con Alexa, Sonido Mejorado y Sensor de Temperatura",
    subtitle:
      "Ideal para jóvenes, padres, abuelos o Amigo Secreto premium (~US$25–$49): controla luces, reproduce música, pone alarmas y responde en español.",
    rating: "4.8",
    reviewsCount: "145.000+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Amazon Echo Dot 5th Gen Smart Speaker with Alexa")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Amazon Echo Dot 5a generacion altavoz inteligente Alexa")}&tag=${AMAZON_TAG_ES}`,
  },
  "stanley-quencher-40oz": {
    id: "stanley-quencher-40oz",
    badge: "🤫 #1 Regalo Amigo Secreto & Tendencia · ~US$35–$45",
    title: "Stanley Quencher H2.0 FlowState / Owala FreeSip — Vaso Térmico de Acero Inoxidable con Asa y Pajita",
    subtitle:
      "El regalo viral favorito para mujeres, hombres, oficina, gimnasio y jóvenes: mantiene el agua helada por 48 horas y cabe en el portavasos del auto.",
    rating: "4.8",
    reviewsCount: "98.000+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Stanley Quencher H2.0 FlowState Stainless Steel Vacuum Insulated Tumbler")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Stanley Quencher H2.0 vaso termico acero inoxidable")}&tag=${AMAZON_TAG_ES}`,
  },
  "anker-maggo-powerbank": {
    id: "anker-maggo-powerbank",
    badge: "💵 Mejor Regalo Útil por Menos de US$25 · Unisex",
    title: "Anker Power Bank Portátil / Cargador Rápido USB-C y MagSafe de Bolsillo (10.000 mAh)",
    subtitle:
      "Perfecto para Amigo Secreto (< US$25), viajeros, adolescentes y compañeros de oficina: carga cualquier iPhone o Android a máxima velocidad.",
    rating: "4.8",
    reviewsCount: "72.400+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Anker Portable Charger Power Bank USB C 10000mAh")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Anker Power Bank Bateria Externa 10000mAh USB C")}&tag=${AMAZON_TAG_ES}`,
  },
  "lego-icons-ramo-flores": {
    id: "lego-icons-ramo-flores",
    badge: "🧸 #1 Juguete & Colección Creativa · Niños, Teens y Adultos",
    title: "LEGO Botanicals Ramo de Flores / LEGO Classic Caja de Ladrillos Creativos Grande",
    subtitle:
      "Para niños desde 5 años (LEGO Classic) o adolescentes, parejas y madres (LEGO Botanicals): horas de construcción creativa y decoración duradera.",
    rating: "4.9",
    reviewsCount: "64.200+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("LEGO Icons Flower Bouquet and LEGO Classic Large Creative Brick Box")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("LEGO Icons Ramo de Flores y LEGO Classic Caja Ladrillos")}&tag=${AMAZON_TAG_ES}`,
  },
  "magna-tiles-set-100": {
    id: "magna-tiles-set-100",
    badge: "👶 #1 Juguete STEM Educativo (3 a 9 Años) · Superventas Amazon",
    title: "MAGNA-TILES / PicassoTiles Set de 100 Bloques Magnéticos de Construcción 3D Translúcidos",
    subtitle:
      "La mejor opción para niños y niñas de 3 a 9 años: desarrolla visión espacial STEM sin pantallas y entretiene durante años con imanes seguros.",
    rating: "4.9",
    reviewsCount: "88.500+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("MAGNA-TILES Classic 100-Piece Magnetic Construction Set")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("MAGNA-TILES Bloques Magneticos Construccion Ninos 100 Piezas")}&tag=${AMAZON_TAG_ES}`,
  },
  "instax-mini-12-kit": {
    id: "instax-mini-12-kit",
    badge: "📸 #1 Regalo para Niños (8–12) y Adolescentes (13–17)",
    title: "Fujifilm Instax Mini 12 — Cámara Instantánea con Espejo Selfie y Pack de Películas Instantáneas",
    subtitle:
      "El regalo estrella para niñas, niños y adolescentes creativos (~US$75–$89): imprime fotos físicas al instante en la cena de Navidad y reuniones con amigos.",
    rating: "4.8",
    reviewsCount: "53.900+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Fujifilm Instax Mini 12 Instant Camera Holiday Bundle")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Fujifilm Instax Mini 12 Camara Instantanea Pack")}&tag=${AMAZON_TAG_ES}`,
  },
  "kindle-paperwhite-16gb": {
    id: "kindle-paperwhite-16gb",
    badge: "📚 Mejor Regalo Premium para Lectores, Padres y Parejas",
    title: "Amazon Kindle Paperwhite (16 GB) / Kindle Básico — Pantalla Antirreflejos de 300 ppp y Batería de 10 Semanas",
    subtitle:
      "Ideal para amantes de la lectura, padres, abuelos y viajeros (~US$99–$149): luz cálida ajustable para leer de noche sin cansar la vista y resistente al agua.",
    rating: "4.8",
    reviewsCount: "112.000+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Amazon Kindle Paperwhite 16GB Glare-Free Display")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Amazon Kindle Paperwhite 16GB Lector Libros Electronicos")}&tag=${AMAZON_TAG_ES}`,
  },
  "keurig-ninja-hogar": {
    id: "keurig-ninja-hogar",
    badge: "🏠 #1 Regalo para el Hogar y Cocina · Café & Recetas",
    title: "Cafetera Compacta Keurig K-Express / Freidora de Aire Ninja Air Fryer Pro 4-en-1",
    subtitle:
      "Una opción infalible para mamá, papá, parejas recién mudadas y amantes del hogar (~US$59–$119): prepara café gourmet o cenas crujientes en minutos.",
    rating: "4.8",
    reviewsCount: "91.300+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Keurig K-Express Single Serve Coffee Maker and Ninja Air Fryer")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Cafetera Monodosis Compacta y Ninja Freidora de Aire")}&tag=${AMAZON_TAG_ES}`,
  },
  "masajeador-manta-confort": {
    id: "masajeador-manta-confort",
    badge: "💆‍♂️ Mejor Regalo Relax para Mamá, Papá y Abuelos (< US$45)",
    title: "Masajeador Cervical Shiatsu con Calor Infrarrojo / Manta Térmica Eléctrica de Franela Sherpa",
    subtitle:
      "Ideal para adultos, padres, abuelos y personas que trabajan frente al computador (~US$35–$49): alivia contracturas de cuello y espalda en 15 minutos.",
    rating: "4.7",
    reviewsCount: "84.600+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Shiatsu Neck and Back Massager with Soothing Heat Electric Heated Throw Blanket")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Masajeador Cervical Shiatsu con Calor y Manta Electrica Sherpa")}&tag=${AMAZON_TAG_ES}`,
  },
  "burts-bees-stocking-kit": {
    id: "burts-bees-stocking-kit",
    badge: "🧦 Mejor Detalle por Menos de US$15 · Stocking Stuffer & Oficina",
    title: "Set de Regalo Navideño Burt's Bees Classics (5 Piezas) / Juego de Cartas Familiar UNO & Taco Cat Goat Cheese Pizza",
    subtitle:
      "Excelente opción por menos de US$15 para calcetines navideños (Stocking Stuffers), profesores, amigos y compañeros de trabajo.",
    rating: "4.9",
    reviewsCount: "118.000+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Burts Bees Holiday Gift Set and Taco Cat Goat Cheese Pizza Card Game")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Burts Bees Set de Regalo Navidad y Juegos de Cartas Familiares")}&tag=${AMAZON_TAG_ES}`,
  },
};

function calculateCostUsd(
  model: string,
  promptTokens: number,
  completionTokens: number
): number {
  if (model.includes("mini")) {
    return Number(
      (promptTokens * 0.00000015 + completionTokens * 0.0000006).toFixed(6)
    );
  }
  return Number(
    (promptTokens * 0.0000025 + completionTokens * 0.00001).toFixed(6)
  );
}

const norm = (s: string) =>
  (s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const STOPWORDS = new Set([
  "como",
  "cual",
  "cuales",
  "que",
  "quien",
  "donde",
  "cuando",
  "por",
  "para",
  "con",
  "sin",
  "una",
  "uno",
  "los",
  "las",
  "del",
  "al",
  "hola",
  "quiero",
  "puedo",
  "recomienda",
  "mejor",
  "mejores",
  "sobre",
  "mas",
  "muy",
  "tiene",
  "tengo",
  "regalo",
  "regalos",
  "navidad",
  "ideas",
]);

function extractTokens(text: string): string[] {
  return norm(text)
    .split(" ")
    .filter((w) => w.length >= 2 && !STOPWORDS.has(w));
}

let catalogCache: {
  at: number;
  rows: ArticleRow[];
  bySlug: Map<string, ArticleRow>;
} | null = null;

async function loadCatalog(): Promise<{
  rows: ArticleRow[];
  bySlug: Map<string, ArticleRow>;
}> {
  if (
    catalogCache &&
    Date.now() - catalogCache.at < 10 * 60 * 1000 &&
    catalogCache.rows.length > 0
  ) {
    return catalogCache;
  }
  const [batch1, batch2] = await Promise.all([
    supabase
      .from("guianavidad_articles")
      .select(
        "slug, title, category, category_name, excerpt, featured_image, read_time, search_text"
      )
      .eq("active", true)
      .range(0, 999),
    supabase
      .from("guianavidad_articles")
      .select(
        "slug, title, category, category_name, excerpt, featured_image, read_time, search_text"
      )
      .eq("active", true)
      .range(1000, 1999),
  ]);

  const rows: ArticleRow[] = [];
  const bySlug = new Map<string, ArticleRow>();
  for (const data of [batch1.data, batch2.data]) {
    if (Array.isArray(data)) {
      for (const r of data as ArticleRow[]) {
        if (!bySlug.has(r.slug)) {
          bySlug.set(r.slug, r);
          rows.push(r);
        }
      }
    }
  }
  catalogCache = { at: Date.now(), rows, bySlug };
  return catalogCache;
}

function toArticleCard(r: ArticleRow): ArticleCard {
  const img = r.featured_image || "/img/ambiente/home-hero-navidad.webp";
  const url =
    r.slug === r.category
      ? `${SITE}/${r.category}/`
      : `${SITE}/${r.category}/${r.slug}/`;
  return {
    slug: r.slug,
    title: r.title,
    category: r.category,
    categoryName: r.category_name,
    url,
    image: img.startsWith("http") ? img : `${SITE}${img}`,
    readTime: r.read_time || "7 min",
    excerpt: (r.excerpt || "").slice(0, 145),
  };
}

function searchArticles(
  rows: ArticleRow[],
  userMessage: string,
  historyText: string,
  limit = 14
): ArticleRow[] {
  const primaryTokens = extractTokens(userMessage);
  const contextTokens = extractTokens(historyText).filter(
    (t) => !primaryTokens.includes(t)
  );
  const fullPhrase = norm(userMessage);

  const starterSlugs = [
    "regalos-de-navidad-por-menos-de-25-dolares-amazon",
    "ideas-de-regalos-para-el-amigo-secreto-por-menos-de-25-dolares",
    "mejores-juguetes-de-navidad-por-edad-amazon-estados-unidos",
    "mejores-regalos-de-tecnologia-y-gadgets-navidad-amazon",
    "mejores-regalos-para-el-hogar-y-cocina-navidad-amazon",
    "regalos-de-navidad-por-menos-de-15-dolares-stocking-stuffers",
  ];

  if (primaryTokens.length === 0 && contextTokens.length === 0) {
    const picked: ArticleRow[] = [];
    for (const s of starterSlugs) {
      const f = rows.find((r) => r.slug === s);
      if (f) picked.push(f);
    }
    return picked.length > 0 ? picked : rows.slice(0, 8);
  }

  const scored: Array<{ r: ArticleRow; score: number }> = [];
  for (const r of rows) {
    const titleNorm = norm(r.title);
    const catNorm = norm(`${r.category_name} ${r.category}`);
    const bodyNorm =
      r.search_text || `${titleNorm} ${catNorm} ${norm(r.excerpt || "")}`;

    let score = 0;
    if (fullPhrase.length >= 5 && titleNorm.includes(fullPhrase)) score += 45;

    let matchedPrimary = 0;
    for (const tok of primaryTokens) {
      if (titleNorm.includes(tok)) {
        score += 16;
        matchedPrimary++;
      } else if (catNorm.includes(tok)) {
        score += 9;
        matchedPrimary++;
      } else if (bodyNorm.includes(tok)) {
        score += 5;
        matchedPrimary++;
      }
    }
    if (matchedPrimary >= 2) score += matchedPrimary * 8;
    if (starterSlugs.includes(r.slug)) score += 5;

    for (const cTok of contextTokens.slice(-5)) {
      if (titleNorm.includes(cTok)) score += 3;
    }

    if (score > 0) scored.push({ r, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.r);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const json = (b: unknown, status = 200) =>
    new Response(JSON.stringify(b), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  try {
    const body =
      req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const mode = body.mode || (req.method === "GET" ? "config" : "chat");

    // 0. Seed / Sync articles endpoint
    if (mode === "seed_articles") {
      const syncKey = req.headers.get("x-sync-key") || "";
      if (syncKey !== "guianavidad-sync-2026") {
        return json({ error: "No autorizado" }, 401);
      }
      const rows = Array.isArray(body.articles) ? body.articles : [];
      if (rows.length === 0) return json({ error: "Sin artículos" }, 400);
      const { error } = await supabase
        .from("guianavidad_articles")
        .upsert(rows, { onConflict: "slug" });
      if (error) return json({ error: error.message }, 500);
      catalogCache = null;
      return json({ success: true, count: rows.length });
    }

    // 1. Load live config (Default: gpt-4o-mini as requested by user)
    const { data: configRow } = await supabase
      .from("guianavidad_chat_config")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    const config = configRow || {
      is_enabled: true,
      ai_model: "gpt-4o-mini",
      temperature: 0.35,
      max_messages_per_session: 30,
      daily_budget_usd: 5.0,
      welcome_message:
        "¡Hola! 🎄🎁 Soy tu Asesor de Regalos de Navidad IA de Guia-Navidad.com (modelo mini rápido). Dime la edad, los intereses y tu presupuesto en dólares (por ejemplo: menos de US$25 o Amigo Secreto) y te recomendaré el regalo perfecto en Amazon Estados Unidos explicándote para quién es ideal.",
      custom_instructions: "",
    };

    const activeModel = ALLOWED_MODELS.includes(config.ai_model)
      ? config.ai_model
      : "gpt-4o-mini";

    if (mode === "config" || req.method === "GET") {
      return json({
        is_enabled: config.is_enabled,
        welcome_message: config.welcome_message,
        ai_model: activeModel,
        max_messages_per_session: config.max_messages_per_session,
      });
    }

    // 2. Track click on an article or Amazon product
    if (mode === "track_click") {
      const {
        session_id,
        visitor_id,
        article_slug,
        article_title,
        category,
        target_url,
        page_url,
      } = body;
      if (target_url) {
        await supabase.from("guianavidad_chat_clicks").insert({
          session_id: session_id || null,
          visitor_id: String(visitor_id || "anon").slice(0, 80),
          article_slug: article_slug ? String(article_slug).slice(0, 180) : null,
          article_title: article_title
            ? String(article_title).slice(0, 240)
            : null,
          category: category ? String(category).slice(0, 80) : null,
          target_url: String(target_url).slice(0, 500),
          page_url: page_url ? String(page_url).slice(0, 500) : null,
        });

        if (session_id) {
          const { data: sess } = await supabase
            .from("guianavidad_chat_sessions")
            .select("clicks_count, clicked_urls")
            .eq("id", session_id)
            .maybeSingle();
          if (sess) {
            const urls = Array.isArray(sess.clicked_urls)
              ? sess.clicked_urls
              : [];
            if (!urls.includes(target_url)) urls.push(target_url);
            await supabase
              .from("guianavidad_chat_sessions")
              .update({
                clicks_count: (sess.clicks_count || 0) + 1,
                clicked_urls: urls,
              })
              .eq("id", session_id);
          }
        }
      }
      return json({ success: true });
    }

    // 3. Chat Completion
    if (!config.is_enabled) {
      return json({
        reply: `En este momento el Asesor de Regalos de Navidad IA está en mantenimiento breve. Puedes ver nuestras ideas en [Guia-Navidad.com](${SITE}/).`,
        recommended_articles: [],
        recommended_products: [],
        suggested_options: ["Regalos por menos de US$25", "Ideas Amigo Secreto"],
        disabled: true,
      });
    }

    const userMessage = String(body.message || "").trim().slice(0, 1000);
    if (!userMessage) return json({ error: "Mensaje vacío" }, 400);

    const visitorId = String(
      body.visitor_id || "gn-" + crypto.randomUUID().slice(0, 8)
    ).slice(0, 80);
    const region = body.region === "ES" ? "ES" : "US";
    const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";
    const pageUrl = String(body.page_url || SITE + "/").slice(0, 500);
    const userAgent = String(
      body.user_agent || req.headers.get("user-agent") || ""
    ).slice(0, 300);
    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
    let sessionId: string | null = body.session_id || null;

    let existingSession: any = null;
    if (sessionId) {
      const { data: s } = await supabase
        .from("guianavidad_chat_sessions")
        .select("*")
        .eq("id", sessionId)
        .maybeSingle();
      existingSession = s;
    }

    if (!existingSession) {
      const { data: created, error: createErr } = await supabase
        .from("guianavidad_chat_sessions")
        .insert({
          visitor_id: visitorId,
          page_url: pageUrl,
          user_agent: userAgent,
          first_user_message: userMessage.slice(0, 250),
          last_user_message: userMessage.slice(0, 250),
          messages_count: 1,
          model_used: activeModel,
        })
        .select("*")
        .single();

      if (!createErr && created) {
        existingSession = created;
        sessionId = created.id;
      }
    }

    if (sessionId) {
      await supabase.from("guianavidad_chat_messages").insert({
        session_id: sessionId,
        role: "user",
        content: userMessage,
      });
    }

    const catalog = await loadCatalog();
    const recentHistoryText = history
      .slice(-3)
      .map((h: any) => h?.content || "")
      .join(" ");
    const candidateRows = searchArticles(
      catalog.rows,
      userMessage,
      recentHistoryText,
      14
    );

    const candidatesPrompt =
      candidateRows.length > 0
        ? candidateRows
            .map((r) => {
              const u =
                r.slug === r.category
                  ? `${SITE}/${r.category}/`
                  : `${SITE}/${r.category}/${r.slug}/`;
              return `- SLUG: "${r.slug}" | TÍTULO: "${r.title}" | CATEGORÍA: ${r.category_name} | URL: ${u} | RESUMEN: ${(r.excerpt || "").slice(0, 140)}`;
            })
            .join("\n")
        : "No se encontraron artículos exactos con esos términos.";

    const amazonCatalogPrompt = Object.values(AMAZON_PRODUCTS)
      .map(
        (p) =>
          `- PRODUCT_ID: "${p.id}" | ${p.badge} | NOMBRE: "${p.title}" | DETALLE: ${p.subtitle} | URL_${region}: ${region === "ES" ? p.urlES : p.urlUS}`
      )
      .join("\n");

    const systemPrompt = `Eres el Asesor de Regalos de Navidad IA Oficial de Guia-Navidad.com (${SITE}), la guía líder en español con más de 1,200 artículos para encontrar regalos de Navidad en Amazon Estados Unidos según la edad, los intereses y el presupuesto de cada persona (fundado por Carlos Lingan Borja, info@charlielingan.com).

Tu doble misión es:
1. RESPONDER TODAS LAS DUDAS DEL USUARIO con recomendaciones personalizadas según EDAD, INTERESES y PRESUPUESTO:
   - Explica SIEMPRE para quién es una buena opción cada regalo recomendado (tramo de edad, intereses compatibles y rango de precio en dólares US$).
   - Cubre selecciones clave: «regalos por menos de US$25», «ideas para el amigo secreto (Secret Santa / White Elephant)», «juguetes por edad (bebés, niños de 3 a 12 años y adolescentes)», «tecnología y gadgets (Echo Dot 5.ª Gen, Kindle Paperwhite, Instax Mini 12, Anker Power Bank)» y «artículos para el hogar y cocina (Keurig, Ninja Air Fryer, Stanley Quencher, masajeadores Shiatsu y mantas térmicas)».
   - Enlaza en tu respuesta a entre 1 y 3 guías de nuestro listado inferior usando Markdown exacto: [Título](${SITE}/categoria/slug/) e incluye sus slugs en "recommended_slugs".
2. AYUDAR ACTIVAMENTE A QUE COMPREN EL REGALO EN AMAZON (${storeName}):
   - Recomienda siempre 1 o 2 productos exactos de nuestro CATÁLOGO AMAZON OFICIAL de abajo.
   - Incluye en tu texto un enlace Markdown directo al producto en ${storeName} usando su URL_${region} exacta y añade entre 1 y 2 IDs en "recommended_product_ids".

CATÁLOGO AMAZON OFICIAL (${storeName}):
${amazonCatalogPrompt}

ARTÍCULOS ENCONTRADOS EN GUIA-NAVIDAD.COM:
${candidatesPrompt}

Responde ÚNICAMENTE con un objeto JSON válido con estas 4 llaves exactas:
{
  "reply": "Tu respuesta cálida y experta en español explicando para quién es una buena opción cada regalo, con enlaces Markdown a nuestras guías y al producto en ${storeName}",
  "recommended_slugs": ["slug-1", "slug-2"],
  "recommended_product_ids": ["echo-dot-5ta-gen", "anker-maggo-powerbank"],
  "suggested_options": ["Opción 1", "Opción 2", "Opción 3"]
}`;

    const chatMessages: any[] = [{ role: "system", content: systemPrompt }];
    for (const h of history) {
      if (
        h &&
        (h.role === "user" || h.role === "assistant") &&
        typeof h.content === "string"
      ) {
        chatMessages.push({ role: h.role, content: h.content.slice(0, 1200) });
      }
    }
    chatMessages.push({ role: "user", content: userMessage });

    const openaiRes = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: activeModel,
          messages: chatMessages,
          temperature: Number(config.temperature) || 0.35,
          max_tokens: 900,
          response_format: { type: "json_object" },
        }),
      }
    );

    if (!openaiRes.ok) {
      throw new Error("OpenAI status " + openaiRes.status);
    }

    const openaiData = await openaiRes.json();
    const rawContent = openaiData.choices?.[0]?.message?.content || "{}";
    let parsed: any = {};
    try {
      parsed = JSON.parse(rawContent);
    } catch {
      parsed = {
        reply: rawContent,
        recommended_slugs: candidateRows.slice(0, 2).map((r) => r.slug),
        recommended_product_ids: ["echo-dot-5ta-gen"],
        suggested_options: [
          "Regalos por menos de US$25",
          "Ideas para el Amigo Secreto",
          "Juguetes por edad en Amazon",
        ],
      };
    }

    const slugs: string[] = Array.isArray(parsed.recommended_slugs)
      ? parsed.recommended_slugs.slice(0, 3)
      : [];
    const recommendedArticles: ArticleCard[] = slugs
      .map((s) => catalog.bySlug.get(s))
      .filter((r): r is ArticleRow => Boolean(r))
      .map(toArticleCard);

    const productIds: string[] = Array.isArray(parsed.recommended_product_ids)
      ? parsed.recommended_product_ids.slice(0, 2)
      : ["echo-dot-5ta-gen"];
    const recommendedProducts: AmazonProductCard[] = productIds
      .map((id) => AMAZON_PRODUCTS[id])
      .filter((p): p is AmazonProductCard => Boolean(p));

    const suggestedOptions: string[] = Array.isArray(parsed.suggested_options)
      ? parsed.suggested_options
          .slice(0, 3)
          .map((s: unknown) => String(s).slice(0, 72))
      : [];

    const replyText: string =
      parsed.reply ||
      `Te recomiendo explorar nuestra selección de [Regalos de Navidad por menos de US$25 en Amazon](${SITE}/regalos-por-presupuesto/regalos-de-navidad-por-menos-de-25-dolares-amazon/).`;

    const promptTokens = openaiData.usage?.prompt_tokens || 0;
    const completionTokens = openaiData.usage?.completion_tokens || 0;
    const totalTokens =
      openaiData.usage?.total_tokens || promptTokens + completionTokens;
    const costUsd = calculateCostUsd(
      activeModel,
      promptTokens,
      completionTokens
    );

    if (sessionId && existingSession) {
      await supabase.from("guianavidad_chat_messages").insert({
        session_id: sessionId,
        role: "assistant",
        content: replyText,
        recommended_articles: recommendedArticles,
        suggested_options: suggestedOptions,
        model: activeModel,
        prompt_tokens: promptTokens,
        completion_tokens: completionTokens,
        total_tokens: totalTokens,
        cost_usd: costUsd,
      });

      const prevRecs: string[] = Array.isArray(
        existingSession.recommended_articles
      )
        ? existingSession.recommended_articles
        : [];
      for (const ra of recommendedArticles) {
        if (!prevRecs.includes(ra.title)) prevRecs.push(ra.title);
      }
      for (const rp of recommendedProducts) {
        const label = `[Amazon] ${rp.title}`;
        if (!prevRecs.includes(label)) prevRecs.push(label);
      }

      await supabase
        .from("guianavidad_chat_sessions")
        .update({
          last_user_message: userMessage.slice(0, 250),
          messages_count: (existingSession.messages_count || 1) + 2,
          recommended_articles: prevRecs.slice(0, 30),
          prompt_tokens: (existingSession.prompt_tokens || 0) + promptTokens,
          completion_tokens:
            (existingSession.completion_tokens || 0) + completionTokens,
          total_tokens: (existingSession.total_tokens || 0) + totalTokens,
          estimated_cost_usd: Number(
            (Number(existingSession.estimated_cost_usd || 0) + costUsd).toFixed(
              6
            )
          ),
          model_used: activeModel,
          last_message_at: new Date().toISOString(),
        })
        .eq("id", sessionId);
    }

    await supabase.from("token_usage").insert({
      source: "guia-navidad.com",
      content_type: "ai_chat",
      model: activeModel,
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      total_tokens: totalTokens,
      images_generated: 0,
      estimated_cost_usd: costUsd,
      slug: sessionId || visitorId,
    });

    return json({
      session_id: sessionId,
      reply: replyText,
      recommended_articles: recommendedArticles,
      recommended_products: recommendedProducts,
      suggested_options: suggestedOptions,
      model: activeModel,
    });
  } catch (err: any) {
    return json(
      {
        error: err.message || "Error interno",
        reply: `Puedes explorar nuestras más de 1,200 guías de regalos en [Guia-Navidad.com](${SITE}/).`,
        recommended_articles: [],
        recommended_products: [],
        suggested_options: ["Intentar de nuevo"],
      },
      500
    );
  }
});
