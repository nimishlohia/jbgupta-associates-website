import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Minus, Plus } from 'lucide-react';
import { CAPABILITIES, findCapabilityBySlug } from '../data/services';
import { AmbientMotionBackdrop } from '../components/AmbientMotionBackdrop';
import { TransformBusinessBanner } from '../components/CtaBanners';

export function ServiceDetailPage() {
  const { serviceName } = useParams();
  const service = findCapabilityBySlug(serviceName);
  const [openIndices, setOpenIndices] = useState([]);

  useEffect(() => {
    setOpenIndices([]);
  }, [service.slug]);

  const toggleIndex = (idx) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  return (
    <div>
      {/* Hero Banner */}
      <AmbientMotionBackdrop showToggle={false} className="py-20 px-6 md:px-14">
        <div className="max-w-4xl mx-auto text-center text-white space-y-4">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            {service.heroTitle}
          </h1>
          <p className="text-slate-200 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
            {service.heroSubtitle}
          </p>
        </div>
      </AmbientMotionBackdrop>

      {/* Expandable Service Accordion List */}
      <section className="bg-slate-50 py-12 sm:py-14 px-4 sm:px-6 md:px-10 lg:px-20">
        <div className="max-w-4xl mx-auto space-y-4">
          {service.accordions.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-colors hover:border-slate-300"
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition touch-manipulation"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-brand-navy leading-snug">
                    {item.title}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-brand-emerald/10 text-brand-emerald flex items-center justify-center shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-slate-100 space-y-4">
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {item.intro}
                      </p>
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-brand-goldDark mb-2.5">
                          {item.highlightsTitle}
                        </h3>
                        <ul className="space-y-2.5">
                          {item.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-700">
                              <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Quick switcher across all 6 capabilities */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-2.5">
            {CAPABILITIES.map((cap) => {
              const active = cap.slug === service.slug;
              return (
                <Link
                  key={cap.slug}
                  to={`/services/${encodeURIComponent(cap.slug)}`}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                    active
                      ? 'bg-brand-navy text-white border-brand-navy'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-brand-emerald hover:text-brand-emerald'
                  }`}
                >
                  {cap.title}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <TransformBusinessBanner />
    </div>
  );
}
