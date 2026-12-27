import nodemailer from 'nodemailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_FILES = 6;
const MAX_TOTAL = 4 * 1024 * 1024;
const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
const LABELS: Record<string, string> = {
  name: 'Name', tel: 'Telefon', kontakt: 'Kontakt', email: 'E-Mail', fz: 'Fahrzeug', kz: 'Kennzeichen',
  anl: 'Anliegen', wt: 'Wunschtermin', msg: 'Nachricht', Seite: 'Seite',
};

// Einfache Bremse gegen Massenversand (pro Server-Instanz, bestmöglich).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 5;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const json = (ok: boolean, status = 200, error?: string) => Response.json({ ok, error }, { status });

export async function POST(req: Request) {
  try {
    const origin = req.headers.get('origin');
    if (origin && new URL(origin).host !== req.headers.get('host')) return json(false, 403, 'origin');
    const ip = (req.headers.get('x-forwarded-for') ?? 'x').split(',')[0].trim();
    if (limited(ip)) return json(false, 429, 'limit');

    const form = await req.formData();
    if (String(form.get('_honey') ?? '') !== '') return json(true); // Spam: ruhig verwerfen

    const get = (k: string) => String(form.get(k) ?? '').trim();
    const name = get('name');
    const kontakt = get('kontakt');
    const tel = get('tel');
    if (!name || !(kontakt || tel)) return json(false, 400, 'pflichtfelder');
    if (name.length > 100 || tel.length > 30) return json(false, 400, 'zulang');
    if (kontakt.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(kontakt)) return json(false, 400, 'mail');

    const rows: [string, string][] = [];
    const attachments: { filename: string; content: Buffer; contentType: string }[] = [];
    let total = 0;
    for (const [k, v] of form.entries()) {
      if (k === '_honey' || k.startsWith('_')) continue;
      if (typeof v === 'string') {
        if (v.length > 3000) return json(false, 400, 'zulang');
        if (v.trim()) rows.push([LABELS[k] ?? k.slice(0, 40), k === 'Seite' ? v.trim().replace(/^https?:\/\/[^/]+/i, '') : v.trim()]);
      } else if (v.size > 0) {
        if (!OK_TYPES.includes(v.type) || attachments.length >= MAX_FILES) return json(false, 400, 'datei');
        total += v.size;
        if (total > MAX_TOTAL) return json(false, 400, 'groesse');
        attachments.push({ filename: v.name.replace(/[^\w.\-]/g, '_').slice(0, 80) || 'foto', content: Buffer.from(await v.arrayBuffer()), contentType: v.type });
      }
    }
    const title = get('_subject') || 'Anfrage';

    const host = process.env.SMTP_HOST;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    if (!host || !user || !pass) {
      console.error('SMTP nicht konfiguriert');
      return json(false, 500, 'config');
    }
    const port = Number(process.env.SMTP_PORT ?? 465);
    const transport = nodemailer.createTransport({ host, port, secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465, auth: { user, pass } });

    const html = `<h2 style="font-family:sans-serif">${esc(title)}</h2><table cellpadding="8" style="font-family:sans-serif;border-collapse:collapse">${rows
      .map(([k, v]) => `<tr><td style="border-bottom:1px solid #ddd"><b>${esc(k)}</b></td><td style="border-bottom:1px solid #ddd">${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
      .join('')}</table>`;
    const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
    const replyTo = kontakt.includes('@') ? kontakt : undefined;

    await transport.sendMail({
      from: `"Website Autopartner" <${user}>`,
      to: process.env.MAIL_TO || user,
      replyTo,
      subject: title.replace(/[\r\n]/g, ' ').slice(0, 120),
      text,
      html,
      attachments,
    });
    return json(true);
  } catch (e) {
    console.error('Anfrage fehlgeschlagen', e instanceof Error ? e.message : 'unbekannt');
    return json(false, 500, 'fehler');
  }
}
