// Generates src/data/calendar.json: Hindu festivals and vrats computed from sun/moon positions.
// Location New Delhi, times in IST. Rules: udaya tithi (at sunrise) unless a festival needs another kala.
// Run: node scripts/gen-calendar.mjs 2026 2027
import * as A from 'astronomy-engine';
import { writeFileSync } from 'node:fs';

const [Y0, Y1] = [Number(process.argv[2] || 2026), Number(process.argv[3] || 2027)];
const IST = 330 * 60000, DAY = 86400000;
const obs = new A.Observer(28.6139, 77.209, 216);
const ayan = (d) => 23.853 + ((d - Date.UTC(2000, 0, 1)) / 31557600000) * 0.013969;
const sid = (d) => ((((A.SunPosition(d).elon - ayan(d)) % 360) + 360) % 360);
const tithiAt = (d) => Math.floor(A.MoonPhase(d) / 12);
const ymd = (d) => { const x = new Date(d.getTime() + IST); return x.toISOString().slice(0, 10); };
const istMid = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d) - IST); };

const M_EN = ['Chaitra','Vaishakha','Jyeshtha','Ashadha','Shravana','Bhadrapada','Ashwin','Kartik','Margashirsha','Paush','Magh','Phalgun'];
const M_HI = ['चैत्र','वैशाख','ज्येष्ठ','आषाढ़','श्रावण','भाद्रपद','आश्विन','कार्तिक','मार्गशीर्ष','पौष','माघ','फाल्गुन'];
const RASHI = ['Mesha','Vrishabha','Mithuna','Karka','Simha','Kanya','Tula','Vrishchika','Dhanu','Makara','Kumbha','Meena'];
const RASHI_HI = ['मेष','वृषभ','मिथुन','कर्क','सिंह','कन्या','तुला','वृश्चिक','धनु','मकर','कुम्भ','मीन'];
const VAR_HI = ['रवि','सोम','मंगल','बुध','गुरु','शुक्र','शनि'];
const VAR_EN = ['Ravi','Som','Bhaum','Budh','Guru','Shukra','Shani'];

// ---- days with kala moments
const start = Date.UTC(Y0, 0, 1) - 40 * DAY, end = Date.UTC(Y1, 11, 31) + 40 * DAY;
const days = [];
for (let t = start; t <= end; t += DAY) {
  const s = new Date(t).toISOString().slice(0, 10);
  const m = istMid(s);
  const sunrise = A.SearchRiseSet('Sun', obs, +1, m, 1).date;
  const sunset = A.SearchRiseSet('Sun', obs, -1, m, 1).date;
  const nextRise = A.SearchRiseSet('Sun', obs, +1, new Date(m.getTime() + DAY), 1).date;
  const night = (nextRise - sunset);
  const midnight = new Date(sunset.getTime() + night / 2);
  const madhyahna = new Date(sunrise.getTime() + (sunset - sunrise) / 2);
  const aparahna = new Date(sunrise.getTime() + (sunset - sunrise) * 0.7);
  const pradosh = new Date(sunset.getTime() + 48 * 60000);
  const wd = new Date(t).getUTCDay();
  days.push({ date: s, wd, k: { sunrise, sunset, midnight, madhyahna, aparahna, pradosh } });
}
const at = (kala) => days.map((d) => tithiAt(d.k[kala]));
const T = Object.fromEntries(['sunrise', 'sunset', 'midnight', 'madhyahna', 'aparahna', 'pradosh'].map((k) => [k, at(k)]));

// ---- lunar months (amanta) with adhik detection
const nms = []; let c = new Date(start - 35 * DAY);
while (c.getTime() < end + 35 * DAY) { const n = A.SearchMoonPhase(0, c, 40).date; nms.push(n); c = new Date(n.getTime() + 5 * DAY); }
const months = [];
for (let i = 0; i < nms.length - 1; i++) {
  const r0 = Math.floor(sid(nms[i]) / 30), r1 = Math.floor(sid(nms[i + 1]) / 30);
  months.push({ from: nms[i], to: nms[i + 1], m: (r0 + 1) % 12, adhik: r0 === r1 });
}
const monthOf = (d) => months.find((x) => d >= x.from && d < x.to);

