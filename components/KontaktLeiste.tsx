import { chatSvg, mailSvg, phoneSvg } from '@/lib/icons';
import { site } from '@/lib/site';
import { BASE } from '@/lib/url';

// Feste Kontaktleiste auf Fahrzeugseiten, nur Handy und Tablet (siehe .mbar in extra.css).
export default function KontaktLeiste({ name, price, slug }: { name: string; price: string; slug: string }) {
  const text = `Hallo, ich interessiere mich für dieses Fahrzeug:\n${name}, ${price}\n${BASE}/fahrzeuge/${slug}`;
  const item = (svg: string, label: string) => (
    <><span aria-hidden='true' dangerouslySetInnerHTML={{ __html: svg }} />{label}</>
  );
  return (
    <nav className='mbar' aria-label='Schnellkontakt zu diesem Fahrzeug'>
      <a className='p' href={`tel:${site.phoneTel}`}>{item(phoneSvg, 'Anrufen')}</a>
      <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`} target='_blank' rel='noopener noreferrer'>{item(chatSvg, 'WhatsApp')}</a>
      <a href='#anfrageformular'>{item(mailSvg, 'Anfrage')}</a>
    </nav>
  );
}
