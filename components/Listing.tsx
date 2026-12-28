import Car from '@/components/Car';
import JsonLd, { crumbs } from '@/components/JsonLd';
import { listingText, listingLinks } from '@/lib/listingtext';
import { activeCategories, brandsInStock } from '@/lib/categories';
import { getVehicles, type Vehicle } from '@/lib/vehicles';

export default async function Listing({ title, intro, list, current }: { title: string; intro: string; list: Vehicle[]; current: string }) {
  const vehicles = await getVehicles();
  const cats = activeCategories(vehicles);
  const chip = (href: string, label: string, key: string) => (
    <a key={key} className={current === key ? 'on' : ''} href={href}>{label}</a>
  );
  const isCat = cats.some((c) => c.key === current);
  const body = listingText(current);
  return (
    <main id='top'>
      <JsonLd data={crumbs(current === 'alle' ? [['Fahrzeuge', '/fahrzeuge']] : [['Fahrzeuge', '/fahrzeuge'], [title, `/fahrzeuge/${isCat ? 'kategorie' : 'marke'}/${current}`]])} />
      <section className='stock s-a' style={{ paddingTop: 72 }}>
        <div className='wrap'>
          <div className='crumbs' style={{ paddingTop: 0, marginBottom: 24 }}><a href='/'>Startseite</a> › <a href='/fahrzeuge'>Fahrzeuge</a></div>
          <div className='head'>
            <div>
              <h1 className='ltitle'>{title}</h1>
              <p className='lead' style={{ marginTop: 14 }}>{intro}</p>
            </div>
          </div>
          <div className='filters' style={{ marginBottom: 48 }}>
            {chip('/fahrzeuge', `Alle (${vehicles.length})`, 'alle')}
            {cats.map((c) => chip(`/fahrzeuge/kategorie/${c.key}`, `${c.label} (${c.count})`, c.key))}
            {brandsInStock(vehicles).map((b) => chip(`/fahrzeuge/marke/${b.toLowerCase()}`, b, b.toLowerCase()))}
          </div>
          <div className='grid'>{list.map((v) => <Car key={v.slug} v={v} />)}</div>
          {body.length > 0 && (
            <div className='seotext'>
              {body.map((t, i) => <p key={i}>{t}</p>)}
              <p>{listingLinks(current).map(([l, h]) => <span key={h} style={{ display: 'block', margin: '8px 0' }}><a className='link' href={h}>{l}</a></span>)}</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
