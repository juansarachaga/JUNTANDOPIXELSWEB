type Gtag = (command: "event", name: string, params?: Record<string, string>) => void;

/** Registra un evento en Google Analytics. No enviar datos personales. */
export function track(name: string, params?: Record<string, string>) {
  (window as typeof window & { gtag?: Gtag }).gtag?.("event", name, params);
}
