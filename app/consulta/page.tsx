import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ContactForm from "../ContactForm";
import Logo from "../Logo";
import SkipLink from "../SkipLink";
import { email, siteUrl } from "../site";

const title = "Contanos tu idea | Juntando Pixels";
const description =
  "Contanos qué necesitás: una web, una tienda online o un sistema a medida. Te respondemos por email o WhatsApp.";
const image = {
  url: "/juntando-pixels-compartir.jpg",
  width: 1200,
  height: 630,
  alt: "Juntando Pixels"
};

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: `${siteUrl}/consulta`,
    siteName: "Juntando Pixels",
    images: [image],
    type: "website",
    locale: "es_AR"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image.url]
  },
  alternates: {
    canonical: "/consulta"
  },
  robots: {
    index: true,
    follow: true
  }
};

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
