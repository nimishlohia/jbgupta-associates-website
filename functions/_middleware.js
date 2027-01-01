const CANONICAL_ORIGIN = 'https://jbguptaassociates.com';

const CANONICAL_PATH_ALIASES = {
  '/positions': '/careers',
  '/gallery': '/culture',
};

function getCanonicalPath(pathname) {
  if (!pathname || pathname === '/') return '/';
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return CANONICAL_PATH_ALIASES[normalized.toLowerCase()] || normalized;
}

export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);
  const hostname = url.hostname.toLowerCase();

  // Consolidate www traffic onto the canonical apex domain with a permanent 301 redirect,
  // while keeping /robots.txt and /sitemap.xml directly readable on both hostnames.
  if (
    hostname === 'www.jbguptaassociates.com' &&
    url.pathname !== '/robots.txt' &&
    url.pathname !== '/sitemap.xml'
  ) {
    const targetUrl = `${CANONICAL_ORIGIN}${url.pathname}${url.search}`;
    return Response.redirect(targetUrl, 301);
  }

  const response = await context.next();
  const contentType = response.headers.get('content-type') || '';

  if (!contentType.includes('text/html')) {
    return response;
  }

  const canonicalUrl = `${CANONICAL_ORIGIN}${getCanonicalPath(url.pathname)}`;

  return new HTMLRewriter()
    .on('link[rel="canonical"]', {
      element(element) {
        element.setAttribute('href', canonicalUrl);
      },
    })
    .on('meta[property="og:url"]', {
      element(element) {
        element.setAttribute('content', canonicalUrl);
      },
    })
    .transform(response);
}
