const minimumTime = 3000;
const windowTime = 10 * 60 * 1000;
const maximumSends = 5;

// Memoria de cada instancia del servidor: frena ráfagas, no es un límite global.
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();

  if (recent.size > 1000) {
    recent.clear();
  }

  const sends = (recent.get(ip) || []).filter((time) => now - time < windowTime);
  sends.push(now);
  recent.set(ip, sends);
  return sends.length > maximumSends;
}

function sameSite(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");

  try {
    return Boolean(origin) && new URL(origin as string).host === host;
  } catch {
    return false;
  }
}

/** Devuelve el motivo por el que un envío parece automático, o null si está bien. */
export function spamReason(request: Request, trap: unknown, elapsed: unknown) {
  if (!sameSite(request)) {
    return "origen";
  }
  if (typeof trap !== "string" || trap) {
    return "campo trampa";
  }
  if (typeof elapsed !== "number" || !(elapsed >= minimumTime)) {
    return "demasiado rápido";
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "sin-ip";
  return tooMany(ip) ? "demasiados envíos" : null;
}
