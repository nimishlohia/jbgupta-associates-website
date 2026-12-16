import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/insights';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="bg-white py-14 md:py-16 px-4 sm:px-6 md:px-10 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            Answers to Common Inquiries About Our Chartered Accountancy Services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-start">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden transition-colors hover:border-slate-300"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3 sm:gap-4 hover:bg-slate-50 transition touch-manipulation"
                >
                  <span className="font-display font-semibold text-sm sm:text-base text-brand-navy leading-snug">
                    {faq.question}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-brand-emerald/10 text-brand-emerald flex items-center justify-center shrink-0 transition-transform duration-200">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 sm:px-5 pb-4 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
