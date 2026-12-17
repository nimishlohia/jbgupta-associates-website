export const UPDATE_CATEGORIES = [
  'All',
  'Income Tax',
  'GST',
  'ROC & Company Law',
  'Audit & ICAI',
  'RBI & Banking',
];

export const FEED_SOURCES = [
  {
    id: 'taxscan-it',
    publisher: 'Taxscan',
    category: 'Income Tax',
    sourceLabel: 'Taxscan • Income Tax',
    rssUrl: 'https://www.taxscan.in/income-tax/feed/',
  },
  {
    id: 'taxscan-gst',
    publisher: 'Taxscan',
    category: 'GST',
    sourceLabel: 'Taxscan • GST',
    rssUrl: 'https://www.taxscan.in/gst/feed/',
  },
  {
    id: 'bs-finance',
    publisher: 'Business Standard',
    category: 'RBI & Banking',
    classifyByKeywords: true,
    sourceLabel: 'Business Standard • Finance',
    rssUrl: 'https://www.business-standard.com/rss/finance-103.rss',
  },
  {
    id: 'bs-policy',
    publisher: 'Business Standard',
    category: 'ROC & Company Law',
    classifyByKeywords: true,
    sourceLabel: 'Business Standard • Economy & Policy',
    rssUrl: 'https://www.business-standard.com/rss/economy-policy-102.rss',
  },
  {
    id: 'rbi-pr',
    publisher: 'RBI',
    category: 'RBI & Banking',
    sourceLabel: 'Reserve Bank of India',
    rssUrl: 'https://www.rbi.org.in/pressreleases_rss.xml',
  },
  {
    id: 'sebi-rss',
    publisher: 'SEBI',
    category: 'ROC & Company Law',
    sourceLabel: 'SEBI Regulatory Updates',
    rssUrl: 'https://www.sebi.gov.in/sebirss.xml',
  },
  {
    id: 'taxguru-it',
    publisher: 'TaxGuru',
    category: 'Income Tax',
    sourceLabel: 'TaxGuru • Income Tax',
    rssUrl: 'https://taxguru.in/income-tax/feed/',
  },
  {
    id: 'taxguru-gst',
    publisher: 'TaxGuru',
    category: 'GST',
    sourceLabel: 'TaxGuru • GST',
    rssUrl: 'https://taxguru.in/goods-and-service-tax/feed/',
  },
  {
    id: 'taxguru-roc',
    publisher: 'TaxGuru',
    category: 'ROC & Company Law',
    sourceLabel: 'TaxGuru • Corporate Law',
    rssUrl: 'https://taxguru.in/company-law/feed/',
  },
  {
    id: 'taxguru-ca',
    publisher: 'TaxGuru',
    category: 'Audit & ICAI',
    sourceLabel: 'TaxGuru • ICAI & Audit',
    rssUrl: 'https://taxguru.in/chartered-accountant/feed/',
  },
];

const NAMED_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
  ndash: '–',
  mdash: '—',
  hellip: '…',
  copy: '©',
  reg: '®',
  trade: '™',
  inr: '₹',
};

export function decodeHtmlEntities(input) {
  return String(input || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&([a-zA-Z]+);/g, (full, name) => NAMED_ENTITIES[name.toLowerCase()] ?? full);
}

export function cleanArticleText(rawHtml) {
  const decoded = decodeHtmlEntities(rawHtml);
  const withSpaces = decoded
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<\/(p|div|li|tr|h[1-6]|br)\s*>/gi, ' ')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return withSpaces
    .replace(/\bThe post\b[\s\S]*?\bappeared first on\b[\s\S]*$/i, '')
    .replace(/\s*Continue reading\b.*$/i, '')
    .replace(/\s*Read more\b\.{0,3}$/i, '')
    .replace(/^\d+\.\s*/, '')
    .replace(/\s+([,.;:!?])/g, '$1')
    .trim();
}

