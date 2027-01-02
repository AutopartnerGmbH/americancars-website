'use client';
import { useEffect, useState } from 'react';

const KEY = 'ac_consent';
const GA = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID; // z. B. AW-123456789 oder G-XXXX
const META = process.env.NEXT_PUBLIC_META_PIXEL_ID;

function load(src: string, id?: string, inline?: string) {
  const s = document.createElement('script');
  if (id) s.id = id;
  if (src) { s.src = src; s.async = true; }
  if (inline) s.text = inline;
  document.head.appendChild(s);
}

const w = () => window as unknown as Record<string, unknown>;

function startStat() {
  if (!GA || w().__acStat) return;
  w().__acStat = true;
  if (GA.startsWith('GTM-')) {
    // Google-Tag-Container (wie von Google Analytics vorgegeben), erst nach Einwilligung
    load('https://www.googletagmanager.com/gtm.js?id=' + GA, 'ac-gtm');
    load('', 'ac-gtm-init', `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());`);
  } else {
    load('https://www.googletagmanager.com/gtag/js?id=' + GA, 'ac-gtag');
    load('', 'ac-gtag-init', `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}');`);
  }
}

function startMkt() {
  if (!META || w().__acMkt) return;
  w().__acMkt = true;
  load('', 'ac-meta', `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META}');fbq('track','PageView');`);
  setTimeout(() => window.dispatchEvent(new Event('ac-marketing')), 0);
}

type Choice = { stat: boolean; mkt: boolean };

function read(): Choice | null {
  let v: string | null = null;
  try { v = localStorage.getItem(KEY); } catch {}
  if (v === null) return null;
  if (v === 'yes') return { stat: true, mkt: true }; // frühere Fassung des Banners
  if (v === 'no') return { stat: false, mkt: false };
  try {
    const o = JSON.parse(v);
    return { stat: o.stat === true, mkt: o.mkt === true };
  } catch { return { stat: false, mkt: false }; }
}

export default function Consent() {
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState(false); // kompakte Ansicht zuerst, Einzelauswahl auf Wunsch
  const [stat, setStat] = useState(false);
  const [mkt, setMkt] = useState(false);
  useEffect(() => {
    const c = read();
    if (c === null) setOpen(true);
    else {
      if (c.stat) startStat();
      if (c.mkt) startMkt();
      setStat(c.stat); setMkt(c.mkt);
    }
    const click = (e: Event) => {
      const el = (e.target as HTMLElement).closest('#cookie-settings');
      if (el) { e.preventDefault(); setDetail(true); setOpen(true); }
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, []);
  const save = (c: Choice) => {
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {}
    setStat(c.stat); setMkt(c.mkt);
    setOpen(false);
    // Widerruf: bereits geladene Skripte lassen sich nur durch Neuladen sicher entfernen.
    if ((w().__acStat && !c.stat) || (w().__acMkt && !c.mkt)) { location.reload(); return; }
    if (c.stat) startStat();
    if (c.mkt) startMkt();
  };
  // Ohne hinterlegte Werbe-IDs wird kein Banner angezeigt (es wird nichts geladen).
  if (!GA && !META) return null;
  if (!open) return null;
  const all = { stat: !!GA, mkt: !!META };
  const none = { stat: false, mkt: false };
  if (!detail) {
    const dienste = [GA && 'Statistik (Google Analytics)', META && 'Marketing (Meta-Pixel)'].filter(Boolean).join(' und ');
    return (
      <div className='consent consent-k' role='dialog' aria-label='Datenschutz-Einstellungen'>
        <div className='consent-t'>Ihre Privatsphäre</div>
        <p>{dienste} laden wir nur, wenn Sie es erlauben. Jederzeit änderbar im Seitenfuß.</p>
        <div className='consent-b'>
          <button type='button' className='no' onClick={() => save(none)}>Alle ablehnen</button>
          <button type='button' className='yes' onClick={() => save(all)}>Alle akzeptieren</button>
        </div>
        <div className='consent-l'>
          <button type='button' onClick={() => setDetail(true)}>Einzeln auswählen</button>
          <a href='/datenschutz'>Datenschutz</a><a href='/impressum'>Impressum</a>
        </div>
      </div>
    );
  }
  return (
    <div className='consent' role='dialog' aria-label='Datenschutz-Einstellungen'>
      <div className='consent-t'>Ihre Privatsphäre</div>
      <p>Wir laden erst etwas nach, wenn Sie es erlauben. Ihre Auswahl können Sie jederzeit im Seitenfuß unter „Cookie-Einstellungen“ ändern.</p>
      <div className='consent-o'>
        <input type='checkbox' id='cc-n' checked disabled />
        <label htmlFor='cc-n'><b>Notwendig</b> · immer aktiv<small>Technik für Formulare, Merkliste und das Speichern Ihrer Auswahl hier.</small></label>
      </div>
      {GA && (
        <div className='consent-o'>
          <input type='checkbox' id='cc-s' checked={stat} onChange={(e) => setStat(e.target.checked)} />
          <label htmlFor='cc-s'><b>Statistik</b> · Google Analytics<small>Zeigt uns, welche Seiten genutzt werden und wo wir besser werden können.</small></label>
        </div>
      )}
      {META && (
        <div className='consent-o'>
          <input type='checkbox' id='cc-m' checked={mkt} onChange={(e) => setMkt(e.target.checked)} />
          <label htmlFor='cc-m'><b>Marketing</b> · Meta-Pixel<small>Passende Fahrzeuge auch auf Facebook und Instagram. Dafür werden Daten an Meta übertragen.</small></label>
        </div>
      )}
      <div className='consent-b'>
        <button type='button' onClick={() => save(none)}>Alle ablehnen</button>
        <button type='button' onClick={() => save({ stat: !!GA && stat, mkt: !!META && mkt })}>Auswahl speichern</button>
        <button type='button' className='yes' onClick={() => save(all)}>Alle akzeptieren</button>
      </div>
      <div className='consent-l'><a href='/datenschutz'>Datenschutz</a> · <a href='/impressum'>Impressum</a></div>
    </div>
  );
}
