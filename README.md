# Guía de Navidad — `guia-navidad.com`

Guía en español para encontrar **regalos de Navidad en Amazon Estados Unidos (`amazon.com`)** —con soporte dual automático para **Amazon España (`amazon.es`)**— según **la edad, los intereses y el presupuesto** de cada persona. Incluye ideas de **juguetes, tecnología y artículos para el hogar**, selecciones como **«regalos por menos de US$25»** o **«ideas para el amigo secreto»**, explicando en cada recomendación **para quién es una buena opción** con su enlace de afiliado oficial.

## Características Principales

- **1,212 Páginas de Contenido Sin Canibalización + 7 Páginas Legales/Institucionales (1,219 URLs indexables)**:
  - **12 Hubs Pilares de Categoría (`/[categoria]/`)**.
  - **1,000 Artículos Transaccionales (`/[categoria]/[slug]/`)** en 8 silos de productos Amazon (Regalos por Presupuesto, Amigo Secreto e Intercambios, Juguetes por Edad, Tecnología y Gadgets, Hogar y Cocina, Por Persona e Intereses, Reseñas de Regalos Amazon y Comparativas VS).
  - **200 Artículos SEO Informacionales (`/[categoria]/[slug]/`)** en 4 silos (Cómo Elegir el Regalo Perfecto, Organización y Presupuesto Navideño, Compras y Envíos Amazon Navidad y Tradiciones y Cenas de Navidad).
- **Sistema de Afiliados de Amazon en el 100 % de las Páginas**:
  - **Amazon Estados Unidos (Predeterminado)**: `guia-navidad-20`
  - **Amazon España (Conmutador Europa/ES)**: `guia-navidad-21`
  - Cada recomendación explica explícitamente **para quién es una buena opción** según edad, intereses y presupuesto en dólares (`US$`).
- **Imágenes Fotorrealistas y Diversas con ChatGPT Image API (< 100 KB)**:
  - Generadas vía Edge Function `guianavidad-images` en Supabase (`charlielingan`) con `gpt-image-1` (`quality: "medium"`).
  - Comprimidas en WebP `<= 68 KB` (siempre `< 100 KB`) con una matriz fotográfica anti-similitud de ángulos, lentes, iluminaciones y escenarios.
- **Diseño y Efectos Visuales de la Home (basados en `prunex1.com`)**:
  - Hero 3D Tilt + Partículas en Canvas + Buscador Instantáneo (`HeroSearch`), Doble Marquee, Mosaico Spotlight (`.spot`), `ScrollStory` con GSAP ScrollTrigger, Infografía SVG animada (`GiftMatchFormulaSvg`), Órbita de 8 Categorías (`GiftCategoryOrbit`), Contadores Animados (`MetricsCounters`), Comparador Antes/Después (`BudgetGiftSlider`), `MomentsCarousel`, Selector Interactivo (`ChristmasGiftFinder`) y Smooth Scroll con Lenis.
- **Chat Online IA (Modelo Mini Predeterminado) + Panel Admin en `charlielingan.com`**:
  - Edge Function `guianavidad-chat` en Supabase con **`gpt-4o-mini`** predeterminado.
  - Registrado en el panel administrador de `charlielingan.com` bajo el apartado **`guia-navidad.com`**.
- **Titularidad Legal**:
  - **Titular**: **CARLOS LINGAN BORJA**
  - **Domicilio**: **Lima, Perú**
  - **Email**: **`info@charlielingan.com`**
