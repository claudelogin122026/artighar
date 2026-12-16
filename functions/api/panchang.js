// Cloudflare Pages Function: GET /api/panchang?date=YYYY-MM-DD  ->  today's tithi, paksha, month, samvat
import { panchang } from '../../src/lib/panchang.mjs';
export async function onRequestGet({ request }) {
  const q = new URL(request.url).searchParams.get('date') || '';
  const date = /^\d{4}-\d{2}-\d{2}$/.test(q) ? q : new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);
  try {
    return Response.json(panchang(date), { headers: { 'cache-control': 'public, max-age=3600, s-maxage=86400' } });
  } catch {
    return Response.json({ error: 'calc failed' }, { status: 500 });
  }
}