export function truncateAtWord(text, maxLength) {
  const clean = String(text || '').trim();
  if (!clean || clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  const cutoff = lastSpace > maxLength * 0.65 ? sliced.slice(0, lastSpace) : sliced;
  return `${cutoff.replace(/[,:;.\-–—\s]+$/, '')}…`;
}

export function cleanTitlePrefix(rawTitle) {
  return decodeHtmlEntities(rawTitle)
    .replace(/<[^>]+>/g, '')
    .replace(
      /^(Income Tax|GST|Goods and Services Tax|Goods & Services Tax|Company Law|Corporate Law|CA|Chartered Accountant|Finance|Business|RBI|Banking)\s*\|\s*/i,
      ''
    )
    .replace(/\s+/g, ' ')
    .trim();
}

function inferArticleCategory(title, summary, sourceMeta) {
  if (!sourceMeta.classifyByKeywords) return sourceMeta.category;
  const hay = `${title} ${summary}`.toLowerCase();
  if (/\b(gst|cbic|input tax credit|gstr|cestat|e-invoice|customs duty)\b/.test(hay)) {
    return 'GST';
  }
  if (/\b(income tax|cbdt|itr|tds|section 148|section 80|tax holiday|capital gains|itat)\b/.test(hay)) {
    return 'Income Tax';
  }
  if (/\b(icai|audit|nfra|chartered accountant|cag)\b/.test(hay)) {
    return 'Audit & ICAI';
  }
  if (/\b(mca|roc|sebi|companies act|insolvency|ibbi|corporate|llp|dgft|export|import|trade deal|tariff)\b/.test(hay)) {
    return 'ROC & Company Law';
  }
  return sourceMeta.category;
}

function extractXmlTag(block, tagName) {
  const pattern = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = block.match(pattern);
  return match ? match[1] : '';
}

const IST_DATE_FORMATTER = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function getIstDateKey(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return IST_DATE_FORMATTER.format(date);
}

export function isPublishedTillNow(isoString, nowMs = Date.now()) {
  const ms = Date.parse(isoString);
  if (!Number.isFinite(ms)) return false;
  // Exclude future-dated items (5 min clock skew buffer max, and never beyond today's IST date)
  if (ms > nowMs + 5 * 60 * 1000) return false;
  const itemDay = getIstDateKey(ms);
  const todayDay = getIstDateKey(nowMs);
  return Boolean(itemDay && todayDay && itemDay <= todayDay);
}

export function parseFeedPubDate(rawDate) {
  let cleaned = decodeHtmlEntities(rawDate)
    .replace(/<[^>]+>/g, '')
    // Normalize SEBI style commas: "17 Dec, 2026 +0530" -> "17 Dec 2026 +0530"
    .replace(/(\d{1,2}\s+[A-Za-z]{3,9}),\s*(\d{4})/g, '$1 $2')
    .replace(/\bIST\b/gi, '+0530')
    .replace(/\s+/g, ' ')
    .trim();

  // Genuine RSS publication dates must contain a 4-digit year (e.g. 2026)
  if (!cleaned || !/\b\d{4}\b/.test(cleaned)) return null;

  // Date-only SEBI circulars like "17 Dec 2026 +0530" fail Date.parse unless a time is attached
  const dateOnlyMatch = cleaned.match(
    /^(?:[A-Za-z]{3},?\s+)?(\d{1,2}\s+[A-Za-z]{3,9}\s+\d{4})(?:\s+([+-]\d{2}:?\d{2}|GMT|UTC|Z))?$/i
  );
  if (dateOnlyMatch) {
    const tz = dateOnlyMatch[2] || '+0530';
    cleaned = `${dateOnlyMatch[1]} 00:00:00 ${tz}`;
  } else if (/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(?::\d{2})?$/.test(cleaned)) {
    // Handles timezone-less "YYYY-MM-DD HH:MM:SS" strings cleanly
    cleaned = `${cleaned.replace(' ', 'T')}+05:30`;
  } else if (
    /\b\d{1,2}:\d{2}(?::\d{2})?\b/.test(cleaned) &&
    !/(?:GMT|UTC|Z|[+-]\d{2}:?\d{2})$/i.test(cleaned)
  ) {
    // Indian RSS feeds such as RBI omit timezone; interpret local clock as IST (+0530) instead of UTC
    cleaned = `${cleaned} +0530`;
  }

  const parsedMs = Date.parse(cleaned);
  if (Number.isNaN(parsedMs) || parsedMs < Date.UTC(2020, 0, 1)) return null;
  return new Date(parsedMs).toISOString();
}

function isSafeHttpUrl(url) {
  try {
    const parsed = new URL(String(url || '').trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function buildArticleRecord({
  title,
  link,
  rawDescription,
  pubDate,
  author,
  sourceMeta,
}) {
  const cleanTitle = cleanTitlePrefix(title);
  if (!cleanTitle || !isSafeHttpUrl(link)) return null;

  const cleanedDesc = cleanArticleText(rawDescription);
  const repeatsTitle =
    !cleanedDesc || cleanedDesc.toLowerCase() === cleanTitle.toLowerCase();

  const summarySource = repeatsTitle
    ? `${cleanTitle} — Official notice published via ${sourceMeta.sourceLabel}. Open the full release for complete regulatory details.`
    : cleanedDesc;

  const summaryText = truncateAtWord(summarySource, 520);
  const shortSummary = truncateAtWord(summaryText, 210);
  const publishedAt = parseFeedPubDate(pubDate);
  if (!publishedAt || !isPublishedTillNow(publishedAt)) return null;
  const category = inferArticleCategory(cleanTitle, summaryText, sourceMeta);

  return {
    id: `${sourceMeta.id}-${link}`.slice(0, 160),
    publisher: sourceMeta.publisher || sourceMeta.sourceLabel,
    category,
    title: cleanTitle,
    shortSummary,
    summary: summaryText,
    link: String(link).trim(),
    source: sourceMeta.sourceLabel,
    author: cleanArticleText(author) || sourceMeta.sourceLabel,
    publishedAt,
  };
}

export function parseRssFeedXml(xmlText, sourceMeta, perFeedLimit = 4) {
  const items = [];
  const itemMatches = String(xmlText || '').match(/<item\b[^>]*>[\s\S]*?<\/item>/gi) || [];

  for (const itemXml of itemMatches) {
    if (items.length >= perFeedLimit) break;
    const title = extractXmlTag(itemXml, 'title');
    const link = decodeHtmlEntities(extractXmlTag(itemXml, 'link')).trim();
    const rawDesc = extractXmlTag(itemXml, 'description');
    const rawContent = extractXmlTag(itemXml, 'content:encoded');
    const rawDescription =
      cleanArticleText(rawDesc).length >= 35 ? rawDesc : rawContent || rawDesc;
    const pubDate = extractXmlTag(itemXml, 'pubDate');
    const author = extractXmlTag(itemXml, 'dc:creator') || extractXmlTag(itemXml, 'author');

    const record = buildArticleRecord({
      title,
      link,
      rawDescription,
      pubDate,
      author,
      sourceMeta,
    });
    if (record) items.push(record);
  }

  return items;
}

function interleaveByPublisher(items, limit) {
  const byPublisher = new Map();
  for (const item of items) {
    const pub = item.publisher || item.source;
    if (!byPublisher.has(pub)) byPublisher.set(pub, []);
    byPublisher.get(pub).push(item);
  }

  const interleaved = [];
  const queues = Array.from(byPublisher.values());
  let round = 0;
  while (interleaved.length < limit) {
    let addedInRound = false;
    for (const queue of queues) {
      if (round < queue.length && interleaved.length < limit) {
        interleaved.push(queue[round]);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round += 1;
  }
  return interleaved;
}

/**
 * Keep only genuine updates published on or before today (IST), deduplicate,
 * sort newest-first, and interleave today's items ahead of earlier dates.
 */
export function mergeAndSortUpdates(batches, maxItems = 36, nowMs = Date.now()) {
  const seenKeys = new Set();
  const deduped = [];

  for (const list of batches) {
    for (const item of list || []) {
      if (!item || !isPublishedTillNow(item.publishedAt, nowMs)) continue;
      const linkKey = item.link.toLowerCase();
      const titleKey = item.title.toLowerCase();
      if (seenKeys.has(linkKey) || seenKeys.has(titleKey)) continue;
      seenKeys.add(linkKey);
      seenKeys.add(titleKey);
      deduped.push(item);
    }
  }

  deduped.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

  const todayKey = getIstDateKey(nowMs);
  const todayItems = deduped.filter((item) => getIstDateKey(item.publishedAt) === todayKey);
  const earlierItems = deduped.filter((item) => getIstDateKey(item.publishedAt) < todayKey);

  const combined = interleaveByPublisher(todayItems, maxItems);
  if (combined.length < maxItems) {
    combined.push(...interleaveByPublisher(earlierItems, maxItems - combined.length));
  }
  return combined.slice(0, maxItems);
}

/**
 * Shared server-side RSS fetcher used by both Netlify Functions and Cloudflare Pages Functions.
 */
export async function fetchLiveUpdatesFromSources(perFeedLimit = 4) {
  const settled = await Promise.allSettled(
    FEED_SOURCES.map(async (sourceMeta) => {
      const response = await fetch(sourceMeta.rssUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          Accept: 'application/rss+xml, application/xml, text/xml',
        },
        signal: AbortSignal.timeout(6500),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} from ${sourceMeta.id}`);
      }
      const xml = await response.text();
      return parseRssFeedXml(xml, sourceMeta, perFeedLimit);
    })
  );

  const batches = settled
    .filter((r) => r.status === 'fulfilled' && Array.isArray(r.value))
    .map((r) => r.value);

  const items = mergeAndSortUpdates(batches, 36);
  return {
    ok: items.length > 0,
    source: items.length > 0 ? 'live_rss' : 'unavailable',
    updatedAt: new Date().toISOString(),
    items,
  };
}
