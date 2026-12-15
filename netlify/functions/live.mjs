// GET /api/live?channel=UC...  ->  { videoId, live, title }
// Uses the channel's public YouTube feed to find today's live darshan video.
export default async (req) => {
  const channel = new URL(req.url).searchParams.get('channel') || '';
  if (!/^UC[\w-]{22}$/.test(channel)) {
    return Response.json({ error: 'bad channel' }, { status: 400 });
  }
  try {
    const xml = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channel}`).then((r) => r.text());
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => {
      const e = m[1];
      return {
        id: (e.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/) || [])[1],
        title: (e.match(/<title>([^<]*)<\/title>/) || [])[1] || '',
        published: new Date((e.match(/<published>([^<]+)<\/published>/) || [])[1] || 0),
      };
    }).filter((e) => e.id);
    // Prefer the newest video that looks like a live darshan / aarti stream.
    const pick = entries.find((e) => /live|लाइव|darshan|दर्शन|aarti|आरती/i.test(e.title)) || entries[0];
    const hours = pick ? (Date.now() - pick.published.getTime()) / 36e5 : Infinity;
    return Response.json(
      { videoId: pick ? pick.id : null, live: hours < 20, title: pick ? pick.title : '' },
      { headers: { 'cache-control': 'public, max-age=120, s-maxage=300' } },
    );
  } catch {
    return Response.json({ videoId: null, live: false });
  }
};

export const config = { path: '/api/live' };
