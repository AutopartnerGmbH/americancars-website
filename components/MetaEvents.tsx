'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { gaEvent } from '@/lib/ga';

type Fbq = (...a: unknown[]) => void;
const fb = (): Fbq | undefined => (window as unknown as { fbq?: Fbq }).fbq;

// Meta-Ereignisse. Sie werden nur gesendet, wenn das Pixel existiert, also nach Einwilligung.
// Übertragen werden nur der Ereignisname und der Fahrzeugname, keine Formulareingaben.
export default function MetaEvents() {
  const path = usePathname();

  useEffect(() => {
    const view = () => {
      const m = window.location.pathname.match(/^\/fahrzeuge\/([^/]+)\/?$/);
      const f = fb();
      if (!m || !f) return;
      const name = (document.querySelector('h1')?.textContent ?? m[1]).trim().slice(0, 120);
      f('track', 'ViewContent', { content_name: name, content_type: 'vehicle', content_ids: [m[1]] });
    };
    view();
    window.addEventListener('ac-marketing', view);
    return () => window.removeEventListener('ac-marketing', view);
  }, [path]);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a');
      const href = a?.getAttribute('href') ?? '';
      if (href.startsWith('tel:')) gaEvent('phone_click');
      else if (href.includes('wa.me')) gaEvent('whatsapp_click');
      const f = fb();
      if (!f) return;
      if (href.startsWith('tel:')) f('track', 'Contact', { method: 'telefon' });
      else if (href.includes('wa.me')) f('track', 'Contact', { method: 'whatsapp' });
      else if (href.startsWith('mailto:')) f('track', 'Contact', { method: 'email' });
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, []);
  return null;
}
