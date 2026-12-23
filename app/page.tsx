import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import MobileMenu from "./MobileMenu";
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
    name: "Domingo González & Cía",
    text: "Sitio institucional hecho desde cero: la empresa, sus productos y cómo contactarla.",
    tech: "Next.js",
    href: "https://www.domgonsa.com.ar/",
    preview: "/project-previews/domingo-gonzalez.jpg"
  },
  {
    name: "SUA Catering",
    text: "Sitio completo y tienda online, con la carga y el orden de los productos.",
    tech: "WordPress y WooCommerce",
    href: "https://suacatering.com.ar/",
    preview: "/project-previews/sua-catering.jpg"
  },
  {
    name: "Flores Adry",
    text: "Optimizamos la tienda (carrito, checkout, cuenta y velocidad) y migramos el hosting, junto con las aplicaciones que usa el negocio.",
    tech: "WordPress y WooCommerce",
    href: "https://floresadry.com",
    preview: "/project-previews/flores-adry.jpg"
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
          <Image src="/juntando-pixels-logo-clean.png" alt="" width={103} height={60} priority />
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

// Piezas de una grilla de 16 x 10 sobre la imagen: [columna, fila, color].
const heroPixels: [number, number, string][] = [
  [0, 0, "gap"], [1, 0, "gap"], [2, 0, "orange"], [3, 0, "gap"], [5, 0, "gap"],
  [0, 1, "gap"], [1, 1, "purple"], [3, 1, "gap"],
  [0, 2, "gap"], [2, 2, "green"],
  [0, 3, "blue"], [1, 3, "gap"], [0, 5, "gap"],
  [15, 9, "gap"], [14, 9, "gap"], [13, 9, "blue"], [11, 9, "gap"],
  [15, 8, "orange"], [15, 7, "gap"], [13, 8, "gap"]
];

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container heroGrid">
        <div className="heroCopy">
          <h1>Hacemos la web, la tienda o el sistema que tu negocio necesita</h1>
          <p className="lead">
            Somos un equipo de La Plata. Diseñamos, programamos y publicamos, y
            seguimos estando cuando hay que cambiar algo.
          </p>
          <ContactButtons showWork />
        </div>
        <div className="heroPicture">
          <Image
            src="/project-previews/sua-catering.jpg"
            alt="Sitio y tienda online de SUA Catering"
            width={960}
            height={600}
            priority
            sizes="(max-width: 900px) 92vw, 640px"
          />
          <svg viewBox="0 0 16 10" aria-hidden="true">
            {heroPixels.map(([x, y, color]) => (
              <rect key={`${x}-${y}`} className={color} x={x} y={y} width="1.02" height="1.02" />
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="proyectos">
      <div className="container">
        <div className="sectionHeader">
          <h2>Trabajos que están online</h2>
          <p>
            Algunos los hicimos de forma directa y otros junto a agencias que nos
            sumaron para la parte técnica. Entrá y probalos.
          </p>
        </div>

        <div className="projectGrid">
          {featuredProjects.map((project) => (
            <a
              className="project"
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src={project.preview}
                alt={`Página de inicio de ${project.name}`}
                width={960}
                height={600}
                sizes="(max-width: 760px) 92vw, 760px"
              />
              <h3>
                {project.name}
                <ArrowUpRight size={22} aria-hidden="true" />
              </h3>
              <p>{project.text}</p>
              <p className="tech">{project.tech}</p>
            </a>
          ))}
        </div>

        <h3 className="moreTitle">También participamos en</h3>
        <ul className="moreProjects">
          {secondaryProjects.map((project) => (
            <li key={project.name}>
              <a href={project.href} target="_blank" rel="noreferrer">
                <Image src={project.preview} alt="" width={192} height={120} />
                <span>
                  <strong>{project.name}</strong>
                  {project.text}
                </span>
                <ArrowUpRight size={22} aria-hidden="true" />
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
    <section className="section servicesSection" id="servicios">
      <div className="container split">
        <h2>Qué podemos hacer por vos</h2>
        <dl className="serviceList">
          {services.map((service) => (
            <div key={service.title}>
              <dt>{service.title}</dt>
              <dd>{service.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function CustomProducts() {
  return (
    <section className="section appsSection" id="aplicaciones">
      <div className="container split">
        <div>
          <h2>¿Lo manejás con planillas y mensajes? Puede ser una aplicación.</h2>
          <p className="lead">
            Cuando una web no alcanza, armamos el sistema completo: usuarios,
            permisos, pagos, reportes y lo que haga falta conectar.
          </p>
          <a className="button light" href={projectFormHref}>
            Quiero pensar una app
          </a>
        </div>
        <ul className="appList">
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
    <section className="section" id="acerca">
      <div className="container split">
        <h2>Programación, diseño, foto y video en un mismo equipo</h2>
        <div className="prose">
          <p>
            En Juntando Pixels trabajamos desarrolladores, diseñadores gráficos,
            fotógrafos y gente de video. No tenés que coordinar a cuatro
            proveedores distintos para sacar un proyecto adelante.
          </p>
          <p>
            Sumamos solo lo que hace falta: a veces es una web completa con fotos y
            textos, y a veces es arreglar un checkout que no funciona.
          </p>
          <p className="tech">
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
    <section className="section nameSection" id="nombre">
      <div className="container split nameGrid">
        <svg viewBox="0 0 12 16" role="img" aria-label="Un mate dibujado con pixels">
          {matePixels.flatMap((row, y) =>
            [...row].map((cell, x) =>
              cell === "." ? null : (
                <rect
                  key={`${x}-${y}`}
                  x={x + 0.04}
                  y={y + 0.04}
                  width="0.92"
                  height="0.92"
                  fill={mateColors[cell]}
                />
              )
            )
          )}
        </svg>
        <div className="prose">
          <h2>¿Por qué Pixels y no Píxeles?</h2>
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
    <section className="section" id="proceso">
      <div className="container">
        <h2>Cómo trabajamos</h2>
        <ol className="processList">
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
    <section className="section contactSection" id="contacto">
      <div className="container split">
        <h2>¿Qué tenés en mente?</h2>
        <div>
          <p className="lead">
            No hace falta que lo tengas resuelto. Contanos la idea y te decimos
            cómo la encararíamos.
          </p>
          <ContactButtons />
          <a className="contactEmail" href={contactHref}>
            {email}
          </a>
        </div>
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
