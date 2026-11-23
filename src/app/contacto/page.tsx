import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import OpenChatButton from "@/components/OpenChatButton";
import {
  SITE_URL,
  SITE_NAME,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
} from "@/lib/content";

export const metadata: Metadata = {
  title: `Contacto | ${SITE_NAME}`,
  description: `Ponte en contacto con ${LEGAL_OWNER} (${LEGAL_LOCATION}), titular de ${SITE_NAME}, en ${LEGAL_EMAIL} o consulta en vivo a nuestro Asesor de Regalos IA.`,
  alternates: { canonical: `${SITE_URL}/contacto/` },
};

export default function ContactoPage() {
  return (
    <SimplePage
      title="Contacto Oficial"
      crumb="Contacto"
      href="/contacto/"
      intro="¿Buscas una recomendación personalizada de regalo de Navidad en Amazon o deseas comunicarte con la dirección del portal?"
    >
      <h2>1. Datos de Contacto Directo</h2>
      <ul>
        <li>
          <strong>Titular responsable:</strong> {LEGAL_OWNER}
        </li>
        <li>
          <strong>Domicilio:</strong> {LEGAL_LOCATION}
        </li>
        <li>
          <strong>Correo electrónico oficial:</strong>{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        </li>
      </ul>

      <h2>2. Respuesta Instantánea con Nuestro Asesor de Regalos IA</h2>
      <p>
        Si necesitas ideas ahora mismo según la edad, los intereses y el
        presupuesto de la persona a la que vas a regalar (por ejemplo, regalos
        por menos de US$25 o ideas para el amigo secreto en Amazon Estados
        Unidos), abre nuestro chat interactivo:
      </p>
      <div className="my-6">
        <OpenChatButton
          label="Abrir Asesor de Regalos IA Ahora"
          prompt="Hola, quiero ayuda para elegir un regalo de Navidad en Amazon Estados Unidos según la edad, los intereses y mi presupuesto."
          className="btn btn-buy shine"
        />
      </div>
    </SimplePage>
  );
}
