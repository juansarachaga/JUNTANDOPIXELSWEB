import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ContactForm from "../ContactForm";
import Logo from "../Logo";
import SkipLink from "../SkipLink";
import { pageMetadata } from "../pageMetadata";
import { email } from "../site";

export const metadata = pageMetadata(
  "/consulta",
  "Contanos tu idea | Juntando Pixels",
  "Contanos qué necesitás: una web, una tienda online o un sistema a medida. Te respondemos por email o WhatsApp."
);

export default function ConsultaPage() {
  return (
    <>
      <SkipLink />
      <header className="siteHeader container">
        <Link href="/" className="brand" aria-label="Juntando Pixels, inicio">
          <Logo />
        </Link>
        <Link className="headerCta backLink" href="/">
          <ArrowLeft size={17} aria-hidden="true" />
          Volver
        </Link>
      </header>
      <main className="container consultGrid" id="contenido" tabIndex={-1}>
        <div>
          <h1>Contanos tu idea</h1>
          <p className="lead">
            Con estos datos ya podemos darte una primera respuesta. Si hay algo que
            todavía no sabés, no pasa nada.
          </p>
          <p className="consultMail">
            También podés escribirnos a <a href={`mailto:${email}`}>{email}</a>.
          </p>
        </div>
        <ContactForm email={email} />
      </main>
    </>
  );
}
