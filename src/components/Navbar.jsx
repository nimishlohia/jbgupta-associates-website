import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Instagram,
  Linkedin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { FIRM, NAV_DRAWER_LINKS } from '../data/brand';
import { BrandLogo } from './BrandLogo';
import { DynamicIcon, WhatsAppIcon } from './IconMap';

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.key]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-40 h-[72px] bg-brand-navy text-white border-b border-white/10 shadow-md">
        <div className="h-full px-3.5 sm:px-6 md:px-8 lg:px-10 flex justify-between items-center gap-2">
          {/* Left: Hamburger visible on Desktop, iPad & Mobile + Logo */}
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="p-1.5 rounded-md text-white hover:bg-white/10 active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-gold transition touch-manipulation"
            >
              <Menu className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>
            <BrandLogo />
          </div>

          {/* Right (iPad & Desktop >=768px): WhatsApp (left of LinkedIn) + Socials + Contact Us */}
          <div className="hidden md:flex items-center gap-4 lg:gap-5 shrink-0">
            <div className="flex items-center gap-3.5 text-white/90">
              <a
                href={FIRM.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title={`Chat on WhatsApp (${FIRM.whatsappDisplay})`}
                className="text-emerald-400 hover:text-emerald-300 transition"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a
                href={FIRM.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-brand-gold transition"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={FIRM.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="hover:text-brand-gold transition"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <Link
              to="/updates"
              className="hidden lg:inline-flex items-center px-3 py-1.5 rounded text-xs lg:text-sm font-semibold text-brand-gold hover:bg-white/10 transition whitespace-nowrap"
            >
              Get Updates
            </Link>
            <Link
              to="/contact-us"
              className="border border-white/70 px-3.5 lg:px-4 py-1.5 rounded text-xs lg:text-sm font-semibold text-white hover:bg-brand-gold hover:text-brand-navy hover:border-brand-gold transition duration-200 whitespace-nowrap"
            >
              Contact Us
            </Link>
          </div>

          {/* Right (Mobile <768px): WhatsApp + Phone icon link */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <a
              href={FIRM.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title={`Chat on WhatsApp (${FIRM.whatsappDisplay})`}
              className="p-2 rounded-full text-emerald-400 hover:bg-white/10 transition touch-manipulation"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
            <Link
              to="/contact-us"
              aria-label="Contact Us"
              className="p-2 rounded-full text-white hover:bg-white/10 transition touch-manipulation"
            >
              <Phone className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Pre-mounted GPU-Accelerated Scrim (no backdrop-blur jitter on iOS/iPadOS) */}
      <div
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-50 bg-black/55 transition-opacity duration-300 ease-out ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Pre-mounted GPU-Accelerated Slide-out Drawer */}
      <aside
        aria-hidden={!drawerOpen}
        aria-label="Navigation menu"
        className={`fixed top-0 left-0 z-50 h-[100dvh] w-[340px] sm:w-[360px] max-w-[92vw] bg-brand-navyDark text-white shadow-2xl border-r border-white/10 flex flex-col justify-between px-5 py-6 overflow-y-auto overscroll-contain will-change-transform transform-gpu transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          drawerOpen ? 'translate-x-0 pointer-events-auto' : '-translate-x-full pointer-events-none'
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-white/10 gap-2">
            <BrandLogo inDrawer />
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              tabIndex={drawerOpen ? 0 : -1}
              className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition shrink-0 touch-manipulation"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="mt-6 space-y-1.5" aria-label="Primary drawer navigation">
            {NAV_DRAWER_LINKS.map((item) => {
              const active =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => {
                    document.body.style.overflow = '';
                    setDrawerOpen(false);
                  }}
                  tabIndex={drawerOpen ? 0 : -1}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-lg text-sm font-medium transition ${
                    active
                      ? 'bg-brand-emerald text-white shadow-md'
                      : 'text-slate-200 hover:bg-white/10 hover:text-brand-gold'
                  }`}
                >
                  <DynamicIcon name={item.icon} className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 text-xs text-slate-400 space-y-1.5">
          <p className="font-semibold text-brand-gold uppercase tracking-wider">
            {FIRM.icaiLabel}
          </p>
          <p className="break-all">{FIRM.email}</p>
          <p>
            <a href={FIRM.phoneHref} className="hover:text-brand-gold transition">
              {FIRM.phoneDisplay}
            </a>
          </p>
          <p>
            <a
              href={FIRM.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:underline"
            >
              {FIRM.whatsappDisplay}
            </a>{' '}
            (WhatsApp)
          </p>
        </div>
      </aside>
    </>
  );
}
