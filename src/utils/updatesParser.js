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

export const FALLBACK_UPDATES = [
  {
    id: 'fallback-it-1',
    publisher: 'JB Gupta Advisory',
    category: 'Income Tax',
    title: 'Quarterly Advance Tax & TDS Reconciliation Checklist for FY 2026-27',
    shortSummary:
      'Review estimated business profits, verify Form 26AS and AIS tax credits, and ensure timely quarterly advance tax installments to avoid interest under Sections 234B and 234C.',
    summary:
      'Review estimated business profits, verify Form 26AS and AIS tax credits, and ensure timely quarterly advance tax installments to avoid interest under Sections 234B and 234C. Cross-checking TDS deducted by clients against quarterly 26Q/24Q statements helps prevent last-minute mismatches during tax audit.',
    link: 'https://www.incometax.gov.in',
    source: 'JB Gupta Advisory Brief',
    author: 'Direct Tax Desk',
    publishedAt: new Date().toISOString(),
  },
  {
    id: 'fallback-gst-1',
    publisher: 'JB Gupta Advisory',
    category: 'GST',
    title: 'Monthly GSTR-2B Reconciliation & Rule 36(4) Input Tax Credit Controls',
    shortSummary:
      'Match vendor invoices against GSTR-2B prior to filing GSTR-3B so ineligible or unmatched Input Tax Credit is deferred cleanly without triggering DRC-01A/ASMT-10 notices.',
    summary:
      'Match vendor invoices against GSTR-2B prior to filing GSTR-3B so ineligible or unmatched Input Tax Credit is deferred cleanly without triggering DRC-01A/ASMT-10 notices. Reconcile credit notes and e-invoicing IRN status with supplier follow-ups before monthly cut-off dates.',
    link: 'https://www.gst.gov.in',
    source: 'JB Gupta Advisory Brief',
    author: 'GST Practice Desk',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 6).toISOString(),
  },
  {
    id: 'fallback-roc-1',
    publisher: 'JB Gupta Advisory',
    category: 'ROC & Company Law',
    title: 'MCA V3 Compliance: Annual AOC-4, MGT-7 & MSME-1 Half-Yearly Filings',
    shortSummary:
      'Companies and LLPs should track statutory board minutes, director KYC DIR-3 updates, and MSME vendor overdue disclosures on the MCA V3 portal ahead of statutory deadlines.',
    summary:
      'Companies and LLPs should track statutory board minutes, director KYC DIR-3 updates, and MSME vendor overdue disclosures on the MCA V3 portal ahead of statutory deadlines to avoid daily additional filing fees.',
    link: 'https://www.mca.gov.in',
    source: 'JB Gupta Advisory Brief',
    author: 'ROC Compliance Desk',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 14).toISOString(),
  },
  {
    id: 'fallback-ca-1',
    publisher: 'JB Gupta Advisory',
    category: 'Audit & ICAI',
    title: 'Accounting Software Audit Trail (Rule 11(g)) & Statutory Audit Readiness',
    shortSummary:
      'Verify that accounting software edit logs remained continuously enabled throughout the financial year with daily backups and clear user-access controls before year-end closure.',
    summary:
      'Verify that accounting software edit logs remained continuously enabled throughout the financial year with daily backups and clear user-access controls before year-end closure. Auditors report specifically on edit-log preservation under the Companies (Audit and Auditors) Rules.',
    link: 'https://www.icai.org',
    source: 'JB Gupta Advisory Brief',
    author: 'Audit & Assurance Desk',
    publishedAt: new Date(Date.now() - 3600 * 1000 * 24).toISOString(),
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

function toSafeIsoDate(rawDate) {
  const cleaned = decodeHtmlEntities(rawDate)
    // Normalize SEBI style dates like "15 Dec, 2026 +0530" -> "15 Dec 2026 +0530"
    .replace(/(\d{1,2}\s+[A-Za-z]{3,9}),\s*(\d{4})/, '$1 $2')
    .trim();
  const parsed = Date.parse(cleaned);
  if (Number.isNaN(parsed)) return new Date().toISOString();
  return new Date(parsed).toISOString();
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
  const publishedAt = toSafeIsoDate(pubDate);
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

/**
 * Deduplicate, sort newest-first, and interleave top items across publishers
 * so one high-frequency publisher does not crowd out RBI, SEBI, Business Standard, or Taxscan.
 */
export function mergeAndSortUpdates(batches, maxItems = 36) {
  const seenKeys = new Set();
  const deduped = [];

  for (const list of batches) {
    for (const item of list || []) {
      const linkKey = item.link.toLowerCase();
      const titleKey = item.title.toLowerCase();
      if (seenKeys.has(linkKey) || seenKeys.has(titleKey)) continue;
      seenKeys.add(linkKey);
      seenKeys.add(titleKey);
      deduped.push(item);
    }
  }

  deduped.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

  // Round-robin across publishers while preserving chronological order within each publisher
  const byPublisher = new Map();
  for (const item of deduped) {
    const pub = item.publisher || item.source;
    if (!byPublisher.has(pub)) byPublisher.set(pub, []);
    byPublisher.get(pub).push(item);
  }

  const interleaved = [];
  const queues = Array.from(byPublisher.values());
  let round = 0;
  while (interleaved.length < maxItems) {
    let addedInRound = false;
    for (const queue of queues) {
      if (round < queue.length && interleaved.length < maxItems) {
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
    source: items.length > 0 ? 'live_rss' : 'fallback',
    updatedAt: new Date().toISOString(),
    items: items.length > 0 ? items : FALLBACK_UPDATES,
  };
}
