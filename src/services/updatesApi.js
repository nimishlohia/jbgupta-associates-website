import {
  buildArticleRecord,
  FEED_SOURCES,
  isPublishedTillNow,
  mergeAndSortUpdates,
} from '../utils/updatesParser';

const CACHE_KEY = 'jbg_daily_updates_cache_v3';
const CACHE_TTL_MS = 10 * 60 * 1000;

function sanitizeTillNowPayload(payload) {
  const nowMs = Date.now();
  const validItems = Array.isArray(payload?.items)
    ? payload.items.filter((item) => item && isPublishedTillNow(item.publishedAt, nowMs))
    : [];
  return {
    ...payload,
    ok: validItems.length > 0,
    items: validItems,
  };
}

function readSessionCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.updatedAt || !Array.isArray(parsed?.items) || parsed.items.length === 0) {
      return null;
    }
    const age = Date.now() - Date.parse(parsed.updatedAt);
    if (age > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeSessionCache(payload) {
  try {
    if (payload?.source !== 'unavailable' && Array.isArray(payload?.items) && payload.items.length > 0) {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
    }
  } catch {
    // Ignore private mode storage errors
  }
}

async function fetchViaServerEndpoint() {
  const response = await fetch('/api/updates', {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error('Updates API unavailable');
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('Non-JSON response from updates endpoint');
  }
  const data = await response.json();
  if (!Array.isArray(data?.items) || data.items.length === 0) {
    throw new Error('Empty feed response');
  }
  return data;
}

/**
 * Pure client-side JavaScript fallback via CORS-enabled RSS-to-JSON bridge
 * so Get Updates still pulls live articles on local Vite dev/preview or static hosts.
 */
async function fetchViaBrowserRssBridge() {
  const settled = await Promise.allSettled(
    FEED_SOURCES.map(async (sourceMeta) => {
      const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
        sourceMeta.rssUrl
      )}`;
      const res = await fetch(endpoint, { signal: AbortSignal.timeout(7000) });
      if (!res.ok) throw new Error(`Bridge HTTP ${res.status}`);
      const json = await res.json();
      if (json.status !== 'ok' || !Array.isArray(json.items)) {
        throw new Error('Invalid bridge payload');
      }
      return json.items
        .slice(0, 4)
        .map((item) =>
          buildArticleRecord({
            title: item.title,
            link: item.link,
            rawDescription: item.description || item.content,
            pubDate: item.pubDate,
            author: item.author,
            sourceMeta,
          })
        )
        .filter(Boolean);
    })
  );

  const batches = settled
    .filter((r) => r.status === 'fulfilled' && Array.isArray(r.value))
    .map((r) => r.value);

  const items = mergeAndSortUpdates(batches, 35);
  if (items.length === 0) throw new Error('No live updates resolved');

  return {
    ok: true,
    source: 'live_browser_js',
    updatedAt: new Date().toISOString(),
    items,
  };
}

export async function fetchDailyUpdates({ forceRefresh = false } = {}) {
  if (!forceRefresh) {
    const cached = readSessionCache();
    if (cached) {
      const sanitized = sanitizeTillNowPayload(cached);
      if (sanitized.items.length > 0) return sanitized;
    }
  }

  try {
    const serverPayload = sanitizeTillNowPayload(await fetchViaServerEndpoint());
    if (serverPayload.items.length > 0) {
      writeSessionCache(serverPayload);
      return serverPayload;
    }
    throw new Error('No current live updates');
  } catch {
    try {
      const bridgePayload = sanitizeTillNowPayload(await fetchViaBrowserRssBridge());
      if (bridgePayload.items.length > 0) {
        writeSessionCache(bridgePayload);
        return bridgePayload;
      }
      throw new Error('No current bridge updates');
    } catch {
      return {
        ok: false,
        source: 'unavailable',
        updatedAt: new Date().toISOString(),
        items: [],
      };
    }
  }
}

export function formatUpdateDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Recent';

  const now = new Date();
  const fmt = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const dateLabel = fmt.format(date);
  const todayLabel = fmt.format(now);
  const yesterdayLabel = fmt.format(new Date(Date.now() - 86400000));

  if (dateLabel === todayLabel) return `Today • ${dateLabel}`;
  if (dateLabel === yesterdayLabel) return `Yesterday • ${dateLabel}`;
  return dateLabel;
}
