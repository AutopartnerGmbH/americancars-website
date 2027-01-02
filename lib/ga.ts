// Ereignisse für Google Analytics. Gesendet wird nur, wenn der Besucher der Statistik zugestimmt hat
// (Consent.tsx setzt dann __acStat). Keine Formulareingaben, Namen oder Telefonnummern übergeben.
type W = { __acStat?: boolean; gtag?: (...a: unknown[]) => void };

export function gaEvent(name: string, params: Record<string, string> = {}) {
  const w = window as unknown as W;
  if (w.__acStat && typeof w.gtag === 'function') w.gtag('event', name, params);
}
