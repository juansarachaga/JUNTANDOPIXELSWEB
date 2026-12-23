/** Conversación de JP. Para cambiar lo que dice, alcanza con editar este archivo. */

type Project = {
  label: string;
  question?: string;
  answers?: string[];
};

export const greeting = "¡Hola! Soy JP. ¿Qué estás pensando armar?";

export const projects: Project[] = [
  {
    label: "Una página web",
    question: "Buenísimo. ¿Desde dónde arrancamos?",
    answers: ["De cero", "Ya tengo una web", "Solo tengo el dominio"]
  },
  {
    label: "Una tienda online",
    question: "¡Dale! ¿Cómo vendés hoy?",
    answers: ["Por redes o WhatsApp", "En un local", "Ya tengo tienda online", "Todavía no vendo"]
  },
  {
    label: "Una aplicación o sistema",
    question: "Eso nos gusta. ¿Cómo lo manejás hoy?",
    answers: ["Con planillas", "A mano o por WhatsApp", "Con otro sistema", "Es una idea nueva"]
  },
  {
    label: "Mejorar lo que ya tengo",
    question: "¿Qué es lo que más te preocupa?",
    answers: ["Anda lento", "Tiene errores", "No aparece en Google", "Se ve vieja", "Hosting o migración"]
  },
  {
    label: "Diseño, fotos o video",
    question: "¿Qué estás necesitando?",
    answers: ["Logo o identidad", "Fotos", "Video", "Tomas con dron"]
  },
  { label: "Todavía no lo sé" }
];

export const priceQuestion = "¿Cuánto cuesta?";
export const priceAnswer =
  "Depende de lo que haya que hacer, y prefiero no tirarte un número al azar. Contame qué necesitás y el equipo te pasa un presupuesto.";

export const undecided = "No pasa nada, para eso charlamos. ";
export const timeQuestion = "¿Para cuándo lo necesitás?";
export const times = ["Lo antes posible", "En uno o dos meses", "Sin apuro"];

export const ending =
  "¡Listo! Ya te armé el mensaje. Mandalo por WhatsApp y seguís con el equipo, o contanos más en el formulario.";

export type Answers = { project?: string; detail?: string; time?: string };

export function summary({ project, detail, time }: Answers) {
  return [
    "Hola Juntando Pixels, vengo de charlar con JP en la web.",
    "",
    `Quiero: ${project}`,
    detail ? `Detalle: ${detail}` : "",
    `Para cuándo: ${time}`
  ]
    .filter((line, index) => line || index === 1)
    .join("\n");
}
