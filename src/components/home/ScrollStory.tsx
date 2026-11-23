"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  {
    n: "01",
    t: "Fija tu presupuesto en dólares: menos de US$15, US$25, US$50 o US$100+",
    d: "Empieza definiendo cuánto quieres invertir. En Amazon Estados Unidos encuentras joyas prácticas por menos de US$25 (como baterías Anker, juegos familiares o vasos térmicos) que causan mejor impresión que regalos caros sin utilidad.",
  },
  {
    n: "02",
    t: "Filtra por la edad exacta del destinatario (bebés, niños, teens o adultos)",
    d: "Un niño de 4 años disfruta bloques magnéticos STEM (Magna-Tiles), uno de 9 años prefiere sets creativos de LEGO y un adolescente de 14 años sueña con una cámara Fujifilm Instax Mini 12 o audífonos inalámbricos.",
  },
  {
    n: "03",
    t: "Conecta con sus intereses: juguetes, tecnología o confort para el hogar",
    d: "Cada recomendación de nuestra guía explica explícitamente para quién es una buena opción: desde un Echo Dot o Kindle Paperwhite para amantes de la tecnología y lectura hasta una cafetera Keurig o masajeador Shiatsu para los padres.",
  },
  {
    n: "04",
    t: "Aprovecha Envío Prime y el Recibo de Regalo (Gift Receipt) sin mostrar el precio",
    d: "Marca la casilla 'This is a gift' al comprar en Amazon EE. UU.: el destinatario recibe su regalo a tiempo antes de Nochebuena con un código QR para cambios extendidos hasta el 31 de enero sin ver jamás cuánto pagaste.",
  },
];

