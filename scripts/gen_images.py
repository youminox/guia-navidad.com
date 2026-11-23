#!/usr/bin/env python3
"""
Genera imágenes fotorrealistas y diversas para guia-navidad.com vía la Edge Function guianavidad-images
(Supabase charlielingan → OpenAI ChatGPT Image API con quality="medium") y las comprime en WebP
ligeros (<= 68 KB, estrictamente < 100 KB) en public/img/.

Uso:
  python3 scripts/gen_images.py home        # genera las 57 imágenes de la Home/silos/escenas + 24 artículos top
  python3 scripts/gen_images.py articles    # genera imágenes individuales por artículo
  python3 scripts/gen_images.py one <slug> "<prompt>"
"""
import json, sys, io, pathlib, urllib.request, concurrent.futures as cf
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/guianavidad-images"
TOKEN = "guianavidad-img-2026"
RAW = ROOT / "scripts/.cache/raw"
RAW.mkdir(parents=True, exist_ok=True)

# 57 escenas fotográficas diversas (diferentes ángulos, categorías de regalo, edades, espacios e iluminación para evitar repetición visual)
HOME_PROMPTS = {
    "home-hero-navidad": "Three-quarter editorial studio photograph of a warm modern Christmas living room oak table featuring curated holiday gifts: a spherical smart voice speaker, colorful magnetic building tiles, a stainless steel insulated tumbler with a gold bow, an e-reader and kraft gift boxes with pine branches, soft morning sunlight",
    "og-default": "Inviting sunlit holiday living room table displaying Christmas gift selections by age and budget: educational wooden and magnetic toys, wireless headphones, a compact single-serve coffee maker and wrapped Secret Santa gifts with crimson velvet ribbons",
    "home-menos-de-25": "Overhead flat-lay on a light oak surface of practical Christmas gifts under 25 dollars: a sleek matte black portable USB-C power bank, natural beeswax skincare gift tin, a family card game deck, insulated travel coffee mug and fresh cedar sprigs",
    "home-amigo-secreto": "Eye-level lifestyle shot of an office and family Secret Santa gift exchange table with pastel insulated stainless steel tumblers, wireless charging pad, aromatic soy candle and festive wrapped gift boxes under warm fairy lights",
    "home-juguetes-edad": "Bright sunny family playroom rug near a Christmas tree featuring age-appropriate toys: translucent magnetic 3D building tiles, colorful interlocking plastic bricks, wooden Montessori blocks and a pastel instant film camera",
    "home-tecnologia-gadgets": "Modern walnut desk composition showcasing top holiday tech gifts: a charcoal fabric smart speaker, glare-free e-reader with warm amber light, over-ear wireless headphones, Bluetooth luggage tracker and compact power bank",
    "home-hogar-cocina": "Cozy winter kitchen marble counter with a compact single-serve coffee brewer, digital air fryer with ceramic basket, ceramic mugs with cinnamon sticks and a folded plush sherpa throw blanket",
    "home-para-quien-regalar": "Warm living room fireplace scene with personalized Christmas gifts for mom, dad, partner and grandparents: a shiatsu neck massager, botanical flower brick bouquet in a ceramic vase and linen-wrapped presents",
    "home-stocking-stuffers": "Close-up of knit cream and crimson Christmas stockings hanging from a wooden mantelpiece, filled with small thoughtful gifts like lip balms, card games, mini flashlight and chocolates",
    # 12 Categorías Pilares
    "cat-regalos-por-presupuesto": "Organized editorial table of Christmas gifts grouped into three neat tiers with kraft gift tags, featuring a portable charger, insulated tumbler, smart speaker and evergreen garland, crisp daylight",
    "cat-amigo-secreto-e-intercambios": "Cheerful group gift exchange tabletop with uniquely wrapped Secret Santa presents, a vacuum-insulated tumbler with handle, desk mug warmer and golden holiday bokeh",
    "cat-juguetes-y-regalos-por-edad": "Layered arrangement of children and teen Christmas gifts from toddler wooden stackers to magnetic construction tiles, creative brick sets and an instant camera in a sunlit room",
    "cat-regalos-de-tecnologia-y-gadgets": "Sleek minimalist tech gift showcase on dark oak: smart voice assistant speaker, portable MagSafe battery, waterproof Bluetooth speaker and e-reader, warm studio spotlight",
    "cat-regalos-para-el-hogar-y-cocina": "Scandinavian kitchen and dining setup with a compact coffee machine, bamboo cheese board, electric heated throw blanket and winter pine centerpiece",
    "cat-regalos-por-persona-e-intereses": "Curated holiday gift baskets tailored for different hobbies—coffee brewing, cozy reading, travel packing cubes and wellness massage—on a woven wool rug",
    "cat-resenas-de-regalos-amazon": "Editorial product testing studio bench with top-rated holiday gifts, a brass magnifying glass, gift ribbon, pine cone and soft natural window light",
    "cat-comparativas-de-regalos": "Balanced side-by-side comparison of two holiday gift options—an e-reader and a smart speaker—on a split wooden tabletop with festive greenery",
    "cat-como-elegir-el-regalo-perfecto": "Overhead shot of hands writing a thoughtful Christmas gift list in a leather journal next to a ceramic mug of hot cocoa, velvet ribbon and wrapped small box",
    "cat-organizacion-y-presupuesto-navideno": "Tidy holiday gift-wrapping and budget station with kraft paper rolls, red satin ribbon, scissors, wooden abacus and neatly stacked presents",
    "cat-compras-y-envios-amazon-navidad": "Festive front doorstep decorated with a natural pine wreath and lantern where neatly tied brown gift delivery boxes have just arrived in the morning sun",
    "cat-tradiciones-y-cenas-de-navidad": "Warm Christmas Eve family living room with glowing fireplace, board games on the coffee table, hanging stockings and softly lit decorated fir tree",
    # 36 Variantes Temáticas Anti-Similitud
    "scene-presupuesto-2": "Macro shot of a compact pocket USB-C power bank and a stainless steel travel coffee mug resting beside a small wrapped gift with a gold bow on birch wood",
    "scene-presupuesto-3": "Side-angle studio view of an affordable home spa gift set with natural beeswax balms, bath bombs and a cotton towel on a light stone tray",
    "scene-presupuesto-4": "Cozy desk corner featuring an electric ceramic mug warmer keeping a cup of coffee hot next to a leather mouse pad and holiday pine twig",
    "scene-amigo-2": "Close-up of a mint green 40-ounce stainless steel tumbler with handle and straw next to a festive Secret Santa gift bag on an office conference table",
    "scene-amigo-3": "Overhead view of a fun party card game box, wooden block tower game and bowl of holiday snacks ready for a White Elephant exchange night",
    "scene-amigo-4": "Minimalist unisex gift box wrapped in natural linen fabric (furoshiki style) with a sprig of rosemary and cinnamon stick on a walnut table",
    "scene-juguetes-2": "Low-angle photograph of a glowing 3D castle built from colourful translucent magnetic tiles on a hardwood floor with soft Christmas tree lights behind",
    "scene-juguetes-3": "Close-up of a pastel lilac instant film camera resting beside three freshly printed instant photos and colorful friendship bracelets on a teen bedroom desk",
    "scene-juguetes-4": "Overhead flat-lay of a child's STEM science crystal-growing and electronics circuit kit arranged neatly on a bright white craft table",
    "scene-tecnologia-2": "Macro close-up of an e-reader displaying crisp paper-like page texture with warm amber front-light resting on a knitted wool blanket at night",
    "scene-tecnologia-3": "Three-quarter studio shot of a waterproof cylindrical portable Bluetooth speaker next to wireless noise-cancelling earbuds on a slate surface",
    "scene-tecnologia-4": "Close-up of a silver and white Bluetooth luggage tracker key ring attached to a leather carry-on travel bag beside a foldable 3-in-1 magnetic charger",
    "scene-hogar-2": "Steam rising from a freshly brewed cup of coffee under a compact matte black single-serve coffee maker on a sunlit wooden kitchen counter",
    "scene-hogar-3": "Close-up of a plush cream sherpa and flannel heated electric throw blanket draped over a velvet armchair with a cup of herbal tea",
    "scene-hogar-4": "An ergonomic shiatsu neck and back massager with warm glowing infrared nodes resting on a comfortable living room sofa",
    "scene-persona-2": "A colorful brick-built botanical flower bouquet arranged in a modern white ceramic vase on a sunlit bookshelf for mom",
    "scene-persona-3": "Men's practical holiday gift set featuring a stainless steel pocket multi-tool, rechargeable LED flashlight and cedarwood beard oil on dark wood",
    "scene-persona-4": "A digital Wi-Fi photo frame on a grandparent's sideboard displaying a bright family portrait surrounded by pine cones and warm candle light",
    "scene-resenas-2": "Detailed studio close-up of a spherical fabric smart speaker glowing with a soft blue light ring on a bedside table",
    "scene-resenas-3": "Close-up of a bamboo charcuterie and cheese board with a hidden slide-out drawer of stainless steel cheese knives on a dining table",
    "scene-resenas-4": "A sleek stainless steel gooseneck electric kettle pouring hot water into a glass pour-over coffee dripper in morning light",
    "scene-comparativas-2": "Side-by-side studio comparison of two insulated tumblers—one with a side handle and straw, the other with a leak-proof flip spout—on a light oak counter",
    "scene-comparativas-3": "Overhead comparison of colourful magnetic building tiles on the left and classic interlocking plastic building bricks on the right on a playroom mat",
    "scene-comparativas-4": "Side-by-side comparison of over-ear wireless headphones and compact in-ear wireless earbuds with their charging case on a studio desk",
    "scene-elegir-2": "Four neatly stacked Christmas gift boxes of graduated sizes representing the 4-gift rule (something they want, need, wear and read) under a fir tree",
    "scene-elegir-3": "Close-up of hands checking the age safety rating and STEM educational badge on a wooden toy box in a bright room",
    "scene-elegir-4": "A minimalist travel gift set with compression packing cubes, memory foam neck pillow and portable luggage scale on a bed",
    "scene-organizacion-2": "Step-by-step gift wrapping scene showing crisp folded corners on brown kraft paper tied with emerald velvet ribbon and a dried orange slice",
    "scene-organizacion-3": "A fountain pen writing a warm handwritten holiday dedication on a cream textured cardstock gift tag beside a wax seal",
    "scene-organizacion-4": "A glass jar filled with folded paper name slips for a family Secret Santa draw next to a plate of gingerbread cookies",
    "scene-amazon-2": "Close-up of a printed gift receipt card with a QR code and no visible price tucked inside a festive red satin gift pouch",
    "scene-amazon-3": "Ametallic holiday tin holding a plastic gift card nestled among pine needles and gold ornaments on a branch",
    "scene-amazon-4": "A neat stack of brown shipping boxes in a home hallway ready to be wrapped with rolls of holiday paper and ribbons",
    "scene-tradiciones-2": "Family hands rolling a pair of red dice in the center of a circle of wrapped presents during a Christmas Eve gift game",
    "scene-tradiciones-3": "A hot chocolate and coffee bar tray with marshmallows, peppermint sticks, ceramic mugs and a thermos ready for Christmas Eve guests",
    "scene-tradiciones-4": "A wicker basket under the base of a lit Christmas tree holding neatly organized gifts for pets and family members",
}

