import type { Page } from './pages';

// Geplante Ratgeber-Änderungen: Jede Änderung geht automatisch zum Zeitpunkt `from` live.
// Regel aus der SEO-Anleitung: höchstens zwei stark überarbeitete Inhalte pro Woche.
// `from` ist ein ISO-Zeitpunkt mit Zeitzone. `date` wird beim Livegang als Artikeldatum gesetzt.
export type Scheduled = { from: string; patch: Partial<Pick<Page, 'answer' | 'date' | 'blocks'>>; faq?: [string, string][] };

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
  // Woche 3 (ab Montag 18.01.2027)
  'hu-au-us-fahrzeuge': {
    from: '2027-01-18T06:00:00+01:00',
    patch: {
      date: '2027-01-18',
      answer: 'Bei Pkw ist die Hauptuntersuchung in der Regel alle zwei Jahre fällig, die erste nach 36 Monaten. Bei uns machen Sie sie direkt in der Werkstatt, ohne Mängel dauert sie meist unter 60 Minuten.',
      blocks: [
        { h: 'Wie oft ist die HU fällig?', p: ['Bei einem neu zugelassenen Pkw ist die erste Hauptuntersuchung nach 36 Monaten fällig, danach in der Regel alle 24 Monate (Anlage VIII StVZO). Den Termin erkennen Sie an der Prüfplakette auf dem hinteren Kennzeichen.'] },
        { h: 'HU direkt bei uns', p: ['Wir sind Prüfstützpunkt des TÜV NORD. Die Hauptuntersuchung ist bei uns direkt in der Werkstatt in Hagen-Hohenlimburg möglich. Ohne Mängel dauert die Prüfung in der Regel unter 60 Minuten.'] },
        { h: 'So bereiten Sie sich vor', ul: ['Beleuchtung: Funktionieren alle Leuchten, auch bei umgerüsteten Fahrzeugen?', 'Reifen: Profil, Alter und Zustand', 'Bremsen: Beläge, Scheiben und Bremsflüssigkeit', 'Fahrwerk und Lenkung: Spiel, Geräusche, Undichtigkeiten', 'Unterboden und Auspuff: Rost, Undichtigkeiten', 'Papiere: Fahrzeugschein und, bei Umbauten, die zugehörigen Gutachten'] },
        { h: 'Und die Abgasuntersuchung?', p: ['Die Abgasuntersuchung gehört zur Hauptuntersuchung dazu und wird in der Regel gemeinsam durchgeführt.'], links: [['TÜV und Homologation', '/tuev-und-homologation'], ['Zur Werkstatt', '/werkstatt-leistungen']] },
      ],
    },
    faq: [
      ['Kann ich die HU direkt bei Ihnen machen lassen?', 'Ja, wir sind Prüfstützpunkt des TÜV NORD und führen die Hauptuntersuchung in unserer Werkstatt in Hagen-Hohenlimburg durch.'],
      ['Wie oft muss ein US-Fahrzeug zur HU?', 'Bei einem neu zugelassenen Pkw nach 36 Monaten, danach in der Regel alle 24 Monate.'],
      ['Wie lange dauert die HU?', 'Ohne Mängel in der Regel unter 60 Minuten.'],
    ],
  },
  'winterreifen-pickup-suv': {
    from: '2027-01-18T06:00:00+01:00',
    patch: {
      date: '2027-01-18',
      answer: 'In Deutschland gilt eine situative Winterreifenpflicht. Bei Glätte, Schnee oder Eis sind Reifen mit Alpine-Symbol nötig. M+S allein genügt nicht mehr.',
    },
  },
  // Woche 4 (ab Montag 25.01.2027)
  'title-arten-usa-erklaert': {
    from: '2027-01-25T06:00:00+01:00',
    patch: {
      date: '2027-01-25',
      answer: 'Der Title ist das wichtigste Dokument eines US-Fahrzeugs. Er weist den Eigentümer und die Fahrgestellnummer aus und zeigt den Status, zum Beispiel Clean, Salvage oder Rebuilt.',
    },
  },
  'direkt-vom-schiff-kaufen': {
    from: '2027-01-25T06:00:00+01:00',
    patch: {
      date: '2027-01-25',
      answer: 'Bei „direkt vom Schiff“ ist das Fahrzeug bereits in den USA oder Kanada eingekauft und wird nach Deutschland verschifft oder ist gerade angekommen. Umrüstung und Abnahme übernehmen wir, danach folgen deutsche Papiere, Zulassung und Übergabe.',
    },
  },
  // Woche 5 (ab Montag 01.02.2027)
  'umbauten-eintragung-felgen-hoeherlegung': {
    from: '2027-02-01T06:00:00+01:00',
    patch: {
      date: '2027-02-01',
      answer: 'Umbauten sind zulässig, wenn die Betriebserlaubnis bestehen bleibt. Je nach Teil genügt ein Teilegutachten oder eine ABE, manchmal ist ein Einzelgutachten nötig. Wir klären jeden Umbau vorab mit dem TÜV.',
    },
  },
};

export function applyScheduled(p: Page, now = Date.now()): Page {
  const s = scheduled[p.slug];
  return s && now >= new Date(s.from).getTime() ? { ...p, ...s.patch } : p;
}

export function applyScheduledFaq(slug: string, faq: [string, string][], now = Date.now()): [string, string][] {
  const s = scheduled[slug];
  return s?.faq && now >= new Date(s.from).getTime() ? s.faq : faq;
}