/** Escena fijada con GSAP ScrollTrigger clonada de prunex1.com: muestra los 4 pasos para elegir el regalo de Navidad perfecto en Amazon EE. UU. */
export default function ScrollStory() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    let io: IntersectionObserver | null = null;

    const init = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const q = gsap.utils.selector(el);
        if (reduce) {
          gsap.set(q(".step"), { opacity: 1 });
          gsap.set(q(".bar"), { scaleX: 1 });
          gsap.set(q(".phone-alert, .night, .sound-wave"), { opacity: 1 });
          return;
        }
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=2200",
            scrub: 0.7,
            pin: q(".pin")[0],
            anticipatePin: 1,
          },
        });
        tl.to(q(".step-0"), { opacity: 1, duration: 0.2 }, 0)
          .to(
            q(".step-0 .dot"),
            { backgroundColor: "#B91C1C", color: "#fff", duration: 0.2 },
            0
          )
          .fromTo(
            q(".piano-key-press"),
            { y: 0 },
            { y: -12, duration: 0.6 },
            0.1
          )
          .to(q(".step-0"), { opacity: 0.75, duration: 0.2 }, 1)
          .to(q(".step-1"), { opacity: 1, duration: 0.2 }, 1)
          .to(
            q(".step-1 .dot"),
            { backgroundColor: "#14532D", color: "#fff", duration: 0.2 },
            1
          )
          .to(
            q(".hammer-arm"),
            { rotate: -8, svgOrigin: "200 165", duration: 0.5 },
            1.15
          )
          .to(q(".sound-wave"), { opacity: 0.65, scaleX: 0.6, duration: 0.5 }, 1.25)
          .to(q(".step-1"), { opacity: 0.75, duration: 0.2 }, 2)
          .to(q(".step-2"), { opacity: 1, duration: 0.2 }, 2)
          .to(
            q(".step-2 .dot"),
            { backgroundColor: "#F59E0B", color: "#1e1206", duration: 0.2 },
            2
          )
          .to(
            q(".pedal-lever"),
            { scale: 1.05, svgOrigin: "200 355", duration: 0.7 },
            2.05
          )
          .to(q(".sound-wave"), { opacity: 1, scaleX: 1, duration: 0.5 }, 2.1)
          .to(q(".stand-bars"), { opacity: 1, duration: 0.6 }, 2.4)
          .to(q(".step-2"), { opacity: 0.75, duration: 0.2 }, 3.1)
          .to(q(".step-3"), { opacity: 1, duration: 0.2 }, 3.1)
          .to(
            q(".step-3 .dot"),
            { backgroundColor: "#B91C1C", color: "#fff", duration: 0.2 },
            3.1
          )
          .to(q(".night"), { opacity: 1, duration: 0.6 }, 3.1)
          .to(q(".phone-alert"), { opacity: 1, y: 0, duration: 0.5 }, 3.3)
          .to(q(".done"), { opacity: 1, y: 0, duration: 0.4 }, 3.4)
          .to(q(".bar"), { scaleX: 1, duration: 3.8 }, 0);
      }, el);
    };

    io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io?.disconnect();
          init();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io?.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <section
      id="ruta-regalo"
      ref={root}
      className="relative bg-gradient-to-b from-white via-fxsky to-white"
    >
      <div className="pin flex min-h-[100svh] items-center overflow-hidden py-10 lg:py-14">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <span className="eyebrow">El Método para Acertar en Navidad sin Estrés</span>
            <h2 className="section-title mt-3">
              Cuatro filtros.{" "}
              <span className="text-prune">De no saber qué regalar a elegir el favorito debajo del árbol.</span>
            </h2>
            <div className="mt-4 h-1.5 w-full max-w-sm overflow-hidden rounded bg-[var(--line)]">
              <div className="bar h-full origin-left scale-x-0 bg-gradient-to-r from-fxblue via-drinklight to-prune" />
            </div>
            <ol className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
              {STEPS.map((s, i) => (
                <li
                  key={s.n}
                  className={`step step-${i} flex gap-4`}
                  style={{ opacity: 0.78 }}
                >
                  <span className="dot grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white font-display font-extrabold text-fxink shadow-md">
                    {s.n}
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold sm:text-xl">
                      {s.t}
                    </p>
                    <p className="text-sm text-[#5c4b3e] sm:text-base">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p
              className="done mt-5 hidden text-sm text-[var(--muted)] sm:block"
              style={{ opacity: 0, transform: "translateY(10px)" }}
            >
              Consejo de experto en Amazon EE. UU.: las compras realizadas entre
              el 1 de noviembre y el 31 de diciembre cuentan con ventana
              extendida de devolución gratuita hasta el 31 de enero.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[360px] lg:max-w-[420px]">
            <svg
              viewBox="0 0 400 440"
              className="relative w-full drop-shadow-[0_30px_50px_rgba(185,28,28,0.22)]"
              role="img"
              aria-label="Animación interactiva de selección de regalos de Navidad por presupuesto, edad e intereses en Amazon Estados Unidos"
            >
              <defs>
                <linearGradient id="ss-day" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#faf7f2" />
                  <stop offset="1" stopColor="#f3e8d8" />
                </linearGradient>
                <linearGradient id="ss-night" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#07110b" />
                  <stop offset="0.65" stopColor="#14532d" />
                  <stop offset="1" stopColor="#3b0a11" />
                </linearGradient>
                <clipPath id="ss-panel">
                  <rect x="0" y="0" width="400" height="440" rx="36" />
                </clipPath>
              </defs>
              <g clipPath="url(#ss-panel)">
                <rect width="400" height="440" fill="url(#ss-day)" />
                <rect
                  className="night"
                  width="400"
                  height="440"
                  fill="url(#ss-night)"
                  opacity="0"
                />

                {/* Tapa del Regalo Navideño que se abre con el scroll */}
                <g className="hammer-arm">
                  <rect
                    x="105"
                    y="150"
                    width="190"
                    height="32"
                    rx="8"
                    fill="#b91c1c"
                    stroke="#f59e0b"
                    strokeWidth="3"
                  />
                  <rect x="188" y="150" width="24" height="32" fill="#f59e0b" />
                  <path
                    d="M200 150 C175 118, 148 130, 175 150 Z M200 150 C225 118, 252 130, 225 150 Z"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <text
                    x="200"
                    y="112"
                    textAnchor="middle"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="800"
                    fontSize="10.5"
                    fill="#b91c1c"
                  >
                    EDAD + INTERESES + PRESUPUESTO US$
                  </text>
                </g>

                {/* Cuerpo de la Caja de Regalo + Iconos de Categorías */}
                <rect
                  x="115"
                  y="186"
                  width="170"
                  height="136"
                  rx="14"
                  fill="#991b1b"
                  stroke="#f59e0b"
                  strokeWidth="3"
                />
                <rect x="188" y="186" width="24" height="136" fill="#f59e0b" />
                <rect x="115" y="242" width="170" height="22" fill="#f59e0b" />

                {/* Tarjetas de Categorías Emergentes */}
                <g className="piano-key-press">
                  <rect
                    x="48"
                    y="206"
                    width="95"
                    height="46"
                    rx="10"
                    fill="#ffffff"
                    stroke="#14532d"
                    strokeWidth="2"
                  />
                  <text x="95" y="226" textAnchor="middle" fontSize="11" fontWeight="800" fill="#14532d">
                    🧸 Juguetes
                  </text>
                  <text x="95" y="242" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#61574c">
                    0 a 17 Años
                  </text>

                  <rect
                    x="257"
                    y="206"
                    width="95"
                    height="46"
                    rx="10"
                    fill="#ffffff"
                    stroke="#b91c1c"
                    strokeWidth="2"
                  />
                  <text x="304" y="226" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b91c1c">
                    🎧 Tecnología
                  </text>
                  <text x="304" y="242" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#61574c">
                    Echo · Kindle
                  </text>
                </g>

                {/* Línea de Presupuesto */}
                <line
                  className="sound-wave"
                  x1="64"
                  y1="336"
                  x2="336"
                  y2="336"
                  stroke="#f59e0b"
                  strokeWidth="3.5"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                  opacity="0.45"
                />

                {/* Base de Envío Amazon Prime */}
                <g className="pedal-lever">
                  <rect
                    x="85"
                    y="352"
                    width="230"
                    height="36"
                    rx="10"
                    fill="#14532d"
                    stroke="#fef08a"
                    strokeWidth="2"
                  />
                  <text
                    x="200"
                    y="374"
                    textAnchor="middle"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="800"
                    fontSize="11"
                    fill="#fef08a"
                  >
                    &lt; US$15 · &lt; US$25 · &lt; US$50 · AMIGO SECRETO
                  </text>
                </g>

                {/* Badge Superior de Envío Prime & Gift Receipt */}
                <g
                  className="phone-alert"
                  opacity="0"
                  transform="translate(55 18)"
                >
                  <rect
                    width="290"
                    height="46"
                    rx="14"
                    fill="#ffffff"
                    stroke="#F59E0B"
                    strokeWidth="2.5"
                  />
                  <circle cx="24" cy="23" r="13" fill="#F59E0B" />
                  <text
                    x="24"
                    y="27"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fill="#141413"
                  >
                    🎁
                  </text>
                  <text
                    x="44"
                    y="19"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="800"
                    fontSize="11.5"
                    fill="#141413"
                  >
                    Amazon US Prime + Recibo de Regalo
                  </text>
                  <text
                    x="44"
                    y="34"
                    fontFamily="Inter, sans-serif"
                    fontWeight="600"
                    fontSize="10"
                    fill="#881337"
                  >
                    Explica para quién es ideal · Cambio hasta 31 Ene
                  </text>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
