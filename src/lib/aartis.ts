import { getCollection } from 'astro:content';

export const fmt12 = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  const ap = h >= 12 ? 'pm' : 'am';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${ap}`;
};

export async function publishedTemples() {
  const all = await getCollection('temples', ({ data }) => data.published);
  return all.sort((a, b) => a.data.name.localeCompare(b.data.name));
}

export async function allAartis() {
  const temples = await publishedTemples();
  return temples
    .flatMap((t) => t.data.aartis.map((a) => ({
      ...a, slug: t.id, temple: t.data.name.replace(/^Shri |^Shree /, ''), city: t.data.city, state: t.data.state, deity: t.data.deity,
    })))
    .sort((a, b) => a.time.localeCompare(b.time));
}

export const dayParts = [
  { key: 'dawn', title: 'Before dawn', hi: 'ब्रह्म मुहूर्त', from: '00:00', to: '05:59' },
  { key: 'morning', title: 'Morning', hi: 'प्रातः', from: '06:00', to: '11:29' },
  { key: 'midday', title: 'Midday', hi: 'मध्याह्न', from: '11:30', to: '16:59' },
  { key: 'evening', title: 'Evening', hi: 'संध्या', from: '17:00', to: '20:29' },
  { key: 'night', title: 'Night', hi: 'शयन', from: '20:30', to: '23:59' },
];
