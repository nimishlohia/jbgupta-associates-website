import { useState } from 'react';
import { Calendar, ExternalLink } from 'lucide-react';
import { formatUpdateDate } from '../services/updatesApi';

const CATEGORY_BADGE_STYLES = {
  'Income Tax': 'bg-sky-50 text-sky-700 border-sky-200',
  GST: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'ROC & Company Law': 'bg-amber-50 text-amber-800 border-amber-200',
  'Audit & ICAI': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'RBI & Banking': 'bg-slate-100 text-slate-800 border-slate-300',
};

export function UpdateCard({ item }) {
  const [expanded, setExpanded] = useState(false);
  const badgeStyle =
    CATEGORY_BADGE_STYLES[item.category] || 'bg-slate-100 text-slate-700 border-slate-200';
  const hasLongerSummary = item.summary && item.summary.length > item.shortSummary.length + 12;

  return (
    <article className="flex flex-col justify-between h-full bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition duration-300 overflow-hidden">
      <div className="p-6 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border ${badgeStyle}`}
          >
            {item.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
            <Calendar className="w-3.5 h-3.5 text-brand-goldDark shrink-0" />
            <span>{formatUpdateDate(item.publishedAt)}</span>
          </span>
        </div>

        <h3 className="font-display text-lg font-bold text-brand-navy leading-snug">
          {item.title}
        </h3>

        <div className="rounded-lg bg-slate-50/90 border border-slate-100 p-3.5 space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-brand-emerald">
            Key Summary
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            {expanded ? item.summary : item.shortSummary}
          </p>
          {hasLongerSummary && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="text-xs font-semibold text-brand-emerald hover:text-brand-navy transition pt-0.5"
            >
              {expanded ? 'Show less' : 'Read full summary'}
            </button>
          )}
        </div>
      </div>

      <div className="px-6 py-4 bg-slate-50/60 border-t border-slate-100 flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-slate-500 truncate">
          {item.source}
        </span>
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-emerald hover:text-brand-navy shrink-0 transition"
        >
          <span>Read Article</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
}
