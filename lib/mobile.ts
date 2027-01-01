import type { Vehicle } from '@/lib/vehicles';

// Holt den Bestand über die mobile.de Search-API (Inserats-Einbindung) und macht daraus die Fahrzeuge der Seite.
// Zugangsdaten stehen nur als Umgebungsvariablen (MOBILE_USER, MOBILE_PASS) bei Vercel, nie im Code.

type Ad = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

const ent = (s: string) =>
  s.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;|&apos;/g, "'");

const titleCase = (s: string) =>
  s
    .toLowerCase()
    .split(/([ -])/)
    .map((w) => (w.length > 0 && w.length <= 3 && /^[a-z]+$/.test(w) && !['and', 'de'].includes(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join('');

const slugify = (s: string) =>
  s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const nf = new Intl.NumberFormat('de-DE');

const GEARBOX: Record<string, string> = { MANUAL_GEAR: 'Schaltgetriebe', AUTOMATIC_GEAR: 'Automatik', SEMIAUTOMATIC_GEAR: 'Halbautomatik' };
const FUEL: Record<string, string> = { PETROL: 'Benzin', DIESEL: 'Diesel', ELECTRICITY: 'Elektro', HYBRID: 'Hybrid', HYBRID_DIESEL: 'Hybrid (Diesel)', LPG: 'Autogas (LPG)', CNG: 'Erdgas (CNG)', ETHANOL: 'Ethanol', HYDROGENIUM: 'Wasserstoff' };
const DRIVE: Record<string, string> = { REAR: 'Hinterradantrieb', FRONT: 'Vorderradantrieb', ALL_WHEEL: 'Allradantrieb' };
const COLOR: Record<string, string> = {
  BLACK: 'Schwarz', WHITE: 'Weiß', GREY: 'Grau', SILVER: 'Silber', BLUE: 'Blau', RED: 'Rot', GREEN: 'Grün', YELLOW: 'Gelb', ORANGE: 'Orange',
  BROWN: 'Braun', BEIGE: 'Beige', GOLD: 'Gold', BRONZE: 'Bronze', PURPLE: 'Violett',
};

const PICKUP = /\b(ram|silverado|sierra|f-?150|f-?250|f-?350|tundra|tacoma|ranger|colorado|gladiator|titan|ridgeline)\b/i;
const VAN = /\b(pacifica|voyager|grand caravan|town ?& ?country|odyssey|sienna|transit)\b/i;

function categoryOf(ad: Ad, name: string): string {
  if (PICKUP.test(name)) return 'pickup';
  if (ad.category === 'Van' || VAN.test(name)) return 'van';
  switch (ad.category) {
    case 'SportsCar':
    case 'Cabrio':
      return 'sport';
    case 'OffRoad':
      return 'suv';
    default:
      return 'limousine';
  }
}

function toVehicle(ad: Ad): Vehicle | null {
  const id = String(ad.mobileAdId ?? '');
  if (!id || !ad.make) return null;
  const make = titleCase(String(ad.make));
  const model = /^andere$/i.test(String(ad.model ?? '').trim()) ? '' : String(ad.model ?? '').trim(); // „ANDERE“ = kein Modell hinterlegt
  const desc = ent(String(ad.modelDescription ?? '').trim());
  const rest = desc && model && desc.toLowerCase().startsWith(model.toLowerCase()) ? desc : [model, desc].filter(Boolean).join(' ');
  const name = `${make} ${rest}`.replace(/\s+/g, ' ').trim();

  const ps = typeof ad.power === 'number' ? Math.round(ad.power * 1.35962) : null;
  const km = typeof ad.mileage === 'number' ? ad.mileage : null;
  const ez = typeof ad.firstRegistration === 'string' && /^\d{6}$/.test(ad.firstRegistration) ? `${ad.firstRegistration.slice(4)}/${ad.firstRegistration.slice(0, 4)}` : null;
  const isNew = ad.condition === 'NEW';
  const tag = isNew ? 'Neuwagen' : ad.accidentDamaged === false ? 'Unfallfrei' : 'Gebrauchtwagen';

  const meta = (isNew ? [ps && `${ps} PS`, FUEL[ad.fuel]] : [ez && `EZ ${ez}`, km !== null && `${nf.format(km)} km`, ps && `${ps} PS`]).filter(Boolean).join(' · ');

  const gross = Number(ad.price?.consumerPriceGross);
  const price = Number.isFinite(gross) && gross > 0 ? `${nf.format(Math.round(gross))} €` : 'Preis auf Anfrage';
  // Regelbesteuert, wenn mobile.de einen Nettopreis führt; sonst differenzbesteuert.
  const vat: Vehicle['vat'] = Number(ad.price?.consumerPriceNet) > 0 ? 'ausweisbar' : 'differenz';

  const specs: [string, string][] = [['Zustand', tag]];
  if (ez) specs.push(['Erstzulassung', ez]);
  if (km !== null) specs.push(['Kilometerstand', `${nf.format(km)} km`]);
  if (ps) specs.push(['Leistung', `${ps} PS (${ad.power} kW)`]);
  if (typeof ad.cubicCapacity === 'number') specs.push(['Hubraum', `${nf.format(ad.cubicCapacity)} cm³`]);
  if (GEARBOX[ad.gearbox]) specs.push(['Getriebe', GEARBOX[ad.gearbox]]);
  if (FUEL[ad.fuel]) specs.push(['Kraftstoff', FUEL[ad.fuel]]);
  if (DRIVE[ad.driveType]) specs.push(['Antrieb', DRIVE[ad.driveType]]);
  if (COLOR[ad.exteriorColor]) specs.push(['Farbe', COLOR[ad.exteriorColor]]);
  if (typeof ad.seats === 'number') specs.push(['Sitzplätze', String(ad.seats)]);
  if (typeof ad.numberOfPreviousOwners === 'number') specs.push(['Vorbesitzer', String(ad.numberOfPreviousOwners)]);

  const imgs: string[] = (ad.images ?? []).map((x: Ad) => x.xxl ?? x.xl ?? x.l).filter(Boolean).slice(0, 40);
  return {
    slug: `${slugify(`${make} ${model}`)}-${id}`,
    brand: make,
    category: categoryOf(ad, name),
    name,
    tag,
    meta,
    price,
    vat,
    image: imgs[0] ?? null,
    images: imgs,
    alt: name,
    specs,
  };
}

export async function fetchMobile(): Promise<Vehicle[]> {
  const auth = 'Basic ' + Buffer.from(`${process.env.MOBILE_USER}:${process.env.MOBILE_PASS}`).toString('base64');
  const ads: Ad[] = [];
  for (let page = 1; page <= 10; page++) {
    const r = await fetch(`https://services.mobile.de/search-api/search?page.number=${page}&page.size=100&sort.field=modificationTime&sort.order=DESCENDING`, {
      headers: { Authorization: auth, Accept: 'application/vnd.de.mobile.api+json' },
      next: { revalidate: 900 },
    });
    // Bei Fehlern lieber abbrechen: Die zuletzt erfolgreich erzeugte Seite bleibt dann online.
    if (!r.ok) throw new Error(`mobile.de ${r.status}`);
    const j = await r.json();
    ads.push(...(j.ads ?? []));
    if (page >= (j.maxPages ?? 1)) break;
  }
  const seen = new Set<string>();
  return ads
    .map(toVehicle)
    .filter((v): v is Vehicle => !!v && !seen.has(v.slug) && !!seen.add(v.slug));
}

const num = (v: unknown): number | null => {
  const n = typeof v === 'string' ? Number(v.replace(',', '.')) : v;
  return typeof n === 'number' && Number.isFinite(n) && n > 0 ? n : null;
};
const de1 = (n: number) => n.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// Verbrauch und CO2 ausschließlich so, wie mobile.de sie im Inserat führt
// (emissions.combined.{co2,co2Class}, consumptions.fuel.{combined,city,suburban,rural,highway}). Fehlende Werte bleiben weg.
export function emissionRows(j: Ad): [string, string][] {
  const f = j.consumptions?.fuel ?? {};
  const em = j.emissions?.combined ?? {};
  const unit = String(j.fuel ?? '').toUpperCase().includes('ELECTRIC') ? 'kWh/100 km' : 'l/100 km';
  const rows: [string, string][] = [];
  const add = (label: string, v: unknown) => {
    const n = num(v);
    if (n) rows.push([label, `${de1(n)} ${unit}`]);
  };
  add('Kraftstoffverbrauch kombiniert', f.combined);
  add('Verbrauch Stadt (innerorts)', f.city);
  add('Verbrauch Stadtrand', f.suburban);
  add('Verbrauch Landstraße', f.rural);
  add('Verbrauch Autobahn', f.highway);
  const co2 = num(em.co2);
  if (co2) rows.push(['CO₂-Emissionen kombiniert', `${Math.round(co2)} g/km`]);
  const cls = typeof em.co2Class === 'string' ? em.co2Class.trim() : '';
  if (co2 && cls) rows.push(['CO₂-Klasse', cls]);
  return rows;
}

// Die Suchliste enthält nur das erste Foto und weniger Felder. Alles Weitere kommt aus der Einzelabfrage des Inserats.
export async function fetchMobileDetail(slug: string): Promise<{ images: string[]; emissions: [string, string][] }> {
  const none = { images: [], emissions: [] };
  const id = slug.match(/-(\d+)$/)?.[1];
  if (!id) return none;
  try {
    const auth = 'Basic ' + Buffer.from(`${process.env.MOBILE_USER}:${process.env.MOBILE_PASS}`).toString('base64');
    const r = await fetch(`https://services.mobile.de/search-api/ad/${id}`, {
      headers: { Authorization: auth, Accept: 'application/vnd.de.mobile.api+json' },
      next: { revalidate: 900 },
    });
    if (!r.ok) return none;
    const j = await r.json();
    // TEMPORAER: Inseratstext und gesetzte Ausstattungsmerkmale (oeffentliche Inseratsdaten) ins Server-Log
    try {
      const on = Object.entries(j).filter(([, v]) => v === true).map(([k]) => k).join(',');
      const other = Object.fromEntries(['trimLine', 'modelRange', 'interiorColor', 'interiorType', 'manufacturerColorName', 'headlightType', 'trailerCouplingType', 'parkingAssistants', 'climatisation', 'warranty', 'deliveryDate'].map((k) => [k, j[k]]));
      console.log('[mobile-text]', id, 'TRUE=' + on, 'OTHER=' + JSON.stringify(other), 'DESC=' + JSON.stringify(String(j.plainTextDescription ?? '').slice(0, 1800)));
    } catch {}
    return {
      images: (j.images ?? []).map((x: Ad) => x.xxl ?? x.xl ?? x.l).filter(Boolean).slice(0, 40),
      emissions: emissionRows(j),
    };
  } catch {
    return none;
  }
}
