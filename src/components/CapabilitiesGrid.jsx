import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { CAPABILITIES } from '../data/services';
import { DynamicIcon } from './IconMap';

const CATEGORY_GROUPS = [
  'All Services',
  'Tax & Audit',
  'Corporate & Valuation',
  'Advisory & Finance',
];

export function CapabilitiesGrid({ variant = 'home' }) {
  const [selectedGroup, setSelectedGroup] = useState('All Services');

  const filtered =
    selectedGroup === 'All Services'
      ? CAPABILITIES
      : CAPABILITIES.filter((c) => c.categoryGroup === selectedGroup);

  return (
    <section className="bg-white py-14 md:py-16 px-5 sm:px-8 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-brand-emerald">
            OUR CAPABILITIES
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy">
            Comprehensive Chartered Accountancy Services
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            Explore how JB Gupta &amp; Associates strengthens financial governance, statutory compliance, taxation, and corporate growth.
          </p>
        </div>

        {/* Clean Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10">
          {CATEGORY_GROUPS.map((group) => {
            const active = selectedGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setSelectedGroup(group)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition duration-200 touch-manipulation ${
                  active
                    ? 'bg-brand-navy text-white border-brand-navy shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-brand-emerald hover:text-brand-emerald'
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filtered.map((cap, idx) => {
            const targetUrl = `/services/${encodeURIComponent(cap.slug)}`;
            const desc = variant === 'services' ? cap.servicesDesc : cap.homeDesc;

            return (
              <motion.div
                key={cap.slug}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.02, 0.16) }}
              >
                <Link
                  to={targetUrl}
                  className="group block h-full bg-white rounded-lg border border-gray-200 hover:border-brand-emerald/50 shadow-md hover:shadow-xl transition duration-300 overflow-hidden flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden bg-brand-navy">
                    <img
                      src={cap.image}
                      alt={cap.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>

                  <div className="relative px-5 sm:px-6 pt-10 pb-6 flex-1 flex flex-col justify-between text-center">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center text-brand-emerald group-hover:bg-brand-emerald group-hover:text-white transition duration-300">
                      <DynamicIcon name={cap.icon} className="w-7 h-7" />
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-brand-navy group-hover:text-brand-emerald transition">
                        {cap.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {desc}
                      </p>

                      {cap.highlights && (
                        <ul className="pt-2 space-y-1.5 text-left border-t border-slate-100">
                          {cap.highlights.map((hl) => (
                            <li
                              key={hl}
                              className="flex items-center gap-2 text-xs text-slate-600"
                            >
                              <Check className="w-3.5 h-3.5 text-brand-goldDark shrink-0" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <span className="mt-5 inline-block text-xs font-bold uppercase tracking-wider text-brand-emerald underline underline-offset-4 group-hover:text-brand-goldDark">
                      READ MORE
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
