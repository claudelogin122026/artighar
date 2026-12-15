import { panchang } from '../../src/lib/panchang.mjs';
export default async (req) => {
  const q = new URL(req.url).searchParams.get('date') || '';
  const date = /^\d{4}-\d{2}-\d{2}$/.test(q) ? q : new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);
  try {
    return Response.json(panchang(date), { headers: { 'cache-control': 'public, max-age=3600, s-maxage=86400' } });
  } catch (e) { return Response.json({ error: 'calc failed' }, { status: 500 }); }
};
export const config = { path: '/api/panchang' };
