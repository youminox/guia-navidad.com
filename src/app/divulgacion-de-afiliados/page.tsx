import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import {
  SITE_URL,
  SITE_NAME,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
} from "@/lib/content";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";

export const metadata: Metadata = {
  title: `Divulgación de Afiliados de Amazon | ${SITE_NAME}`,
  description: `Declaración de transparencia sobre enlaces de afiliado de Amazon Estados Unidos (${AMAZON_TAG_US}) y España (${AMAZON_TAG_ES}) en ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/divulgacion-de-afiliados/` },
};

export default function DivulgacionDeAfiliadosPage() {
  return (
    <SimplePage
      title="Divulgación de Afiliados de Amazon"
      crumb="Divulgación de afiliados"
      href="/divulgacion-de-afiliados/"
      intro="Transparencia total sobre cómo financiamos nuestras más de 1,200 guías gratuitas de regalos de Navidad."
    >
      <h2>1. Declaración Oficial de Afiliación con Amazon</h2>
      <p>
        <strong>{SITE_NAME}</strong> (<code>guia-navidad.com</code>),
        titularidad de <strong>{LEGAL_OWNER}</strong>, domiciliado en{" "}
        <strong>{LEGAL_LOCATION}</strong> (<a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        ), participa en el{" "}
        <strong>Programa de Afiliados de Amazon.com Associates</strong> (Estados
        Unidos y Global, con ID de rastreo oficial{" "}
        <code>{AMAZON_TAG_US}</code>) y en el{" "}
        <strong>Programa de Afiliados de Amazon EU</strong> (España, con ID de
        seguimiento oficial <code>{AMAZON_TAG_ES}</code>).
      </p>
      <p>
        <em>
          «En calidad de Afiliado de Amazon, Guia-Navidad.com obtiene ingresos
          por las compras adscritas que cumplen los requisitos aplicables.»
        </em>
      </p>

      <h2>2. ¿Te cuesta más caro comprar a través de nuestros enlaces?</h2>
      <p>
        <strong>No, nunca.</strong> El precio que pagas en{" "}
        <code>Amazon.com</code> o <code>Amazon.es</code> es exactamente el mismo
        (incluyendo ofertas de Black Friday, Cyber Monday, descuentos navideños y
        envío Prime) tanto si entras desde nuestras tarjetas de recomendación
        como si buscas el producto por tu cuenta. La pequeña comisión que
        sostiene este proyecto procede íntegramente del programa de afiliados de
        Amazon.
      </p>

      <h2>3. Independencia Editorial y Criterio de Recomendación</h2>
      <p>
        Nuestras recomendaciones de juguetes, tecnología, artículos para el
        hogar, regalos por menos de US$25 e ideas para el amigo secreto se basan
        estrictamente en:
      </p>
      <ul>
        <li>
          La adecuación real a la <strong>edad</strong>, los{" "}
          <strong>intereses</strong> y el <strong>presupuesto en dólares</strong>{" "}
          de cada persona.
        </li>
        <li>
          La explicación transparente de{" "}
          <strong>para quién es una buena opción</strong> cada producto y cuándo
          conviene elegir una alternativa.
        </li>
        <li>
          Las valoraciones verificadas de miles de compradores y la fiabilidad de
          entrega a tiempo para Navidad.
        </li>
      </ul>
    </SimplePage>
  );
}
