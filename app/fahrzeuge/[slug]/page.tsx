import Gallery from '@/components/Gallery';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getVehicle, getVehicles, priceNum } from '@/lib/vehicles';
import Finanzierung from '@/components/Finanzierung';
import FavButton from '@/components/Fav';
import KontaktLeiste from '@/components/KontaktLeiste';
import { site } from '@/lib/site';

import { BASE } from '@/lib/url';
import JsonLd, { crumbs } from '@/components/JsonLd';
import Car from '@/components/Car';
import { guidesFor } from '@/lib/ratgeber';
import { cleanName, seoTitle } from '@/lib/vehicleTitle';

export const revalidate = 900;

export async function generateStaticParams() {
  return (await getVehicles()).map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const v = await getVehicle(slug);
  if (!v) return {};
  const all = await getVehicles();
  return {
    title: { absolute: `${seoTitle(v, all)} | Hagen` },
    description: `${cleanName(v.name)}, ${v.meta}${(v.specs.find(([k]) => k === 'Farbe') ?? [])[1] ? `, ${v.specs.find(([k]) => k === 'Farbe')![1]}` : ''}, ${v.price}. Finanzierung möglich, eigene Meisterwerkstatt. Autopartner GmbH American Cars in Hagen, Prüfstützpunkt des TÜV NORD.`,
  };
}

