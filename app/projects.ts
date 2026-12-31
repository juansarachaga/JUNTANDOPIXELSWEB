/**
 * Se usan en el inicio (resumen) y en /proyectos (detalle).
 * Capturas grandes en public/project-previews/detalle: slug.jpg y slug-celular.jpg.
 *
 * El comentario del cliente (review) va con su texto exacto. Logo: PNG transparente, todo en
 * blanco y recortado al borde, en public/logos-clientes. .clientLogo les da el mismo espacio.
 */
type Project = {
  slug: string;
  name: string;
  text: string;
  about: string;
  work: string[];
  href: string;
  preview: string;
  review?: { name: string; logo: string; text: string };
};

export const projects: Project[] = [
  {
    slug: "flores-adry",
    name: "Flores Adry",
    text: "Optimización de la tienda y migración del hosting y de las aplicaciones del negocio.",
    about: "Florería con envíos a domicilio en Zona Norte y CABA, desde 1974.",
    work: [
      "Optimización de la tienda online",
      "Pase de la web y los sistemas internos a un hosting nuevo",
      "Copias de seguridad automáticas, probadas"
    ],
    href: "https://floresadry.com",
    preview: "/project-previews/flores-adry.jpg",
    review: {
      name: "Ignacio",
      logo: "/logos-clientes/flores-adry.png",
      text: "Con Juan Pablo pasamos la web y los sistemas internos de Flores Adry a un hosting nuevo. Trabaja muy ordenado, documenta todo y siempre tiene una vuelta atrás lista por si algo sale mal. Nos dejó copias de seguridad automáticas que probamos y funcionan, y cada vez que hubo algo lo resolvió rápido. Lo recomiendo."
    }
  },
  {
    slug: "sua-catering",
    name: "SUA Catering",
    text: "Sitio completo y tienda online, con la carga y el orden de los productos.",
    about: "Empresa de catering de La Plata.",
    work: ["Sitio completo", "Tienda online", "Carga y orden de los productos"],
    href: "https://suacatering.com.ar/",
    preview: "/project-previews/sua-catering.jpg"
  },
  {
    slug: "domingo-gonzalez",
    name: "Domingo González & Cía",
    text: "Sitio institucional hecho desde cero: la empresa, sus productos y cómo contactarla.",
    about: "Empresa de nutrición animal, para aves, bovinos, cerdos y equinos.",
    work: [
      "Sitio institucional hecho desde cero",
      "Presentación de la empresa y sus productos",
      "Contacto directo por WhatsApp"
    ],
    href: "https://www.domgonsa.com.ar/",
    preview: "/project-previews/domingo-gonzalez.jpg"
  },
  {
    slug: "grupo-nisen",
    name: "Grupo Nisen",
    text: "Sitio web hecho desde cero, con la coordinación y el seguimiento del proyecto.",
    about: "Grupo de arquitectura. El sitio pone las obras en primer plano.",
    work: ["Sitio web hecho desde cero", "Coordinación y seguimiento del proyecto"],
    href: "https://gruponisen.com.ar",
    preview: "/project-previews/grupo-nisen.jpg"
  },
  {
    slug: "frigorifico-federal",
    name: "Frigorífico Federal S.A.",
    text: "Sitio web hecho desde cero: historia, cortes, calidad y contacto.",
    about: "Frigorífico con una historia que empieza en 1972.",
    work: ["Sitio web hecho desde cero", "Secciones de historia, cortes, calidad y contacto"],
    href: "https://frigorificofederal.com",
    preview: "/project-previews/frigorifico-federal.jpg",
    review: {
      name: "Mateo Morrone",
      logo: "/logos-clientes/frigorifico-federal.png",
      text: "Teníamos que innovar y armar una página nueva, no teníamos conocimientos y ustedes nos ayudaron con todo. Muy buen servicio desde el minuto 1 hasta dos años después!"
    }
  },
  {
    slug: "soy-paula-martinez",
    name: "Soy Paula Martínez",
    text: "Sitio profesional hecho desde cero, rápido y fácil de usar.",
    about: "Psicóloga y asesora de imagen personal, con asesorías y cursos.",
    work: ["Sitio profesional hecho desde cero", "Velocidad y facilidad de uso"],
    href: "https://soypaulamartinezok.com",
    preview: "/project-previews/soy-paula-martinez.jpg"
  }
];
