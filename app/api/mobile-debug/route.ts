// TEMPORÄR: nur zum Ansehen der mobile.de-Rohdaten, geschützt durch DEBUG_TOKEN. Wird wieder entfernt.
import { fetchMobile } from '@/lib/mobile';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const tok = process.env.DEBUG_TOKEN;
  if (!tok || url.searchParams.get('t') !== tok) return new Response('Not found', { status: 404 });
  const u = process.env.MOBILE_USER, p = process.env.MOBILE_PASS;
  if (!u || !p) return Response.json({ error: 'keine Zugangsdaten' });
  if (url.searchParams.get('v')) {
    const list = await fetchMobile();
    return Response.json(list.map((v) => ({ slug: v.slug, brand: v.brand, cat: v.category, name: v.name, tag: v.tag, meta: v.meta, price: v.price, vat: v.vat, img: !!v.image, specs: v.specs.map((x) => x.join(': ')).join(' | ') })));
  }
  const path = url.searchParams.get('p') ?? '/search-api/search';
  if (!path.startsWith('/search-api/')) return Response.json({ error: 'pfad' }, { status: 400 });
  const r = await fetch('https://services.mobile.de' + path, {
    headers: { Authorization: 'Basic ' + Buffer.from(`${u}:${p}`).toString('base64'), Accept: 'application/vnd.de.mobile.api+json' },
    cache: 'no-store',
  });
  const t = await r.text();
  return new Response(JSON.stringify({ status: r.status, type: r.headers.get('content-type'), len: t.length, body: t.slice(0, 14000) }), { headers: { 'content-type': 'application/json' } });
}
