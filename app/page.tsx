import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Guide from "./Guide";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import WhatsAppIcon from "./WhatsAppIcon";
import SkipLink from "./SkipLink";
import { email, siteUrl, whatsappGreeting, whatsappHref, whatsappNumber } from "./site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/"
  }
};

const contactHref = `mailto:${email}`;
const projectFormHref = "/consulta";

const navItems = [
  { label: "Qué hacemos", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Proceso", href: "#proceso" },
  { label: "Equipo", href: "#acerca" },
  { label: "Contacto", href: "#contacto" }
];

const customProducts = [
  "Paneles internos para equipos",
  "Dashboards y reportes",
  "Portales para clientes",
  "Turnos, pedidos y reservas",
  "Automatización de procesos",
  "MVPs para validar ideas"
];

const services = [
  {
    title: "Sitios web",
    text: "Para empresas y profesionales que necesitan mostrar qué hacen y que los puedan contactar."
  },
  {
    title: "Tiendas online",
    text: "Productos, carrito, medios de pago y envíos. Te la dejamos lista para vender."
  },
  {
    title: "Optimización técnica",
    text: "¿Tu sitio anda lento, da errores o no aparece en Google? Lo revisamos y lo corregimos."
  },
  {
    title: "Hosting y mantenimiento",
    text: "Migraciones, dominios, SSL, actualizaciones y soporte."
  },
  {
    title: "Diseño e identidad",
    text: "Interfaces, piezas gráficas y marca, para que todo se vea parte de lo mismo."
  },
  {
    title: "Foto, video y dron",
    text: "Fotos de marca, contenido para redes y tomas aéreas de productos, espacios u obras."
  }
];

const projects = [
  {
    name: "Domingo González & Cía",
    text: "Sitio institucional hecho desde cero: la empresa, sus productos y cómo contactarla.",
    href: "https://www.domgonsa.com.ar/",
    preview: "/project-previews/domingo-gonzalez.jpg"
  },
  {
    name: "SUA Catering",
    text: "Sitio completo y tienda online, con la carga y el orden de los productos.",
    href: "https://suacatering.com.ar/",
    preview: "/project-previews/sua-catering.jpg"
  },
  {
    name: "Flores Adry",
    text: "Optimización de la tienda y migración del hosting y de las aplicaciones del negocio.",
    href: "https://floresadry.com",
    preview: "/project-previews/flores-adry.jpg"
  },
  {
    name: "Grupo Nisen",
    text: "Coordinación y seguimiento del proyecto web.",
    href: "https://gruponisen.com.ar",
    preview: "/project-previews/grupo-nisen.jpg"
  },
  {
    name: "Frigorífico Federal S.A.",
    text: "Sitio web de la empresa.",
    href: "https://frigorificofederal.com",
    preview: "/project-previews/frigorifico-federal.jpg"
  },
  {
    name: "Soy Paula Martínez",
    text: "Sitio profesional: versión móvil, velocidad y usabilidad.",
    href: "https://soypaulamartinezok.com",
    preview: "/project-previews/soy-paula-martinez.jpg"
  }
];

const process = [
  {
    title: "Entendemos el problema",
    text: "Antes de diseñar o programar, ordenamos la idea, el objetivo y el tipo de usuario al que apunta el proyecto."
  },
  {
    title: "Definimos la solución",
    text: "Elegimos la arquitectura adecuada: sitio, tienda, panel interno, aplicación web o producto personalizado."
  },
  {
    title: "Diseñamos y desarrollamos",
    text: "Construimos una experiencia clara, responsive y fácil de usar, con foco en flujos reales y crecimiento futuro."
  },
  {
    title: "Publicamos y ajustamos",
    text: "Configuramos dominio, hosting, SSL, performance, SEO técnico y dejamos el producto listo para usarse."
  },
  {
    title: "Acompañamos",
    text: "Podemos seguir corrigiendo, mejorando y sumando nuevas funcionalidades después del lanzamiento."
  }
];

const team = [
  { title: "Desarrollo", text: "Sitios, tiendas, aplicaciones e integraciones." },
  { title: "Diseño gráfico", text: "Interfaces, identidad y piezas para cada canal." },
  { title: "Fotografía", text: "Institucional, de marca y de producto." },
  { title: "Video y dron", text: "Contenido para redes y tomas aéreas." }
];

const number = (index: number) => String(index + 1).padStart(2, "0");

export default function Home() {
  return (
    <>
      <SkipLink />
      <JsonLd />
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Services />
        <Projects />
        <WorkProcess />
        <Team />
        <NameStory />
        <FinalCta />
      </main>
      <Footer />
      <Guide />
    </>
  );
}

function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    image: `${siteUrl}/juntando-pixels-globo.jpg`,
    logo: `${siteUrl}/icon.png`,
    name: "Juntando Pixels",
    alternateName: ["JuntandoPixels", "Juntando Píxeles"],
    url: `${siteUrl}/`,
    email,
    ...(whatsappNumber ? { telephone: `+${whatsappNumber}` } : {}),
    description:
      "Aplicaciones a medida, sitios web, tiendas online, diseño y contenido audiovisual para empresas, comercios y profesionales.",
    areaServed: ["La Plata", "Buenos Aires", "Argentina"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "La Plata",
      addressRegion: "Buenos Aires",
      addressCountry: "AR"
    },
    founder: {
      "@type": "Person",
      name: "Juan Pablo Saráchaga"
    },
    knowsAbout: ["Aplicaciones a medida", ...services.map((service) => service.title)]
  };

  // Imagen cuadrada que preferimos para la miniatura de Google.
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: `${siteUrl}/`,
    name: "Juntando Pixels",
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${siteUrl}/juntando-pixels-globo.jpg`,
      width: 1200,
      height: 1200
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, webPage]) }}
    />
  );
}

function Header() {
  return (
    <header className="siteHeader container">
      <a className="brand" href="#inicio" aria-label="Juntando Pixels, inicio">
        <Logo />
      </a>
      <nav className="desktopNav" aria-label="Navegación principal">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="headerCta" href={projectFormHref}>
        Hablemos
        <ArrowUpRight size={17} aria-hidden="true" />
      </a>
      <MobileMenu items={navItems} />
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container heroGrid">
        <div>
          <h1>
            Hacemos webs, tiendas y sistemas a medida <span>en La Plata.</span>
          </h1>
          <p className="lead">
            Para empresas, comercios y profesionales que necesitan vender,
            mostrar lo que hacen u ordenar su trabajo.
          </p>
          <div className="actions">
            <a className="button primary" href={projectFormHref}>
              Iniciar proyecto
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
            <a className="button secondary" href="#proyectos">
              Ver trabajos realizados
            </a>
          </div>
        </div>

        <div className="heroArt" aria-hidden="true">
          <Image
            className="balloon"
            src="/globo-pixels.webp"
            alt=""
            width={1100}
            height={1250}
            priority
            sizes="(max-width: 900px) 86vw, 540px"
          />
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section container" id="servicios">
      <h2>Qué hacemos</h2>
      <article className="appPanel" id="aplicaciones">
        <div>
          <h3>Aplicaciones a medida</h3>
          <p>
            Cuando una web no alcanza, armamos el sistema completo: usuarios,
            permisos, pagos, reportes y lo que haga falta conectar.
          </p>
        </div>
        <ul>
          {customProducts.map((product) => (
            <li key={product}>{product}</li>
          ))}
        </ul>
      </article>
      <ul className="serviceList">
        {services.map((service) => (
          <li key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Projects() {
  return (
    <section className="section container" id="proyectos">
      <h2>Proyectos destacados</h2>
      <p className="sectionLead">
        Algunos los hicimos de forma directa y otros junto a agencias que nos
        sumaron para la parte técnica.
      </p>
      <div className="projectGrid">
        {projects.map((project) => (
          <a
            className="project"
            key={project.name}
            href={project.href}
            target="_blank"
            rel="noreferrer"
          >
            <div className="window">
              <div className="windowBar">
                <i />
                <i />
                <i />
                <span>{new URL(project.href).hostname.replace("www.", "")}</span>
              </div>
              <div className="shot">
                <Image
                  src={project.preview}
                  alt={`Página de inicio de ${project.name}`}
                  width={960}
                  height={600}
                  sizes="(max-width: 640px) 36vw, (max-width: 1000px) 44vw, 380px"
                />
              </div>
            </div>
            <div className="projectText">
              <h3>
                {project.name}
                <ArrowUpRight size={18} aria-hidden="true" />
              </h3>
              <p>{project.text}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function WorkProcess() {
  return (
    <section className="section container" id="proceso">
      <h2>Cómo trabajamos</h2>
      <ol className="timeline">
        {process.map((step, index) => (
          <li key={step.title}>
            <span className="mono">{number(index)}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Team() {
  return (
    <section className="section container teamGrid" id="acerca">
      <div>
        <h2>Un equipo para mirar cada proyecto desde varios frentes</h2>
        <p className="sectionLead">
          No tenés que coordinar a cuatro proveedores distintos. Sumamos solo lo que
          hace falta: a veces es una web completa con fotos y textos, y a veces es
          arreglar un checkout que no funciona.
        </p>
      </div>
      <ul className="teamList">
        {team.map((role) => (
          <li key={role.title}>
            <h3>{role.title}</h3>
            <p>{role.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function NameStory() {
  return (
    <section className="nameSection" id="nombre">
      <div className="container nameGrid crosses">
        <h2>
          ¿Por qué Juntando Pixels <span>y no Juntando Píxeles?</span>
        </h2>
        <div>
          <p className="nameLead">La respuesta corta es simple: porque nos gustó más.</p>
          <p>
            <strong>Pixels</strong> tiene ese toque spanglish que representa bastante
            bien lo que somos: una idea nacida acá, pero pensada para moverse sin
            tantas fronteras.
          </p>
          <p>
            Además, un pixel solo parece poca cosa. Pero cuando muchos se juntan,
            aparece una imagen.
          </p>
          <p>
            Y sí, también hay que decirlo: <strong>Juntando Pixels suena mejor</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="section container contactSection" id="contacto">
      <h2>¿Tenés una aplicación o producto digital en mente?</h2>
      <p className="sectionLead">
        No hace falta que lo tengas resuelto. Contanos la idea y te decimos cómo la
        encararíamos.
      </p>
      <div className="actions">
        <a className="button primary" href={projectFormHref}>
          Iniciar proyecto
          <ArrowUpRight size={19} aria-hidden="true" />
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
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footerRow">
        <Logo />
        <nav aria-label="Pie de página">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <p>
          La Plata, Argentina
          <br />© {new Date().getFullYear()} Juntando Pixels
        </p>
      </div>
    </footer>
  );
}
