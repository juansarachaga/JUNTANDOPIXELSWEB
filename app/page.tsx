import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import IdleBalloon from "./IdleBalloon";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import WhatsAppIcon from "./WhatsAppIcon";
import { email, siteUrl, whatsappGreeting, whatsappHref, whatsappNumber } from "./site";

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
    text: "Para empresas y profesionales que necesitan mostrar qué hacen y que los puedan contactar.",
    tag: "Next.js"
  },
  {
    title: "Tiendas online",
    text: "Productos, carrito, medios de pago y envíos. Te la dejamos lista para vender.",
    tag: "WooCommerce"
  },
  {
    title: "Optimización técnica",
    text: "¿Tu sitio anda lento, da errores o no aparece en Google? Lo revisamos y lo corregimos.",
    tag: "SEO"
  },
  {
    title: "Hosting y mantenimiento",
    text: "Migraciones, dominios, SSL, actualizaciones y soporte.",
    tag: "Soporte"
  },
  {
    title: "Diseño e identidad",
    text: "Interfaces, piezas gráficas y marca, para que todo se vea parte de lo mismo.",
    tag: "UI/UX"
  },
  {
    title: "Foto, video y dron",
    text: "Fotos de marca, contenido para redes y tomas aéreas de productos, espacios u obras.",
    tag: "Contenido"
  }
];

const projects = [
  {
    name: "Domingo González & Cía",
    text: "Sitio institucional hecho desde cero: la empresa, sus productos y cómo contactarla.",
    tag: "Next.js",
    href: "https://www.domgonsa.com.ar/",
    preview: "/project-previews/domingo-gonzalez.jpg"
  },
  {
    name: "SUA Catering",
    text: "Sitio completo y tienda online, con la carga y el orden de los productos.",
    tag: "WooCommerce",
    href: "https://suacatering.com.ar/",
    preview: "/project-previews/sua-catering.jpg"
  },
  {
    name: "Flores Adry",
    text: "Optimización de la tienda y migración del hosting y de las aplicaciones del negocio.",
    tag: "WooCommerce",
    href: "https://floresadry.com",
    preview: "/project-previews/flores-adry.jpg"
  },
  {
    name: "Grupo Nisen",
    text: "Coordinación y seguimiento del proyecto web.",
    tag: "Web",
    href: "https://gruponisen.com.ar",
    preview: "/project-previews/grupo-nisen.jpg"
  },
  {
    name: "Frigorífico Federal S.A.",
    text: "Sitio web de la empresa.",
    tag: "Web",
    href: "https://frigorificofederal.com",
    preview: "/project-previews/frigorifico-federal.jpg"
  },
  {
    name: "Soy Paula Martínez",
    text: "Sitio profesional: versión móvil, velocidad y usabilidad.",
    tag: "Web",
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
      <JsonLd />
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects />
        <WorkProcess />
        <Team />
        <NameStory />
        <FinalCta />
      </main>
      <Footer />
      <IdleBalloon />
      {whatsappNumber ? (
        <a
          className="whatsappFloat"
          href={whatsappHref(whatsappGreeting)}
          target="_blank"
          rel="noreferrer"
          aria-label="Escribinos por WhatsApp"
        >
          <WhatsAppIcon size={28} />
        </a>
      ) : null}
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
          <p className="badge">
            <i aria-hidden="true" />
            La Plata, Argentina · Software y diseño
          </p>
          <h1>
            Transformamos ideas en <span>productos digitales.</span>
          </h1>
          <p className="lead">
            Aplicaciones a medida, sitios web y tiendas online para empresas,
            comercios y profesionales.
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
          <p className="stack">Next.js · React · Node · WordPress</p>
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
          <div className="float floatCode">
            <div className="dots">
              <i />
              <i />
              <i />
            </div>
            <code>
              <b>const</b> app = <em>JP</em>.build();
            </code>
          </div>
          <svg className="float floatChart" viewBox="0 0 120 132">
            <path d="M14 48 C26 30 34 52 48 38 S72 44 82 26 S98 26 106 14" />
            {[18, 30, 24, 42, 34, 52].map((height, index) => (
              <rect key={index} x={14 + index * 16} y={118 - height} width="10" height={height} rx="2" />
            ))}
          </svg>
          <div className="float floatReady">
            <Check size={14} strokeWidth={3} />
            v1.0 Ready
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section container" id="servicios">
      <h2>Qué hacemos</h2>
      <div className="bento">
        <article className="card appCard" id="aplicaciones">
          <div className="cardTop">
            <h3>
              <span>01 /</span> Aplicaciones a medida
            </h3>
            <p className="tags">
              <span>Next.js</span>
              <span>React</span>
              <span>Node</span>
            </p>
          </div>
          <p className="cardText">
            Cuando una web no alcanza, armamos el sistema completo: usuarios,
            permisos, pagos, reportes y lo que haga falta conectar.
          </p>
          <div className="window">
            <div className="windowBar">
              <i />
              <i />
              <i />
            </div>
            <ul>
              {customProducts.map((product) => (
                <li key={product}>{product}</li>
              ))}
            </ul>
          </div>
        </article>
        {services.map((service, index) => (
          <article className="card" key={service.title}>
            <div className="cardTop">
              <span className="mono">{number(index + 1)} /</span>
              <p className="tags">
                <span>{service.tag}</span>
              </p>
            </div>
            <h3>{service.title}</h3>
            <p className="cardText">{service.text}</p>
          </article>
        ))}
      </div>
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
            className="card project"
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
                  sizes="(max-width: 700px) 88vw, (max-width: 1000px) 44vw, 380px"
                />
              </div>
            </div>
            <div className="cardTop">
              <h3>{project.name}</h3>
              <ArrowUpRight size={20} aria-hidden="true" />
            </div>
            <p className="cardText">{project.text}</p>
            <p className="tags">
              <span>{project.tag}</span>
            </p>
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
