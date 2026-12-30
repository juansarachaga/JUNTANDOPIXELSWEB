import type { Metadata } from "next";
import Link from "next/link";
import Logo from "./Logo";
import Mascot from "./Mascot";

export const metadata: Metadata = {
  title: "Página no encontrada | Juntando Pixels"
};

export default function NotFound() {
  return (
    <>
      <header className="siteHeader container">
        <Link href="/" className="brand" aria-label="Juntando Pixels, inicio">
          <Logo />
        </Link>
      </header>
      <main className="container notFound">
        <Mascot />
        <div>
          <h1>Esta página se voló</h1>
          <p className="lead">
            La dirección cambió o no existe. Desde el inicio podés encontrar lo que
            buscabas, o escribinos y te ayudamos.
          </p>
          <div className="actions">
            <Link className="button primary" href="/">
              Ir al inicio
            </Link>
            <Link className="button secondary" href="/consulta">
              Escribirnos
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