TOP_ARTICLE_SLUGS = [
    "regalos-de-navidad-por-menos-de-25-dolares-amazon",
    "regalos-de-navidad-por-menos-de-15-dolares-stocking-stuffers",
    "ideas-de-regalos-para-el-amigo-secreto-por-menos-de-25-dolares",
    "mejores-juguetes-de-navidad-por-edad-amazon-estados-unidos",
    "mejores-regalos-de-tecnologia-y-gadgets-navidad-amazon",
    "mejores-regalos-para-el-hogar-y-cocina-navidad-amazon",
    "mejores-regalos-de-navidad-para-mama-papa-y-pareja-amazon",
    "amazon-echo-dot-5ta-generacion-regalo-navidad",
    "amazon-kindle-paperwhite-16gb-lector",
    "stanley-quencher-h20-flowstate-40-oz",
    "owala-freesip-botella-termica-acero",
    "anker-power-bank-10000mah-usb-c",
    "lego-icons-ramo-de-flores-botanicals",
    "magna-tiles-classic-100-piezas-magneticas",
    "fujifilm-instax-mini-12-camara-instantanea",
    "apple-airtag-localizador-bluetooth",
    "keurig-k-express-cafetera-compacta",
    "ninja-air-fryer-pro-4-en-1-freidora",
    "masajeador-cervical-shiatsu-con-calor",
    "burts-bees-holiday-gift-set-5-piezas",
    "como-elegir-regalos-de-navidad-segun-edad-intereses-y-presupuesto",
    "como-comprar-regalos-de-navidad-en-amazon-estados-unidos-guia",
    "como-usar-gift-receipt-recibo-de-regalo-amazon-sin-precio",
    "reglas-oficiales-del-amigo-secreto-secret-santa-y-como-organizarlo",
]