export default async function Fahrzeug({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = await getVehicle(slug);
  if (!v) {
    // Fahrzeug nicht mehr bei mobile.de (verkauft): auf passende Übersicht weiterleiten statt 404
    if (/ram|silverado|sierra|f-?150|tundra/.test(slug)) redirect('/fahrzeuge/kategorie/pickup');
    if (/pacifica|voyager|caravan/.test(slug)) redirect('/modelle/chrysler-pacifica');
    if (/mustang/.test(slug)) redirect('/modelle/ford-mustang');
    redirect('/fahrzeuge');
  }
  const vehicles = await getVehicles();
  const pn = priceNum(v);
  const ld = {
    '@context': 'https://schema.org',
    '@type': ['Product', 'Car'],
    name: cleanName(v.name),
    brand: { '@type': 'Brand', name: v.brand },
    description: v.meta,
    url: `${BASE}/fahrzeuge/${v.slug}`,
    ...(v.image ? { image: v.image.startsWith('http') ? v.image : BASE + v.image } : {}),
    ...(pn
      ? {
          offers: {
            '@type': 'Offer',
            price: pn,
            priceCurrency: 'EUR',
            availability: 'https://schema.org/InStock',
            seller: { '@id': `${BASE}/#autohaus` },
          },
        }
      : {}),
  };
  const others = vehicles.filter((x) => x.slug !== v.slug);
  const similar = [...others.filter((x) => x.category === v.category || x.brand === v.brand)].slice(0, 3);
  const guides = guidesFor(v.name, v.category);
  const specs: [string, string][] = [...v.specs, ['Carfax', 'Bericht auf Anfrage']];

  return (
    <main id='top'>
      <JsonLd data={[ld, crumbs([['Fahrzeuge', '/fahrzeuge'], [cleanName(v.name), `/fahrzeuge/${v.slug}`]])]} />
      <div className='wrap crumbs'>
        <a href='/'>Startseite</a> › <a href='/fahrzeuge'>Fahrzeuge</a> › {cleanName(v.name)}
      </div>
      <section className='veh'>
        <div className='wrap two'>
          <Gallery images={v.images ?? (v.image ? [v.image] : [])} alt={v.alt} tag={v.tag} />
          <div className='info'>
            <h1>{cleanName(v.name)}</h1>
            <p className='sub'>{v.meta}</p>
            <div className='priceline'>
              <b>{v.price}</b>
              {pn && v.vat === 'ausweisbar' && <span>Netto {(pn / 1.19).toLocaleString('de-DE', { maximumFractionDigits: 0 })} € · MwSt. ausweisbar</span>}
              {v.vat === 'differenz' && <span>Differenzbesteuert, MwSt. nicht ausweisbar</span>}
            </div>
            <p className='warr'><b>Garantie optional (Intec AG):</b> 595 € pro Jahr, kann bis zu 3 Jahren abgeschlossen werden. Der Umfang richtet sich nach den Bedingungen der Intec AG. Zulassung und Lieferung auf Wunsch gegen Aufpreis.</p>
            <dl className='specs'>
              {specs.map(([k, val]) => (
                <div key={k}><dt>{k}</dt><dd>{val}</dd></div>
              ))}
            </dl>
            {v.emissions && v.emissions.length > 0 && (
              <>
                <h2 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 8px' }}>Verbrauch und Emissionen</h2>
                <dl className='specs'>
                  {v.emissions.map(([k, val]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{val}</dd>
                    </div>
                  ))}
                </dl>
                <p className='note' style={{ margin: '-14px 0 28px' }}>Angaben laut Inserat auf mobile.de.</p>
              </>
            )}
            <div className='acts2'>
              <a className='b1' href='tel:+492334808140'>Jetzt anrufen</a>
              <a className='b2' href='#anfrage'>Anfrage senden</a>
              <FavButton slug={v.slug} label />
            </div>
          </div>
        </div>
      </section>
      <section className='svc s-b' id='anfrage'>
        <div className='wrap two'>
          <div className='desc'>
            <span className='eyebrow'>Fahrzeugbeschreibung</span>
            <h2>Ausstattung &amp; Details</h2>
            {v.description && v.description.length > 0 ? (
              v.description.map((l, i) => (l ? <p key={i}>{l}</p> : <br key={i} />))
            ) : (
              <p>Ausstattung, weitere Fotos und Details zu diesem Fahrzeug senden wir Ihnen auf Anfrage gern zu.</p>
            )}
            {v.features && v.features.length > 0 && (
              <>
                <h3 style={{ margin: '28px 0 10px', fontSize: 16 }}>Ausstattung auf einen Blick</h3>
                <ul style={{ columns: '2 220px', margin: '0 0 16px', paddingLeft: 18 }}>
                  {v.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </>
            )}
            <p>Unsere Fahrzeuge werden nach unseren Standards geprüft. Fragen zur Historie, zur Garantie, zu Zulassung oder Lieferung beantworten wir Ihnen persönlich.</p>
          </div>
          <form className='form js-form' id='anfrageformular' noValidate>
            <h3>Anfrage zu diesem Fahrzeug</h3>
            <div className='r2'>
              <label className='f'>Name<input type='text' name='name' autoComplete='name' /></label>
              <label className='f'>Telefon<input type='tel' name='tel' autoComplete='tel' /></label>
            </div>
            <label className='f'>Ich möchte
              <select name='w'>
                <option>Informationen zum Fahrzeug</option>
                <option>Finanzierung anfragen</option>
                <option>Mein Auto in Zahlung geben</option>
              </select>
            </label>
            <label className='f'>Nachricht<textarea name='msg' defaultValue={`Ich interessiere mich für: ${v.name}.`} /></label>
            <button className='btn' type='submit'>Anfrage senden</button>
            <p className='ok' role='status'></p>
            <p className='note'>Wir melden uns schnellstmöglich bei Ihnen.</p>
          </form>
        </div>
      </section>
      {pn && (
        <section className='s-c calcs'>
          <div className='wrap'><Finanzierung price={pn} /></div>
        </section>
      )}
      {guides.length > 0 && (
        <section className='s-b'>
          <div className='wrap'>
            <div className='head'><h2>Ratgeber zu diesem Fahrzeug</h2></div>
            <p>{guides.map(([l, h]) => <span key={h} style={{ display: 'block', margin: '10px 0' }}><a className='link' href={h}>{l}</a></span>)}</p>
          </div>
        </section>
      )}
      {similar.length > 0 && (
        <section className='stock s-a'>
          <div className='wrap'>
            <div className='head'><h2>Ähnliche Fahrzeuge</h2></div>
            <div className='grid'>
              {similar.map((x) => (<Car key={x.slug} v={x} />))}
            </div>
          </div>
        </section>
      )}
      <KontaktLeiste name={cleanName(v.name)} price={v.price} slug={v.slug} />
    </main>
  );
}
