import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Earth, Plus } from "lucide-react";
import Guide from "./Guide";
import JoiningPixels from "./JoiningPixels";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import { Drawing, PixelIcon } from "./PixelArt";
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
  { label: "Opiniones", href: "#opiniones" },
  { label: "Proceso", href: "#proceso" },
  { label: "Equipo", href: "#acerca" },
  { label: "Contacto", href: "#contacto" }
];

/** Papelitos del día a día: el problema antes del sistema. */
const notes = [
  "¿Quién tomó este pedido?",
  "Planilla final FINAL (2)",
  "Anotar el turno del jueves",
  "¿Esto ya se cobró?"
];

const customProducts: { label: string; icon: Drawing }[] = [
  { label: "Paneles internos para equipos", icon: "equipo" },
  { label: "Dashboards y reportes", icon: "reportes" },
  { label: "Portales para clientes", icon: "portal" },
  { label: "Turnos, pedidos y reservas", icon: "turnos" },
  { label: "Automatización de procesos", icon: "rayo" },
  { label: "MVPs para validar ideas", icon: "cohete" }
];

const services: { title: string; icon: Drawing; text: string; items: string[] }[] = [
  {
    title: "Sitios web",
    icon: "web",
    text: "Para empresas y profesionales que necesitan mostrar qué hacen y que los puedan contactar.",
    items: ["Sitios institucionales", "Landing pages", "Rediseño de sitios existentes"]
  },
  {
    title: "Tiendas online",
    icon: "tienda",
    text: "Tu negocio vendiendo por internet. Te la dejamos lista para recibir pedidos.",
    items: ["Carga y orden de productos", "Medios de pago y envíos", "Arreglos en el carrito y el pago"]
  },
  {
    title: "Optimización técnica",
    icon: "lupa",
    text: "¿Tu sitio anda lento, da errores o no aparece en Google? Lo revisamos y lo corregimos.",
    items: ["Velocidad y errores", "Versión para celulares", "SEO técnico"]
  },
  {
    title: "Hosting y mantenimiento",
    icon: "servidor",
    text: "Nos ocupamos de la parte técnica para que vos te dediques a tu trabajo.",
    items: ["Migraciones de hosting", "Dominio y certificado SSL", "Actualizaciones y soporte"]
  },
  {
    title: "Diseño e identidad",
    icon: "lapiz",
    text: "Tu marca y tus pantallas, para que todo se vea parte de lo mismo.",
    items: ["Logo e identidad visual", "Diseño de interfaces", "Piezas gráficas para cada canal"]
  },
  {
    title: "Foto, video y dron",
    icon: "camara",
    text: "Contenido propio para tu web y tus redes, en lugar de fotos de archivo.",
    items: ["Fotos de marca y de producto", "Videos para redes", "Tomas aéreas de espacios u obras"]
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

// Logos: PNG transparente, todo en blanco y recortado al borde, en public/logos-clientes.
// El recuadro .clientLogo les da a todos el mismo espacio.
const reviews = [
  {
    company: "Flores Adry",
    name: "Ignacio",
    logo: "/logos-clientes/flores-adry.png",
    text: "Con Juan Pablo pasamos la web y los sistemas internos de Flores Adry a un hosting nuevo. Trabaja muy ordenado, documenta todo y siempre tiene una vuelta atrás lista por si algo sale mal. Nos dejó copias de seguridad automáticas que probamos y funcionan, y cada vez que hubo algo lo resolvió rápido. Lo recomiendo."
  }
];

const process = [
  {
    title: "Entendemos el problema",
    text: "Antes de diseñar o programar, ordenamos la idea, el objetivo y el tipo de usuario al que apunta el proyecto."
  },
  {
    title: "Definimos la solución",
    text: "Elegimos qué conviene: un sitio, una tienda, un panel interno o un sistema a medida."
  },
  {
    title: "Diseñamos y desarrollamos",
    text: "Armamos algo claro y fácil de usar, que ande bien en el celular y pueda crecer después."
  },
  {
    title: "Publicamos y ajustamos",
    text: "Configuramos dominio, hosting y seguridad, cuidamos la velocidad y lo preparamos para Google."
  },
  {
    title: "Acompañamos",
    text: "Podemos seguir corrigiendo, mejorando y sumando nuevas funcionalidades después del lanzamiento."
  }
];

const questions = [
  {
    question: "¿Cuánto cuesta una página web, una tienda o un sistema?",
    answer:
      "Depende de lo que haya que hacer: no es lo mismo un sitio para mostrar tu empresa que una tienda con pagos y envíos, o un sistema con usuarios y reportes. Contanos qué necesitás y te pasamos un presupuesto."
  },
  {
    question: "¿Qué necesito tener para empezar?",
    answer:
      "Con la idea alcanza. Si ya tenés logo, fotos, textos o dominio, los usamos. Si te falta algo, también te podemos ayudar con eso."
  },
  {
    question: "Ya tengo una web. ¿La pueden mejorar?",
    answer:
      "Sí. Revisamos sitios lentos, con errores o que no aparecen en Google, y corregimos lo que haga falta. No siempre hay que empezar de cero."
  },
  {
    question: "¿Se ocupan del dominio y el hosting?",
    answer:
      "Sí. Configuramos dominio, hosting y certificado de seguridad, y también hacemos migraciones de un proveedor a otro."
  },
  {
    question: "¿Qué pasa después de publicar?",
    answer:
      "Podemos seguir con el mantenimiento, las actualizaciones y el soporte, y sumar funciones nuevas a medida que las necesites."
  },
  {
    question: "¿Trabajan con clientes de fuera de La Plata?",
    answer: "Sí. Estamos en La Plata y tomamos proyectos de todo el mundo.",
    earth: true
  }
];

const team = [
  { title: "Desarrollo", text: "Sitios, tiendas, aplicaciones e integraciones." },
  { title: "Diseño gráfico", text: "Interfaces, identidad y piezas para cada canal." },
  { title: "Fotografía", text: "Institucional, de marca y de producto." },
  { title: "Video y dron", text: "Contenido para redes y tomas aéreas." }
];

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
        <Reviews />
        <WorkProcess />
        <Team />
        <Questions />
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
    areaServed: ["La Plata", "Buenos Aires", "Argentina", "Todo el mundo"],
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

  // Nombre con el que Google muestra el sitio.
  const webSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Juntando Pixels",
    alternateName: "JuntandoPixels",
    url: `${siteUrl}/`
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
      dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, webSite, webPage]) }}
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
        Contanos tu idea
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
            Hacemos webs, tiendas y sistemas a medida en La Plata.
          </h1>
          <p className="lead">
            Para empresas, comercios y profesionales que necesitan vender,
            mostrar lo que hacen u ordenar su trabajo.
          </p>
          <div className="actions">
            <a className="button primary" href={projectFormHref}>
              Contanos tu idea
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
        <div className="appIntro">
          <h3>Aplicaciones a medida</h3>
          <p>
            Cuando una web no alcanza, armamos el sistema completo: usuarios,
            permisos, pagos, reportes y lo que haga falta conectar.
          </p>
        </div>
        <ul className="notes" aria-label="Problemas de todos los días">
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <ul className="appList">
          {customProducts.map((product) => (
            <li key={product.label}>
              <PixelIcon name={product.icon} />
              {product.label}
            </li>
          ))}
        </ul>
      </article>
      <ul className="serviceList">
        {services.map((service) => (
          <li key={service.title}>
            <PixelIcon name={service.icon} />
            <div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <ul>
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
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

function Reviews() {
  return (
    <section className="reviewsSection" id="opiniones">
      <div className="container">
        <h2>Qué dicen los que trabajaron con nosotros</h2>
        <ul className="reviews">
          {reviews.map((review) => (
            <li className="review" key={review.company}>
              <div className="clientLogo">
                <Image
                  src={review.logo}
                  alt={review.company}
                  fill
                  sizes="(max-width: 640px) 180px, 280px"
                />
              </div>
              <figure>
                <blockquote>“{review.text}”</blockquote>
                <figcaption>
                  <strong>{review.name}</strong>
                  {review.company}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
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
            <span className="stepNumber">{index + 1}</span>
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

function Questions() {
  return (
    <section className="section container teamGrid questions" id="preguntas">
      <h2>Preguntas frecuentes</h2>
      <div>
        {questions.map((item, index) => (
          <details key={item.question} name="preguntas" open={index === 0}>
            <summary>
              <h3>{item.question}</h3>
              <Plus size={20} aria-hidden="true" />
            </summary>
            <p>
              {item.answer}
              {item.earth ? <Earth size={20} aria-hidden="true" /> : null}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

function NameStory() {
  return (
    <section className="nameSection" id="nombre">
      <div className="container nameGrid">
        <JoiningPixels />
        <div className="nameText">
          <h2>¿Por qué Juntando Pixels y no Juntando Píxeles?</h2>
          <p className="nameLead">La respuesta corta es simple: porque nos gustó más.</p>
          <p>
            La respuesta larga tiene un poco más de intención. Desde el principio
            quisimos un nombre que sonara moderno, cercano y con una mirada más
            amplia. <strong>Pixels</strong> tiene ese toque spanglish que representa
            bastante bien lo que somos: una idea nacida acá, pero pensada para moverse
            sin tantas fronteras.
          </p>
          <p>
            Además, un pixel solo parece poca cosa. Pero cuando muchos se juntan,
            aparece una imagen. Con las ideas pasa algo parecido: a veces todo empieza
            con algo mínimo, casi invisible, hasta que se ordena, toma forma y termina
            contando algo.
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

function Footer() {
  return (
    <footer className="footer">
      <div className="container footerRow">
        <Logo />
        <nav aria-label="Pie de página">
          {[...navItems, { label: "Preguntas", href: "#preguntas" }].map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <p>
          La Plata, Buenos Aires, Argentina
          <br />
          <a href={contactHref}>{email}</a>
          <br />© {new Date().getFullYear()} Juntando Pixels
        </p>
      </div>
    </footer>
  );
}
