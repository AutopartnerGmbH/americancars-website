import TuevBadge from '@/components/TuevBadge';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPage, pages } from '@/lib/pages';
import JsonLd, { crumbs } from '@/components/JsonLd';
import { BASE } from '@/lib/url';
import { extras } from '@/lib/extras';
import { applyScheduledFaq } from '@/lib/scheduled';
import Car from '@/components/Car';
import { getVehicles } from '@/lib/vehicles';

export const dynamicParams = false;
export const revalidate = 3600; // geplante Änderungen (lib/scheduled.ts) gehen so automatisch live

const hidden: string[] = ['karriere'];
const notService = ['blog', 'betrugsmasche', 'karriere', 'team', 'tipps-hinweise', 'carfax', 'werkstatt-leistungen', 'unfallwagen-litauen-erkennen', 'dodge-ram-5-7-hemi', 'kauf-und-uebergabe', 'us-fahrzeug-alltag', 'winterreifen-pickup-suv', 'fahrgestellnummer-vin-erklaert', 'title-arten-usa-erklaert', 'direkt-vom-schiff-kaufen', 'zoll-und-einfuhrumsatzsteuer-us-import', 'ersatzteile-fuer-us-fahrzeuge-finden', 'hu-au-us-fahrzeuge', 'umbauten-eintragung-felgen-hoeherlegung', 'checkliste-besichtigung-probefahrt', 'lohnt-sich-us-import'];
const visible = pages.filter((p) => !hidden.includes(p.slug));

export function generateStaticParams() {
  return visible.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = hidden.includes(slug) ? undefined : getPage(slug);
  if (p?.slug === 'carfax') return { title: { absolute: 'Carfax-Bericht erklärt: Inhalt, Kosten, Abfrage | American Cars' }, description: p.desc };
  if (p?.metaTitle) return { title: { absolute: p.metaTitle }, description: p.desc };
  return p ? { title: p.title, description: p.desc } : {};
}

export default async function SubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = hidden.includes(slug) ? undefined : getPage(slug);
  if (!p) notFound();
  const ex0 = extras[p.slug];
  const ex = ex0 ? { ...ex0, faq: applyScheduledFaq(p.slug, ex0.faq) } : ex0;
  const fmt = p.date ? new Date(p.date).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '';
  const matching = p.veh ? (await getVehicles()).filter((v) => new RegExp(p.veh as string, 'i').test(v.name)).slice(0, 3) : [];
  return (
    <main id='top'>
      <JsonLd data={[
        crumbs([[p.title, `/${p.slug}`]]),
        ...(p.date ? [{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: p.title,
          description: p.desc,
          datePublished: p.date,
          dateModified: p.date,
          mainEntityOfPage: `${BASE}/${p.slug}`,
          author: { '@id': `${BASE}/#autohaus` },
          publisher: { '@id': `${BASE}/#autohaus` },
        }] : []),
        ...(notService.includes(p.slug) || p.date ? [] : [{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: p.title,
          description: p.desc,
          url: `${BASE}/${p.slug}`,
          provider: { '@id': `${BASE}/#autohaus` },
          areaServed: { '@type': 'City', name: 'Hagen' },
        }]),
        ...(ex ? [{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: ex.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        }] : []),
      ]} />
      <section className='post s-b nobord'>
        <div className='wrap'>
          <aside>
            {/TÜV NORD/.test(p.eyebrow) ? <TuevBadge /> : <span className='eyebrow'>{p.eyebrow}</span>}
            <h1>{p.title}</h1>
            <p className='lead'>{p.lead}</p>
            {p.date && <p className='byline'>Von Autopartner GmbH, Kfz-Meisterbetrieb in Hagen · <time dateTime={p.date}>{fmt}</time></p>}
          </aside>
          <article>
            {p.answer && <div className='answer'><b>Kurz gesagt</b><p>{p.answer}</p></div>}
            {p.blocks.map((b, i) => (
              <div key={i}>
                {b.h && <h3>{b.h}</h3>}
                {b.p?.map((t, j) => <p key={j}>{t}</p>)}
                {b.ul && <ul>{b.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
                {b.ol && <ol>{b.ol.map((t) => <li key={t}>{t}</li>)}</ol>}
                {b.links && (
                  <p>{b.links.map(([l, h]) => (
                    <span key={h} style={{ display: 'block', margin: '10px 0' }}><a className='link' href={h}>{l}</a></span>
                  ))}</p>
                )}
                {b.box && <p className='box'>{b.box}</p>}
              </div>
            ))}
            {ex?.signs && (
              <div>
                <h3>{ex.signsTitle ?? 'Darauf sollten Sie achten'}</h3>
                <ul>{ex.signs.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            )}
            {ex && (
              <div>
                <h3>Häufige Fragen</h3>
                {ex.faq.map(([q, a]) => (
                  <details key={q} className='pfaq'>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            )}
            {matching.length > 0 && (
              <div>
                <h3>Passende Fahrzeuge aus unserem Bestand</h3>
                <div className='grid relgrid'>{matching.map((v) => <Car key={v.slug} v={v} />)}</div>
              </div>
            )}
            {p.more && (
              <div>
                <h3>Weiterlesen</h3>
                <p>{p.more.map(([l, h]) => <span key={h} style={{ display: 'block', margin: '10px 0' }}><a className='link' href={h}>{l}</a></span>)}</p>
              </div>
            )}
            {p.cta && <p className='cta2'><a className='b1' href={p.cta[1]}>{p.cta[0]}</a></p>}
          </article>
        </div>
      </section>
    </main>
  );
}
