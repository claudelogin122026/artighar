// Cloudflare Pages Function: GET /api/live?channel=UC...  ->  { videoId, live, title }
// 1) Ask YouTube for the channel's current live stream (/channel/ID/live).
// 2) Otherwise, the newest full-length darshan/aarti video from the channel feed (Shorts are skipped).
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
  }).filter((e) => e.id && !e.short);
  const pick = entries.find((e) => /live|लाइव|darshan|दर्शन|aarti|आरती|श्रृंगार|shringar/i.test(e.title)) || entries[0];
  return pick ? { videoId: pick.id, live: false, title: pick.title } : null;
}

export async function onRequestGet({ request }) {
  const channel = new URL(request.url).searchParams.get('channel') || '';
  if (!/^UC[\w-]{22}$/.test(channel)) return Response.json({ error: 'bad channel' }, { status: 400 });
  try {
    const now = await liveNow(channel);
    if (now) return Response.json(now, { headers: { 'cache-control': 'public, max-age=60, s-maxage=120' } });
    const last = await latest(channel);
    if (last) return Response.json(last, { headers: { 'cache-control': 'public, max-age=120, s-maxage=300' } });
    return Response.json({ videoId: null, live: false, title: '' }, { headers: { 'cache-control': 'no-store' } });
  } catch {
    return Response.json({ videoId: null, live: false }, { headers: { 'cache-control': 'no-store' } });
  }
}
