"use client";

import { useEffect } from "react";
import { track } from "./track";

/** Registra los toques en enlaces de WhatsApp y de email. */
export default function ContactClicks() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a");
      if (link?.dataset.origen === "opinion") {
        track("dejar_opinion");
      } else if (link?.href.startsWith("https://wa.me/")) {
        track("contacto_whatsapp", { origen: link.dataset.origen || "enlace" });
      } else if (link?.href.startsWith("mailto:")) {
        track("contacto_email");
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
