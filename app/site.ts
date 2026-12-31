export const siteUrl = "https://www.juntandopixels.com";
export const email = "juntandopixels@gmail.com";
export const contactHref = `mailto:${email}`;
export const projectFormHref = "/consulta";

/** Con la barra adelante, funcionan desde cualquier página. */
export const navItems = [
  { label: "Qué hacemos", href: "/#servicios" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Proceso", href: "/#proceso" },
  { label: "Equipo", href: "/#acerca" },
  { label: "Contacto", href: "/#contacto" }
];

/**
 * Número de WhatsApp en formato internacional, solo dígitos (ej: 549221XXXXXXX).
 * Mientras esté vacío, los botones de WhatsApp no se muestran.
 */
export const whatsappNumber = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5492216427311"
).replace(/\D/g, "");

export function whatsappHref(text: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const whatsappGreeting =
  "Hola Juntando Pixels, quiero consultar por un proyecto.";
