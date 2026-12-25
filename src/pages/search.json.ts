import { getCollection } from 'astro:content';
import { publishedTemples } from '../lib/aartis';
import { events, hasPage } from '../lib/calendar';
import yatras from '../data/yatras.json';
import { allVidhi } from '../lib/vidhi';
import { SCRIPTURES } from '../lib/scriptures';
export const GET = async () => {
  const temples = await publishedTemples();
  const lyrics = await getCollection('lyrics', ({ data }) => data.published);
  const stories = await getCollection('stories', ({ data }) => data.published);
  const vidhi = await allVidhi();
  const seen = new Set();
  const fest = events.filter(hasPage).filter((e) => { if (seen.has(e.name)) return false; seen.add(e.name); return true; });
  const items = [
    ...temples.map((t) => ({ k: 'Temple', n: t.data.name, h: t.data.name_hi ?? '', x: `${t.data.city} ${t.data.state} ${t.data.deity} ${t.data.group ?? ''}`, u: `/temples/${t.id}/` })),
    ...lyrics.map((l) => ({ k: 'Aarti', n: l.data.title, h: l.data.title_hi ?? '', x: `${l.data.deity ?? ''} ${l.data.language ?? ''}`, u: `/aarti-lyrics/${l.id}/` })),
    ...stories.map((s) => ({ k: 'Story', n: s.data.title, h: s.data.title_hi ?? '', x: '', u: `/stories/${s.id}/` })),
    ...fest.map((e) => ({ k: 'Festival', n: e.name, h: e.hi, x: e.date.slice(0, 4), u: `/calendar/${e.slug}/` })),
    ...vidhi.map((v) => ({ k: 'Puja vidhi', n: v.data.short + (/puja|vrat/i.test(v.data.short) ? ' vidhi' : ' puja vidhi'), h: v.data.short_hi + (/पूजा|व्रत/.test(v.data.short_hi) ? ' विधि' : ' पूजा विधि'), x: v.data.deity, u: `/puja-vidhi/${v.id}/` })),
    ...SCRIPTURES.map((s) => ({ k: 'Scripture', n: s.name, h: s.name_hi, x: s.kind, u: `/scriptures/${s.slug}/` })),
    ...yatras.map((y) => ({ k: 'Yatra', n: y.h1, h: y.h1_hi, x: '', u: `/yatra/${y.slug}/` })),
  ];
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
};
