import { useId } from "react";

/** Logotipo de Guia-Navidad.com: Caja de Regalo Carmesí + Cinta Dorada + Estrella de Navidad */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#14532D" />
          <stop offset="0.52" stopColor="#0A1811" />
          <stop offset="1" stopColor="#991B1B" />
        </linearGradient>
        <linearGradient id={`${id}box`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#DC2626" />
          <stop offset="1" stopColor="#991B1B" />
        </linearGradient>
        <linearGradient id={`${id}gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FEF08A" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${id}bg)`} />
      {/* Cuerpo de la caja de regalo */}
      <rect
        x="14"
        y="26"
        width="36"
        height="26"
        rx="4"
        fill={`url(#${id}box)`}
        stroke={`url(#${id}gold)`}
        strokeWidth="2"
      />
      {/* Tapa de la caja */}
      <rect
        x="12"
        y="20"
        width="40"
        height="7"
        rx="3"
        fill="#B91C1C"
        stroke={`url(#${id}gold)`}
        strokeWidth="2"
      />
      {/* Cinta vertical y horizontal dorada */}
      <rect x="29.5" y="20" width="5" height="32" fill={`url(#${id}gold)`} />
      <rect x="14" y="36.5" width="36" height="4.5" fill={`url(#${id}gold)`} />
      {/* Lazo superior */}
      <path
        d="M32 20 C24 11, 17 15, 23 20 Z M32 20 C40 11, 47 15, 41 20 Z"
        fill="none"
        stroke={`url(#${id}gold)`}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Estrella navideña superior */}
      <circle cx="32" cy="11" r="2.2" fill="#FEF08A" />
    </svg>
  );
}

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight">
      <LogoMark />
      <span>
        Guía-<span className={dark ? "text-fxlime" : "text-fxblue"}>Navidad</span>
        <span
          className={`ml-1.5 hidden text-[10px] font-bold uppercase tracking-[0.18em] sm:inline ${
            dark ? "text-white/60" : "text-[var(--muted)]"
          }`}
        >
          .com
        </span>
      </span>
    </span>
  );
}
