export type BeejomEventType = "Book" | "Visit" | "Enquire" | "Shop";

export interface BeejomEventPayload {
  event: BeejomEventType;
  label: string;
  href?: string;
  meta?: Record<string, string | number>;
}

/**
 * Lightweight CTA click tracking helper.
 * Emits a custom DOM event, pushes to window.dataLayer when present,
 * and logs cleanly in development.
 */
export function trackCtaClick(payload: BeejomEventPayload): void {
  if (typeof window === "undefined") return;
  const entry = {
    ...payload,
    timestamp: new Date().toISOString(),
    path: window.location.pathname,
  };
  window.dispatchEvent(new CustomEvent("beejom:cta", { detail: entry }));
  const w = window as unknown as { dataLayer?: unknown[] };
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ ...entry, event: `beejom_${payload.event.toLowerCase()}`, ctaType: payload.event });
  }
}
