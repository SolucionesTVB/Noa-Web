export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const secret = process.env.NOA_ANALYTICS_ACCESS_KEY;
  if (!secret) return res.status(503).json({ error: 'Analytics access not configured' });
  if (req.headers['x-noa-analytics-key'] !== secret) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const token = process.env.VERCEL_ANALYTICS_TOKEN;
    if (!token) {
      return res.status(500).json({ error: 'Analytics temporarily unavailable' });
    }

    const projectId = 'prj_HZ8Zbc6k7veuKwMZpwb3UC5gLfMa';

    const url = new URL('https://api.vercel.com/v1/query/web-analytics/visits/count');
    url.searchParams.set('projectId', projectId);

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: 'Analytics temporarily unavailable' });
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Analytics temporarily unavailable' });
  }
}
