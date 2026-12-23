export const siteUrl = "https://www.juntandopixels.com";
export const email = "juntandopixels@gmail.com";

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
