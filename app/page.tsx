import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import HandArt from "./HandArt";
import MobileMenu from "./MobileMenu";
import PixelBoard from "./PixelBoard";
import WhatsAppIcon from "./WhatsAppIcon";
import { email, siteUrl, whatsappGreeting, whatsappHref, whatsappNumber } from "./site";

const contactHref = `mailto:${email}`;
const projectFormHref = "/consulta";

const navItems = [
  { label: "Trabajos", href: "#proyectos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Aplicaciones", href: "#aplicaciones" },
  { label: "Equipo", href: "#acerca" },
  { label: "Proceso", href: "#proceso" }
];

const featuredProjects = [
  {
    name: "Flores Adry",
    text: "Optimización de la tienda y migración del hosting y de las aplicaciones del negocio.",
    tech: "WordPress y WooCommerce",
    href: "https://floresadry.com",
    preview: "/project-previews/flores-adry.jpg",
    width: 960,
    height: 600,
    tone: "toneAdry"
  },
  {
    name: "Domingo González & Cía",
    text: "Sitio institucional hecho desde cero: la empresa, sus productos y cómo contactarla.",
    tech: "Next.js",
    href: "https://www.domgonsa.com.ar/",
    preview: "/project-previews/domingo-gonzalez.jpg",
    width: 960,
    height: 600,
    tone: "toneDomingo"
  },
  {
    name: "SUA Catering",
    text: "Sitio completo y tienda online, con la carga y el orden de los productos.",
    tech: "WordPress y WooCommerce",
    href: "https://suacatering.com.ar/",
    preview: "/project-previews/sua-catering.jpg",
    width: 946,
    height: 452,
    tone: "toneSua"
  }
];

