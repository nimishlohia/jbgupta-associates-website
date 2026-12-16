import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CHALLENGES, FIRM, HOME_SLIDES } from '../data/brand';
import { INSIGHTS } from '../data/insights';
import { CapabilitiesGrid } from '../components/CapabilitiesGrid';
import { TransformBusinessBanner } from '../components/CtaBanners';
import { DailyUpdatesSection } from '../components/DailyUpdatesSection';
import { HeroIllustration } from '../components/HeroIllustrations';

export function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [insightStart, setInsightStart] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HOME_SLIDES.length);
    }, 6500);
    return () => clearInterval(id);
  }, [slideIdx]);

  const currentSlide = HOME_SLIDES[slideIdx];
  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + HOME_SLIDES.length) % HOME_SLIDES.length);
  const nextSlide = () =>
    setSlideIdx((prev) => (prev + 1) % HOME_SLIDES.length);

  const visibleInsights = [0, 1, 2].map(
    (offset) => INSIGHTS[(insightStart + offset) % INSIGHTS.length]
  );

  return (
    <div>
      {/* 1. Hero Carousel (Fluid across Mobile, iPad & Desktop) */}
      <section className="relative overflow-hidden bg-gradient-to-b md:bg-gradient-to-r from-[#0B1F3A] via-[#0F4C5C] to-[#0F766E] text-white min-h-[460px] md:min-h-[520px] flex items-center">
        <div className="hero-geometry-overlay absolute inset-0 opacity-75 pointer-events-none" />

        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-1.5 sm:left-3 md:left-5 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full text-brand-sky hover:bg-white/10 transition touch-manipulation"
        >
          <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-1.5 sm:right-3 md:right-5 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full text-brand-sky hover:bg-white/10 transition touch-manipulation"
        >
          <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
        </button>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-11 sm:px-14 md:px-16 lg:px-20 py-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-center"
            >
              <div
                className={`text-center md:text-left space-y-5 ${
                  currentSlide.layout === 'text-right' ? 'md:order-2' : 'md:order-1'
                }`}
              >
                <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white">
                  {currentSlide.heading}
                </h1>
                <p className="text-slate-100/90 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
                  {currentSlide.subtext}
                </p>
                <div className="pt-2">
                  <Link
                    to={currentSlide.ctaPath}
                    className="inline-flex items-center justify-center px-6 sm:px-7 py-3 rounded-xl bg-white/15 border border-white text-white text-sm sm:text-base font-semibold hover:bg-white hover:text-brand-navy transition duration-200 shadow-lg touch-manipulation"
                  >
                    {currentSlide.ctaLabel}
                  </Link>
                </div>
              </div>

              <div
                className={`hidden md:flex justify-center ${
                  currentSlide.layout === 'text-right' ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <HeroIllustration type={currentSlide.illustration} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
          {HOME_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSlideIdx(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === slideIdx ? 'w-8 bg-brand-gold' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. WE UNDERSTAND YOUR CHALLENGES Strip (Responsive across Phone, iPad & Desktop) */}
      <section className="bg-brand-navy text-white border-t border-white/10 py-7 sm:py-8 px-5 sm:px-8 md:px-10 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-6 items-center">
          <div className="sm:col-span-2 lg:col-span-1 text-center sm:text-left">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider leading-snug text-brand-gold">
              WE UNDERSTAND
              <br className="hidden lg:inline" /> YOUR CHALLENGES
            </h2>
          </div>
          {CHALLENGES.map((item) => (
            <div
              key={item.num}
              className="flex items-start gap-3.5 border-t sm:border-t-0 lg:border-l border-white/15 pt-3.5 sm:pt-0 lg:pl-5"
            >
              <span className="font-display text-2xl sm:text-3xl font-bold text-brand-sky leading-none shrink-0">
                {item.num}
              </span>
              <p className="text-xs sm:text-sm text-slate-200 leading-snug">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Our Capabilities (6 Primary Sequence + Remaining Services directly after) */}
      <CapabilitiesGrid variant="home" />

      {/* 4. Ready to Transform Your Business? CTA Banner */}
      <TransformBusinessBanner />

      {/* 5. Our Insights Carousel (1 col mobile, 2 cols iPad, 3 cols desktop) */}
      <section className="bg-white py-14 md:py-16 px-5 sm:px-8 md:px-10 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10 text-center md:text-left">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy">
                Our Insights
              </h2>
              <p className="text-slate-600 text-sm md:text-base">
                Explore practical tax, audit, ROC, and business advisory insights curated by JB Gupta &amp; Associates.
              </p>
            </div>
            <Link
              to="/blogs"
              className="px-6 py-2.5 rounded-md bg-brand-emerald hover:bg-brand-emeraldDark text-white font-semibold shadow-md transition shrink-0"
            >
              View All
            </Link>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {visibleInsights.map((post, idx) => (
                <div
                  key={post.id}
                  className={`${
                    idx === 1 ? 'hidden md:flex' : idx === 2 ? 'hidden lg:flex' : 'flex'
                  } flex-col justify-between bg-white rounded-lg border border-gray-200 shadow-lg overflow-hidden`}
                >
                  <div>
                    <div className="h-44 bg-brand-navy overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                      />
                    </div>
                    <div className="p-6 space-y-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-brand-goldDark">
                        {post.category}
                      </span>
                      <h3 className="font-display text-lg font-bold text-brand-navy line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                        {post.shortExcerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 flex justify-end">
                    <Link
                      to={`/insight-overview/${post.id}`}
                      className="px-4 py-2 rounded-md bg-brand-emerald hover:bg-brand-emeraldDark text-white text-xs font-semibold transition"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                type="button"
                onClick={() =>
                  setInsightStart((prev) => (prev - 1 + INSIGHTS.length) % INSIGHTS.length)
                }
                aria-label="Previous insight"
                className="w-9 h-9 rounded-full border border-slate-300 text-brand-navy hover:bg-brand-navy hover:text-white flex items-center justify-center transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                {INSIGHTS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setInsightStart(idx)}
                    aria-label={`Insight slide ${idx + 1}`}
                    className={`w-7 h-7 rounded-full text-xs font-semibold transition ${
                      insightStart === idx
                        ? 'bg-brand-emerald text-white'
                        : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setInsightStart((prev) => (prev + 1) % INSIGHTS.length)}
                aria-label="Next insight"
                className="w-9 h-9 rounded-full border border-slate-300 text-brand-navy hover:bg-brand-navy hover:text-white flex items-center justify-center transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Daily Tax & Regulatory Updates Strip */}
      <DailyUpdatesSection />

      {/* 7. Careers Split CTA Band */}
      <section className="bg-slate-300/80 py-14 px-5 sm:px-8 md:px-10 lg:px-20">
        <div className="max-w-7xl mx-auto flex flex-col-reverse lg:grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-navy leading-tight">
              Are you seeking an exciting role that will challenge and inspire you?
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/careers"
                className="w-full sm:w-auto px-6 py-3 rounded-md bg-brand-emerald hover:bg-brand-emeraldDark text-white font-semibold shadow-md transition text-center"
              >
                Explore Careers
              </Link>
              <Link
                to="/culture"
                className="w-full sm:w-auto px-6 py-3 rounded-md bg-brand-navy hover:bg-brand-navyLight text-white font-semibold shadow-md transition text-center"
              >
                Life at {FIRM.shortName}
              </Link>
            </div>
          </div>

          <div className="w-full max-w-xl mx-auto">
            <img
              src="/images/office-collab.svg"
              alt="Team collaboration at JB Gupta & Associates"
              className="w-full rounded-xl shadow-xl border border-white/60"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
