import { events, hasPage } from '../lib/calendar';
export const GET = () => new Response(JSON.stringify(events.map((e) => ({ d: e.date, t: e.type, n: e.name, h: e.hi, s: e.sub, u: hasPage(e) ? `/calendar/${e.slug}/` : (e.link || '/calendar/') }))), { headers: { 'Content-Type': 'application/json' } });
