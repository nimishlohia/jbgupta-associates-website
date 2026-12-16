import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ExternalLink, HelpCircle, Mail, MapPin, Phone } from 'lucide-react';
import { FIRM } from '../data/brand';
import { submitContactInquiry } from '../services/api';
import { saveRecentSubmission } from '../utils/whatsapp';
import { TransformBusinessBanner } from '../components/CtaBanners';
import { FaqSection } from '../components/FaqSection';
import { WhatsAppIcon } from '../components/IconMap';

const COUNTRY_CODES = [
  { label: 'India (+91)', code: '+91' },
  { label: 'United States (+1)', code: '+1' },
  { label: 'United Kingdom (+44)', code: '+44' },
  { label: 'UAE (+971)', code: '+971' },
  { label: 'Singapore (+65)', code: '+65' },
];

export function ContactUsPage() {
  const navigate = useNavigate();
  const [countryCode, setCountryCode] = useState('+91');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    role: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [nameError, setNameError] = useState('');

  const handleNameChange = (e) => {
    const raw = e.target.value;
    const withoutDigits = raw.replace(/\d+/g, '');
    setNameError(
      raw !== withoutDigits ? 'Numbers are not allowed in the Name field.' : ''
    );
    setForm((prev) => ({ ...prev, name: withoutDigits }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = form.name.trim();
    if (
      !cleanName ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.company.trim() ||
      !form.role.trim() ||
      !form.message.trim()
    ) {
      setStatus({ type: 'error', message: 'Please complete all required fields (*).' });
      return;
    }

    if (/\d/.test(cleanName) || !/[A-Za-z\u00C0-\u024F\u0900-\u097F]/.test(cleanName)) {
      setNameError('Please enter a valid name using letters only (no numbers).');
      setStatus({ type: 'error', message: 'Name cannot contain numbers.' });
      return;
    }

    setStatus({ type: 'loading', message: '' });
    try {
      const fullPhone = `${countryCode} ${form.phone.trim()}`;
      const submission = {
        kind: 'contact',
        name: form.name.trim(),
        email: form.email.trim(),
        phone: fullPhone,
        company: form.company.trim(),
        role: form.role.trim(),
        message: form.message.trim(),
      };
      await submitContactInquiry({
        ...form,
        phone: fullPhone,
        source: 'contact_page',
      });
      saveRecentSubmission(submission);
      setStatus({
        type: 'success',
        message: 'Inquiry submitted successfully! JB Gupta & Associates will respond within 24 hours.',
      });
      setForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        role: '',
        message: '',
      });
      navigate('/thank-you', {
        state: { submission, openWhatsAppPopup: true },
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Unable to submit inquiry right now.',
      });
    }
  };

  const hq = FIRM.offices[0];

  return (
    <div>
      {/* 1. Top Ice-Blue Gradient Banner */}
      <section className="bg-gradient-to-br from-blue-50 via-sky-50 to-blue-100/80 py-16 px-6 md:px-14">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-brand-emerald/15 text-brand-emerald flex items-center justify-center">
            <HelpCircle className="w-8 h-8" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-navy">
            Contact &amp; Support
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Have questions regarding Income Tax, GST, Audit, ROC Compliance, Valuation, EXIM, Loan Assistance, or Certifications? Connect with our Defence Enclave, Delhi office.
          </p>
        </div>
      </section>

      {/* 2. 2-Column Contact Form & Direct Info */}
      <section
        id="contact-consultation"
        className="bg-white py-14 sm:py-16 px-4 sm:px-6 md:px-10 lg:px-20 scroll-mt-[84px]"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left White Shadow Form Card */}
          <div className="lg:col-span-7 min-w-0 bg-white rounded-xl border border-gray-200 shadow-lg p-5 sm:p-7 md:p-9">
            <h3 className="font-display text-2xl font-bold text-brand-navy mb-6">
              Schedule a Consultation
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div>
                <label htmlFor="contact-name" className="block font-semibold text-slate-700 mb-1">
                  Name <span className="text-brand-emerald">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  pattern="^[^\d]+$"
                  title="Numbers are not allowed in the Name field"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleNameChange}
                  className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-brand-emerald"
                />
                {nameError && (
                  <p className="mt-1 text-xs font-medium text-red-600">{nameError}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block font-semibold text-slate-700 mb-1">
                  Email <span className="text-brand-emerald">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="example@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-brand-emerald"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="block font-semibold text-slate-700 mb-1">
                  Phone Number <span className="text-brand-emerald">*</span>
                </label>
                <div className="grid grid-cols-[120px_minmax(0,1fr)] sm:grid-cols-[175px_minmax(0,1fr)] gap-2 w-full">
                  <select
                    id="contact-country-code"
                    name="countryCode"
                    aria-label="Country dial code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-full min-w-0 truncate rounded-md border border-slate-300 px-2 sm:px-2.5 py-2.5 bg-slate-50 text-slate-700 focus:outline-none focus:border-brand-emerald"
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="8076057919"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full min-w-0 rounded-md border border-slate-300 px-3 sm:px-3.5 py-2.5 focus:outline-none focus:border-brand-emerald"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-company" className="block font-semibold text-slate-700 mb-1">
                    Company Name <span className="text-brand-emerald">*</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    required
                    placeholder="Your company"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-brand-emerald"
                  />
                </div>

                <div>
                  <label htmlFor="contact-role" className="block font-semibold text-slate-700 mb-1">
                    Role <span className="text-brand-emerald">*</span>
                  </label>
                  <input
                    id="contact-role"
                    name="role"
                    type="text"
                    required
                    placeholder="Director / Founder / Individual"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-brand-emerald"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-semibold text-slate-700 mb-1">
                  Message <span className="text-brand-emerald">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share how we can assist you (Income Tax, GST, Audit, ROC, Loan Report, Valuation, EXIM, etc.)"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-brand-emerald"
                />
              </div>

              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="w-full h-12 rounded-md bg-brand-emerald hover:bg-brand-emeraldDark text-white font-semibold shadow-md transition disabled:opacity-60"
              >
                {status.type === 'loading' ? 'Sending Message...' : 'Send Message'}
              </button>

              {status.type === 'success' && (
                <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 p-3 rounded-md">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}
              {status.type === 'error' && (
                <p className="text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 p-3 rounded-md">
                  {status.message}
                </p>
              )}
            </form>
          </div>

          {/* Right Contact Details */}
          <div className="lg:col-span-5 min-w-0 space-y-6">
            <div className="rounded-xl border border-gray-200 p-6 bg-slate-50/70 space-y-2.5">
              <div className="w-11 h-11 rounded-lg bg-brand-emerald text-white flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <h4 className="font-display text-lg font-bold text-brand-navy">Call &amp; WhatsApp</h4>
              <p className="text-sm text-slate-600">{FIRM.hoursContact}</p>
              <div className="space-y-1.5 pt-1 text-sm font-semibold text-brand-emerald">
                <a href={FIRM.phoneHref} className="block hover:underline">
                  {FIRM.phoneDisplay}
                </a>
                <a
                  href={FIRM.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-700 hover:underline pt-1"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat on WhatsApp ({FIRM.whatsappDisplay})</span>
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 p-6 bg-slate-50/70 space-y-2.5">
              <div className="w-11 h-11 rounded-lg bg-brand-navy text-brand-gold flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <h4 className="font-display text-lg font-bold text-brand-navy">Email Us</h4>
              <p className="text-sm text-slate-600">
                Send us an email, we will respond within 24 hours.
              </p>
              <a
                href={`mailto:${FIRM.email}`}
                className="inline-block text-sm font-semibold text-brand-emerald hover:underline pt-1"
              >
                {FIRM.email}
              </a>
            </div>

            <div className="rounded-xl border border-gray-200 p-6 bg-slate-50/70 space-y-2.5">
              <div className="w-11 h-11 rounded-lg bg-brand-gold text-brand-navy flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="font-display text-lg font-bold text-brand-navy">Visit Us</h4>
              <p className="text-sm text-slate-600">{FIRM.hoursVisit}</p>
              <a
                href={hq.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-sm font-semibold text-brand-emerald hover:underline pt-1"
              >
                {hq.address}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Real Google Map Embed for Office No. 22, DDA Market, Defence Enclave, Delhi - 110092 */}
      <section className="bg-slate-50 py-12 px-6 md:px-14 lg:px-20">
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-bold text-brand-navy">
                Our Delhi Office Location
              </h3>
              <p className="text-sm text-slate-600">{hq.address}</p>
            </div>
            <a
              href={hq.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-brand-navy hover:bg-brand-emerald text-white text-xs sm:text-sm font-semibold transition self-start"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-white h-80 sm:h-[420px]">
            <iframe
              title="JB Gupta & Associates Google Map Location"
              src={hq.embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* 4. FAQs */}
      <FaqSection />

      {/* 5. CTA Banner */}
      <TransformBusinessBanner />
    </div>
  );
}