// ---- tithi occurrences: a lunar day i in a given month, resolved to a civil date by kala
function occurrences() {
  const out = [];
  for (const mo of months) {
    for (let i = 0; i < 30; i++) {
      const s = i === 0 ? mo.from : A.SearchMoonPhase(12 * i, new Date(mo.from.getTime() + 60000), 40).date;
      const e = A.SearchMoonPhase((12 * (i + 1)) % 360, s, 40).date;
      out.push({ i, s, e, m: mo.m, adhik: mo.adhik });
    }
  }
  return out;
}
const OCC = occurrences();
function resolve(o, kala = 'sunrise') {
  // first civil day whose kala moment falls inside the tithi; if none (kshaya), the day the tithi begins
  for (const d of days) { const x = d.k[kala]; if (x >= o.s && x < o.e) return d; }
  return days.find((d) => d.date === ymd(o.s));
}
const find = (m, i, { kala = 'sunrise', adhik = false } = {}) => OCC.filter((o) => o.m === m && o.i === i && o.adhik === adhik).map((o) => ({ o, d: resolve(o, kala) }));

// purnimanta month name for a tithi (north-Indian convention) and amanta name
const pm = (o) => (o.i < 15 ? o.m : (o.m + 1) % 12);

const events = [];
const add = (d, ev) => { if (!d) return; const y = Number(d.date.slice(0, 4)); if (y < Y0 || y > Y1) return; events.push({ date: d.date, ...ev }); };

