import { getCollection } from 'astro:content';
import { events, type CalEvent } from './calendar';
export const allVidhi = async () => (await getCollection('vidhi', ({ data }) => data.published)).sort((a, b) => a.data.order - b.data.order);
const today = () => new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);
type Sel = { event?: string; event_type?: string; event_match?: string };
const matches = (d: Sel, e: CalEvent) => d.event ? e.name === d.event : d.event_match ? e.name.includes(d.event_match) : d.event_type ? e.type === d.event_type : false;
// Upcoming calendar dates for a guide: by festival name, part of a name (every Pradosh), or event type (every Ekadashi).
export const vidhiDates = (d: Sel): CalEvent[] => events.filter((e) => e.date >= today() && matches(d, e));
export const vidhiForEvent = async (name: string, type: string) => {
  const all = await allVidhi();
  return all.find((v) => v.data.event === name) ?? all.find((v) => !v.data.event && matches(v.data, { name, type } as CalEvent));
};
export const GROUPS: [string, string, string][] = [
  ['festival', 'Festival puja', 'त्योहार पूजा'], ['vrat', 'Monthly vrat', 'मासिक व्रत'], ['weekly', 'Weekday puja', 'वार के अनुसार पूजा'],
  ['daily', 'Daily puja at home', 'रोज़ की पूजा'], ['occasion', 'Occasions', 'शुभ अवसर'],
];
