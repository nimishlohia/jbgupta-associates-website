import { fetchLiveUpdatesFromSources } from '../../src/utils/updatesParser.js';

/**
 * Cloudflare Pages Function handler so migrating from Netlify to Cloudflare Pages
 * keeps /api/updates running automatically with zero code changes.
 */
export async function onRequestGet() {
  try {
    const payload = await fetchLiveUpdatesFromSources(4);
    return Response.json(payload, {
      status: 200,
      headers: {
        'Cache-Control': 'public, max-age=900, s-maxage=3600, stale-while-revalidate=3600',
      },
    });
  } catch (err) {
    return Response.json(
      { ok: false, error: err?.message || 'Unable to load daily updates.' },
      { status: 500 }
    );
  }
}
