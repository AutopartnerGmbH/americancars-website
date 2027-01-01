import type { Block } from '@/lib/pages';
import type { Vehicle } from '@/lib/vehicles';

export type Model = {
  slug: string;
  brandSlug: string;
  name: string;
  match: RegExp;
  title: string;
  desc: string;
  lead: string;
  blocks: Block[];
  faq: [string, string][];
  // Passt Text und Fragen an den aktuellen Bestand an (mobile.de); Rückgabe überschreibt die Felder.
  dyn?: (list: Vehicle[], base: Model) => Partial<Pick<Model, 'lead' | 'blocks' | 'faq'>>;
};

const check: Block = {
  h: 'Worauf Sie beim Kauf achten sollten',
  ul: [
    'Einen Carfax-Bericht zur Fahrzeughistorie. Zu unseren importierten Fahrzeugen erhalten Sie ihn auf Anfrage kostenlos.',
    'Unfallfreiheit, bestätigt durch Carfax und eine Prüfung in der Meisterwerkstatt',
    'Wartungsnachweise und den Zustand von Getriebe und Fahrwerk',
    'Vollständige Papiere für die deutsche Zulassung',
  ],
};
const service: Block = {
  h: 'Import, Zulassung und Service aus einer Hand',
  p: ['Wir importieren US-Fahrzeuge selbst. Umrüstung, TÜV-Abnahme und die Vorbereitung der deutschen Zulassung erledigen wir in Hagen. Danach betreuen wir Ihr Fahrzeug in unserer Meisterwerkstatt.'],
  links: [['So läuft der Import', '/import-umruestung'], ['Carfax-Fahrzeughistorie', '/carfax']],
};

