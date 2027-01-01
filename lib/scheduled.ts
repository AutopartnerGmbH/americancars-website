import type { Page } from './pages';

// Geplante Ratgeber-Änderungen: Jede Änderung geht automatisch zum Zeitpunkt `from` live.
// Regel aus der SEO-Anleitung: höchstens zwei stark überarbeitete Inhalte pro Woche.
// `from` ist ein ISO-Zeitpunkt mit Zeitzone. `date` wird beim Livegang als Artikeldatum gesetzt.
export type Scheduled = { from: string; patch: Partial<Pick<Page, 'answer' | 'date'>> };

export const scheduled: Record<string, Scheduled> = {
  // Woche 1 (ab Montag 04.01.2027)
  'us-fahrzeug-alltag': {
    from: '2027-01-04T06:00:00+01:00',
    patch: {
      date: '2027-01-04',
      answer: 'Die meisten Vorbehalte gegen US-Autos hängen vom Modell ab: Ein RAM oder Silverado braucht deutlich mehr Platz, ein Pacifica oder Mustang lässt sich meist problemlos parken. Verbrauch, Steuer und Versicherung sollten Sie vor dem Kauf für das konkrete Fahrzeug klären.',
    },
  },
  'lohnt-sich-us-import': {
    from: '2027-01-04T06:00:00+01:00',
    patch: {
      date: '2027-01-04',
      answer: 'Ein Import lohnt sich, wenn Sie ein bestimmtes Modell suchen, das es in Deutschland kaum gibt, und Zeit mitbringen. Rechnen Sie insgesamt mit mindestens drei Monaten. Brauchen Sie das Fahrzeug schnell oder möchten es vorher ansehen, ist ein Fahrzeug aus unserem Bestand die bessere Wahl.',
    },
  },
  // Woche 2 (ab Montag 11.01.2027)
  'fahrgestellnummer-vin-erklaert': {
    from: '2027-01-11T06:00:00+01:00',
    patch: {
      date: '2027-01-11',
      answer: 'Die Fahrgestellnummer (VIN) hat 17 Zeichen und verrät unter anderem Herkunftsland und Modelljahr. Bei US-Fahrzeugen steht sie in der Regel unten an der Windschutzscheibe auf der Fahrerseite, im Türrahmen und in den Papieren. Die Nummern müssen übereinstimmen.',
    },
  },
  'checkliste-besichtigung-probefahrt': {
    from: '2027-01-11T06:00:00+01:00',
    patch: {
      date: '2027-01-11',
      answer: 'Prüfen Sie vor dem Kauf Papiere und Historie (Fahrgestellnummer, Carfax, Serviceunterlagen), Außen, Innen und Unterboden. Fahren Sie bei der Probefahrt Strecken, die Ihrem Alltag entsprechen. Besichtigung und Probefahrt gibt es nach Terminvereinbarung.',
    },
  },
};

export function applyScheduled(p: Page, now = Date.now()): Page {
  const s = scheduled[p.slug];
  return s && now >= new Date(s.from).getTime() ? { ...p, ...s.patch } : p;
}
