import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const NAVBAR_OFFSET_PX = 84;
const CANONICAL_ORIGIN = 'https://jbguptaassociates.com';

function syncCanonicalHeadTags(pathname) {
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '') || '/';
  const canonicalUrl = `${CANONICAL_ORIGIN}${normalizedPath}`;

  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute('href', canonicalUrl);
  }

  const ogUrlMeta = document.querySelector('meta[property="og:url"]');
  if (ogUrlMeta) {
    ogUrlMeta.setAttribute('content', canonicalUrl);
  }
}

export function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const prevStateRef = useRef({ pathname, key, initialized: false });

  useEffect(() => {
    syncCanonicalHeadTags(pathname);
  }, [pathname]);

  useEffect(() => {
    const prev = prevStateRef.current;
    prevStateRef.current = { pathname, key, initialized: true };

    if (!prev.initialized) return;

    document.body.style.overflow = '';

    if (hash) {
      const targetEl = document.getElementById(hash.slice(1));
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    if (pathname !== prev.pathname) {
      window.scrollTo(0, 0);
      return;
    }

    // Re-clicking the active route (such as "Contact Us" from header, drawer, or footer)
    // glides smoothly upward to the consultation section or top across mobile, iPad, and desktop.
    requestAnimationFrame(() => {
      document.body.style.overflow = '';
      if (pathname === '/contact-us') {
        const contactFormSection = document.getElementById('contact-consultation');
        if (contactFormSection) {
          const targetTop = Math.max(
            0,
            contactFormSection.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET_PX
          );
          window.scrollTo({ top: targetTop, behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, [pathname, hash, key]);

  return null;
}
