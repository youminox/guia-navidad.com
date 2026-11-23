#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generador Maestro de los 1,212 Artículos de Guia-Navidad.com:
- 12 Hubs Pilares de Categoría (isPillar: true)
- 1,000 Artículos Transaccionales en 8 Silos de Productos Amazon (isTransactional: true)
- 200 Artículos SEO Informacionales en 4 Silos de Estrategia, Presupuesto, Amazon EE. UU. y Tradiciones (isTransactional: false)

También genera:
- src/data/keyword_map.json
- public/search-index.json
"""
import json
import pathlib
import re

from topics_catalog import PILLARS, generate_transactional_1000, generate_seo_200

ROOT = pathlib.Path(__file__).resolve().parent.parent
ART_DIR = ROOT / "src/content/articles"
ART_DIR.mkdir(parents=True, exist_ok=True)
DATA_DIR = ROOT / "src/data"
DATA_DIR.mkdir(parents=True, exist_ok=True)
PUB_DIR = ROOT / "public"
PUB_DIR.mkdir(parents=True, exist_ok=True)

PUBLISHED = "2026-11-23"

# Matriz Fotográfica Anti-Similitud (8 ángulos × 6 iluminaciones × 8 escenarios = 384 variaciones visuales)
CAMERA_STYLES = [
    "Macro close-up shot with shallow depth of field (85mm f/2.8 lens)",
    "Three-quarter editorial angle from slightly above in a cozy holiday room (50mm lens)",
    "Overhead flat-lay composition showcasing gifts, ribbons and natural textures (35mm lens)",
    "Eye-level realistic lifestyle photograph in a sunlit modern living room",
    "Side-profile studio shot highlighting genuine product textures and warm pine accents",
    "Detailed close-up focusing on hands unwrapping a thoughtfully chosen Christmas present",
    "Wide interior editorial view of a festive holiday corner with natural wood and greenery",
    "Oblique tabletop photography with soft foreground bokeh and crisp focus on the gift",
]

LIGHTING_MOODS = [
    "soft natural morning winter window daylight with gentle warm shadows",
    "golden hour afternoon sunlight streaming into a cozy decorated home",
    "warm evening amber fairy lights and fireplace glow in the background",
    "crisp bright editorial studio lighting with neutral warm oak tones",
    "clean Scandinavian daylight-balanced interior photography with authentic textures",
    "intimate warm reading lamp light creating a festive December atmosphere",
]

SURFACES_AND_PROPS = [
    "on a Scandinavian light oak table with a fresh pine sprig and satin crimson ribbon",
    "on a woven wool rug beside a glowing Christmas tree and kraft paper gift boxes",
    "on a warm marble kitchen countertop with a ceramic mug and subtle winter greenery",
    "on a minimalist home office desk next to a notebook, gold ribbon and pine cones",
    "on a rustic walnut coffee table with linen gift bags and warm bokeh lights",
    "in a bright family playroom corner with natural wooden shelves and holiday garlands",
    "on a cozy armchair throw blanket with a holiday gift tag and velvet bow",
    "on an entryway console table decorated with eucalyptus, cedar branches and winter light",
]


def build_diverse_prompt(subject: str, idx: int) -> str:
    cam = CAMERA_STYLES[idx % len(CAMERA_STYLES)]
    light = LIGHTING_MOODS[(idx * 3 + 1) % len(LIGHTING_MOODS)]
    surf = SURFACES_AND_PROPS[(idx * 5 + 2) % len(SURFACES_AND_PROPS)]
    return (
        f"Realistic editorial holiday photography, {cam}: {subject}, {surf}, {light}. "
        "Photorealistic textures, authentic materials, no text, no letters, no watermarks."
    )


def clean_slug(s: str) -> str:
    s = s.lower().strip()
    s = re.sub(r"[^a-z0-9-]+", "-", s)
    return re.sub(r"-+", "-", s).strip("-")


def make_pillar_article(p: dict, child_items: list, idx: int) -> dict:
    cat_slug = p["slug"]
    path = f"/{cat_slug}/"
    related_paths = [f"/{cat_slug}/{clean_slug(c[0])}/" for c in child_items[:4]]
    table_rows = [
        [c[1], f"[Ver selección completa](/{cat_slug}/{clean_slug(c[0])}/)"]
        for c in child_items[:14]
    ]
    is_trans_pillar = cat_slug in {
        "regalos-por-presupuesto",
        "amigo-secreto-e-intercambios",
        "juguetes-y-regalos-por-edad",
        "regalos-de-tecnologia-y-gadgets",
        "regalos-para-el-hogar-y-cocina",
        "regalos-por-persona-e-intereses",
        "resenas-de-regalos-amazon",
        "comparativas-de-regalos",
    }
    blocks = [
        {
            "type": "p",
            "text": f"Bienvenido al hub central de **{p['title']}** en **Guia-Navidad.com**. Aquí reunimos todas nuestras selecciones curadas sobre **{p['focus']}**, organizadas bajo una arquitectura sin canibalización para que encuentres el regalo de Navidad perfecto en **Amazon Estados Unidos (`amazon.com`)** o **Amazon España (`amazon.es`)** según la edad, los intereses y el presupuesto de cada persona.",
        },
        {
            "type": "p",
            "text": "Tanto si buscas **[regalos de Navidad por menos de US$25](/regalos-por-presupuesto/regalos-de-navidad-por-menos-de-25-dolares-amazon/)**, como si necesitas **[ideas para el Amigo Secreto](/amigo-secreto-e-intercambios/ideas-de-regalos-para-el-amigo-secreto-por-menos-de-25-dolares/)**, **[juguetes clasificados por edad exacta](/juguetes-y-regalos-por-edad/mejores-juguetes-de-navidad-por-edad-amazon-estados-unidos/)**, **[tecnología y gadgets superventas](/regalos-de-tecnologia-y-gadgets/mejores-regalos-de-tecnologia-y-gadgets-navidad-amazon/)** o **[artículos acogedores para el hogar y la cocina](/regalos-para-el-hogar-y-cocina/mejores-regalos-para-el-hogar-y-cocina-navidad-amazon/)**, cada guía de esta categoría explica con claridad **para quién es una buena opción**.",
        },
        {"type": "h2", "text": f"Qué encontrarás en {p['title'].split('(')[0].strip()}"},
        {
            "type": "p",
            "text": f"En cada una de las **{len(child_items)} guías especializadas** de este silo analizamos los tres factores que garantizan acertar a la primera: la **edad y etapa de vida del destinatario**, sus **intereses y rutina diaria** (juguetes educativos, tecnología, lectura, café, cocina, viajes o bienestar) y el **rango de presupuesto en dólares (`US$`)** con envío rápido *Amazon Prime* y opción de *Gift Receipt* (recibo de regalo sin precio).",
        },
        {
            "type": "table",
            "caption": f"Selección destacada de guías en {p['title'].split('(')[0].strip()}",
            "headers": ["Guía Especializada de Regalos de Navidad", "Acceso Directo"],
            "rows": table_rows,
        },
        {
            "type": "callout",
            "variant": "etiqueta",
            "title": "¿Para quién es ideal esta categoría? (Edad · Intereses · Presupuesto en Amazon EE. UU.)",
            "text": "Cada recomendación de este hub incluye una explicación práctica de para quién es una buena opción, qué problema cotidiano resuelve o qué ilusión despierta y un enlace directo a Amazon Estados Unidos (guia-navidad-20) y Amazon España (guia-navidad-21) para consultar el precio actualizado y la disponibilidad Prime.",
        },
        {"type": "h2", "text": "Cómo elegir el regalo de Navidad ideal en 3 pasos"},
        {
            "type": "ol",
            "items": [
                "**Define primero tu tope de presupuesto en dólares:** por menos de `US$15` y `US$25` destacan detalles universales como la [batería portátil Anker Power Bank](/resenas-de-regalos-amazon/anker-power-bank-10000mah-usb-c/) o el [estuche navideño Burt's Bees](/resenas-de-regalos-amazon/burts-bees-holiday-gift-set-5-piezas/); entre `US$30 y US$90` brillan el [Echo Dot 5.ª Gen](/resenas-de-regalos-amazon/amazon-echo-dot-5ta-generacion-regalo-navidad/), los bloques magnéticos [MAGNA-TILES](/resenas-de-regalos-amazon/magna-tiles-classic-100-piezas-magneticas/) y la cámara [Fujifilm Instax Mini 12](/resenas-de-regalos-amazon/fujifilm-instax-mini-12-camara-instantanea/).",
                "**Filtra por la edad y los intereses reales de la persona:** revisa siempre el bloque *«¿Para quién es una buena opción?»* dentro de cada guía para confirmar que el artículo se adapta a su rutina.",
                "**Activa el Recibo de Regalo (Gift Receipt) en Amazon:** marca la casilla `This is a gift` al finalizar tu compra en Amazon para que el destinatario pueda hacer cambios gratuitos hasta el 31 de enero sin ver nunca el precio.",
            ],
        },
        {
            "type": "cta",
            "text": "¿No sabes qué regalo de esta categoría elegir según la edad, los intereses o tu presupuesto? Pregúntale en vivo a nuestro Asesor de Regalos IA.",
        },
    ]
    faqs = [
        {
            "q": f"¿Cuáles son los regalos más recomendados dentro de {p['title'].split('(')[0].strip()}?",
            "a": "Priorizamos productos con valoración superior a 4.7 estrellas en Amazon Estados Unidos, utilidad comprobada en el día a día y excelente presentación para regalar, desde baterías Anker, vasos térmicos Stanley/Owala y sets de LEGO hasta dispositivos Echo Dot, lectores Kindle Paperwhite y cafeteras compactas Keurig.",
        },
        {
            "q": "¿Todas las recomendaciones explican para quién es una buena opción y su rango de precio?",
            "a": "Sí. Cada guía detalla el tramo de edad recomendado, los intereses compatibles, el rango de presupuesto en dólares (US$) y el enlace oficial a Amazon para verificar ofertas y tiempo de entrega.",
        },
        {
            "q": "¿Puedo enviar estos regalos directamente a un familiar en Estados Unidos sin que vea el precio?",
            "a": "Por supuesto. Al comprar en Amazon.com puedes enviar el paquete directamente a la dirección de tu familiar marcando la opción 'This is a gift' para incluir un recibo de regalo sin precio y una nota personalizada.",
        },
    ]
    return {
        "slug": cat_slug,
        "pillar": cat_slug,
        "path": path,
        "isPillar": True,
        "isTransactional": is_trans_pillar,
        "primaryKeyword": p["kw"],
        "title": p["title"],
        "seoTitle": f"{p['title']} | Guía de Navidad",
        "metaDescription": f"Guía completa de {p['focus']} en Amazon Estados Unidos. Descubre para quién es ideal cada regalo según su edad, intereses y presupuesto.",
        "excerpt": f"Explora las {len(child_items)} guías especializadas sobre {p['focus']} con recomendaciones por edad, intereses y presupuesto en Amazon EE. UU.",
        "quickAnswer": f"En esta sección reunimos {len(child_items)} guías prácticas sobre {p['focus']}. Cada recomendación explica para quién es una buena opción según su edad, intereses y presupuesto en dólares (desde menos de US$15 y US$25 hasta regalos familiares principales) con enlace directo a Amazon Estados Unidos.",
        "readingMinutes": 8,
        "image": {
            "prompt": build_diverse_prompt(p["subject"], idx),
            "alt": p["title"],
        },
        "blocks": blocks,
        "faqs": faqs,
        "sources": [
            {"label": "Amazon.com Holiday Gift Guides & Extended Returns Policy", "url": "https://www.amazon.com/gp/help/customer/display.html"},
            {"label": "Consumer Product Safety Commission (CPSC) – Age-Appropriate Toy Guidelines", "url": "https://www.cpsc.gov/Safety-Education/Safety-Guides/Toys"},
        ],
        "related": related_paths,
        "datePublished": PUBLISHED,
        "dateModified": PUBLISHED,
        "imageUrl": f"/img/ambiente/cat-{cat_slug}.webp",
    }


def make_transactional_article(item: tuple, sibling_paths: list, idx: int) -> dict:
    slug, title, pillar, kw, rec, age, bud, inter, picks, subj = item
    slug = clean_slug(slug)
    path = f"/{pillar}/{slug}/"
    rel = [p for p in sibling_paths if p != path][:3]
    rel.insert(0, f"/{pillar}/")

    blocks = [
        {
            "type": "p",
            "text": f"Encontrar la opción perfecta en **{title}** es mucho más sencillo cuando evalúas tres variables reales antes de comprar en **Amazon Estados Unidos (`amazon.com`)**: la **edad del destinatario ({age})**, sus **intereses personales ({inter})** y un **presupuesto claro ({bud})**. En esta guía analizamos las mejores alternativas disponibles hoy con envío rápido *Amazon Prime* y explicamos con detalle **para quién es una buena opción cada recomendación**.",
        },
        {
            "type": "h2",
            "text": f"¿Para quién es una buena opción esta selección? (Perfil, Edad e Intereses)",
        },
        {
            "type": "p",
            "text": f"Esta selección está diseñada específicamente para **{rec}**. A diferencia de los regalos genéricos que suelen quedarse guardados después de las fiestas, los productos que encabezan nuestro análisis (**{picks}**) han sido elegidos porque se integran en la rutina diaria de personas de **{age}** con afinidad por **{inter.lower()}**, dentro de un rango de inversión de **{bud}**.",
        },
        {
            "type": "callout",
            "variant": "etiqueta",
            "title": f"Ficha Rápida: Edad ({age}) · Presupuesto ({bud}) · Intereses ({inter})",
            "text": f"• ¿Para quién es ideal?: {rec}.\n• Rango de edad recomendado: {age}.\n• Presupuesto estimado en Amazon EE. UU.: {bud}.\n• Productos destacados: {picks} (todos compatibles con Gift Receipt sin mostrar el precio y devolución navideña extendida hasta el 31 de enero).",
        },
        {
            "type": "h2",
            "text": f"Tabla comparativa en Amazon EE. UU.: {title}",
        },
        {
            "type": "p",
            "text": "Compara de un vistazo nuestras recomendaciones principales según para quién es mejor cada opción, el tramo de edad o perfil, los intereses que cubre y su rango de precio en dólares:",
        },
        {
            "type": "table",
            "caption": f"Comparativa verificada para {title} en Amazon Estados Unidos",
            "headers": [
                "Recomendación en Amazon",
                "¿Para quién es una buena opción?",
                "Edad / Interés",
                "Presupuesto Est.",
            ],
            "rows": [
                [
                    f"**Opción #1: {picks.split(',')[0].strip()}**",
                    f"Ideal para {rec.lower()} que buscan máxima utilidad y calidad desde el primer día",
                    f"{age} · {inter}",
                    bud,
                ],
                [
                    "**Alternativa Práctica (< US$25): [Anker Power Bank 10.000 mAh](/resenas-de-regalos-amazon/anker-power-bank-10000mah-usb-c/)**",
                    "Perfecta para Amigo Secreto, compañeros de oficina, jóvenes y viajeros que usan celular a diario",
                    "13 a 75+ años · Tecnología útil",
                    "~US$18–$24.99",
                ],
                [
                    "**Alternativa Tendencia: [Stanley Quencher H2.0 / Owala FreeSip](/resenas-de-regalos-amazon/stanley-quencher-h20-flowstate-40-oz/)**",
                    "Excelente para mujeres, hombres, deportistas y escritorio (mantiene bebidas frías por 48h)",
                    "12 a 65 años · Hogar y Fitness",
                    "~US$28–$45.00",
                ],
                [
                    "**Alternativa Familiar: [Echo Dot 5.ª Gen](/resenas-de-regalos-amazon/amazon-echo-dot-5ta-generacion-regalo-navidad/) / [MAGNA-TILES](/resenas-de-regalos-amazon/magna-tiles-classic-100-piezas-magneticas/)**",
                    "Para hogares que disfrutan música y Alexa en español o familias con niños en etapa creativa",
                    "3 a 80+ años · Familia y STEM",
                    "~US$25–$84.99",
                ],
            ],
        },
        {
            "type": "h2",
            "text": "Análisis detallado: por qué estos regalos destacan debajo del árbol",
        },
        {
            "type": "ul",
            "items": [
                f"**Utilidad real desde el 25 de diciembre:** cada artículo recomendado dentro de `{bud}` resuelve una necesidad concreta o brinda entretenimiento inmediato relacionado con **{inter.lower()}**, evitando el clásico regalo decorativo sin uso.",
                f"**Respaldo de miles de compradores en Amazon EE. UU.:** seleccionamos únicamente modelos con calificación media de `4.7 a 4.9 estrellas`, repuestos o consumibles fáciles de conseguir y garantía oficial.",
                "**Presentación lista para regalar y facilidad de cambio:** si compras para un intercambio de **[Amigo Secreto](/amigo-secreto-e-intercambios/ideas-de-regalos-para-el-amigo-secreto-por-menos-de-25-dolares/)** o para un familiar que vive en otra ciudad, puedes activar el *Gift Receipt* gratuito de Amazon.",
            ],
        },
        {
            "type": "h2",
            "text": "Paso a paso para acertar con tu compra navideña en Amazon Estados Unidos",
        },
        {
            "type": "steps",
            "items": [
                {
                    "name": "Confirma la edad y la rutina diaria de la persona",
                    "text": f"Verifica que el destinatario se encuentre dentro del perfil de {age} y disfrute actividades vinculadas a {inter.lower()}.",
                },
                {
                    "name": "Elige el producto dentro de tu tope en dólares",
                    "text": f"Haz clic en las tarjetas de producto de esta página para consultar el precio exacto de hoy dentro del rango {bud} en Amazon.com (o cambia el selector a Amazon.es si compras desde España).",
                },
                {
                    "name": "Marca la casilla «This is a gift» antes de pagar",
                    "text": "Así Amazon incluirá un recibo de regalo sin mostrar el precio y habilitará cambios o devoluciones extendidas hasta el 31 de enero.",
                },
            ],
        },
        {
            "type": "callout",
            "variant": "fabricante",
            "title": "Consejo de ahorro y envío Amazon Prime en diciembre",
            "text": "Revisa siempre si aparece la casilla verde «Apply Coupon» debajo del precio en Amazon Estados Unidos: muchos sets de Navidad incluyen descuentos instantáneos del 10 % al 25 % adicional y entrega rápida Prime en 24/48 horas.",
        },
        {
            "type": "cta",
            "text": f"¿Quieres otra recomendación personalizada para {age} con presupuesto de {bud}? Consulta ahora a nuestro Asesor de Regalos IA.",
        },
    ]

    faqs = [
        {
            "q": f"¿Para quién es una buena opción elegir un regalo de {title}?",
            "a": f"Es una excelente opción para {rec.lower()}, especialmente en el rango de {age} con interés en {inter.lower()} y un presupuesto de {bud}. Combina utilidad práctica, altas valoraciones en Amazon EE. UU. y facilidad de cambio.",
        },
        {
            "q": f"¿Qué pasa si la persona ya tiene el regalo o prefiere otro color en Amazon?",
            "a": "Al marcar la opción de recibo de regalo (Gift Receipt) en Amazon Estados Unidos, el destinatario recibe un código QR con el que puede cambiar o devolver el artículo gratis hasta el 31 de enero sin ver el precio original ni molestarte.",
        },
        {
            "q": f"¿Cuál es la mejor opción si mi presupuesto máximo es de menos de US$25?",
            "a": "Si tu tope estricto es de US$25, te recomendamos el cargador portátil Anker Power Bank de 10.000 mAh, el estuche navideño Burt's Bees de 5 piezas, un juego de cartas familiar como Taco Cat Goat Cheese Pizza o un set LEGO Creator 3-en-1.",
        },
        {
            "q": "¿Los enlaces sirven tanto para Amazon Estados Unidos como para Amazon España?",
            "a": "Sí. Por defecto nuestras tarjetas abren la oferta en Amazon Estados Unidos (amazon.com con tag guia-navidad-20), y cuentan con un botón selector para cambiar en un clic a Amazon España (amazon.es con tag guia-navidad-21).",
        },
    ]

    quick_answer = (
        f"Las mejores opciones en {title} destacan por adaptarse a {rec.lower()} ({age}) con interés en {inter.lower()} "
        f"dentro de un presupuesto de {bud}. Entre los favoritos de Amazon EE. UU. sobresalen {picks}, "
        "todos elegibles para envío rápido Prime y recibo de regalo sin precio."
    )

    return {
        "slug": slug,
        "pillar": pillar,
        "path": path,
        "isPillar": False,
        "isTransactional": True,
        "primaryKeyword": kw,
        "title": title,
        "seoTitle": f"{title} | Guía de Navidad",
        "metaDescription": f"Descubre {title}. Explicamos para quién es una buena opción según su edad ({age}), intereses y presupuesto ({bud}) con enlaces a Amazon EE. UU.",
        "excerpt": f"Selección curada de {title}: analizamos para quién es ideal cada recomendación ({age} · {bud}) y cómo consultar el precio en Amazon.",
        "quickAnswer": quick_answer,
        "readingMinutes": 7,
        "image": {
            "prompt": build_diverse_prompt(subj, idx),
            "alt": title,
        },
        "blocks": blocks,
        "faqs": faqs,
        "sources": [
            {"label": "Amazon.com Best Sellers & Holiday Gift Guide", "url": "https://www.amazon.com/bestsellers"},
            {"label": "Amazon Extended Holiday Returns Policy", "url": "https://www.amazon.com/gp/help/customer/display.html"},
        ],
        "related": rel,
        "datePublished": PUBLISHED,
        "dateModified": PUBLISHED,
        "imageUrl": None,
    }


def make_seo_article(item: tuple, sibling_paths: list, idx: int) -> dict:
    slug, title, pillar, kw, focus_summary, subj = item
    slug = clean_slug(slug)
    path = f"/{pillar}/{slug}/"
    rel = [p for p in sibling_paths if p != path][:3]
    rel.insert(0, f"/{pillar}/")

    blocks = [
        {
            "type": "p",
            "text": f"Dominar **{title}** te permite ahorrar tiempo, respetar tu presupuesto en dólares y acertar con cada persona de tu lista navideña. En **Guia-Navidad.com** hemos preparado este manual práctico paso a paso pensado para quienes compran sus regalos de Navidad en **Amazon Estados Unidos**, combinando edad, intereses y tope de gasto sin estrés.",
        },
        {
            "type": "h2",
            "text": f"Claves prácticas sobre {title}",
        },
        {
            "type": "p",
            "text": f"Cuando aplicas una metodología clara en **{focus_summary.lower()}**, dejas de comprar por impulso a última hora y pasas a elegir regalos que realmente conectan con quien los recibe. Recuerda siempre que un detalle bien pensado de **[menos de US$25](/regalos-por-presupuesto/regalos-de-navidad-por-menos-de-25-dolares-amazon/)** que se usa todos los días supera a cualquier objeto costoso elegido al azar.",
        },
        {
            "type": "callout",
            "variant": "tip",
            "title": "Regla de Oro para Acertar por Edad, Intereses y Presupuesto",
            "text": "Antes de añadir cualquier regalo al carrito en Amazon EE. UU., pregúntate: 1) ¿Corresponde a su etapa de edad actual?; 2) ¿Lo usará al menos una vez por semana según sus intereses (juguetes, tecnología o confort en el hogar)?; 3) ¿Está dentro de mi presupuesto acordado con Gift Receipt incluido?",
        },
        {
            "type": "h2",
            "text": "Tabla de referencia rápida según presupuesto y perfil de destinatario",
        },
        {
            "type": "table",
            "caption": f"Guía rápida aplicada a {title}",
            "headers": [
                "Rango de Presupuesto",
                "¿Para quién es una buena opción?",
                "Ejemplos Recomendados en Amazon EE. UU.",
            ],
            "rows": [
                [
                    "**Menos de US$15 (Stocking Stuffers)**",
                    "Calcetines navideños, profesores, vecinos y detalles complementarios",
                    "[Set Burt's Bees Classics](/resenas-de-regalos-amazon/burts-bees-holiday-gift-set-5-piezas/) y [Juego Taco Cat Goat Cheese Pizza](/resenas-de-regalos-amazon/taco-cat-goat-cheese-pizza-juego-cartas/)",
                ],
                [
                    "**Menos de US$25 (Amigo Secreto)**",
                    "Compañeros de oficina, Secret Santa, White Elephant y amigos",
                    "[Anker Power Bank 10.000 mAh](/resenas-de-regalos-amazon/anker-power-bank-10000mah-usb-c/) y [Calentador de Taza](/resenas-de-regalos-amazon/calentador-de-taza-inteligente-escritorio/)",
                ],
                [
                    "**US$25 a US$50 (Regalo Versátil)**",
                    "Hermanos, padres, niños (3–11 años) y jóvenes",
                    "[Amazon Echo Dot 5.ª Gen](/resenas-de-regalos-amazon/amazon-echo-dot-5ta-generacion-regalo-navidad/), [Stanley Quencher](/resenas-de-regalos-amazon/stanley-quencher-h20-flowstate-40-oz/) y [LEGO Classic](/resenas-de-regalos-amazon/lego-classic-caja-ladrillos-creativos-grande/)",
                ],
                [
                    "**US$50 a US$150 (Regalo Principal)**",
                    "Hijos, pareja, padres y abuelos",
                    "[Kindle Paperwhite](/resenas-de-regalos-amazon/amazon-kindle-paperwhite-16gb-lector/), [Instax Mini 12](/resenas-de-regalos-amazon/fujifilm-instax-mini-12-camara-instantanea/), [MAGNA-TILES](/resenas-de-regalos-amazon/magna-tiles-classic-100-piezas-magneticas/) y [Cafetera Keurig](/resenas-de-regalos-amazon/keurig-k-express-cafetera-compacta/)",
                ],
            ],
        },
        {
            "type": "h2",
            "text": "Paso a paso para aplicarlo en tus compras de esta Navidad",
        },
        {
            "type": "steps",
            "items": [
                {
                    "name": "Haz tu lista por nombre, edad y tope en dólares",
                    "text": "Anota a cada persona junto a su edad o interés principal (juguetes, tecnología, cocina, lectura o relax) y asigna un presupuesto fijo antes de abrir la tienda.",
                },
                {
                    "name": "Verifica para quién es ideal cada producto recomendado",
                    "text": "Apóyate en nuestras fichas comparativas donde explicamos exactamente qué perfil aprovecha mejor cada regalo.",
                },
                {
                    "name": "Compra con envío Prime y activa el recibo de regalo",
                    "text": "En Amazon Estados Unidos marca 'This is a gift' para incluir el Gift Receipt sin precio y disfrutar de cambios gratuitos hasta el 31 de enero.",
                },
            ],
        },
        {
            "type": "h2",
            "text": "Errores frecuentes que debes evitar en diciembre",
        },
        {
            "type": "ul",
            "items": [
                "**Dejar de revisar si el regalo requiere pilas o accesorios:** cuando regales juguetes o gadgets, verifica si utiliza batería recargable USB-C o pilas AA/AAA para que pueda estrenarse en la misma Nochebuena.",
                "**No usar el filtro de edad real en regalos infantiles:** elegir un juguete demasiado complejo frustra al niño; guiarte por nuestra **[tabla de juguetes por edad](/juguetes-y-regalos-por-edad/mejores-juguetes-de-navidad-por-edad-amazon-estados-unidos/)** garantiza horas de juego seguro.",
                "**Olvidar el recibo de regalo (Gift Receipt):** incluirlo no tiene ningún costo en Amazon y da tranquilidad total al destinatario.",
            ],
        },
        {
            "type": "cta",
            "text": "¿Necesitas ideas concretas de regalos según la edad, intereses y presupuesto de tu familia? Pregúntale ahora a nuestro Asesor de Regalos IA.",
        },
    ]

    faqs = [
        {
            "q": f"¿Cómo me ayuda {title} a elegir mejores regalos en Amazon?",
            "a": "Te proporciona un método ordenado para filtrar por edad, intereses personales y presupuesto en dólares, evitando compras impulsivas y asegurando que cada destinatario reciba algo útil y bien valorado.",
        },
        {
            "q": "¿Cuál es el presupuesto más recomendable para un intercambio de Amigo Secreto?",
            "a": "En Estados Unidos y Latinoamérica el tope más equilibrado es de US$20 a US$25 (o US$15 para detalles de oficina y calcetines navideños), rango en el que existen decenas de productos de primeras marcas con envío Prime.",
        },
        {
            "q": "¿Hasta cuándo se pueden cambiar los regalos comprados en Amazon en Navidad?",
            "a": "La mayoría de los productos elegibles comprados en Amazon Estados Unidos entre el 1 de noviembre y el 31 de diciembre pueden devolverse o cambiarse hasta el 31 de enero del año siguiente.",
        },
    ]

    quick_answer = (
        f"Para aplicar con éxito {title}, combina siempre tres criterios: la edad o etapa de vida del destinatario, "
        "sus intereses cotidianos (juguetes, tecnología o artículos para el hogar) y un tope de presupuesto definido en dólares "
        "(como menos de US$15, menos de US$25 o US$50), aprovechando el envío Prime y el Gift Receipt sin precio en Amazon EE. UU."
    )

    return {
        "slug": slug,
        "pillar": pillar,
        "path": path,
        "isPillar": False,
        "isTransactional": False,
        "primaryKeyword": kw,
        "title": title,
        "seoTitle": f"{title} | Guía de Navidad",
        "metaDescription": f"Aprende todo sobre {title}. Consejos prácticos para elegir regalos de Navidad por edad, intereses y presupuesto en Amazon Estados Unidos.",
        "excerpt": f"Guía práctica sobre {title}: cómo organizar tu presupuesto, acertar según la edad e intereses y aprovechar Amazon EE. UU. en Navidad.",
        "quickAnswer": quick_answer,
        "readingMinutes": 6,
        "image": {
            "prompt": build_diverse_prompt(subj, idx),
            "alt": title,
        },
        "blocks": blocks,
        "faqs": faqs,
        "sources": [
            {"label": "Amazon.com Holiday Help & Gift Receipt Guide", "url": "https://www.amazon.com/gp/help/customer/display.html"},
        ],
        "related": rel,
        "datePublished": PUBLISHED,
        "dateModified": PUBLISHED,
        "imageUrl": None,
    }


def main():
    # Limpiar directorio de artículos previos si existiera alguno
    for old in ART_DIR.glob("*.json"):
        old.unlink()

    trans_1000 = generate_transactional_1000()
    seo_200 = generate_seo_200()

    # Agrupar hijos por pilar para enlazarlos desde cada Hub Pilar y entre hermanos
    by_pillar_items = {p["slug"]: [] for p in PILLARS}
    for item in trans_1000:
        by_pillar_items[item[2]].append((item[0], item[1]))
    for item in seo_200:
        by_pillar_items[item[2]].append((item[0], item[1]))

    by_pillar_paths = {
        p_slug: [f"/{p_slug}/{clean_slug(c[0])}/" for c in children]
        for p_slug, children in by_pillar_items.items()
    }

    all_articles = []
    seen_slugs = set()
    seen_paths = set()
    seen_keywords = set()

    idx = 0
    # 1. Crear los 12 Hubs Pilares
    for p in PILLARS:
        art = make_pillar_article(p, by_pillar_items[p["slug"]], idx)
        idx += 1
        assert art["slug"] not in seen_slugs, f"Duplicate slug: {art['slug']}"
        assert art["path"] not in seen_paths, f"Duplicate path: {art['path']}"
        assert art["primaryKeyword"] not in seen_keywords, f"Duplicate kw: {art['primaryKeyword']}"
        seen_slugs.add(art["slug"])
        seen_paths.add(art["path"])
        seen_keywords.add(art["primaryKeyword"])
        all_articles.append(art)

    # 2. Crear los 1,000 Artículos Transaccionales
    for item in trans_1000:
        art = make_transactional_article(item, by_pillar_paths[item[2]], idx)
        idx += 1
        assert art["slug"] not in seen_slugs, f"Duplicate slug: {art['slug']}"
        assert art["path"] not in seen_paths, f"Duplicate path: {art['path']}"
        assert art["primaryKeyword"] not in seen_keywords, f"Duplicate kw: {art['primaryKeyword']}"
        seen_slugs.add(art["slug"])
        seen_paths.add(art["path"])
        seen_keywords.add(art["primaryKeyword"])
        all_articles.append(art)

    # 3. Crear los 200 Artículos SEO Informacionales
    for item in seo_200:
        art = make_seo_article(item, by_pillar_paths[item[2]], idx)
        idx += 1
        assert art["slug"] not in seen_slugs, f"Duplicate slug: {art['slug']}"
        assert art["path"] not in seen_paths, f"Duplicate path: {art['path']}"
        assert art["primaryKeyword"] not in seen_keywords, f"Duplicate kw: {art['primaryKeyword']}"
        seen_slugs.add(art["slug"])
        seen_paths.add(art["path"])
        seen_keywords.add(art["primaryKeyword"])
        all_articles.append(art)

    # Guardar los 1,212 archivos JSON
    for art in all_articles:
        out_path = ART_DIR / f"{art['slug']}.json"
        out_path.write_text(json.dumps(art, ensure_ascii=False, indent=2), encoding="utf-8")

    # Guardar src/data/keyword_map.json
    kw_map = [
        {
            "slug": a["slug"],
            "pillar": a["pillar"],
            "path": a["path"],
            "isPillar": a["isPillar"],
            "isTransactional": a.get("isTransactional", False),
            "primaryKeyword": a["primaryKeyword"],
            "title": a["title"],
        }
        for a in all_articles
    ]
    (DATA_DIR / "keyword_map.json").write_text(
        json.dumps(kw_map, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    # Guardar public/search-index.json para el buscador instantáneo de la Home
    cats_map = {p["slug"]: p["title"].split("(")[0].strip() for p in PILLARS}
    search_index = [
        {
            "t": a["title"],
            "p": a["path"],
            "n": cats_map.get(a["pillar"], a["pillar"]),
            "r": a.get("readingMinutes", 7),
        }
        for a in all_articles
    ]
    (PUB_DIR / "search-index.json").write_text(
        json.dumps(search_index, ensure_ascii=False), encoding="utf-8"
    )

    pillars_cnt = sum(1 for a in all_articles if a["isPillar"])
    trans_cnt = sum(1 for a in all_articles if not a["isPillar"] and a.get("isTransactional"))
    seo_cnt = sum(1 for a in all_articles if not a["isPillar"] and not a.get("isTransactional"))
    print(
        f"OK: Generados {len(all_articles)} artículos sin canibalización "
        f"({pillars_cnt} Hubs Pilares + {trans_cnt} Transaccionales + {seo_cnt} SEO Informacionales)."
    )


if __name__ == "__main__":
    main()
