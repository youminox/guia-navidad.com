import fs from "node:fs";
import path from "node:path";
import categories from "@/data/categories.json";
import keywordMap from "@/data/keyword_map.json";

export const SITE_URL = "https://guia-navidad.com";
export const SITE_NAME = "Guía de Navidad";
export const LEGAL_OWNER = "CARLOS LINGAN BORJA";
export const LEGAL_LOCATION = "Lima, Perú";
export const LEGAL_EMAIL = "info@charlielingan.com";
export const LEGAL_LINE =
  "Titular del sitio web: CARLOS LINGAN BORJA, domiciliado en Lima, Perú · Correo electrónico: info@charlielingan.com";
export const GIFT_DISCLAIMER =
  "las marcas comerciales mencionadas (Amazon, Kindle, Echo, Alexa, LEGO, MAGNA-TILES, Fujifilm, Instax, Apple, AirTag, Anker, Stanley, Owala, Keurig, Ninja, JBL, Sony, Burt's Bees, Catan, entre otras) pertenecen a sus respectivos propietarios; este portal realiza recomendaciones independientes de regalos según edad, intereses y presupuesto y participa en el Programa de Afiliados de Amazon";
export const PUBLISHED = "2026-11-23";
export const VERIFIED_LABEL = "23/11/2026";
export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/guianavidad-chat";

