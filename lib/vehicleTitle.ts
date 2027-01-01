import type { Vehicle } from './vehicles';

// Werbezusätze aus den mobile.de-Inseratstiteln (nicht Teil des Fahrzeugs)
const AD = /^(sofort(\s+verf[üu]gb(ar|\.)?)?|neues\s+modell|mega-?umbau)$/i;
// Angaben, die im Titel nicht nötig sind (stehen auf der Seite)
const SKIP = /^(leder|wenig\s*km|unfallfrei|1\.?\s?hd\.?|autom\.?|neuwagen)$/i;

const tidy = (s: string) => s.replace(/\s+/g, ' ').replace(/(\d)l\b/g, '$1').trim();

function parts(name: string): string[] {
  return name
    .replace(/&quot;/g, '"')
    .split(',')
    .map((x) => tidy(x))
    .filter(Boolean);
}

/** Fahrzeugname ohne Werbezusätze (für Überschrift, Breadcrumb, Schema). */
export function cleanName(name: string): string {
  return parts(name).filter((p) => !AD.test(p)).join(', ');
}

const MAX = 51; // Platz für " | Hagen" (60 Zeichen gesamt)
const MAX_DUP = 40; // Platz für Unterscheidungsmerkmal

function baseTitle(v: Vehicle, max = MAX): string {
  const ps = parts(v.name).filter((p) => !AD.test(p) && !SKIP.test(p));
  let head = ps[0] ?? v.name;
  const year = v.specs.find(([k]) => k === 'Erstzulassung')?.[1]?.slice(-4);
  if (year && !/\b(19|20)\d\d\b/.test(head) && !ps.slice(1).some((p) => /^(19|20)\d\d$/.test(p))) head += ` ${year}`;
  let t = head;
  for (const f of ps.slice(1)) {
    if (/^(19|20)\d\d$/.test(f)) { if (!t.includes(f)) t += ' ' + f; continue; }
    if ((t + ', ' + f).length > max) break;
    t += ', ' + f;
  }
  return t;
}

/** Eindeutiger Seitentitel (ohne Suffix " | Hagen"). */
export function seoTitle(v: Vehicle, all: Vehicle[]): string {
  const t0 = baseTitle(v);
  if (all.filter((x) => baseTitle(x) === t0).length < 2) return t0;
  const t = baseTitle(v, MAX_DUP);
  const same = all.filter((x) => baseTitle(x, MAX_DUP) === t);
  if (same.length < 2) return t;
  const spec = (x: Vehicle, k: string) => x.specs.find(([kk]) => kk === k)?.[1];
  const color = spec(v, 'Farbe');
  if (color && same.filter((x) => spec(x, 'Farbe') === color).length === 1) return `${t}, ${color}`;
  const km = spec(v, 'Kilometerstand');
  if (km && same.filter((x) => spec(x, 'Kilometerstand') === km).length === 1) return `${t}, ${km}`;
  return `${t}, Nr. ${v.slug.slice(-4)}`;
}
