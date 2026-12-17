import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Newspaper } from 'lucide-react';
import { fetchDailyUpdates } from '../services/updatesApi';
import { UpdateCard } from './UpdateCard';

/**
 * Home page preview band highlighting the 3 newest genuine daily regulatory & tax articles
 * with one-tap navigation to the full /updates feed.
 */
export function DailyUpdatesSection() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    fetchDailyUpdates().then((result) => {
      if (!active) return;
      const valid = Array.isArray(result?.items) ? result.items.slice(0, 3) : [];
      setItems(valid);
      setIsLive(valid.length > 0 && result.source !== 'unavailable');
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="bg-slate-50 py-14 md:py-16 px-5 sm:px-8 md:px-10 lg:px-20 border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10 text-center md:text-left">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-emerald">
              <Newspaper className="w-4 h-4" />
              <span>{isLive ? 'Live Daily Feed' : 'Daily Regulatory Desk'}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy">
              Latest Tax &amp; Regulatory Updates
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              Stay updated every day with concise summaries covering Income Tax, GST, ROC filings, Audit, and RBI notifications.
            </p>
          </div>

          <Link
            to="/updates"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-brand-navy hover:bg-brand-emerald text-white font-semibold shadow-md transition shrink-0"
          >
            <span>Get All Updates</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`${n === 3 ? 'hidden lg:block' : 'block'} h-72 rounded-xl border border-slate-200 bg-white animate-pulse p-6 space-y-4`}
              >
                <div className="h-4 w-24 bg-slate-200 rounded" />
                <div className="h-6 w-5/6 bg-slate-200 rounded" />
                <div className="h-24 w-full bg-slate-100 rounded-lg" />
              </div>
            ))}
          </div>
        ) : items.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {items.map((item, idx) => (
              <div key={item.id} className={idx === 2 ? 'hidden lg:block' : 'block'}>
                <UpdateCard item={item} />
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center space-y-3">
            <p className="text-sm text-slate-600">
              Live regulatory updates could not be fetched right now. Please open the full updates feed to refresh.
            </p>
            <Link
              to="/updates"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-brand-emerald hover:bg-brand-emeraldDark text-white text-sm font-semibold transition"
            >
              <span>Open Live Updates</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
