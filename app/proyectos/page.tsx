import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import FinalCta from "../FinalCta";
import Guide from "../Guide";
import SiteFooter from "../SiteFooter";
import SiteHeader from "../SiteHeader";
import SkipLink from "../SkipLink";
import WhatsAppIcon from "../WhatsAppIcon";
import { pageMetadata } from "../pageMetadata";
import { projects } from "../projects";
import { whatsappHref } from "../site";

export const metadata = pageMetadata(
  "/proyectos",
  "Proyectos y opiniones de clientes | Juntando Pixels",
  "Webs, tiendas online y sistemas en los que trabajamos: Flores Adry, SUA Catering, Domingo González, Grupo Nisen, Frigorífico Federal y Soy Paula Martínez."
);

export default function ProyectosPage() {
  return (
    <>
      <SkipLink />
      <SiteHeader current="/proyectos" />
      <main id="contenido" tabIndex={-1}>
        <div className="container pageIntro">
          <h1>Proyectos</h1>
          <p className="lead">
            Algunos los hicimos de forma directa y otros junto a agencias que nos sumaron
            para la parte técnica. En cada uno te contamos qué hicimos nosotros y, si el
            cliente nos dejó su opinión, también la vas a leer ahí.
          </p>
        </div>
        <div className="container caseList">
          {projects.map((project, index) => (
            <article className="case" id={project.slug} key={project.slug}>
              <div className="caseShots">
                <Image
                  className="casePc"
                  src={`/project-previews/detalle/${project.slug}.jpg`}
                  alt={`${project.name} en computadora`}
                  width={1600}
                  height={1000}
                  priority={index === 0}
                  sizes="(max-width: 860px) 92vw, 700px"
                />
                <Image
                  className="casePhone"
                  src={`/project-previews/detalle/${project.slug}-celular.jpg`}
                  alt={`${project.name} en celular`}
                  width={560}
                  height={940}
                  sizes="(max-width: 860px) 26vw, 180px"
                />
              </div>
              <div className="caseText">
                <h2>{project.name}</h2>
                <p>{project.about}</p>
                <h3>Qué hicimos</h3>
                <ul>
                  {project.work.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a
                  className="caseLink"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visitar el sitio
                  <ArrowUpRight size={18} aria-hidden="true" />
                  <span className="srOnly"> de {project.name}, se abre en otra pestaña</span>
                </a>
              </div>
              {project.review ? (
                <div className="review">
                  <div className="clientLogo">
                    <Image
                      src={project.review.logo}
                      alt={project.name}
                      fill
                      sizes="(max-width: 640px) 150px, 230px"
                    />
                  </div>
                  <figure>
                    <blockquote>“{project.review.text}”</blockquote>
                    <figcaption>
                      <strong>{project.review.name}</strong>
                      {project.name}
                    </figcaption>
                  </figure>
                </div>
              ) : null}
            </article>
          ))}
        </div>
        <div className="container askReview">
          <div>
            <h2>¿Trabajaste con nosotros?</h2>
            <p>Contanos cómo te fue. Con tu permiso, lo sumamos a esta página.</p>
          </div>
          <a
            className="button secondary"
            href={whatsappHref("Hola Juntando Pixels, quiero dejarles mi opinión: ")}
            target="_blank"
            rel="noreferrer"
            data-origen="opinion"
          >
            <WhatsAppIcon />
            Dejar mi opinión
          </a>
        </div>
        <FinalCta />
      </main>
      <SiteFooter />
      <Guide />
    </>
  );
}
