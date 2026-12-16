import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, PartyPopper } from 'lucide-react';
import { FIRM } from '../data/brand';
import {
  FUNCTIONAL_TRAINING,
  HIRING_JOURNEY,
  MULTIDIMENSIONAL_CARDS,
  TECHNICAL_TRAINING,
  WHY_WORK_WITH_US,
} from '../data/teamAndCareers';
import { AmbientMotionBackdrop } from '../components/AmbientMotionBackdrop';
import { BiggerCareersBanner } from '../components/CtaBanners';
import { DynamicIcon } from '../components/IconMap';
import { TypewriterHeading } from '../components/TypewriterHeading';

export function CareersPage() {
  const [flippedCard, setFlippedCard] = useState(null);

  return (
    <div>
      {/* 1. Hero with Typewriter Heading & 2 Buttons */}
      <AmbientMotionBackdrop showToggle={false} variant="careers" className="py-20 md:py-24 px-6 md:px-14">
        <div className="max-w-4xl mx-auto text-center text-white space-y-6">
          <TypewriterHeading
            text="Your Career. Your Growth. Our Mission"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold min-h-[3.5rem]"
          />
          <p className="text-slate-200 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Established in 2025 in East Delhi, {FIRM.fullName} offers CA Articles, Semi-Qualified executives, and Qualified CAs hands-on exposure across Audit, Direct &amp; Indirect Tax, ROC, Valuation, and Project Finance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/culture"
              className="w-48 h-12 rounded-md bg-brand-emerald hover:bg-brand-gold text-white hover:text-brand-navy font-semibold shadow-lg flex items-center justify-center transition"
            >
              Our Culture
            </Link>
            <Link
              to="/contact-us"
              className="w-48 h-12 rounded-md bg-white/15 hover:bg-white text-white hover:text-brand-navy border border-white/50 font-semibold shadow-lg flex items-center justify-center transition"
            >
              Connect With Us
            </Link>
          </div>
        </div>
      </AmbientMotionBackdrop>

      {/* 2. Why Work With Us (Glitch-Free 3D Flip Cards across Mobile, iPad & Desktop) */}
      <section className="bg-white py-14 md:py-16 px-5 sm:px-8 md:px-10 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy">
              Why Work With Us
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Hover or tap each card to explore how we invest in Chartered Accountants, Articles, and Finance Leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {WHY_WORK_WITH_US.map((card, idx) => {
              const isFlipped = flippedCard === idx;
              return (
                <div
                  key={card.title}
                  onClick={() => setFlippedCard(isFlipped ? null : idx)}
                  className={`flip-card-group perspective-1000 min-h-[300px] sm:h-80 cursor-pointer ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                >
                  <div className="flip-card-inner relative w-full h-full transition-transform duration-500 transform-style-3d">
                    {/* Front */}
                    <div className="flip-face-front absolute inset-0 rounded-xl overflow-hidden shadow-lg border border-slate-200 bg-brand-navy flex flex-col items-center justify-center p-6 text-center">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-35"
                      />
                      <div className="relative z-10 space-y-3 text-white">
                        <div className="w-14 h-14 mx-auto rounded-full bg-brand-emerald text-white flex items-center justify-center shadow-lg">
                          <DynamicIcon name={card.icon} className="w-7 h-7" />
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold">{card.title}</h3>
                        <p className="text-xs uppercase tracking-widest text-brand-gold">
                          Hover or Tap to Explore
                        </p>
                      </div>
                    </div>

                    {/* Back (Clean isolated face, zero front bleed) */}
                    <div className="flip-face-back absolute inset-0 rounded-xl bg-brand-navyDark text-white p-6 sm:p-7 flex flex-col justify-center border border-brand-gold/40 shadow-xl overflow-y-auto">
                      <h3 className="font-display text-base sm:text-lg font-bold text-brand-gold mb-3 sm:mb-4">
                        {card.title}
                      </h3>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                        {card.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <Check className="w-4 h-4 text-brand-emeraldLight shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Comprehensive Functional & Technical Training */}
      <section className="bg-slate-50 py-14 md:py-16 px-5 sm:px-8 md:px-10 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2.5">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy">
              Comprehensive Functional &amp; Technical Training
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Continuous workshops bridging statutory accountancy standards with modern ERP &amp; compliance portals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-brand-emerald">
                Functional Training
              </h3>
              {FUNCTIONAL_TRAINING.map((item) => (
                <div
                  key={item.num}
                  className="bg-white rounded-xl p-5 sm:p-6 border border-gray-200 shadow-md flex gap-4"
                >
                  <span className="font-display text-2xl font-extrabold text-brand-gold shrink-0">
                    {item.num}
                  </span>
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-brand-navy">{item.title}</h4>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-brand-emerald">
                Technical Training
              </h3>
              {TECHNICAL_TRAINING.map((item) => (
                <div
                  key={item.num}
                  className="bg-white rounded-xl p-5 sm:p-6 border border-gray-200 shadow-md flex gap-4"
                >
                  <span className="font-display text-2xl font-extrabold text-brand-gold shrink-0">
                    {item.num}
                  </span>
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-brand-navy">{item.title}</h4>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Multi-Dimensional Experience */}
      <section className="bg-white py-14 md:py-16 px-5 sm:px-8 md:px-10 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2.5">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy">
              Multi-Dimensional Experience – Expand Your Horizons
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Build versatile advisory depth across assurance, Direct &amp; Indirect Tax, ROC, Valuation, EXIM, and Loan Syndication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MULTIDIMENSIONAL_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-gray-200 p-6 sm:p-7 bg-white shadow-sm hover:shadow-md transition space-y-3"
              >
                <div className="w-11 h-11 rounded-lg bg-brand-emerald/10 text-brand-emerald flex items-center justify-center">
                  <DynamicIcon name={card.icon} className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-brand-navy">{card.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Join Our Team: The Hiring Journey (Responsive iPad 3 cols -> 5 cols desktop) */}
      <section className="bg-slate-100 py-14 md:py-16 px-5 sm:px-8 md:px-10 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy">
              Join Our Team: The Hiring Journey
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              A transparent, merit-focused five-step interview experience designed to recognize capability and mutual fit.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {HIRING_JOURNEY.map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm space-y-2.5"
              >
                <span className="inline-block font-display text-2xl font-extrabold text-brand-emerald">
                  {step.num}
                </span>
                <h3 className="font-display text-base font-bold text-brand-navy">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            className="mt-8 bg-brand-navy text-white rounded-xl p-6 text-center max-w-2xl mx-auto shadow-lg flex flex-col items-center space-y-2"
          >
            <div className="w-12 h-12 rounded-full bg-brand-gold text-brand-navy flex items-center justify-center">
              <PartyPopper className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl font-bold">Welcome Aboard!</h3>
            <p className="text-sm text-slate-300">
              Structured Week-1 induction, partner mentorship, and immediate live engagement exposure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 6. Be Part of Something Bigger (Demo Life-at gallery + Show More removed as requested) */}
      <BiggerCareersBanner />
    </div>
  );
}
