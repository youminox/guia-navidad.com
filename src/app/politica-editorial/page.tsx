import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import {
  SITE_URL,
  SITE_NAME,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
} from "@/lib/content";

export const metadata: Metadata = {
  title: `Política Editorial y Criterios de Selección | ${SITE_NAME}`,
  description: `Criterios con los que seleccionamos regalos de Navidad por edad, intereses y presupuesto en Amazon Estados Unidos en ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/politica-editorial/` },
};

export default function PoliticaEditorialPage() {
  return (
    <SimplePage
      title="Política Editorial y Metodología de Selección de Regalos"
      crumb="Política editorial"
      href="/politica-editorial/"
      intro="Cómo seleccionamos cada idea de regalo de Navidad para que aciertes según la edad, los intereses y el presupuesto de cada persona."
    >
      <h2>1. Dirección Editorial</h2>
      <p>
        Todo el contenido de <strong>{SITE_NAME}</strong> está dirigido y
        supervisado por <strong>{LEGAL_OWNER}</strong> (domiciliado en{" "}
        {LEGAL_LOCATION} · <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>).
        Nuestra misión es ofrecer una guía clara, honesta y práctica en español
        para quienes compran regalos de Navidad en Amazon Estados Unidos y
        España.
      </p>

      <h2>2. Los 4 Pilares de Nuestras Recomendaciones</h2>
      <ol>
        <li>
          <strong>Explicación clara de «¿Para quién es una buena opción?»:</strong>{" "}
          ningún regalo sirve para todo el mundo. En cada recomendación
          detallamos el perfil exacto del destinatario, qué problema resuelve o
          qué ilusión despierta y en qué contexto brilla más (bajo el árbol
          familiar, en un intercambio de oficina o como detalle de calcetín
          navideño).
        </li>
        <li>
          <strong>Adecuación por tramo de edad real:</strong> en juguetes y
          regalos infantiles separamos rigurosamente las etapas de desarrollo (
          <code>0–12 meses</code>, <code>1–2 años</code>, <code>3–5 años</code>,{" "}
          <code>6–8 años</code>, <code>9–12 años</code> y{" "}
          <code>adolescentes 13–18 años</code>), priorizando seguridad, valor
          creativo/STEM y durabilidad.
        </li>
        <li>
          <strong>Clasificación estricta por presupuesto en dólares (US$):</strong>{" "}
          organizamos nuestras selecciones en tramos reales de inversión (
          <code>menos de US$15</code>, <code>menos de US$25</code>,{" "}
          <code>menos de US$50</code> y <code>US$50 a US$150+</code>) para
          ayudar a cumplir las reglas de cualquier Amigo Secreto o presupuesto
          familiar.
        </li>
        <li>
          <strong>Disponibilidad Prime y facilidad de devolución:</strong>{" "}
          priorizamos productos con valoración superior a 4.6 estrellas en
          Amazon Estados Unidos, elegibles para envío rápido Prime y compatibles
          con recibo de regalo (<em>Gift Receipt</em>) y devolución navideña
          extendida hasta enero.
        </li>
      </ol>

      <h2>3. Revisión y Contacto</h2>
      <p>
        Si deseas sugerir la inclusión de una idea de regalo o reportar una
        actualización de catálogo en Amazon, puedes escribirnos directamente a{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
      </p>
    </SimplePage>
  );
}
