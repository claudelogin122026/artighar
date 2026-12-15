// Panchang from real sun/moon positions (astronomy-engine). Times in IST, location New Delhi.
import * as A from 'astronomy-engine';

const TITHI = ['प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी','षष्ठी','सप्तमी','अष्टमी','नवमी','दशमी','एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी'];
const TITHI_EN = ['Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi'];
const MONTH = ['चैत्र','वैशाख','ज्येष्ठ','आषाढ़','श्रावण','भाद्रपद','आश्विन','कार्तिक','मार्गशीर्ष','पौष','माघ','फाल्गुन'];
const MONTH_EN = ['Chaitra','Vaishakha','Jyeshtha','Ashadha','Shravana','Bhadrapada','Ashwin','Kartik','Margashirsha','Paush','Magh','Phalgun'];
const NAK = ['अश्विनी','भरणी','कृत्तिका','रोहिणी','मृगशिरा','आर्द्रा','पुनर्वसु','पुष्य','आश्लेषा','मघा','पूर्वाफाल्गुनी','उत्तराफाल्गुनी','हस्त','चित्रा','स्वाती','विशाखा','अनुराधा','ज्येष्ठा','मूल','पूर्वाषाढ़ा','उत्तराषाढ़ा','श्रवण','धनिष्ठा','शतभिषा','पूर्वाभाद्रपद','उत्तराभाद्रपद','रेवती'];
const VAR = ['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'];
const VAR_EN = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MON_HI = ['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'];
const IST = 330 * 60000;
const delhi = new A.Observer(28.6139, 77.209, 216);

const ayanamsa = (d) => 23.853 + ((d - Date.UTC(2000, 0, 1)) / 31557600000) * 0.013969; // Lahiri, approx.
const sunLon = (d) => A.SunPosition(d).elon;
const moonLon = (d) => A.EclipticGeoMoon(d).lon;
const phase = (d) => A.MoonPhase(d);
const tithiIndex = (d) => Math.floor(phase(d) / 12); // 0..29
const nextCross = (deg, from) => A.SearchMoonPhase(deg % 360, from, 3).date;

function istParts(d) {
  const x = new Date(d.getTime() + IST);
  let h = x.getUTCHours(), m = x.getUTCMinutes(); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  return { day: x.getUTCDate(), mon: x.getUTCMonth(), year: x.getUTCFullYear(), time: `${h}:${String(m).padStart(2, '0')} ${ap}` };
}
const fmtHi = (d) => { const p = istParts(d); return `${p.day} ${MON_HI[p.mon]}, ${p.time}`; };

function tithiSpan(i, at) {
  // start = when phase last crossed 12*i; end = next crossing of 12*(i+1)
  const start = nextCross(12 * i, new Date(at.getTime() - 2.5 * 86400000));
  const end = nextCross(12 * (i + 1), start);
  return { i, start, end };
}
const name = (i) => ({ hi: i === 14 ? 'पूर्णिमा' : i === 29 ? 'अमावस्या' : TITHI[i % 15], en: i === 14 ? 'Purnima' : i === 29 ? 'Amavasya' : TITHI_EN[i % 15] });

export function panchang(dateStr) {
  // dateStr YYYY-MM-DD (IST calendar day)
  const [y, mo, da] = dateStr.split('-').map(Number);
  const midnightIst = new Date(Date.UTC(y, mo - 1, da) - IST);
  const sunrise = A.SearchRiseSet('Sun', delhi, +1, midnightIst, 1).date;
  const sunset = A.SearchRiseSet('Sun', delhi, -1, midnightIst, 1).date;
  const ti = tithiIndex(sunrise);
  const cur = tithiSpan(ti, sunrise);
  const nxt = { i: (ti + 1) % 30, start: cur.end, end: nextCross(12 * (ti + 2), cur.end) };
  const shukla = ti < 15;
  // amanta month from the sun's sidereal sign at the preceding new moon
  const nm = A.SearchMoonPhase(0, new Date(sunrise.getTime() - 31 * 86400000), 31).date;
  const rashi = Math.floor((((sunLon(nm) - ayanamsa(nm)) % 360) + 360) % 360 / 30);
  const amanta = (rashi + 1) % 12;
  const purnimanta = shukla ? amanta : (amanta + 1) % 12; // north-Indian convention
  // Vikram Samvat changes at Chaitra Shukla Pratipada
  const p0 = istParts(sunrise); const vs = p0.year + (p0.mon <= 3 && amanta >= 9 ? 56 : 57);
  const nakI = Math.floor((((moonLon(sunrise) - ayanamsa(sunrise)) % 360) + 360) % 360 / (360 / 27));
  const wd = new Date(Date.UTC(y, mo - 1, da)).getUTCDay();
  const t = name(ti);
  return {
    date: dateStr,
    dateHi: `${VAR[wd]}, ${da} ${MON_HI[mo - 1]} ${y}`, weekday: VAR_EN[wd],
    tithi: t.hi, tithiEn: t.en, paksha: shukla ? 'शुक्ल' : 'कृष्ण', pakshaEn: shukla ? 'Shukla' : 'Krishna',
    month: MONTH[purnimanta], monthEn: MONTH_EN[purnimanta], amantaMonth: MONTH[amanta],
    samvat: vs, nakshatra: NAK[nakI],
    sunrise: istParts(sunrise).time, sunset: istParts(sunset).time,
    spans: [cur, nxt].map((s) => ({ name: name(s.i).hi, nameEn: name(s.i).en, from: fmtHi(s.start), to: fmtHi(s.end) })),
  };
}
