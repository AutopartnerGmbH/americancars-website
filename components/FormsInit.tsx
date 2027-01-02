'use client';
import { useEffect } from 'react';
import { gaEvent } from '@/lib/ga';

// Anfragen gehen an unseren eigenen Server (/api/anfrage), der sie per E-Mail an info@autopartner-hagen.de schickt.
const ENDPOINT = '/api/anfrage';
const FAIL = 'Das hat leider nicht geklappt. Bitte rufen Sie uns an: 02334 / 80814-0 oder schreiben Sie uns per WhatsApp.';
const MAX_FILES = 6;
const MAX_TOTAL = 4 * 1024 * 1024; // 4 MB gesamt (Limit des Mail-Dienstes beachten)
const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
const MIN_MS = 3000; // Mindestzeit seit Seitenaufruf: Bots senden sofort
const T0 = typeof performance !== 'undefined' ? Date.now() - performance.now() : Date.now();

function metaTrack(ev: string, data?: Record<string, string>) {
  const fb = (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq;
  if (fb) fb('track', ev, data);
}

export default function FormsInit() {
  useEffect(() => {
    // Unsichtbares Lockfeld (Honeypot) in jedes Formular einsetzen; Menschen sehen und füllen es nie aus.
    document.querySelectorAll<HTMLFormElement>('form.js-form').forEach((f) => {
      if (f.querySelector('input[name=_honey]')) return;
      const i = document.createElement('input');
      i.type = 'text';
      i.name = '_honey';
      i.className = 'hp';
      i.tabIndex = -1;
      i.autocomplete = 'off';
      i.setAttribute('aria-hidden', 'true');
      f.appendChild(i);
    });

    const handler = async (e: Event) => {
      const f = e.target as HTMLFormElement;
      if (!f.classList?.contains('js-form')) return;
      e.preventDefault();
      const ok = f.querySelector<HTMLElement>('.ok');
      const btn = f.querySelector<HTMLButtonElement>('button[type=submit]');
      const show = (msg: string, good = false) => {
        if (ok) {
          ok.textContent = msg;
          ok.style.display = 'block';
          ok.classList.toggle('good', good);
          ok.classList.toggle('bad', !good);
          ok.scrollIntoView({ block: 'center', behavior: 'smooth' });
        }
      };
      const data = new FormData(f);
      const thanks = 'Vielen Dank! Ihre Anfrage ist bei uns eingegangen. Wir melden uns bei Ihnen.';
      // Spam-Schutz: Lockfeld ausgefüllt oder zu schnell abgeschickt -> nichts senden, ruhig "Danke" zeigen.
      if (String(data.get('_honey') ?? '') !== '' || Date.now() - T0 < MIN_MS) {
        show(thanks, true);
        return;
      }
      const name = String(data.get('name') ?? '').trim();
      const kontakt = String(data.get('kontakt') ?? '').trim();
      const tel = String(data.get('tel') ?? '').trim();
      if (!name || !(kontakt || tel)) {
        show('Bitte geben Sie Ihren Namen und eine Telefonnummer oder E-Mail an.');
        return;
      }
      if (name.length > 100) return show('Der Name ist zu lang.');
      if (kontakt.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(kontakt)) return show('Bitte prüfen Sie Ihre E-Mail-Adresse.');
      if (tel && (tel.replace(/\D/g, '').length < 6 || tel.length > 30)) return show('Bitte prüfen Sie Ihre Telefonnummer.');
      for (const [k, v] of data.entries()) {
        if (typeof v === 'string' && v.length > 3000) return show('Ein Eingabefeld enthält zu viel Text. Bitte kürzen Sie Ihre Eingabe.');
        if (k === 'fotos' && typeof v !== 'string' && v.size === 0) data.delete('fotos');
      }
      const files = data.getAll('fotos').filter((v): v is File => typeof v !== 'string' && v.size > 0);
      if (files.length > MAX_FILES) return show(`Bitte senden Sie höchstens ${MAX_FILES} Fotos.`);
      if (files.some((x) => !OK_TYPES.includes(x.type))) return show('Bitte nur Fotos im Format JPG, PNG, WebP oder HEIC senden.');
      if (files.reduce((s, x) => s + x.size, 0) > MAX_TOTAL) return show('Die Fotos sind zusammen zu groß (max. 4 MB). Bitte weniger oder kleinere Fotos wählen – oder senden Sie die Bilder per WhatsApp.');

      const title = f.querySelector('h3')?.textContent ?? 'Anfrage';
      data.append('_subject', `Website: ${title}`);
      data.append('Seite', window.location.pathname);
      if (btn) {
        btn.disabled = true;
        btn.dataset.t = btn.textContent ?? '';
        btn.textContent = 'Wird gesendet …';
      }
      show('Ihre Anfrage wird gesendet …', true);
      try {
        const r = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        const j = await r.json().catch(() => ({}));
        if (r.ok && j.ok) {
          show(thanks, true);
          metaTrack('Lead');
          gaEvent('generate_lead', { form_name: title });
          f.reset();
        } else show(FAIL);
      } catch {
        show(FAIL);
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = btn.dataset.t || btn.textContent;
        }
      }
    };
    document.addEventListener('submit', handler);
    return () => document.removeEventListener('submit', handler);
  }, []);
  return null;
}
