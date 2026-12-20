export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const secret = process.env.NOA_ANALYTICS_ACCESS_KEY;
  if (!secret) return res.status(503).json({ error: 'Analytics access not configured' });
  const provided = req.headers['x-noa-analytics-key'];
  if (typeof provided !== 'string' || provided !== secret) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const token = process.env.VERCEL_ANALYTICS_TOKEN;

    if (!token) {
      return res.status(500).json({ error: 'VERCEL_ANALYTICS_TOKEN missing' });
    }

    const projectId = 'prj_HZ8Zbc6k7veuKwMZpwb3UC5gLfMa';
    const until = new Date().toISOString();
    const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    async function vercelQuery(type, by = null, limit = 10) {
      const url = new URL(
        `https://api.vercel.com/v1/query/web-analytics/visits/${type}`
      );

      url.searchParams.set('projectId', projectId);
      url.searchParams.set('since', since);
      url.searchParams.set('until', until);

      if (by) {
        url.searchParams.append('by', by);
        url.searchParams.set('limit', String(limit));
      }

      const response = await fetch(url, { headers });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          `Vercel Analytics error ${response.status}: ${JSON.stringify(data)}`
        );
      }

      return data;
    }

    const [
      totals,
      pages,
      referrers,
      countries,
      devices,
      browsers,
    ] = await Promise.all([
      vercelQuery('count'),
      vercelQuery('aggregate', 'requestPath', 20),
      vercelQuery('aggregate', 'referrerHostname', 20),
      vercelQuery('aggregate', 'country', 20),
      vercelQuery('aggregate', 'deviceType', 20),
      vercelQuery('aggregate', 'browserName', 20),
    ]);

    res.status(200).json({
      version: 2,
      query: {
        since,
        until,
      },
      totals: totals.data,
      pages: pages.data,
      referrers: referrers.data,
      countries: countries.data,
      devices: devices.data,
      browsers: browsers.data,
    });
  } catch (error) {
    res.status(500).json({
      error: 'Analytics temporarily unavailable',
    });
  }
}
