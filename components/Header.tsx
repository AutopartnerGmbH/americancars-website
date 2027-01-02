'use client';
import { useEffect, useRef, useState } from 'react';
import { nav as items } from '@/lib/nav';
import { site } from '@/lib/site';
import { FavCount } from '@/components/Fav';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState<string | null>(null);
  const bar = useRef<HTMLElement>(null);

  // Das Handy-Menü beginnt genau unter der Kopfzeile, auch wenn darüber ein Hinweis (Notice) steht.
  useEffect(() => {
    const el = bar.current;
    if (!open || !el) return;
    const set = () => el.style.setProperty('--menu-top', `${Math.round(el.getBoundingClientRect().bottom)}px`);
    set();
    const ro = new ResizeObserver(set); // z. B. Hinweis wird bei offenem Menü geschlossen
    ro.observe(document.body);
    return () => ro.disconnect();
  }, [open]);

  useEffect(() => {
    // Scrollsperre am html-Element: am body würde die mitlaufende Kopfzeile samt Schließen-Knopf verschwinden.
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const rs = () => window.innerWidth > 1180 && setOpen(false);
    document.addEventListener('keydown', esc);
    window.addEventListener('resize', rs);
    return () => {
      document.removeEventListener('keydown', esc);
      window.removeEventListener('resize', rs);
    };
  }, [open]);

  return (
    <header ref={bar} className={'bar' + (open ? ' open' : '')} id='bar'>
      <div className='wrap bar-in'>
        <a className='brand' href='/' aria-label='Autopartner American Cars – Startseite'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src='/img/logo.png' alt='Autopartner American Cars' width={205} height={40} />
        </a>
        <nav className='menu' id='menu' aria-label='Hauptnavigation'>
          <ul>
            {items.map((it) => (
              <li key={it.label} className={(it.sub ? 'has-sub' : '') + (subOpen === it.label ? ' sub-open' : '')}>
                {it.href ? (
                  <a href={it.href} onClick={() => setOpen(false)}>{it.label}</a>
                ) : (
                  <a aria-disabled='true' style={{ cursor: 'default', pointerEvents: 'none' }}>{it.label}</a>
                )}
                {it.sub && (
                  <>
                    <button
                      className='tg'
                      type='button'
                      aria-expanded={subOpen === it.label}
                      aria-label={'Untermenü ' + it.label}
                      onClick={() => setSubOpen(subOpen === it.label ? null : it.label)}
                    />
                    <ul className='sub'>
                      {it.sub.map(([l, h]) => (
                        <li key={l}><a href={h} onClick={() => setOpen(false)}>{l}</a></li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <FavCount />
        <a className='tel' href={`tel:${site.phoneTel}`}>{site.phone}</a>
        <button
          className='burger'
          type='button'
          aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
          aria-expanded={open}
          aria-controls='menu'
          onClick={() => setOpen(!open)}
        >
          <span></span><span></span>
        </button>
      </div>
    </header>
  );
}