// ---- Ekadashi
const EKA = { // by purnimanta month: [Krishna, Shukla]
  0: ['Papmochani', 'Kamada'], 1: ['Varuthini', 'Mohini'], 2: ['Apara', 'Nirjala'], 3: ['Yogini', 'Devshayani'],
  4: ['Kamika', 'Shravana Putrada'], 5: ['Aja', 'Parivartini'], 6: ['Indira', 'Papankusha'], 7: ['Rama', 'Devutthana'],
  8: ['Utpanna', 'Mokshada'], 9: ['Saphala', 'Paush Putrada'], 10: ['Shattila', 'Jaya'], 11: ['Vijaya', 'Amalaki'],
};
const EKA_HI = {
  Papmochani:'पापमोचनी',Kamada:'कामदा',Varuthini:'वरूथिनी',Mohini:'मोहिनी',Apara:'अपरा',Nirjala:'निर्जला',Yogini:'योगिनी',Devshayani:'देवशयनी',
  Kamika:'कामिका','Shravana Putrada':'श्रावण पुत्रदा',Aja:'अजा',Parivartini:'परिवर्तिनी',Indira:'इन्दिरा',Papankusha:'पापांकुशा',Rama:'रमा',
  Devutthana:'देवउठनी',Utpanna:'उत्पन्ना',Mokshada:'मोक्षदा',Saphala:'सफला','Paush Putrada':'पौष पुत्रदा',Shattila:'षटतिला',Jaya:'जया',
  Vijaya:'विजया',Amalaki:'आमलकी',Padmini:'पद्मिनी',Parama:'परमा',
};
for (const o of OCC.filter((o) => o.i === 10 || o.i === 25)) {
  const k = o.i === 25 ? 0 : 1;
  const n = o.adhik ? (k ? 'Padmini' : 'Parama') : EKA[pm(o)][k];
  add(resolve(o), { type: 'ekadashi', name: `${n} Ekadashi`, hi: `${EKA_HI[n]} एकादशी`, sub: `${k ? 'Shukla' : 'Krishna'} Ekadashi, ${o.adhik ? 'Adhik ' : ''}${M_EN[pm(o)]}` });
}
// ---- Purnima, Amavasya
for (const o of OCC.filter((o) => o.i === 14)) add(resolve(o), { type: 'purnima', name: `${o.adhik ? 'Adhik ' : ''}${M_EN[o.m]} Purnima`, hi: `${M_HI[o.m]} पूर्णिमा`, sub: 'Full moon · Satyanarayan katha, snan & daan' });
for (const o of OCC.filter((o) => o.i === 29)) add(resolve(o), { type: 'amavasya', name: `${o.adhik ? 'Adhik ' : ''}${M_EN[o.m]} Amavasya`, hi: `${M_HI[o.m]} अमावस्या`, sub: 'New moon · tarpan for ancestors' });
// ---- Pradosh (Trayodashi at pradosh kaal) and Masik Shivaratri (Krishna Chaturdashi at midnight)
for (const o of OCC.filter((o) => o.i === 12 || o.i === 27)) {
  const d = resolve(o, 'pradosh'); if (!d) continue;
  add(d, { type: 'vrat', name: `${VAR_EN[d.wd]} Pradosh Vrat`, hi: `${VAR_HI[d.wd]} प्रदोष व्रत`, sub: `${o.i === 12 ? 'Shukla' : 'Krishna'} Trayodashi · evening Shiva puja` });
}
for (const o of OCC.filter((o) => o.i === 28 && !(o.m === 10 && !o.adhik))) add(resolve(o, 'midnight'), { type: 'vrat', name: 'Masik Shivaratri', hi: 'मासिक शिवरात्रि', sub: 'Krishna Chaturdashi · night worship of Shiva' });
// ---- Sankranti
{
  let t = new Date(start);
  while (t.getTime() < end) {
    const r = Math.floor(sid(t) / 30);
    let lo = t, hi = new Date(t.getTime() + 35 * DAY);
    while (Math.floor(sid(hi) / 30) === r) hi = new Date(hi.getTime() + 5 * DAY);
    for (let k = 0; k < 40; k++) { const mid = new Date((lo.getTime() + hi.getTime()) / 2); if (Math.floor(sid(mid) / 30) === r) lo = mid; else hi = mid; }
    const nr = (r + 1) % 12; const d = days.find((x) => x.date === ymd(hi));
    const big = { 9: ['Makar Sankranti', 'मकर संक्रान्ति', 'Sun enters Makara · Uttarayan, til-gud, kite flying, Ganga snan'], 0: ['Mesha Sankranti (Baisakhi)', 'मेष संक्रान्ति (बैसाखी)', 'Solar new year in many regions · Baisakhi, Vishu, Puthandu, Pohela Boishakh'] };
    const [n, h, s] = big[nr] || [`${RASHI[nr]} Sankranti`, `${RASHI_HI[nr]} संक्रान्ति`, `Sun enters ${RASHI[nr]}`];
    add(d, { type: 'sankranti', name: n, hi: h, sub: s });
    t = new Date(hi.getTime() + DAY);
  }
}
// ---- Festivals: [amanta month, tithi index, kala, name, hi, note, link]
const F = [
  [10, 4, 'sunrise', 'Vasant Panchami', 'वसन्त पंचमी', 'Saraswati Puja · start of spring', '/aarti-lyrics/'],
  [10, 28, 'midnight', 'Maha Shivaratri', 'महाशिवरात्रि', 'Night-long worship of Shiva · four prahar puja', '/temples/of/shiva/'],
  [11, 14, 'sunrise', 'Holika Dahan', 'होलिका दहन', 'Bonfire on Phalgun Purnima evening', null],
  [0, 0, 'sunrise', 'Chaitra Navratri begins · Gudi Padwa · Ugadi', 'चैत्र नवरात्रि आरम्भ · गुड़ी पड़वा · उगादि', 'Hindu new year · Vikram Samvat begins', '/temples/of/devi/'],
  [0, 8, 'madhyahna', 'Ram Navami', 'राम नवमी', 'Birth of Shri Ram at noon', '/temples/of/ram/'],
  [0, 14, 'sunrise', 'Hanuman Jayanti', 'हनुमान जयन्ती', 'Chaitra Purnima · birth of Hanuman', '/temples/of/hanuman/'],
  [1, 2, 'madhyahna', 'Akshaya Tritiya', 'अक्षय तृतीया', 'Most auspicious day for new beginnings · Char Dham doors open', '/yatra/chota-char-dham/'],
  [1, 14, 'sunrise', 'Buddha Purnima', 'बुद्ध पूर्णिमा', 'Vaishakh Purnima', '/temples/mahabodhi-bodh-gaya/'],
  [2, 9, 'sunrise', 'Ganga Dussehra', 'गंगा दशहरा', 'Descent of Maa Ganga to earth', '/temples/har-ki-pauri-haridwar/'],
  [3, 1, 'sunrise', 'Jagannath Rath Yatra', 'जगन्नाथ रथ यात्रा', 'Chariot festival at Puri', '/temples/jagannath-puri/'],
  [3, 14, 'sunrise', 'Guru Purnima', 'गुरु पूर्णिमा', 'Vyasa Purnima · honour your guru', null],
  [4, 2, 'sunrise', 'Hariyali Teej', 'हरियाली तीज', 'Shravan Shukla Tritiya · swings and green', null],
  [4, 4, 'sunrise', 'Nag Panchami', 'नाग पंचमी', 'Worship of the serpent deities', null],
  [4, 14, 'sunrise', 'Raksha Bandhan', 'रक्षा बन्धन', 'Shravan Purnima · check Bhadra kaal for rakhi muhurat', null],
  [4, 22, 'midnight', 'Krishna Janmashtami', 'श्रीकृष्ण जन्माष्टमी', 'Midnight birth of Shri Krishna', '/temples/of/krishna/'],
  [5, 3, 'madhyahna', 'Ganesh Chaturthi', 'गणेश चतुर्थी', 'Ganeshotsav begins · 10 days', '/temples/of/ganesh/'],
  [5, 7, 'sunrise', 'Radha Ashtami', 'राधा अष्टमी', 'Birth of Shri Radha', '/temples/banke-bihari/'],
  [5, 13, 'sunrise', 'Anant Chaturdashi', 'अनन्त चतुर्दशी', 'Ganesh visarjan', null],
  [5, 29, 'sunrise', 'Mahalaya Amavasya (Sarva Pitru)', 'सर्व पितृ अमावस्या', 'Last day of Pitru Paksha', '/temples/vishnupad-gaya/'],
  [6, 0, 'sunrise', 'Shardiya Navratri begins', 'शारदीय नवरात्रि आरम्भ', 'Ghatasthapana · nine nights of the Goddess', '/temples/of/devi/'],
  [6, 7, 'sunrise', 'Durga Ashtami', 'दुर्गा अष्टमी', 'Maha Ashtami · kanya pujan', '/temples/of/devi/'],
  [6, 9, 'aparahna', 'Dussehra (Vijayadashami)', 'दशहरा (विजयादशमी)', 'Victory of good over evil', null],
  [6, 14, 'sunrise', 'Sharad Purnima', 'शरद पूर्णिमा', 'Kheer under the full moon', null],
  [6, 18, 'sunrise', 'Karwa Chauth', 'करवा चौथ', 'Fast for husbands · moonrise puja', null],
  [6, 27, 'pradosh', 'Dhanteras', 'धनतेरस', 'Dhanvantari and Lakshmi-Kubera puja', null],
  [6, 29, 'pradosh', 'Diwali (Lakshmi Puja)', 'दीपावली (लक्ष्मी पूजा)', 'Lakshmi-Ganesh puja in pradosh kaal', '/temples/mahalaxmi-mumbai/'],
  [7, 0, 'sunrise', 'Govardhan Puja · Annakut', 'गोवर्धन पूजा · अन्नकूट', 'Annakut offering to Shri Krishna', '/temples/shrinathji-nathdwara/'],
  [7, 1, 'sunrise', 'Bhai Dooj', 'भाई दूज', 'Yama Dwitiya', null],
  [7, 5, 'sunrise', 'Chhath Puja', 'छठ पूजा', 'Evening arghya to the setting sun', null],
  [7, 14, 'sunrise', 'Kartik Purnima · Dev Deepawali', 'कार्तिक पूर्णिमा · देव दीपावली', 'Ganga snan, Dev Deepawali at Kashi', '/temples/kashi-vishwanath/'],
  [8, 4, 'sunrise', 'Vivah Panchami', 'विवाह पंचमी', 'Wedding of Sita and Ram', '/temples/ram-raja-orchha/'],
  [8, 10, 'sunrise', 'Gita Jayanti', 'गीता जयन्ती', 'Day the Bhagavad Gita was spoken', '/temples/brahma-sarovar-kurukshetra/'],
  [8, 14, 'sunrise', 'Dattatreya Jayanti', 'दत्तात्रेय जयन्ती', 'Birth of Lord Dattatreya', null],
];
for (const [m, i, kala, n, h, s, link] of F) for (const { d } of find(m, i, { kala })) add(d, { type: 'festival', name: n, hi: h, sub: s, link });
// Holi = day after Holika Dahan
for (const e of events.filter((e) => e.name === 'Holika Dahan')) {
  const nx = new Date(Date.parse(e.date) + DAY).toISOString().slice(0, 10);
  events.push({ date: nx, type: 'festival', name: 'Holi', hi: 'होली', sub: 'Festival of colours', link: '/temples/banke-bihari/' });
}
// ---- tidy
const order = { festival: 0, ekadashi: 1, sankranti: 2, purnima: 3, amavasya: 4, vrat: 5 };
events.sort((a, b) => a.date.localeCompare(b.date) || order[a.type] - order[b.type]);
const seen = new Set();
const out = events.filter((e) => { const k = e.date + e.name; if (seen.has(k)) return false; seen.add(k); return true; })
  .map((e) => ({ ...e, slug: `${e.date}-${e.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}` }));
writeFileSync(new URL('../src/data/calendar.json', import.meta.url), JSON.stringify(out, null, 1));
console.log(out.length, 'events');
const want = ['Makar Sankranti','Maha Shivaratri','Holi','Ram Navami','Raksha Bandhan','Krishna Janmashtami','Ganesh Chaturthi','Dussehra (Vijayadashami)','Diwali (Lakshmi Puja)','Mokshada Ekadashi','Saphala Ekadashi','Devutthana Ekadashi','Chhath Puja','Karwa Chauth','Guru Purnima','Akshaya Tritiya','Hanuman Jayanti'];
for (const e of out) if (want.includes(e.name)) console.log(e.date, e.name);
