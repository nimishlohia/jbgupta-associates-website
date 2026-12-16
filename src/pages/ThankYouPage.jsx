import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ExternalLink, Mail, MessageSquare, Phone } from 'lucide-react';
import { FIRM } from '../data/brand';
import { WhatsAppIcon } from '../components/IconMap';
import { ThankYouWhatsAppModal } from '../components/ThankYouWhatsAppModal';
import {
  buildWhatsAppUrl,
  formatSubmissionWhatsAppText,
  getSubmissionMessageLines,
  loadRecentSubmission,
} from '../utils/whatsapp';

export function ThankYouPage() {
  const location = useLocation();
  const routeState = location.state || {};
  const submission = routeState.submission || loadRecentSubmission();

  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(
    Boolean(routeState.openWhatsAppPopup || submission)
  );

  const previewLines = getSubmissionMessageLines(submission);
  const prefilledMessage = formatSubmissionWhatsAppText(submission);
  const whatsappUrl = buildWhatsAppUrl(prefilledMessage);

  const summaryRows = submission
    ? [
        ['Name', submission.name],
        ['Phone', submission.phone],
        ['Email', submission.email],
        ['Company', submission.company],
        ['Role', submission.role],
        ['Message', submission.message],
      ]
    : [];

  return (
    <div className="bg-slate-50 min-h-[75vh]">
      <section className="bg-gradient-to-br from-emerald-50 via-sky-50 to-blue-50 py-14 sm:py-16 px-4 sm:px-6 md:px-14">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-brand-emerald text-white flex items-center justify-center shadow-lg">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-emerald">
            Inquiry Submitted
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-brand-navy">
            {submission?.name ? `Thank You, ${submission.name}!` : 'Thank You for Contacting Us!'}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Your details have been received by <strong>{FIRM.fullName}</strong> ({FIRM.descriptor}). Our team will review your request and respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14 px-4 sm:px-6 md:px-14">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Primary WhatsApp Hand-off Card */}
          <div className="rounded-2xl border border-emerald-200 bg-white shadow-md p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
                <span>Fastest Response on WhatsApp</span>
              </div>
              <h2 className="font-display text-xl font-bold text-brand-navy">
                Send These Details Directly on WhatsApp
              </h2>
              <p className="text-sm text-slate-600">
                Start an instant conversation on <strong>{FIRM.whatsappDisplay}</strong> with your pre-filled message ready to send.
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-2 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm shadow transition touch-manipulation"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Send on WhatsApp</span>
                <ExternalLink className="w-4 h-4 opacity-85" />
              </a>
              <button
                type="button"
                onClick={() => setIsWhatsAppModalOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-emerald hover:underline"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Preview pre-filled WhatsApp popup</span>
              </button>
            </div>
          </div>

          {/* Submitted Details Summary */}
          {summaryRows.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-brand-navy mb-4">
                Submitted Summary
              </h3>
              <dl className="divide-y divide-slate-100 text-sm">
                {summaryRows.map(([label, val]) => (
                  <div key={label} className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="font-semibold text-slate-500">{label}</dt>
                    <dd className="sm:col-span-2 text-slate-800 break-words whitespace-pre-line">
                      {val}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Direct Contact & Navigation Footer */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600">
              <a href={FIRM.phoneHref} className="inline-flex items-center gap-1.5 font-semibold text-brand-navy hover:text-brand-emerald">
                <Phone className="w-4 h-4 text-brand-emerald" />
                <span>{FIRM.phoneDisplay}</span>
              </a>
              <a href={`mailto:${FIRM.email}`} className="inline-flex items-center gap-1.5 font-semibold text-brand-navy hover:text-brand-emerald">
                <Mail className="w-4 h-4 text-brand-emerald" />
                <span>{FIRM.email}</span>
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold transition"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Contact</span>
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-navy hover:bg-brand-emerald text-white text-xs sm:text-sm font-semibold transition"
              >
                <span>Home</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ThankYouWhatsAppModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        recipientName={submission?.name}
        previewLines={previewLines}
        whatsappUrl={whatsappUrl}
      />
    </div>
  );
}
