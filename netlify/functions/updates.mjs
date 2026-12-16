import { fetchLiveUpdatesFromSources } from '../../src/utils/updatesParser.js';

export default async () => {
  try {
    const payload = await fetchLiveUpdatesFromSources(4);
    return Response.json(payload, {
      status: 200,
      headers: {
        'Cache-Control': 'public, max-age=300',
        'Netlify-CDN-Cache-Control': 'public, durable, max-age=900, s-maxage=3600, stale-while-revalidate=3600',
      },
    });
  } catch (err) {
    return Response.json(
      { ok: false, error: err?.message || 'Unable to load daily updates.' },
      { status: 500 }
    );
  }
};

export const config = {
  path: '/api/updates',
  method: ['GET'],
};