def call(slug, prompt):
    data = json.dumps({"slug": slug, "prompt": prompt}).encode()
    req = urllib.request.Request(
        ENDPOINT,
        data=data,
        headers={"Content-Type": "application/json", "x-guianavidad-token": TOKEN},
    )
    with urllib.request.urlopen(req, timeout=240) as r:
        res = json.loads(r.read())
    if not res.get("ok"):
        raise RuntimeError(res.get("error"))
    with urllib.request.urlopen(res["url"] + "?v=1", timeout=120) as r:
        return r.read()


def save_variants(slug, raw_bytes, outdir):
    outdir.mkdir(parents=True, exist_ok=True)
    im = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    w, h = im.size
    target = 16 / 9
    if w / h > target:
        nw = int(h * target)
        im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / target)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    # Límite estricto: <= 68 KB para la imagen 1200x675 (siempre < 100 KB como pidió el usuario)
    sizes = {"": 1200, "-800": 800, "-400": 400}
    limits = {"": 68_000, "-800": 42_000, "-400": 18_000}
    out = {}
    for suf, width in sizes.items():
        cur_w = width
        q = 78
        while True:
            r = im.resize((cur_w, round(cur_w * 9 / 16)), Image.LANCZOS)
            buf = io.BytesIO()
            r.save(buf, "WEBP", quality=q, method=6)
            if buf.tell() <= limits[suf]:
                break
            if q > 28:
                q -= 5
            elif cur_w > 640:
                cur_w = int(cur_w * 0.88)
            else:
                break
        p = outdir / f"{slug}{suf}.webp"
        p.write_bytes(buf.getvalue())
        out[suf] = buf.tell()
    return out


