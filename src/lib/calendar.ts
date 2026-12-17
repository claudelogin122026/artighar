import cal from '../data/calendar.json';
export type CalEvent = { date: string; type: string; name: string; hi: string; sub: string; link?: string | null; slug: string };
export const events = cal as CalEvent[];
export const TYPES: [string, string, string][] = [
  ['', 'All', 'सभी'], ['festival', 'Festivals', 'त्योहार'], ['ekadashi', 'Ekadashi', 'एकादशी'], ['purnima', 'Purnima', 'पूर्णिमा'],
  ['amavasya', 'Amavasya', 'अमावस्या'], ['sankranti', 'Sankranti', 'संक्रान्ति'], ['vrat', 'Vrat', 'व्रत'],
];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WDL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const parts = (s: string) => { const d = new Date(s + 'T00:00:00Z'); return { day: d.getUTCDate(), mon: MON[d.getUTCMonth()], month: MONTH[d.getUTCMonth()], year: d.getUTCFullYear(), wd: WD[d.getUTCDay()], weekday: WDL[d.getUTCDay()] }; };
export const longDate = (s: string) => { const p = parts(s); return `${p.weekday}, ${p.day} ${p.month} ${p.year}`; };
export const hasPage = (e: CalEvent) => e.type === 'festival' || e.type === 'ekadashi';
export const pageUrl = (e: CalEvent) => `/calendar/${e.slug}/`;