export const models: Model[] = [
  {
    slug: 'dodge-ram',
    brandSlug: 'dodge',
    name: 'Dodge RAM',
    match: /ram/i,
    title: 'Dodge RAM 1500 kaufen in Hagen',
    desc: 'Dodge RAM 1500 kaufen in Hagen: Neufahrzeuge Sport und Rebel mit 5.7 HEMI V8, Lkw-Zulassung, Carfax-Bericht auf Anfrage, Meisterwerkstatt und Prüfstützpunkt des TÜV NORD.',
    lead: 'Der Dodge RAM 1500 ist ein Pickup in voller Größe, kräftig und alltagstauglich. Wir verkaufen ihn als Neufahrzeug in den Ausführungen Sport und Rebel mit 5,7-Liter-HEMI-V8.',
    blocks: [
      { h: 'Sport oder Rebel?', p: ['Beide Ausführungen haben wir mit dem 5,7-Liter-HEMI-V8. Der Rebel ist die Geländeausführung: Laut RAM hat er ein angehobenes Werksfahrwerk mit Bilstein-Stoßdämpfern und Geländebereifung. Dazu kommen laut Inserat ein Unterfahrschutz für Kraftstofftank und Verteilergetriebe sowie Allradantrieb.', 'Den RAM Sport führen wir mit dem Ausstattungspaket „Sport Level 1“, unter anderem mit Panorama-Schiebedach und Premium-Soundsystem. Welche Ausstattung das einzelne Fahrzeug hat, steht in der Fahrzeuganzeige.'] },
      { h: 'Zulassung und Anhängelast', p: ['Unsere RAM 1500 werden mit Lkw-Zulassung verkauft. Die Anhängelast beträgt 3,5 Tonnen. Maßgeblich sind immer die in den deutschen Fahrzeugpapieren eingetragenen Werte.'] },
      { h: 'Der RAM in unserer Werkstatt', p: ['Fahrzeuge von Dodge und RAM betreuen wir täglich. Wartung, Diagnose und Reparatur erledigen wir in unserer Meisterwerkstatt in Hagen-Hohenlimburg.'], links: [['Dodge RAM 5.7 Hemi: Krümmerdichtung', '/dodge-ram-5-7-hemi'], ['Winterreifen für Pickup und SUV', '/winterreifen-pickup-suv']] },
      check,
      service,
    ],
    faq: [
      ['Was unterscheidet RAM Sport und RAM Rebel?', 'Der Rebel ist die Geländeausführung mit angehobenem Werksfahrwerk, Bilstein-Stoßdämpfern und Geländebereifung. Der Sport hat das Ausstattungspaket „Sport Level 1“. Die genaue Ausstattung jedes Fahrzeugs steht in der Fahrzeuganzeige.'],
      ['Welche Zulassung hat der RAM 1500?', 'Unsere RAM 1500 werden mit Lkw-Zulassung verkauft.'],
      ['Wie hoch ist die Anhängelast?', 'Die Anhängelast beträgt 3,5 Tonnen. Maßgeblich sind die in den deutschen Fahrzeugpapieren eingetragenen Werte.'],
      ['Welche Motoren gibt es beim RAM 1500?', 'Unsere aktuellen Neufahrzeuge haben den 5,7-Liter-HEMI-V8 mit 8-Gang-Automatik. Motor und Ausstattung stehen in der Fahrzeuganzeige.'],
      ['Kann ich einen RAM nach meinen Wünschen importieren lassen?', 'Ja. Wir importieren nahezu alle Marken und Modelle. Rechnen Sie insgesamt mit mindestens drei Monaten.'],
    ],
  },
  {
    slug: 'ford-mustang',
    brandSlug: 'ford',
    name: 'Ford Mustang',
    match: /mustang/i,
    title: 'Ford Mustang kaufen in Hagen',
    desc: 'Ford Mustang kaufen in Hagen: Coupé und Cabrio aus den USA, fertig umgerüstet mit deutschen Papieren, Carfax-Bericht auf Anfrage, Meisterwerkstatt und Prüfstützpunkt des TÜV NORD.',
    lead: 'Der Ford Mustang ist der Klassiker unter den amerikanischen Sportwagen. Wir bieten ihn als Coupé und Cabrio an, je nach Verfügbarkeit.',
    blocks: [
      { h: 'Unsere Mustang', p: ['Motor und Ausstattung unterscheiden sich von Fahrzeug zu Fahrzeug. Die Angaben finden Sie in der jeweiligen Fahrzeuganzeige.'] },
      { h: 'Papiere und Zulassung', p: ['Unsere Mustang stammen aus den USA. Wie alle unsere Fahrzeuge verkaufen wir sie fertig umgerüstet und mit deutschen Fahrzeugpapieren. Umrüstung und TÜV-Abnahme erledigen wir in Hagen als Prüfstützpunkt des TÜV NORD.'], links: [['So läuft der Import', '/import-umruestung'], ['TÜV und Homologation', '/tuev-und-homologation']] },
      { h: 'Der Mustang in unserer Werkstatt', p: ['Wartung, Reifen und Fahrwerk erledigen wir in unserer Meisterwerkstatt in Hagen-Hohenlimburg. Umbauten wie Felgen oder Fahrwerk klären wir vorab mit dem TÜV.'], links: [['Umbauten, Felgen und Höherlegung', '/umbauten-eintragung-felgen-hoeherlegung']] },
      check,
      service,
      { h: 'Ersatzschlüssel', p: ['Für Ford Mustang, Chevrolet Camaro und Dodge Challenger fertigen wir auch Ersatzschlüssel.'], links: [['Mehr zum Ersatzschlüssel-Service', '/ersatzschluessel-us-fahrzeuge']] },
    ],
    faq: [
      ['Gibt es den Mustang als Coupé und als Cabrio?', 'Ja, wir bieten beide Karosserieformen an, je nach aktuellem Bestand. Was verfügbar ist, sehen Sie unten auf dieser Seite.'],
      ['Sind die Fahrzeuge fertig zugelassen?', 'Unsere Mustang stammen aus den USA und werden wie alle unsere Fahrzeuge fertig umgerüstet und mit deutschen Fahrzeugpapieren verkauft.'],
      ['Bekomme ich einen Carfax-Bericht?', 'Für unsere eigenen Fahrzeuge erhalten Sie auf Anfrage einen Carfax-Bericht kostenlos.'],
      ['Kann ich Felgen oder Fahrwerk ändern lassen?', 'Ja. Wir klären jeden Umbau vorab mit dem TÜV, damit er zulässig und eingetragen ist.'],
      ['Was muss ich bei Verbrauch, Versicherung und Steuer beachten?', 'Fragen Sie uns vor dem Kauf. Wir beraten Sie gern zum konkreten Fahrzeug.'],
    ],
    dyn: (list, base) => {
      const mu = list.filter((v) => /mustang/i.test(v.name));
      if (!mu.length) {
        return { lead: 'Der Ford Mustang ist der Klassiker unter den amerikanischen Sportwagen. Aktuell steht kein Mustang bei uns. Sprechen Sie uns an, wir suchen ihn gern für Sie.' };
      }
      const n = mu.length;
      const items = mu.map((v) => ({
        y: v.name.match(/\b(19|20)\d{2}\b/)?.[0],
        body: /cabrio|convertible/i.test(v.name) ? 'Cabrio' : 'Coupé',
      }));
      const allV6 = mu.every((v) => /\bV6\b/i.test(v.name));
      const all37 = allV6 && mu.every((v) => /3[.,]7/.test(v.name));
      const engine = allV6 ? `${n === 1 ? ' mit' : n === 2 ? ', beide mit' : ', alle mit'} V6-Motor${all37 ? ' (3,7 Liter)' : ''}` : '';
      const lead = `Der Ford Mustang ist der Klassiker unter den amerikanischen Sportwagen. Aktuell haben wir ${items.map((i) => `einen Mustang${i.y ? ' ' + i.y : ''} als ${i.body}`).join(' und ')}${engine}.`;
      const unfall = mu.every((v) => /unfallfrei/i.test(v.name));
      const kinds = [...new Set(items.map((i) => i.body))];
      const first: [string, string][] = [[
        'Gibt es den Mustang als Coupé und als Cabrio?',
        kinds.length === 2
          ? `Ja. Aktuell haben wir ${items.map((i) => `ein ${i.body}${i.y ? ' (' + i.y + ')' : ''}`).join(' und ')}. Was verfügbar ist, sehen Sie unten auf dieser Seite.`
          : `Wir bieten beide Karosserieformen an, je nach aktuellem Bestand. Aktuell haben wir ein ${kinds[0]}. Was verfügbar ist, sehen Sie unten auf dieser Seite.`,
      ]];
      if (allV6) first.push(['Welchen Motor haben Ihre Mustang?', `${n === 1 ? 'Das aktuelle Fahrzeug hat' : 'Die aktuellen Fahrzeuge haben'} den V6-Motor${all37 ? ' mit 3,7 Litern' : ''}.`]);
      const rest = base.faq.slice(1);
      const who = n === 1 ? 'Das Fahrzeug ist' : n === 2 ? 'Beide Fahrzeuge sind' : 'Alle Fahrzeuge sind';
      const blocks = base.blocks.map((b, i) => i === 0 && unfall
        ? { h: 'Unsere Mustang', p: [`${who} als unfallfrei inseriert. Die genaue Ausstattung finden Sie in der Fahrzeuganzeige.`] }
        : b);
      return { lead, faq: [...first, ...rest], blocks };
    },
  },
  {
    slug: 'ford-bronco',
    brandSlug: 'ford',
    name: 'Ford Bronco',
    match: /bronco/i,
    title: 'Ford Bronco kaufen in Hagen',
    desc: 'Ford Bronco kaufen in Hagen: Geländewagen aus den USA, fertig umgerüstet mit deutschen Papieren, Carfax-Bericht auf Anfrage, Meisterwerkstatt und Prüfstützpunkt des TÜV NORD.',
    lead: 'Die Ford Bronco ist ein Geländewagen aus den USA. Unsere Broncos stammen aus den USA und werden bei uns in Hagen fertig umgerüstet und mit deutschen Fahrzeugpapieren verkauft.',
    blocks: [
      { h: 'Die Bronco bei uns', p: ['Unsere Broncos stammen aus den USA. Wir importieren sie selbst und kennen sie aus Verkauf, Import und Werkstatt. Motor, Ausstattung und Ausführung des aktuellen Fahrzeugs finden Sie in der Fahrzeuganzeige.'] },
      { h: 'Papiere und Zulassung', p: ['Die Bronco ist ein US-Fahrzeug und hat deshalb keine COC-Papiere. Wie alle unsere Fahrzeuge verkaufen wir sie fertig umgerüstet und mit deutschen Fahrzeugpapieren. Umrüstung und TÜV-Abnahme erledigen wir in Hagen als Prüfstützpunkt des TÜV NORD.'], links: [['So läuft der Import', '/import-umruestung'], ['TÜV und Homologation', '/tuev-und-homologation']] },
      { h: 'Service aus einer Hand', p: ['Nach dem Kauf betreuen wir Ihre Bronco in unserer Meisterwerkstatt: Wartung und Reparatur, Klimaservice, Motordiagnose sowie Umbau und Tuning.'], links: [['Werkstatt und Service', '/werkstatt-service'], ['Carfax-Fahrzeughistorie', '/carfax']] },
    ],
    faq: [
      ['Gibt es COC-Papiere für die Bronco?', 'Nein. Die Bronco ist ein US-Fahrzeug und hat keine COC-Papiere. Wir verkaufen sie fertig umgerüstet und mit deutschen Fahrzeugpapieren.'],
      ['Woher stammen Ihre Broncos?', 'Unsere Broncos stammen aus den USA.'],
      ['Welche Bronco haben Sie aktuell?', 'Aktuell haben wir einen Bronco Big Bend mit V6-Motor. Die Angaben finden Sie in der Fahrzeuganzeige.'],
      ['Bekomme ich einen Carfax-Bericht?', 'Für unsere eigenen Fahrzeuge erhalten Sie auf Anfrage einen Carfax-Bericht kostenlos.'],
      ['Kann ich eine andere Bronco importieren lassen?', 'Ja. Wir importieren nahezu alle Marken und Modelle. Rechnen Sie insgesamt mit mindestens drei Monaten.'],
    ],
  },
  {
    slug: 'chrysler-pacifica',
    brandSlug: 'chrysler',
    name: 'Chrysler Pacifica',
    match: /pacifica/i,
    title: 'Chrysler Pacifica kaufen in Hagen',
    desc: 'Chrysler Pacifica Select kaufen in Hagen: Van mit 7 Sitzplätzen aus den USA, Ersatzteile in 5 bis 7 Werktagen, Garantie, Meisterwerkstatt und Prüfstützpunkt des TÜV NORD.',
    lead: 'Der Chrysler Pacifica ist das Raumwunder für alle, die viel Platz brauchen und ein zuverlässiges Auto suchen: vom Familienauto über den Shuttle-Service bis zum Bestattungsfahrzeug.',
    blocks: [
      { h: 'Der Pacifica Select bei uns', p: ['Alle unsere aktuellen Pacifica sind der Chrysler Pacifica Select, nicht der Limited. Sie haben alle 7 Sitzplätze. Die genaue Ausstattung jedes Fahrzeugs steht in der Fahrzeuganzeige.'] },
      { h: 'Ersatzteile und Service', p: ['Wir haben sehr viele Teile für den Pacifica auf Lager. Was nicht vorrätig ist, beschaffen wir in der Regel in 5 bis 7 Werktagen. Wartung und Reparatur erledigen wir in unserer Meisterwerkstatt in Hagen-Hohenlimburg.'], links: [['Werkstatt und Service', '/werkstatt-service']] },
      { h: 'Garantie', p: ['Garantiegeber ist die Intec AG. Die Garantie kostet 595 € pro Jahr und ist bis zu 3 Jahre abschließbar. Den Umfang finden Sie in den AGB der Intec AG.'] },
      { h: 'Der Pacifica im Alltag', p: ['Ein Van dieser Größe ist ein anderer Fahralltag als ein Kompaktwagen. Prüfen Sie vorab Stellplatz und Parkhäuser, und holen Sie sich ein Versicherungsangebot für das konkrete Fahrzeug.'], links: [['US-Auto im Alltag', '/us-fahrzeug-alltag'], ['Checkliste: Besichtigung und Probefahrt', '/checkliste-besichtigung-probefahrt']] },
      check,
      service,
    ],
    faq: [
      ['Wie ist die Ersatzteilversorgung beim Pacifica?', 'Wir haben sehr viele Teile auf Lager. Was fehlt, beschaffen wir in der Regel in 5 bis 7 Werktagen.'],
      ['Wie viele Sitzplätze hat der Pacifica?', 'Alle unsere Pacifica haben 7 Sitzplätze.'],
      ['Ist es der Pacifica Select oder der Limited?', 'Alle unsere aktuellen Fahrzeuge sind der Chrysler Pacifica Select.'],
      ['Gibt es eine Garantie?', 'Ja. Garantiegeber ist die Intec AG. Die Garantie kostet 595 € pro Jahr und ist bis zu 3 Jahre abschließbar.'],
      ['Betreuen Sie den Pacifica auch in der Werkstatt?', 'Ja. Wartung und Reparatur für US-Fahrzeuge gehören bei uns zum Alltag, in unserer Meisterwerkstatt in Hagen-Hohenlimburg.'],
    ],
  },
  {
    slug: 'chevrolet-silverado',
    brandSlug: 'chevrolet',
    name: 'Chevrolet Silverado',
    match: /silverado/i,
    title: 'Chevrolet Silverado kaufen in Hagen',
    desc: 'Chevrolet Silverado High Country 6.2 V8 kaufen in Hagen: ein Unikat mit deutschen Papieren, Meisterwerkstatt und Prüfstützpunkt des TÜV NORD. Autopartner GmbH American Cars.',
    lead: 'Der Chevrolet Silverado ist ein Pickup aus den USA. Bei uns gibt es genau einen: ein absolutes Unikat, das wir sonst nicht importieren.',
    blocks: [
      { h: 'Der Silverado bei uns', p: ['Aktuell haben wir einen Silverado High Country mit 6,2-Liter-V8, Erstzulassung 10/2024. Das Fahrzeug hatte bereits einen Vorbesitzer in Deutschland. Umrüstung und deutsche Papiere sind deshalb schon erfolgt. Alle Angaben zum Fahrzeug finden Sie in der Fahrzeuganzeige.'] },
      { h: 'Ersatzteile und Service', p: ['Für den Silverado haben wir nicht viel auf Lager. Teile können wir aber beschaffen. Wartung und Reparatur erledigen wir in unserer Meisterwerkstatt in Hagen-Hohenlimburg.'], links: [['Werkstatt und Service', '/werkstatt-service'], ['Carfax-Fahrzeughistorie', '/carfax']] },
    ],
    faq: [
      ['Haben Sie weitere Silverado?', 'Nein. Der Silverado ist ein absolutes Unikat bei uns. Wir importieren das Modell sonst nicht.'],
      ['Ist der Silverado schon umgerüstet?', 'Ja. Das Fahrzeug hatte bereits einen Vorbesitzer in Deutschland. Umrüstung und deutsche Papiere sind schon erfolgt.'],
      ['Wie ist die Ersatzteilversorgung?', 'Für den Silverado haben wir nicht viel auf Lager. Teile können wir aber beschaffen. Sprechen Sie uns an, wir sagen Ihnen, was möglich ist.'],
      ['Bekomme ich einen Carfax-Bericht?', 'Für unsere eigenen Fahrzeuge erhalten Sie auf Anfrage einen Carfax-Bericht kostenlos.'],
    ],
  },
];

export const getModel = (slug: string) => models.find((m) => m.slug === slug);
