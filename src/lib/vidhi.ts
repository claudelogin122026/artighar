import { getCollection } from 'astro:content';
import { events, type CalEvent } from './calendar';
export const allVidhi = async () => (await getCollection('vidhi', ({ data }) => data.published)).sort((a, b) => a.data.order - b.data.order);
const today = () => new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);
// Upcoming calendar dates for a guide: by festival name, or by event type (every Purnima).
export const vidhiDates = (d: { event?: string; event_type?: string }): CalEvent[] =>
  events.filter((e) => e.date >= today() && (d.event ? e.name === d.event : d.event_type ? e.type === d.event_type : false));
export const vidhiForEvent = async (name: string, type: string) =>
  (await allVidhi()).find((v) => v.data.event === name || (!v.data.event && v.data.event_type === type));
