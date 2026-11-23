"use client";

import { useCallback, useRef, useState } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Escena arrastrable Antes ↔ Después clonada de DayNightSlider.tsx de prunex1.com: Regalo de Amigo Secreto / Detalle por Menos de US$25 vs Regalo Principal Estrella de US$50 a US$150 (Tecnología, Hogar y Juguetes). */
export default function BudgetGiftSlider() {
  const [v, setV] = useState(25);
  const [touched, setTouched] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const t = v / 100;
  const mid = clamp(1 - Math.abs(t - 0.5) * 2.4);
  const pro = clamp((t - 0.45) / 0.45);
  const fullGift = clamp((t - 0.55) / 0.4);

  const phase =
    t < 0.35
      ? "Opción A · Detalle e Ideas para el Amigo Secreto (< US$25)"
      : t < 0.68
      ? "Transición · Escalando de US$25 a Regalos Familiares de US$50–US$150"
      : "Opción B · Regalo Principal Estrella (Tecnología, Juguetes y Hogar)";

  const budgetReading = t < 0.45 ? "Menos de US$25" : "US$50 a US$150";

  const fromPointer = useCallback((clientX: number) => {
    const el = scene.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setV(Math.round(clamp((clientX - r.left) / r.width) * 100));
    setTouched(true);
  }, []);

  return (
    <div className="daynight bg-[#07110b] shadow-[0_40px_80px_-40px_rgba(20,50,30,0.7)]">
      <div
        ref={scene}
        className="relative aspect-[4/5] cursor-ew-resize select-none sm:aspect-[16/9]"
        onPointerDown={(e) => {
          if (e.pointerType === "mouse") e.preventDefault();
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          fromPointer(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1 || e.pointerType === "touch") {
            if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId))
              fromPointer(e.clientX);
          }
        }}
      >
        <svg
          viewBox="0 0 800 450"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <defs>
            <linearGradient id="dn-day" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f3e8d8" />
              <stop offset="1" stopColor="#faf7f2" />
            </linearGradient>
            <linearGradient id="dn-dusk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#881337" />
              <stop offset="0.55" stopColor="#b91c1c" />
              <stop offset="1" stopColor="#fde68a" />
            </linearGradient>
            <linearGradient id="dn-night" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#07110b" />
              <stop offset="0.7" stopColor="#0f291a" />
              <stop offset="1" stopColor="#260b0e" />
            </linearGradient>
            <radialGradient id="dn-lamp" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#f59e0b" stopOpacity="0.45" />
              <stop offset="1" stopColor="#b91c1c" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="450" fill="url(#dn-day)" />
          <rect width="800" height="450" fill="url(#dn-dusk)" opacity={mid} />
          <rect width="800" height="450" fill="url(#dn-night)" opacity={pro} />

          {/* Halo cálido navideño */}
          <circle cx="400" cy="230" r="240" fill="url(#dn-lamp)" opacity={pro} />

          {/* Superficie de mesa navideña */}
          <rect
            x="0"
            y="365"
            width="800"
            height="85"
            fill={pro > 0.5 ? "#121f17" : "#dfd3c0"}
          />

          {/* Escena Izquierda (< US$25 Amigo Secreto) vs Derecha (US$50–US$150 Regalo Principal) */}
          {pro < 0.5 ? (
            <g>
              {/* Caja compacta de Amigo Secreto (< US$25) */}
              <rect
                x="300"
                y="195"
                width="200"
                height="120"
                rx="14"
                fill="#b91c1c"
                stroke="#f59e0b"
                strokeWidth="3.5"
              />
              <rect x="386" y="195" width="28" height="120" fill="#f59e0b" />
              <rect x="300" y="243" width="200" height="24" fill="#f59e0b" />
              <text
                x="400"
                y="175"
                textAnchor="middle"
                fontFamily="Outfit, sans-serif"
                fontWeight="800"
                fontSize="16"
                fill="#881337"
              >
                🎁 Anker Power Bank · Burt&apos;s Bees · Juegos Cartas (&lt; US$25)
              </text>
            </g>
          ) : (
            <g opacity={fullGift}>
              {/* 3 Cajas de Regalos Principales (Juguetes + Tecnología + Hogar) */}
              <rect
                x="140"
                y="210"
                width="155"
                height="105"
                rx="12"
                fill="#14532d"
                stroke="#fef08a"
                strokeWidth="3"
              />
              <rect x="208" y="210" width="18" height="105" fill="#f59e0b" />
              <text x="217" y="196" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fef08a">
                🧸 LEGO / Instax
              </text>

              <rect
                x="315"
                y="180"
                width="170"
                height="135"
                rx="14"
                fill="#b91c1c"
                stroke="#fef08a"
                strokeWidth="3.5"
              />
              <rect x="388" y="180" width="24" height="135" fill="#f59e0b" />
              <text x="400" y="164" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fef08a">
                🎧 Kindle / Echo Dot
              </text>

              <rect
                x="505"
                y="210"
                width="155"
                height="105"
                rx="12"
                fill="#14532d"
                stroke="#fef08a"
                strokeWidth="3"
              />
              <rect x="573" y="210" width="18" height="105" fill="#f59e0b" />
              <text x="582" y="196" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fef08a">
                🏠 Keurig / Ninja
              </text>
            </g>
          )}

          {/* Caja de lectura inferior */}
          <rect
            x="170"
            y="322"
            width="460"
            height="34"
            rx="10"
            fill="#07110b"
            stroke="#f59e0b"
            strokeWidth="2"
          />
          <text
            x="400"
            y="344"
            textAnchor="middle"
            fontFamily="Outfit, sans-serif"
            fontWeight="800"
            fontSize="12.5"
            fill="#fef08a"
          >
            {pro > 0.5
              ? "Para hijos, pareja y padres: Kindle Paperwhite, Instax Mini 12, Keurig y Magna-Tiles"
              : "Para oficina, amigos y calcetines: Anker Power Bank, Burt's Bees y Stanley/Owala"}
          </text>
        </svg>

        <div className="pointer-events-none absolute left-4 top-4 rounded-2xl border border-white/30 bg-black/45 px-4 py-2 text-white backdrop-blur-md sm:left-6 sm:top-6">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white/75">
            {phase}
          </p>
          <p className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums">
            {budgetReading}
          </p>
        </div>
        <div className="pointer-events-none absolute right-4 top-4 max-w-[54%] rounded-2xl border border-white/30 bg-black/45 px-4 py-3 text-right text-white backdrop-blur-md sm:right-6 sm:top-6">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-fxlime">
            {pro > 0.5 ? "Para Quién: Familia Directa y Pareja" : "Para Quién: Amigo Secreto y Detalles"}
          </p>
          <p className="font-display text-sm font-bold leading-snug sm:text-lg">
            {pro > 0.5
              ? "Echo Dot 5.ª Gen, Kindle, Instax Mini 12 y Cafetera Keurig"
              : "Anker Power Bank, Set Burt's Bees y Juegos Familiares (< US$25)"}
          </p>
        </div>
        {!touched && (
          <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 animate-pulse whitespace-nowrap rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-fxink shadow-lg sm:bottom-5 sm:px-4 sm:py-2 sm:text-sm">
            ← Arrastra para comparar Regalos &lt; US$25 vs Regalos Principales US$50–US$150 →
          </div>
        )}
      </div>
      <div className="flex items-center gap-4 bg-[#07110b] px-5 py-4 text-white sm:px-7">
        <span className="text-xs font-bold whitespace-nowrap">🤫 &lt; US$25 (Amigo Secreto)</span>
        <label className="sr-only" htmlFor="dn-range">
          Comparador de regalos por presupuesto en Amazon
        </label>
        <input
          id="dn-range"
          type="range"
          min={0}
          max={100}
          value={v}
          onChange={(e) => {
            setV(Number(e.target.value));
            setTouched(true);
          }}
          aria-valuetext={`${phase}, ${budgetReading}`}
        />
        <span className="text-xs font-bold whitespace-nowrap text-fxlime">🎄 US$50–$150 (Familia)</span>
      </div>
    </div>
  );
}