export type Block =
  | { type: "p" | "h2" | "h3"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  | {
      type: "callout";
      variant: "etiqueta" | "fabricante" | "aviso" | "tip";
      title?: string;
      text: string;
    }
  | { type: "steps"; items: { name: string; text: string }[] }
  | { type: "cta"; text: string };

export type Article = {
  slug: string;
  pillar: string;
  path: string;
  isPillar: boolean;
  isTransactional?: boolean;
  primaryKeyword: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  quickAnswer: string;
  readingMinutes: number;
  image: { prompt: string; alt: string };
  blocks: Block[];
  faqs: { q: string; a: string }[];
  sources?: { label: string; url: string }[];
  related: string[];
  datePublished: string;
  dateModified: string;
  imageUrl: string | null;
};

export type Category = (typeof categories)[number];

const DIR = path.join(process.cwd(), "src/content/articles");
const PUBLIC = path.join(process.cwd(), "public");
let cache: Article[] | null = null;

function isValidArticle(a: Partial<Article>): a is Article {
  return Boolean(
    a && a.slug && a.pillar && a.path && a.title && Array.isArray(a.blocks)
  );
}

const PILLAR_SCENE_POOLS: Record<string, string[]> = {
  "regalos-por-presupuesto": [
    "cat-regalos-por-presupuesto",
    "scene-presupuesto-2",
    "scene-presupuesto-3",
    "scene-presupuesto-4",
    "home-menos-de-25",
    "home-stocking-stuffers",
  ],
  "amigo-secreto-e-intercambios": [
    "cat-amigo-secreto-e-intercambios",
    "scene-amigo-2",
    "scene-amigo-3",
    "scene-amigo-4",
    "home-amigo-secreto",
    "home-menos-de-25",
  ],
  "juguetes-y-regalos-por-edad": [
    "cat-juguetes-y-regalos-por-edad",
    "scene-juguetes-2",
    "scene-juguetes-3",
    "scene-juguetes-4",
    "home-juguetes-edad",
    "home-hero-navidad",
  ],
  "regalos-de-tecnologia-y-gadgets": [
    "cat-regalos-de-tecnologia-y-gadgets",
    "scene-tecnologia-2",
    "scene-tecnologia-3",
    "scene-tecnologia-4",
    "home-tecnologia-gadgets",
  ],
  "regalos-para-el-hogar-y-cocina": [
    "cat-regalos-para-el-hogar-y-cocina",
    "scene-hogar-2",
    "scene-hogar-3",
    "scene-hogar-4",
    "home-hogar-cocina",
  ],
  "regalos-por-persona-e-intereses": [
    "cat-regalos-por-persona-e-intereses",
    "scene-persona-2",
    "scene-persona-3",
    "scene-persona-4",
    "home-para-quien-regalar",
    "og-default",
  ],
  "resenas-de-regalos-amazon": [
    "cat-resenas-de-regalos-amazon",
    "scene-resenas-2",
    "scene-resenas-3",
    "scene-resenas-4",
    "home-tecnologia-gadgets",
    "home-hogar-cocina",
  ],
  "comparativas-de-regalos": [
    "cat-comparativas-de-regalos",
    "scene-comparativas-2",
    "scene-comparativas-3",
    "scene-comparativas-4",
    "home-menos-de-25",
    "home-tecnologia-gadgets",
  ],
  "como-elegir-el-regalo-perfecto": [
    "cat-como-elegir-el-regalo-perfecto",
    "scene-elegir-2",
    "scene-elegir-3",
    "scene-elegir-4",
    "home-para-quien-regalar",
  ],
  "organizacion-y-presupuesto-navideno": [
    "cat-organizacion-y-presupuesto-navideno",
    "scene-organizacion-2",
    "scene-organizacion-3",
    "scene-organizacion-4",
    "home-amigo-secreto",
  ],
  "compras-y-envios-amazon-navidad": [
    "cat-compras-y-envios-amazon-navidad",
    "scene-amazon-2",
    "scene-amazon-3",
    "scene-amazon-4",
    "home-hero-navidad",
  ],
  "tradiciones-y-cenas-de-navidad": [
    "cat-tradiciones-y-cenas-de-navidad",
    "scene-tradiciones-2",
    "scene-tradiciones-3",
    "scene-tradiciones-4",
    "home-stocking-stuffers",
    "og-default",
  ],
};

function resolveArticleImage(a: Article, pillarCountMap: Map<string, number>): string {
  const imgArt = path.join(PUBLIC, "img/articulos", `${a.slug}.webp`);
  if (fs.existsSync(imgArt)) {
    return `/img/articulos/${a.slug}.webp`;
  }
  if (a.isPillar) {
    const imgCat = path.join(PUBLIC, "img/ambiente", `cat-${a.pillar}.webp`);
    if (fs.existsSync(imgCat)) return `/img/ambiente/cat-${a.pillar}.webp`;
  }
  const idx = pillarCountMap.get(a.pillar) || 0;
  pillarCountMap.set(a.pillar, idx + 1);
  const pool = PILLAR_SCENE_POOLS[a.pillar] || ["home-hero-navidad"];
  const candidate = pool[idx % pool.length];
  const candidatePath = path.join(PUBLIC, "img/ambiente", `${candidate}.webp`);
  if (fs.existsSync(candidatePath)) {
    return `/img/ambiente/${candidate}.webp`;
  }
  const imgAmb = path.join(PUBLIC, "img/ambiente", `cat-${a.pillar}.webp`);
  return fs.existsSync(imgAmb)
    ? `/img/ambiente/cat-${a.pillar}.webp`
    : `/img/ambiente/home-hero-navidad.webp`;
}

export function getAllContent(): Article[] {
  if (cache) return cache;
  const order = keywordMap.map((k: { path: string }) => k.path);
  const files = fs.existsSync(DIR)
    ? fs.readdirSync(DIR).filter((f) => f.endsWith(".json"))
    : [];
  const list: Article[] = [];
  const seen = new Set<string>();
  const pillarCountMap = new Map<string, number>();
  for (const f of files) {
    try {
      const a = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
      if (!isValidArticle(a) || seen.has(a.path)) continue;
      seen.add(a.path);
      const imageUrl = resolveArticleImage(a, pillarCountMap);
      list.push({
        ...a,
        isPillar: Boolean(a.isPillar),
        isTransactional: Boolean(a.isTransactional),
        image:
          a.image && a.image.alt
            ? a.image
            : { prompt: "", alt: a.title },
        faqs: Array.isArray(a.faqs) ? a.faqs : [],
        related: Array.isArray(a.related) ? a.related : [],
        quickAnswer: a.quickAnswer || a.excerpt || "",
        excerpt: a.excerpt || a.metaDescription || "",
        seoTitle: a.seoTitle || a.title,
        metaDescription: a.metaDescription || a.excerpt || "",
        datePublished: a.datePublished || PUBLISHED,
        dateModified: a.dateModified || PUBLISHED,
        imageUrl,
      });
    } catch {
      // ignore invalid json during generation
    }
  }
  list.sort((x, y) => {
    const ix = order.indexOf(x.path);
    const iy = order.indexOf(y.path);
    if (ix === -1 && iy === -1) return x.path.localeCompare(y.path);
    if (ix === -1) return 1;
    if (iy === -1) return -1;
    return ix - iy;
  });
  cache = list;
  return list;
}

export const getCategories = (): Category[] => categories;
export const getCategory = (slug: string) =>
  categories.find((c) => c.slug === slug);
export const getPillar = (slug: string) =>
  getAllContent().find((a) => a.isPillar && a.pillar === slug);
export const getArticle = (pillar: string, slug: string) =>
  getAllContent().find(
    (a) => !a.isPillar && a.pillar === pillar && a.slug === slug
  );
export const getArticlesIn = (pillar: string) =>
  getAllContent().filter((a) => !a.isPillar && a.pillar === pillar);
export const getByPath = (p: string) =>
  getAllContent().find((a) => a.path === p);

export function safeHref(p: string): string {
  if (getByPath(p)) return p;
  const pillar = p.split("/").filter(Boolean)[0];
  if (pillar && getCategory(pillar)) return `/${pillar}/`;
  return "/";
}

export function ambient(
  name: string,
  fallback = "/img/ambiente/home-hero-navidad.webp"
): string {
  const rel = `/img/ambiente/${name}.webp`;
  return fs.existsSync(path.join(PUBLIC, rel)) ? rel : fallback;
}

export const hasAmbient = (name: string) =>
  fs.existsSync(path.join(PUBLIC, `/img/ambiente/${name}.webp`));

export const OG_DEFAULT = () =>
  ambient("og-default", "/img/ambiente/home-hero-navidad.webp");

export function absolute(url: string) {
  return url.startsWith("http") ? url : `${SITE_URL}${url}`;
}

export function trimTitle(t: string) {
  return t.replace(/\s*\|\s*Guía de Navidad\s*$/i, "");
}

export const organizationLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon.svg`,
  founder: { "@id": `${SITE_URL}/#carlos` },
  email: LEGAL_EMAIL,
  description:
    "Guía en español para encontrar regalos de Navidad en Amazon Estados Unidos según la edad, los intereses y el presupuesto de cada persona: ideas de juguetes, tecnología, artículos para el hogar, regalos por menos de US$25 y opciones para el amigo secreto.",
};

export const personLd = {
  "@type": "Person",
  "@id": `${SITE_URL}/#carlos`,
  name: LEGAL_OWNER,
  email: LEGAL_EMAIL,
  jobTitle: "Fundador & Editor Jefe de Guia-Navidad.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lima",
    addressCountry: "PE",
  },
  url: `${SITE_URL}/sobre-nosotros/`,
};
