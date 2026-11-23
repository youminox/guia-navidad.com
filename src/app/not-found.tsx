import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { getContextualAmazonProducts } from "@/lib/amazon";

export default function NotFound() {
  const amz = getContextualAmazonProducts(
    "404",
    "regalos-por-presupuesto",
    "Regalos de Navidad por menos de US$25"
  );
  return (
    <>
      <Header />
      <main className="pt-[88px] pb-16">
        <div className="wrap max-w-3xl text-center py-12">
          <span className="eyebrow">Página no encontrada · 404</span>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold">
            Parece que este regalo ya se abrió antes de Nochebuena
          </h1>
          <p className="mt-4 text-lg text-[var(--muted)]">
            Explora nuestras más de 1,200 guías de regalos de Navidad en Amazon
            Estados Unidos según la edad, los intereses y el presupuesto de cada
            persona, desde regalos por menos de US$25 hasta ideas para el amigo
            secreto.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-buy shine">
              Volver al inicio
            </Link>
            <Link
              href="/regalos-por-presupuesto/regalos-de-navidad-por-menos-de-25-dolares-amazon/"
              className="btn btn-ghost"
            >
              Ver Regalos &lt; US$25 en Amazon →
            </Link>
          </div>
        </div>
        <div className="wrap">
          <AmazonAffiliateBox
            variant="showcase"
            sectionTitle={amz.sectionTitle}
            sectionSubtitle={amz.sectionSubtitle}
            products={amz.products}
            source="404"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
