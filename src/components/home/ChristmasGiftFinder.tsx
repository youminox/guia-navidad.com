"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CATALOG,
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
  type AmazonProductRecommendation,
} from "@/lib/amazon";
import { trackClick } from "@/lib/client-constants";
import OpenChatButton from "@/components/OpenChatButton";

export type GiftTier = {
  key: string;
  label: string;
  budgetUsd: string;
  ageGroup: string;
  interests: string;
  img: string;
  alt: string;
  idealFor: string;
  reviewHref: string;
  productKey: keyof typeof CATALOG;
};

/**
 * Recomendador interactivo de Regalos de Navidad (por Edad, Intereses y Presupuesto) + Calculadora de Presupuesto Navideño en Amazon EE. UU. (clonado de PriceBlock.tsx de prunex1.com).
 */
export default function ChristmasGiftFinder({
  options,
}: {
  options: GiftTier[];
}) {
  const [k, setK] = useState(options[0].key);
  const [budgetPerPersonUsd, setBudgetPerPersonUsd] = useState(25);
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const p = options.find((o) => o.key === k) || options[0];
  const amzProd: AmazonProductRecommendation =
    CATALOG[p.productKey] || CATALOG.ANKER_POWERBANK_UNDER25;
  const amzUrl = buildAmazonUrl(amzProd, region);
  const storeName = region === "US" ? "Amazon.com" : "Amazon.es";

  const tierName =
    budgetPerPersonUsd <= 15
      ? "Stocking Stuffers & Detalles (< US$15)"
      : budgetPerPersonUsd <= 25
      ? "Amigo Secreto & Regalos < US$25"
      : budgetPerPersonUsd <= 55
      ? "Juguetes, Vasos Térmicos & Echo Dot (< US$50)"
      : "Regalos Principales: Kindle, Instax & Hogar";

  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1.1fr]">
      <div className="card card-static spot relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-drink/10 blur-3xl" />
        <div className="relative">
          <div
            className="inline-flex flex-wrap rounded-full bg-fxsky p-1 gap-1"
            role="tablist"
            aria-label="Selector de regalo de Navidad por edad, intereses y presupuesto"
          >
            {options.map((o) => (
              <button
                key={o.key}
                role="tab"
                type="button"
                aria-selected={o.key === k}
                onClick={() => setK(o.key)}
                className={`rounded-full px-3.5 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                  o.key === k
                    ? "bg-white text-fxbluedeep shadow"
                    : "text-[var(--muted)] hover:text-fxink"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>

          <div className="mt-6 grid items-center gap-6 sm:grid-cols-[1fr_1.15fr]">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-[240px] overflow-hidden rounded-2xl border border-[var(--line)] shadow-sm">
              <Image
                key={p.img}
                src={p.img}
                alt={p.alt}
                fill
                sizes="240px"
                className="object-cover"
                style={{ animation: "fadeup .45s ease both" }}
              />
            </div>
            <div>
              <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900">
                {amzProd.badge}
              </span>
              <p className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-fxink leading-snug">
                {amzProd.title.split("—")[0].trim()}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)] leading-relaxed">
                <strong className="text-fxink">¿Para quién es una buena opción?</strong>{" "}
                {p.idealFor}
              </p>
              <div className="mt-2.5 rounded-xl bg-fxsky p-2.5 text-xs">
                <p className="font-bold text-prune">
                  Presupuesto: {p.budgetUsd} · Edad: {p.ageGroup}
                </p>
                <p className="mt-0.5 font-semibold text-fxink">
                  Intereses: {p.interests}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={amzUrl}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              onClick={() =>
                trackClick(`calc-amazon-${p.key}`, {
                  article_slug: amzProd.id,
                  article_title: amzProd.title,
                  category: "amazon",
                  target_url: amzUrl,
                })
              }
              className="btn btn-buy shine flex-1 text-sm"
              data-magnetic
            >
              🎁 Ver precio en {storeName} ↗
            </a>
            <Link href={p.reviewHref} className="btn btn-ghost text-sm">
              Ver guía completa →
            </Link>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#0b1c12] via-[#07110b] to-[#260b0e] p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-fxlime/15 blur-3xl" />
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-fxlime">
          Filtro Interactivo por Presupuesto en Amazon Estados Unidos
        </p>
        <h3 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
          ¿Cuánto quieres gastar por persona en esta Navidad?
        </h3>
        <p className="mt-2 text-sm text-white/70">
          Desliza para ajustar tu presupuesto en dólares (US$) y descubre qué
          categoría de regalo ofrece la mejor relación calidad-sorpresa con
          envío rápido Amazon Prime.
        </p>
        <label
          htmlFor="budget-slider"
          className="mt-6 flex items-center justify-between text-sm font-semibold"
        >
          <span>Presupuesto máximo por regalo</span>
          <span className="rounded-full bg-white/10 px-3.5 py-1 font-display text-lg text-fxlime">
            US${budgetPerPersonUsd}
          </span>
        </label>
        <input
          id="budget-slider"
          type="range"
          min={10}
          max={150}
          step={5}
          value={budgetPerPersonUsd}
          onChange={(e) => setBudgetPerPersonUsd(Number(e.target.value))}
          className="mt-3 w-full accent-[#F59E0B]"
        />
        <div className="mt-1 flex justify-between text-[0.7rem] text-white/45">
          <span>US$10–$15 (Stocking)</span>
          <span>US$25 (Amigo Secreto)</span>
          <span>US$50 (Juguetes/Tech)</span>
          <span>US$100+ (Premium)</span>
        </div>

        <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
          {[
            ["Selección Ideal", tierName],
            [
              "Recibo de Regalo",
              "Gift Receipt (Sin precio)",
            ],
            ["Cambios Amazon", "Hasta el 31 de Enero"],
          ].map(([l, val], i) => (
            <div
              key={l}
              className={`glass flex flex-col-reverse p-3 ${
                i === 0 ? "border-fxlime/50 bg-fxlime/10" : ""
              }`}
            >
              <dt className="mt-1 text-[0.7rem] leading-tight text-white/60">
                {l}
              </dt>
              <dd
                className={`font-display font-extrabold ${
                  i === 0
                    ? "text-sm text-fxlime sm:text-base"
                    : "text-xs sm:text-base"
                }`}
              >
                {val}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 text-xs text-white/60">
          <span>
            {budgetPerPersonUsd <= 25
              ? "¡Rango estrella! Por menos de US$25 tienes más de 250 opciones top para Amigo Secreto, familia y oficina."
              : "Con este presupuesto accedes a los regalos tecnológicos, sets de LEGO, cámaras Instax y cafeteras más deseados."}
          </span>
          <OpenChatButton
            label="Pedir ideas personalizadas al Asesor IA"
            prompt={`Mi presupuesto es de US$${budgetPerPersonUsd} y me interesa la categoría "${p.label}". ¿Qué regalos de Navidad me recomiendas en Amazon Estados Unidos explicándome para quién es cada uno?`}
            className="text-fxlime font-bold hover:underline !bg-transparent !p-0"
          />
        </div>
      </div>
    </div>
  );
}
