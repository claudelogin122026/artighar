// GET /api/live?channel=UC...  ->  { videoId, live }
// Finds the current (or most recent) live video of an official temple YouTube channel.
export default async (req) => {
  const channel = new URL(req.url).searchParams.get('channel') || '';
  if (!/^UC[\w-]{22}$/.test(channel)) {
    return Response.json({ error: 'bad channel' }, { status: 400 });
  }
  try {
    const res = await fetch(`https://www.youtube.com/channel/${channel}/live`, {
      headers: {
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36',
        'accept-language': 'en-IN,en;q=0.9',
        cookie: 'CONSENT=YES+1; SOCS=CAI',
      },
    });
    const html = await res.text();
    const m = html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})"/);
    const live = /"isLiveNow":true/.test(html);
    const embeddable = !/"playableInEmbed":false/.test(html);
    return Response.json(
      { videoId: m && embeddable ? m[1] : null, live },
      { headers: { 'cache-control': 'public, max-age=120, s-maxage=300' } },
    );
  } catch {
    return Response.json({ videoId: null, live: false }, { status: 200 });
  }
};

export const config = { path: '/api/live' };
