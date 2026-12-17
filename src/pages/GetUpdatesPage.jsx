import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ExternalLink, Newspaper, RefreshCw, Search, Sparkles } from 'lucide-react';
import { UPDATE_CATEGORIES } from '../utils/updatesParser';
import { fetchDailyUpdates, formatUpdateDate } from '../services/updatesApi';
import { UpdateCard } from '../components/UpdateCard';
import { TransformBusinessBanner } from '../components/CtaBanners';

export function GetUpdatesPage() {
  const [updatesState, setUpdatesState] = useState({
    loading: true,
    items: [],
    updatedAt: null,
    source: 'live_rss',
  });
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const loadUpdates = async (forceRefresh = false) => {
    setUpdatesState((prev) => ({ ...prev, loading: true }));
    const result = await fetchDailyUpdates({ forceRefresh });
    setUpdatesState({
      loading: false,
      items: result.items || [],
      updatedAt: result.updatedAt || new Date().toISOString(),
      source: result.source || 'live_rss',
    });
  };

  useEffect(() => {
    let active = true;
    fetchDailyUpdates().then((result) => {
      if (!active) return;
      setUpdatesState({
        loading: false,
        items: result.items || [],
        updatedAt: result.updatedAt || new Date().toISOString(),
        source: result.source || 'live_rss',
      });
    });
    return () => {
      active = false;
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { All: updatesState.items.length };
    for (const cat of UPDATE_CATEGORIES) {
      if (cat !== 'All') {
        counts[cat] = updatesState.items.filter((i) => i.category === cat).length;
      }
    }
    return counts;
  }, [updatesState.items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return updatesState.items.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q)
      );
    });
  }, [updatesState.items, selectedCategory, searchQuery]);

  const featuredItem = filteredItems[0] || null;
  const gridItems = filteredItems.slice(1);

  const formattedLastRefresh = updatesState.updatedAt
    ? new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: 'numeric',
        month: 'short',
        hour: 'numeric',
        minute: '2-digit',
      }).format(new Date(updatesState.updatedAt))
    : '';

  return (
    <div className="bg-white">
      {/* 1. Editorial Hero Banner */}
      <section className="bg-gradient-to-br from-sky-50 via-cyan-50/50 to-emerald-50/70 py-14 sm:py-16 px-4 sm:px-6 md:px-14 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-navy text-brand-gold flex items-center justify-center shadow-md">
              <Newspaper className="w-7 h-7" />
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-emerald-200 text-xs font-semibold text-emerald-800 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                {updatesState.source === 'unavailable'
                  ? 'Live Official Feeds Unavailable Right Now'
                  : `Auto-Updated Daily • Last synced ${formattedLastRefresh || 'Today'} IST`}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy">
              Get Daily Updates
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Fresh daily articles and executive summaries aggregated from <strong>Taxscan, Business Standard, RBI, SEBI &amp; TaxGuru</strong> across Income Tax, GST, ROC &amp; Company Law, Audit, and Finance.
            </p>
          </div>

          {/* Search & Refresh Controls */}
          <div className="max-w-3xl mx-auto mt-8 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Income Tax, GST, Section 80P, MCA, RBI..."
                aria-label="Search regulatory updates"
                className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-brand-emerald shadow-sm"
              />
            </div>
            <button
              type="button"
              onClick={() => loadUpdates(true)}
              disabled={updatesState.loading}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-brand-navy hover:bg-brand-emerald text-white text-sm font-semibold shadow-sm transition disabled:opacity-60 shrink-0 touch-manipulation"
            >
              <RefreshCw className={`w-4 h-4 ${updatesState.loading ? 'animate-spin' : ''}`} />
              <span>{updatesState.loading ? 'Refreshing...' : 'Refresh Updates'}</span>
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-6">
            {UPDATE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count = categoryCounts[category] ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition touch-manipulation ${
                    active
                      ? 'bg-brand-emerald text-white shadow-md'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-brand-emerald hover:text-brand-emerald'
                  }`}
                >
                  {category} {!updatesState.loading && `(${count})`}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Featured Headline + Article Cards Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-14 lg:px-20">
        <div className="max-w-7xl mx-auto space-y-10">
          {updatesState.loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="h-72 rounded-xl border border-slate-200 bg-slate-50 animate-pulse p-6 space-y-4"
                >
                  <div className="h-4 w-24 bg-slate-200 rounded" />
                  <div className="h-6 w-5/6 bg-slate-200 rounded" />
                  <div className="h-24 w-full bg-slate-200/80 rounded-lg" />
                  <div className="h-4 w-1/2 bg-slate-200 rounded" />
                </div>
              ))}
            </div>
          ) : updatesState.items.length === 0 ? (
            <div className="text-center py-14 rounded-2xl border border-slate-200 bg-slate-50 space-y-3 px-4">
              <p className="font-display text-lg font-bold text-brand-navy">
                Unable to load live regulatory updates right now
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                We only display verified articles directly from official Taxscan, Business Standard, RBI, SEBI &amp; TaxGuru feeds up to today&rsquo;s date. Please try refreshing.
              </p>
              <button
                type="button"
                onClick={() => loadUpdates(true)}
                className="px-5 py-2.5 rounded-lg bg-brand-emerald text-white text-sm font-semibold hover:bg-brand-emeraldDark transition"
              >
                Retry Live Refresh
              </button>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-14 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
              <p className="font-display text-lg font-bold text-brand-navy">
                No updates match &ldquo;{searchQuery}&rdquo; in {selectedCategory}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2 rounded-lg bg-brand-emerald text-white text-sm font-semibold hover:bg-brand-emeraldDark transition"
              >
                Show All Updates
              </button>
            </div>
          ) : (
            <>
              {/* Lead Highlight Update */}
              {featuredItem && (
                <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-brand-navy via-[#0f3554] to-[#0f5e5c] text-white shadow-xl p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold text-brand-navy text-xs font-bold uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Latest Highlight • {featuredItem.category}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-200">
                      <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                      <span>{formatUpdateDate(featuredItem.publishedAt)}</span>
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug max-w-4xl">
                    {featuredItem.title}
                  </h2>

                  <p className="mt-4 text-slate-100/90 text-sm sm:text-base leading-relaxed max-w-4xl bg-white/10 rounded-xl p-4 border border-white/15">
                    {featuredItem.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-medium text-slate-300">
                      Source: {featuredItem.source}
                      {featuredItem.author && featuredItem.author !== featuredItem.source
                        ? ` • ${featuredItem.author}`
                        : ''}
                    </span>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={featuredItem.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-emerald hover:bg-brand-emeraldDark text-white text-xs sm:text-sm font-semibold shadow transition"
                      >
                        <span>Read Official Article</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <Link
                        to="/contact-us"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/15 hover:bg-white hover:text-brand-navy text-white border border-white/30 text-xs sm:text-sm font-semibold transition"
                      >
                        <span>Discuss With Our Desk</span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* Grid of Daily Update Summaries */}
              {gridItems.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                  {gridItems.map((item) => (
                    <UpdateCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </>
          )}

          <p className="text-center text-xs text-slate-500 pt-2">
            Updates are aggregated automatically from public Indian regulatory and financial feeds (Taxscan, Business Standard, RBI, SEBI, and TaxGuru) for informational awareness. Consult JB Gupta &amp; Associates before taking statutory or filing decisions.
          </p>
        </div>
      </section>

      <TransformBusinessBanner />
    </div>
  );
}