const secondaryProjects = [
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
    title: "Arreglos y mejoras",
    text: "¿Tu sitio anda lento, da errores o no aparece en Google? Lo revisamos y lo corregimos."
  },
  {
    title: "Hosting, dominio y mantenimiento",
    text: "Nos ocupamos de la parte técnica: SSL, redirecciones, actualizaciones y soporte."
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

const customProducts = [
  "Paneles internos para equipos",
  "Turnos, pedidos y reservas",
  "Portales para clientes",
  "Reportes y tableros",
  "Automatización de tareas",
  "Primeras versiones para probar una idea"
];

const process = [
  {
    title: "Charlamos",
    text: "Nos contás qué necesitás, para quién es y qué tenés hoy."
  },
  {
    title: "Definimos",
    text: "Elegimos juntos el formato, las pantallas y la tecnología."
  },
  {
    title: "Construimos",
    text: "Diseñamos y programamos, con foco en que sea fácil de usar."
  },
  {
    title: "Publicamos",
    text: "Dominio, hosting, SSL y SEO técnico. Después seguimos con ajustes y mejoras."
  }
];

export default function Home() {
  return (
    <>
      <JsonLd />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Services />
        <CustomProducts />
        <About />
        <NameStory />
        <WorkProcess />
        <FinalCta />
      </main>
      <Footer />
      {whatsappNumber ? (
        <a
          className="whatsappFloat"
          href={whatsappHref(whatsappGreeting)}
          target="_blank"
          rel="noreferrer"
          aria-label="Escribinos por WhatsApp"
        >
          <WhatsAppIcon size={30} />
        </a>
      ) : null}
    </>
  );
}

function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Juntando Pixels",
    alternateName: [
      "JuntandoPixels",
      "juntando pixels",
      "juntando pixeles"
    ],
    url: `${siteUrl}/`,
    email,
    description:
      "Consultora digital de La Plata orientada a aplicaciones web, productos digitales personalizados, desarrollo web, eCommerce, software, diseño y contenido audiovisual.",
    areaServed: [
      "La Plata",
      "Buenos Aires",
      "Argentina"
    ],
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
    serviceType: [
      "Desarrollo web",
      "Programacion web",
      "Aplicaciones web",
      "Productos digitales personalizados",
      "Tiendas online",
      "eCommerce",
      "Software a medida",
      "SEO tecnico"
    ],
    knowsAbout: [
      "Juntando Pixels",
      "JuntandoPixels",
      "juntando pixels",
      "juntando pixeles",
      "aplicaciones web",
      "productos digitales personalizados",
      "productos digitales a medida",
      "software personalizado",
      "desarrollo web",
      "desarrollo web La Plata",
      "desarrollo web la plata buenos aires",
      "programacion La Plata Buenos Aires",
      "programacion la plata buenos aires",
      "eCommerce",
      "software a medida",
      "WordPress",
      "WooCommerce",
      "Next.js",
      "SEO técnico",
      "contenido audiovisual"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function Header() {
  return (
    <header className="siteHeader">
      <div className="container headerRow">
        <a className="brand" href="#inicio" aria-label="Juntando Pixels, inicio">
          <Image src="/juntando-pixels-logo-light.png" alt="" width={103} height={60} priority />
        </a>
        <nav className="desktopNav" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="button headerCta" href={projectFormHref}>
          Contanos tu idea
        </a>
        <MobileMenu items={[...navItems, { label: "Contacto", href: "#contacto" }]} />
      </div>
    </header>
  );
}

function ContactButtons({ showWork = false }: { showWork?: boolean }) {
  return (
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
      ) : showWork ? (
        <a className="button secondary" href="#proyectos">
          Ver trabajos
        </a>
      ) : (
        <a className="button secondary" href={contactHref}>
          <Mail size={20} aria-hidden="true" />
          Email
        </a>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container heroGrid">
        <div className="heroCopy">
          <h1>
            <span>Webs,</span> <span>tiendas y</span> <span>sistemas</span>{" "}
            <span>a medida</span>
          </h1>
          <p className="lead">
            Somos un equipo de La Plata. Diseñamos, programamos y publicamos, y
            seguimos estando cuando hay que cambiar algo.
          </p>
          <ContactButtons showWork />
        </div>
        <HandArt />
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="proyectos">
      <div className="container projectsIntro">
        <h2 className="display">Trabajos que están online</h2>
        <p>
          Algunos los hicimos de forma directa y otros junto a agencias que nos
          sumaron para la parte técnica. Entrá y probalos.
        </p>
      </div>

      <div className="projectStack">
        {featuredProjects.map((project) => (
          <article className={`projectPanel ${project.tone}`} key={project.name}>
            <a
              className="container projectLink"
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              <div className="projectText">
                <h3>{project.name}</h3>
                <p>{project.text}</p>
                <p className="projectTech">{project.tech}</p>
                <span className="visit">
                  Ver el sitio
                  <ArrowUpRight size={24} aria-hidden="true" />
                </span>
              </div>
              <Image
                src={project.preview}
                alt={`Página de inicio de ${project.name}`}
                width={project.width}
                height={project.height}
                sizes="(max-width: 900px) 92vw, 760px"
              />
            </a>
          </article>
        ))}
      </div>

      <div className="container moreProjects">
        <h3>También participamos en</h3>
        <ul>
          {secondaryProjects.map((project) => (
            <li key={project.name}>
              <a href={project.href} target="_blank" rel="noreferrer">
                <Image
                  src={project.preview}
                  alt=""
                  width={960}
                  height={600}
                  sizes="(max-width: 700px) 38vw, 380px"
                />
                <span>
                  <strong>{project.name}</strong>
                  {project.text}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="servicesSection" id="servicios">
      <h2 className="container display">Qué hacemos</h2>
      <ul>
        {services.map((service) => (
          <li key={service.title}>
            <div className="container serviceRow">
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CustomProducts() {
  return (
    <section className="appsSection" id="aplicaciones">
      <div className="container appsGrid">
        <div className="appsCopy">
          <h2 className="display">¿Lo manejás con planillas y mensajes?</h2>
          <p className="lead">
            Puede ser una aplicación. Armamos el sistema completo: usuarios,
            permisos, pagos, reportes y lo que haga falta conectar.
          </p>
          <a className="button light" href={projectFormHref}>
            Quiero pensar una app
          </a>
        </div>
        <ul className="appTiles">
          {customProducts.map((product) => (
            <li key={product}>{product}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="aboutSection" id="acerca">
      <div className="container">
        <h2 className="display">
          Programación, diseño, foto y video. Un solo equipo.
        </h2>
        <div className="aboutText">
          <p>
            En Juntando Pixels trabajamos desarrolladores, diseñadores gráficos,
            fotógrafos y gente de video. No tenés que coordinar a cuatro
            proveedores distintos para sacar un proyecto adelante.
          </p>
          <p>
            Sumamos solo lo que hace falta: a veces es una web completa con fotos y
            textos, y a veces es arreglar un checkout que no funciona.
          </p>
          <p>
            Trabajamos con Next.js, React, TypeScript, Node.js, WordPress y
            WooCommerce.
          </p>
        </div>
      </div>
    </section>
  );
}

// Un mate en pixels: cada letra es un color, el punto es vacío.
const matePixels = [
  "..........kk",
  ".........ss.",
  "........ss..",
  "..g.g.gss...",
  "..ggggssgg..",
  ".mmmmmmmmmm.",
  ".mmmmmmmmmm.",
  "..oooooood..",
  "..ohoooood..",
  ".oohooooood.",
  "oohooooooodd",
  "oohooooooodd",
  "oooooooooddd",
  ".oooooooddd.",
  "..oooodddd..",
  "...mmmmmm..."
];

const mateColors: Record<string, string> = {
  k: "#1f2a30",
  s: "#6d7b83",
  g: "#16803f",
  m: "#f4f6f7",
  o: "#7a3b1a",
  h: "#b8693a",
  d: "#54260f"
};

function NameStory() {
  return (
    <section className="nameSection" id="nombre">
      <div className="container nameGrid">
        <svg viewBox="0 0 12 16" role="img" aria-label="Un mate dibujado con pixels">
          {matePixels.flatMap((row, y) =>
            [...row].map((cell, x) =>
              cell === "." ? null : (
                <rect
                  key={`${x}-${y}`}
                  x={x}
                  y={y}
                  width="1.02"
                  height="1.02"
                  fill={mateColors[cell]}
                />
              )
            )
          )}
        </svg>
        <div className="prose">
          <h2 className="display">¿Por qué Pixels y no Píxeles?</h2>
          <p>La respuesta corta: porque nos gustó más.</p>
          <p>
            La larga: tiene ese toque spanglish que nos representa bastante bien,
            una idea nacida acá pero pensada para moverse sin tantas fronteras. Y
            además, un pixel solo parece poca cosa, pero cuando muchos se juntan
            aparece una imagen. Con las ideas pasa algo parecido.
          </p>
          <p>
            Y sí, también hay que decirlo: <strong>suena mejor</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}

function WorkProcess() {
  return (
    <section className="processSection" id="proceso">
      <div className="container">
        <h2 className="display">Cómo trabajamos</h2>
        <ol>
          {process.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="contactSection" id="contacto">
      <PixelBoard />
      <div className="container contactContent">
        <h2 className="display">¿Qué tenés en mente?</h2>
        <p className="lead">
          No hace falta que lo tengas resuelto. Contanos la idea y te decimos cómo
          la encararíamos.
        </p>
        <ContactButtons />
        <a className="contactEmail" href={contactHref}>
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
        <Image src="/juntando-pixels-logo-clean.png" alt="Juntando Pixels" width={138} height={80} />
        <nav aria-label="Pie de página">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <p>
          La Plata, Buenos Aires
          <br />© {new Date().getFullYear()} Juntando Pixels
        </p>
      </div>
    </footer>
  );
}
