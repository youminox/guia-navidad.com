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
  title: `Sobre Nosotros y Carlos Lingan Borja | ${SITE_NAME}`,
  description: `Conoce la misión de ${SITE_NAME} y a su fundador ${LEGAL_OWNER} (${LEGAL_LOCATION}), especialistas en guías de regalos de Navidad en Amazon Estados Unidos.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <SimplePage
      title={`Sobre ${SITE_NAME}`}
      crumb="Sobre nosotros"
      href="/sobre-nosotros/"
      intro="Tu guía en español para encontrar regalos de Navidad en Amazon Estados Unidos según la edad, los intereses y el presupuesto de cada persona."
    >
      <h2>¿Por qué creamos {SITE_NAME}?</h2>
      <p>
        Encontrar el regalo de Navidad adecuado en el inmenso catálogo de Amazon
        Estados Unidos puede volverse abrumador cuando tienes que comprar para
        personas de distintas edades, gustos y presupuestos: desde el intercambio
        del Amigo Secreto de la oficina con tope de US$25 hasta los juguetes
        para niños y adolescentes o un detalle especial para el hogar de los
        padres y abuelos.
      </p>
      <p>
        <strong>{SITE_NAME}</strong> nació para resolver esa búsqueda en español
        claro, práctico y organizado en <strong>más de 1,200 guías</strong>:
        filtramos miles de opciones de juguetes, tecnología y artículos para el
        hogar, y en cada recomendación explicamos con precisión{" "}
        <strong>para quién es una buena opción</strong> junto con su enlace
        directo para consultar el precio y disponibilidad en Amazon.
      </p>

      <h2>Fundador y Dirección Editorial</h2>
      <ul>
        <li>
          <strong>Titular y Director Editorial:</strong> {LEGAL_OWNER}
        </li>
        <li>
          <strong>Domicilio:</strong> {LEGAL_LOCATION}
        </li>
        <li>
          <strong>Correo electrónico directo:</strong>{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        </li>
      </ul>
      <p>
        Además de nuestras guías especializadas, hemos desarrollado el{" "}
        <strong>Asesor de Regalos de Navidad IA</strong> integrado en la esquina
        inferior derecha de todas las páginas, disponible las 24 horas para
        ayudarte a elegir el regalo perfecto según edad, intereses y presupuesto.
      </p>
    </SimplePage>
  );
}
