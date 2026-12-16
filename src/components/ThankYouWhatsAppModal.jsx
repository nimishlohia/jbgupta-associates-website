import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import { FIRM } from '../data/brand';
import { WhatsAppIcon } from './IconMap';

/**
 * Centered modal prompting visitors to send their already-submitted details
 * on WhatsApp (+91 7217886233) with a single tap via a bold pre-filled message.
 */
export function ThankYouWhatsAppModal({
  isOpen,
  onClose,
  recipientName,
  previewLines,
  whatsappUrl,
}) {
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      return undefined;
    }
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-thankyou-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy/65 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg min-w-0 max-h-[90dvh] overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-2xl border border-slate-200 p-5 sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close WhatsApp popup"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition touch-manipulation"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-start gap-3 pr-8">
          <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
              Thank You
            </p>
            <h3
              id="wa-thankyou-title"
              className="font-display text-xl sm:text-2xl font-bold text-brand-navy leading-tight mt-0.5"
            >
              {recipientName ? `Thank You, ${recipientName}!` : 'Thank You for Reaching Out!'}
            </h3>
          </div>
        </div>

        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
          Your details have been saved and sent to <strong>{FIRM.fullName}</strong>. For an instant chat with our team, tap below to send your details directly on WhatsApp ({FIRM.whatsappDisplay}).
        </p>

        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
              <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
              Pre-filled WhatsApp Message Preview
            </span>
            <span className="text-[11px] font-medium text-emerald-700">
              To: {FIRM.whatsappDisplay}
            </span>
          </div>
          <div className="font-sans text-xs font-bold text-slate-900 break-words max-h-44 overflow-y-auto bg-white rounded-lg border border-emerald-100 p-3 leading-relaxed space-y-1">
            {(previewLines || []).map((line, index) =>
              line ? (
                <p key={`${index}-${line}`}>{line}</p>
              ) : (
                <div key={`gap-${index}`} className="h-1.5" />
              )
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm shadow-md transition touch-manipulation"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>Send on WhatsApp Now</span>
            <ExternalLink className="w-4 h-4 opacity-85" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="sm:w-auto px-4 py-3 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition touch-manipulation"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
