import { NextResponse } from "next/server";
import { spamReason } from "./spam";

const fallbackEmail = "juntandopixels@gmail.com";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  needs?: string[];
  timeline?: string;
  message?: string;
  trap?: string;
  elapsed?: number;
};

function clean(value: unknown, limit: number) {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function sendWithResend({
  apiKey,
  fromEmail,
  toEmail,
  clientEmail,
  subject,
  details
}: {
  apiKey: string;
  fromEmail: string;
  toEmail: string;
  clientEmail: string;
  subject: string;
  details: string;
}) {
  return fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: clientEmail,
      subject,
      text: details
    }),
    signal: AbortSignal.timeout(10000)
  });
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "No pudimos leer los datos del formulario." },
      { status: 400 }
    );
  }

  if (!payload || typeof payload !== "object") {
    return NextResponse.json(
      { ok: false, message: "No pudimos leer los datos del formulario." },
      { status: 400 }
    );
  }

  const reason = spamReason(request, payload.trap, payload.elapsed);

  if (reason) {
    console.warn("Formulario: envío frenado por el filtro.", reason);
    // Nunca simular éxito: si era una persona, conserva sus datos y puede reintentar.
    return NextResponse.json(
      { ok: false, fallback: true, message: "No pudimos enviar la consulta." },
      { status: reason === "demasiados envíos" ? 429 : 400 }
    );
  }

  const name = clean(payload.name, 100).replace(/\s+/g, " ");
  const clientEmail = clean(payload.email, 200);
  const message = clean(payload.message, 5000);
  const subject = `Consulta digital - ${name}`;

  if (!name || !clientEmail || !message || !isEmail(clientEmail)) {
    return NextResponse.json(
      { ok: false, message: "Revisa nombre, email y detalle del proyecto." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || fallbackEmail;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Juntando Pixels <onboarding@resend.dev>";

  const details = [
    `Nombre: ${name}`,
    `Email: ${clientEmail}`,
    `Teléfono / WhatsApp: ${clean(payload.phone, 40) || "-"}`,
    `Tipo de proyecto: ${clean(payload.projectType, 80) || "-"}`,
    `Necesidades: ${
      Array.isArray(payload.needs)
        ? payload.needs.slice(0, 15).map((need) => clean(need, 60)).filter(Boolean).join(", ") || "-"
        : "-"
    }`,
    `Plazo ideal: ${clean(payload.timeline, 120) || "-"}`,
    "",
    "Detalle del proyecto:",
    message,
    "",
    "Enviado desde el formulario de juntandopixels."
  ].join("\n");

  if (!apiKey) {
    console.error("Formulario: falta RESEND_API_KEY.");
    return NextResponse.json(
      {
        ok: false,
        fallback: true,
        message:
          "No pudimos enviar la consulta."
      },
      { status: 503 }
    );
  }

  let sent = false;

  try {
    const response = await sendWithResend({
      apiKey,
      fromEmail,
      toEmail,
      clientEmail,
      subject,
      details
    });
    sent = response.ok;
    if (!sent) {
      console.error("Formulario: Resend rechazó el envío.", response.status, await response.text());
    }
  } catch (error) {
    console.error("Formulario: no hubo respuesta de Resend.", error);
  }

  if (!sent) {
    return NextResponse.json(
      {
        ok: false,
        fallback: true,
        message:
          "No pudimos enviar la consulta."
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