def job(slug, prompt, outdir):
    final = outdir / f"{slug}.webp"
    if final.exists() and final.stat().st_size <= 68_000:
        return slug, f"skip ({final.stat().st_size // 1024}KB)"
    rawp = RAW / f"{slug}.webp"
    if rawp.exists():
        b = rawp.read_bytes()
    else:
        last = None
        for _ in range(3):
            try:
                b = call(slug, prompt)
                break
            except Exception as e:
                last = e
        else:
            return slug, f"ERROR {last}"
        rawp.write_bytes(b)
    sizes = save_variants(slug, b, outdir)
    return slug, f"ok {sizes[''] // 1024}KB"


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "home"
    tasks = []
    if mode == "home":
        for s, p in HOME_PROMPTS.items():
            tasks.append((s, p, ROOT / "public/img/ambiente"))
        art_dir = ROOT / "src/content/articles"
        for slug in TOP_ARTICLE_SLUGS:
            f = art_dir / f"{slug}.json"
            if f.exists():
                a = json.loads(f.read_text())
                tasks.append((a["slug"], a["image"]["prompt"], ROOT / "public/img/articulos"))
    elif mode == "articles":
        for f in sorted((ROOT / "src/content/articles").glob("*.json")):
            a = json.loads(f.read_text())
            tasks.append((a["slug"], a["image"]["prompt"], ROOT / "public/img/articulos"))
    elif mode == "one":
        tasks.append((sys.argv[2], sys.argv[3], ROOT / "public/img/ambiente"))
    with cf.ThreadPoolExecutor(max_workers=10) as ex:
        for slug, status in ex.map(lambda t: job(*t), tasks):
            print(slug, status, flush=True)


if __name__ == "__main__":
    main()
