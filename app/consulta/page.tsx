import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ContactForm from "../ContactForm";
import HandArt from "../HandArt";
import { email } from "../site";

export const metadata: Metadata = {
  title: "Consulta de proyecto | Juntando Pixels",
  description:
    "Formulario de consulta para aplicaciones, productos digitales a medida, desarrollo web, tiendas online y soluciones digitales de Juntando Pixels.",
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
      <header className="siteHeader">
        <div className="container headerRow">
          <Link href="/" className="brand" aria-label="Juntando Pixels, inicio">
            <Image src="/juntando-pixels-logo-light.png" alt="" width={103} height={60} priority />
          </Link>
          <Link className="backLink" href="/">
            <ArrowLeft size={20} aria-hidden="true" />
            Volver
          </Link>
        </div>
      </header>
      <main className="consultGrid">
        <div className="consultAside">
          <h1>Contanos tu idea</h1>
          <p className="lead">
            Con estos datos ya podemos darte una primera respuesta. Si hay algo que
            todavía no sabés, no pasa nada.
          </p>
          <p>
            También podés escribirnos a <a href={`mailto:${email}`}>{email}</a>.
          </p>
          <HandArt />
        </div>
        <ContactForm email={email} />
      </main>
    </>
  );
}
