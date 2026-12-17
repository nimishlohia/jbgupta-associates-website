import { Link } from 'react-router-dom';
import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { FIRM } from '../data/brand';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './IconMap';

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto py-12 px-6 md:px-10 lg:px-20 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        {/* Left Column: Firm Identity & Real Contact Details (Zero Overlap Layout) */}
        <div className="md:col-span-7 space-y-4 text-sm text-slate-200">
          <BrandLogo />
          <p className="leading-relaxed text-slate-300 max-w-xl pt-1">
            {FIRM.tagline}
          </p>
          <p className="text-xs italic font-medium text-brand-gold">
            {FIRM.mottoQuote}
          </p>

          <div className="flex flex-col space-y-3 pt-3">
            {FIRM.offices.map((office) => (
              <a
                key={office.city}
                href={office.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 text-slate-300 hover:text-brand-gold transition"
              >
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-1" />
                <span>{office.address}</span>
              </a>
            ))}

            <a
              href={`mailto:${FIRM.email}`}
              className="flex items-center gap-2.5 text-slate-300 hover:text-brand-gold transition break-all"
            >
              <Mail className="w-4 h-4 text-brand-gold shrink-0" />
              <span>{FIRM.email}</span>
            </a>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={FIRM.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                title={`Chat on WhatsApp (${FIRM.whatsappDisplay})`}
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition font-medium"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{FIRM.whatsappDisplay} (WhatsApp)</span>
              </a>
              <a
                href={FIRM.phoneHref}
                className="flex items-center gap-2 text-slate-300 hover:text-brand-gold transition"
              >
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <span>{FIRM.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Navigation & Socials (WhatsApp to left of LinkedIn) */}
        <div className="md:col-span-5 flex flex-col justify-between space-y-7">
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-slate-300">
              <div className="space-y-3">
                <Link to="/" className="block hover:text-brand-gold transition">
                  Home
                </Link>
                <Link to="/services" className="block hover:text-brand-gold transition">
                  Our Capabilities
                </Link>
                <Link to="/updates" className="block hover:text-brand-gold transition">
                  Get Updates
                </Link>
                <Link to="/blogs" className="block hover:text-brand-gold transition">
                  Expert Insights
                </Link>
              </div>
              <div className="space-y-3">
                <Link to="/about-us" className="block hover:text-brand-gold transition">
                  About Us
                </Link>
                <Link to="/careers" className="block hover:text-brand-gold transition">
                  Careers
                </Link>
                <Link to="/contact-us" className="block hover:text-brand-gold transition">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-white/10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-gold">
              {FIRM.footerMicroTagline}
            </p>
            <div className="flex items-center gap-4">
              <a
                href={FIRM.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title={`Chat on WhatsApp (${FIRM.whatsappDisplay})`}
                className="w-9 h-9 rounded-full bg-emerald-600/25 text-emerald-400 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={FIRM.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-emerald flex items-center justify-center transition"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={FIRM.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-emerald flex items-center justify-center transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip (extra bottom/right clearance for hosting badges on mobile/iPad) */}
      <div className="bg-brand-navyDark border-t border-white/10 py-5 pb-14 sm:pb-5 px-6 md:px-10 lg:px-20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400 sm:pr-44 lg:pr-0">
          <p className="text-center sm:text-left">
            &copy; {FIRM.copyrightYear} {FIRM.fullName}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6 shrink-0">
            <Link to="/term-conditions" className="hover:text-brand-gold transition">
              Terms &amp; Conditions
            </Link>
            <Link to="/privacy-policy" className="hover:text-brand-gold transition">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
