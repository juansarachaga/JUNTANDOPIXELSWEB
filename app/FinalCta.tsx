import WhatsAppIcon from "./WhatsAppIcon";
import {
  contactHref,
  email,
  projectFormHref,
  whatsappGreeting,
  whatsappHref,
  whatsappNumber
} from "./site";

export default function FinalCta() {
  return (
    <section className="contactSection" id="contacto">
      <div className="container contactInner">
        <div>
          <h2>¿Tenés una idea dando vueltas?</h2>
          <p className="sectionLead">
            No hace falta que lo tengas resuelto. Contanos la idea y te decimos cómo la
            encararíamos.
          </p>
          <div className="actions">
            <a className="button primary" href={projectFormHref}>
              Contanos tu idea
            </a>
            {whatsappNumber ? (
              <a
                className="button secondary"
                href={whatsappHref(whatsappGreeting)}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            ) : null}
            <a className="button secondary" href={contactHref}>
              {email}
            </a>
          </div>
        </div>
        <a className="ideaNote" href={projectFormHref}>
          Acá va tu idea
        </a>
      </div>
    </section>
  );
}
