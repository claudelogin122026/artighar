// Cloudflare Pages Function: GET /api/live?channel=UC...  ->  { videoId, live, title }
// 1) Ask YouTube for the channel's current live stream (/channel/ID/live).
// 2) Otherwise, the newest full-length darshan/aarti video from the channel feed (Shorts are skipped).
const DEVOTIONAL = /darshan|दर्शन|aarti|arti|आरती|आरति|puja|pooja|पूजा|mandir|मंदिर|मन्दिर|temple|abhishek|अभिषेक|shringar|श्रृंगार|श्रंगार|bhasma|भस्म|katha|कथा|bhajan|भजन|kirtan|कीर्तन|samadhi|समाधि|utsav|उत्सव|mangla|मंगला|jhanki|झांकी/i;
const NOT = /volley|हॉलीबॉल|cricket|क्रिकेट|kabaddi|कबड्डी|football|tournament|स्पर्धा|प्रतियोगिता|match|final|sports|खेल|meeting|बैठक|press|news|समाचार|election|चुनाव|seminar|webinar|conference/i;
const UA = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36', 'accept-language': 'en-IN,en;q=0.9', cookie: 'CONSENT=YES+1; SOCS=CAI' };

async function liveNow(channel) {
  try {
    const res = await fetch(`https://www.youtube.com/channel/${channel}/live`, { headers: UA, cf: { cacheTtl: 120 } });
    if (!res.ok) return null;
    const html = await res.text();
    const canon = (html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})"/) || [])[1];
    if (!canon) return null;
    const isLive = /"isLiveNow":true/.test(html) || /"isLive":true/.test(html);
    if (!isLive) return null;
    const t0 = ((html.match(/<meta name="title" content="([^"]*)"/) || [])[1] || '');
    if (!DEVOTIONAL.test(t0) || NOT.test(t0)) return null; // e.g. a sports event on a temple trust's channel
    const title = ((html.match(/<meta name="title" content="([^"]*)"/) || [])[1] || '').replace(/&amp;/g, '&');
    return { videoId: canon, live: true, title };
  } catch { return null; }
}

async function latest(channel) {
  const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${channel}`;
  let res = await fetch(url, { cf: { cacheTtl: 300 } });
  if (!res.ok) res = await fetch(url, { cf: { cacheTtl: 300 } });
  if (!res.ok) return null;
  const xml = await res.text();
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => {
    const e = m[1];
    return {
      id: (e.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/) || [])[1],
      title: (e.match(/<title>([^<]*)<\/title>/) || [])[1] || '',
      short: /youtube\.com\/shorts\//.test(e) || /#shorts/i.test(e),
      published: new Date((e.match(/<published>([^<]+)<\/published>/) || [])[1] || 0),
    };
  }).filter((e) => e.id && !NOT.test(e.title));
  const full = entries.filter((e) => !e.short);
  const pool = full.length ? full : entries; // channels that only post Shorts still get something
  const pick = pool.find((e) => DEVOTIONAL.test(e.title) || /live|लाइव/i.test(e.title)) || pool[0];
  return pick ? { videoId: pick.id, live: false, title: pick.title } : null;
}

async function embeddable(id) {
  try { const r = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}`, { cf: { cacheTtl: 3600 } }); return r.ok; } catch { return true; }
}

export async function onRequestGet({ request }) {
  const channel = new URL(request.url).searchParams.get('channel') || '';
  if (!/^UC[\w-]{22}$/.test(channel)) return Response.json({ error: 'bad channel' }, { status: 400 });
  try {
    const now = await liveNow(channel);
    if (now) { now.embed = await embeddable(now.videoId); return Response.json(now, { headers: { 'cache-control': 'public, max-age=60, s-maxage=120' } }); }
    const last = await latest(channel);
    if (last) { last.embed = await embeddable(last.videoId); return Response.json(last, { headers: { 'cache-control': 'public, max-age=120, s-maxage=300' } }); }
    return Response.json({ videoId: null, live: false, title: '' }, { headers: { 'cache-control': 'no-store' } });
  } catch {
    return Response.json({ videoId: null, live: false }, { headers: { 'cache-control': 'no-store' } });
  }
}
