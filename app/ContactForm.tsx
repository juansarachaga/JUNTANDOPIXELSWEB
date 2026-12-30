"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Clipboard, Mail, Send } from "lucide-react";
import { track } from "./track";
import WhatsAppIcon from "./WhatsAppIcon";
import { whatsappHref, whatsappNumber } from "./site";

type ContactFormProps = {
  email: string;
};

type MailDraft = {
  subject: string;
  body: string;
  href: string;
};

type SubmitStatus = "idle" | "sending" | "sent" | "error";

const failMessage =
  "No pudimos enviar la consulta. Tus datos siguen en el formulario: probá de nuevo en un momento.";

const projectTypes = [
  "Aplicación web / producto a medida",
  "Panel de gestión interno",
  "Sitio institucional",
  "Tienda online / eCommerce",
  "Landing page",
  "Sistema a medida",
  "Rediseño o mejoras",
  "Todavía no lo tengo definido"
];

const needs = [
  "Aplicación personalizada",
  "Panel o dashboard",
  "Automatización de procesos",
  "Tienda online",
  "Iconografía o identidad visual",
  "Fotos propias",
  "Fotografía profesional",
  "Videos o drones",
  "Textos para la web",
  "Dominio / hosting",
  "Mantenimiento"
];

export default function ContactForm({ email }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = performance.now();
  }, []);

  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [draft, setDraft] = useState<MailDraft | null>(null);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  function toggleNeed(need: string) {
    setSelectedNeeds((current) =>
      current.includes(need)
        ? current.filter((item) => item !== need)
        : [...current, need]
    );
  }

  async function copyDraft() {
    if (!draft) {
      return;
    }

    await navigator.clipboard.writeText(draft.body);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  function readForm(form: HTMLFormElement) {
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const clientEmail = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const projectType = String(formData.get("projectType") || "").trim();
    const timeline = String(formData.get("timeline") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = `Consulta digital - ${name || "Nuevo proyecto"}`;
    const body = [
      "Hola Juntando Pixels, quiero consultar por un proyecto.",
      "",
      `Nombre: ${name || "-"}`,
      `Email: ${clientEmail || "-"}`,
      `Teléfono / WhatsApp: ${phone || "-"}`,
      `Tipo de proyecto: ${projectType || "-"}`,
      `Necesidades: ${selectedNeeds.length ? selectedNeeds.join(", ") : "-"}`,
      `Plazo ideal: ${timeline || "-"}`,
      "",
      "Detalle del proyecto:",
      message || "-",
      "",
      "Enviado desde el formulario de juntandopixels."
    ].join("\n");

    return { name, clientEmail, phone, projectType, timeline, message, subject, body };
  }

  function sendByWhatsApp() {
    const form = formRef.current;
    if (!form || !form.reportValidity()) {
      return;
    }

    track("contacto_whatsapp", { origen: "formulario" });
    window.open(whatsappHref(readForm(form).body), "_blank", "noopener");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const { name, clientEmail, phone, projectType, timeline, message, subject, body } =
      readForm(form);

    const href = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setDraft(null);
    setCopied(false);
    setStatus("sending");
    setStatusMessage("Enviando consulta…");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email: clientEmail,
          phone,
          projectType,
          needs: selectedNeeds,
          timeline,
          message,
          trap: String(new FormData(form).get("confirmar_dato") || ""),
          elapsed: Math.round(performance.now() - openedAt.current)
        })
      });

      const result = (await response.json()) as {
        ok?: boolean;
        fallback?: boolean;
        message?: string;
      };

      if (response.ok && result.ok) {
        setStatus("sent");
        track("generate_lead", { origen: "formulario" });
        setStatusMessage("¡Listo! Recibimos tu consulta. Te vamos a responder por email o WhatsApp.");
        form.reset();
        setSelectedNeeds([]);
        return;
      }

      setStatus("error");
      if (result.fallback) {
        setDraft({ subject, body, href });
        setStatusMessage(failMessage);
      } else {
        setStatusMessage(result.message || failMessage);
      }
    } catch {
      setStatus("error");
      setDraft({ subject, body, href });
      setStatusMessage(failMessage);
    }
  }

  return (
    <form className="projectForm" id="formulario" ref={formRef} onSubmit={handleSubmit}>
      <div className="formGrid">
        <label>
          <span>Nombre</span>
          <input name="name" type="text" maxLength={100} autoComplete="name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" maxLength={200} autoComplete="email" spellCheck={false} required />
        </label>
        <label>
          <span>WhatsApp (opcional)</span>
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" />
        </label>
        <label>
          <span>Tipo de proyecto</span>
          <select name="projectType" defaultValue="" required>
            <option value="" disabled>
              Seleccionar
            </option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
      </div>

      <fieldset>
        <legend>¿Qué más necesitás? (opcional)</legend>
        <div className="needGrid">
          {needs.map((need) => (
            <label className="checkOption" key={need}>
              <input
                type="checkbox"
                checked={selectedNeeds.includes(need)}
                onChange={() => toggleNeed(need)}
              />
              <span>{need}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label>
        <span>Plazo ideal (opcional)</span>
        <input name="timeline" type="text" maxLength={120} placeholder="Ej: este mes, 30 días, sin apuro" />
      </label>

      <label>
        <span>Contanos un poco más</span>
        <textarea
          name="message"
          maxLength={5000}
          rows={5}
          placeholder="Objetivo del sitio, páginas necesarias, referencias, si ya tenés logo/fotos, formas de pago, envíos, integraciones…"
          required
        />
      </label>

      {/* Trampa para bots: invisible para las personas y los lectores de pantalla. */}
      <div className="formTrap" aria-hidden="true">
        <input name="confirmar_dato" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="formActions">
        <button className="button primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Enviando…" : "Enviar consulta"}
          <Send size={18} aria-hidden="true" />
        </button>
        {whatsappNumber ? (
          <button className="button secondary" type="button" onClick={sendByWhatsApp}>
            <WhatsAppIcon />
            Enviar por WhatsApp
          </button>
        ) : null}
      </div>

      <p className="formNote">Usamos estos datos solo para responder tu consulta.</p>

      {/* Siempre presente: los lectores de pantalla anuncian el cambio de texto. */}
      <div className="formLive" role="status">
        {status !== "idle" ? (
          <div className={`formStatus ${status}`}>
            {status === "sent" ? (
              <CheckCircle2 size={20} aria-hidden="true" />
            ) : (
              <AlertCircle size={20} aria-hidden="true" />
            )}
            <span>{statusMessage}</span>
          </div>
        ) : null}
      </div>

      {draft ? (
        <div className="formResult">
          <div className="formResultHeader">
            <CheckCircle2 size={20} aria-hidden="true" />
            <div>
              <strong>Si sigue sin funcionar</strong>
              <span>Copiá la consulta y mandala a {email}.</span>
            </div>
          </div>
          <textarea readOnly value={draft.body} rows={8} aria-label="Consulta generada" />
          <div className="draftActions">
            <a className="button primary" href={draft.href}>
              Abrir email
              <Mail size={18} aria-hidden="true" />
            </a>
            <button className="button secondary" type="button" onClick={copyDraft}>
              {copied ? "Copiado" : "Copiar consulta"}
              <Clipboard size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </form>
  );
}
