import { getPage } from '@/lib/pages';

// Passende Ratgeber zu einem Fahrzeug oder Modell (verlinkt die Artikel von den Fahrzeugseiten aus).
const byName: [RegExp, string[]][] = [
  [/\bram\b/i, ['dodge-ram-1500-kaufen', 'dodge-ram-5-7-hemi', 'pickups-anhaengelast-eintragung-winter']],
  [/\bmustang\b/i, ['ford-mustang-import-oder-haendlerkauf', 'umbauten-eintragung-felgen-hoeherlegung']],
  [/\bpacifica\b/i, ['chrysler-pacifica-alltag-wartung', 'ersatzteile-fuer-us-fahrzeuge-finden']],
  [/\bf-?150\b|\bsilverado\b|\bsierra\b|\btundra\b/i, ['pickups-anhaengelast-eintragung-winter']],
];
const common = ['us-fahrzeug-finanzieren-leasen', 'tuev-zulassung-us-import-hagen', 'wartung-us-fahrzeug-inspektion', 'us-auto-kaufen-nrw'];

export function guidesFor(name: string, category?: string, max = 4): [string, string][] {
  const slugs: string[] = [];
  for (const [re, list] of byName) if (re.test(name)) slugs.push(...list);
  if (category === 'pickup' && !slugs.includes('pickups-anhaengelast-eintragung-winter')) slugs.push('pickups-anhaengelast-eintragung-winter');
  slugs.push(...common);
  return [...new Set(slugs)]
    .map((s) => [getPage(s)?.title, `/${s}`] as [string | undefined, string])
    .filter((x): x is [string, string] => !!x[0])
    .slice(0, max);
}
