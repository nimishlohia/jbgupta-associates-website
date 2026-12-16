import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ABOUT_STATS, FIRM } from '../data/brand';
import { CORE_VALUES, TEAM_MEMBERS } from '../data/teamAndCareers';
import { AmbientMotionBackdrop } from '../components/AmbientMotionBackdrop';
import { ElevateBusinessBanner, TransformBusinessBanner } from '../components/CtaBanners';
import { DynamicIcon } from '../components/IconMap';

export function AboutUsPage() {
  const [flippedValue, setFlippedValue] = useState(null);

  return (
    <div>
      {/* 1. Video Hero Banner with Play/Pause toggle (Updated to 2025) */}
      <AmbientMotionBackdrop showToggle className="py-24 px-6 md:px-14">
        <div className="max-w-4xl mx-auto text-center text-white space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
            {FIRM.icaiLabel}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Empowering Businesses with Integrity &amp; Clarity
          </h1>
          <p className="text-slate-200 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Partnering with founders, MSMEs, and growing enterprises since 2025 to deliver practical Income Tax, GST, Audit, Valuation, ROC, and Financial Consultancy solutions.
          </p>
        </div>
      </AmbientMotionBackdrop>

      {/* 2. Intro Split + Wide Photo + Founding Year (2025) */}
      <section className="bg-white py-16 px-6 md:px-14 lg:px-20">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-navy leading-tight">
              Trusted Partner in Growth,{' '}
              <span className="text-brand-goldDark">Compliance &amp; Financial Excellence</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed border-l-4 border-brand-emerald pl-5">
              At {FIRM.fullName}, we strive to deliver practical solutions with integrity, professionalism, and a client-centric approach—guiding businesses from registration and clean monthly bookkeeping through complex tax, audit, loan syndication, and valuation milestones.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200">
            <img
              src="/images/about-boardroom.svg"
              alt="JB Gupta & Associates advisory office"
              className="w-full max-h-[420px] object-cover"
            />
          </div>

          <div className="text-center space-y-2.5 max-w-2xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-brand-navy">
              Our Practice Since 2025
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Headquartered at Defence Enclave, East Delhi, built on personalised solutions, timely statutory delivery, and long-term trust.
            </p>
            <p className="font-serif italic text-brand-goldDark text-base sm:text-lg pt-1">
              &ldquo;{FIRM.mottoQuote}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* 3. Stats Counter Bar (Calibrated cleanly for 2025 Practice) */}
      <section className="bg-brand-plum text-white py-12 px-6 md:px-14">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {ABOUT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="space-y-1.5"
            >
              <div className="font-display text-4xl sm:text-5xl font-extrabold text-brand-gold tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-200 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. About Us Narrative */}
      <section className="bg-white py-16 px-6 md:px-14 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            <h2 className="font-display text-3xl font-bold text-brand-navy">About Us</h2>
            <p>
              Established in 2025 at Office No. 22, DDA Market, Defence Enclave, Delhi – 110092, {FIRM.fullName}, Chartered Accountants provides dedicated regulatory, assurance, and financial consultancy services under one accountable roof.
            </p>
            <p>
              Our multidisciplinary practice spans eleven specialized verticals—Audit &amp; Assurance, Accounting Advisory, Bookkeeping &amp; Financial Reporting, Direct Taxation, GST, ROC &amp; Company Compliance, EXIM (Import-Export), Valuation, Business Consultancy, Loans &amp; Finance, and UDIN Certifications &amp; Attestation.
            </p>
            <p>
              Every engagement receives direct partner oversight, ensuring transparent communication, timely compliance filings ahead of deadlines, and practical guidance tailored to your industry.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-emerald">
              Client-Centric CA Practice
            </span>
            <h3 className="font-display text-2xl font-bold text-brand-navy">
              Compliance Today, Stronger Tomorrow
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Whether incorporating a new venture, defending GST/Income Tax notices, preparing bankable CMA project reports, or obtaining UDIN financial certificates, our Defence Enclave desk ensures zero friction from start to sign-off.
            </p>
            <div className="pt-2 text-xs font-semibold text-brand-goldDark">
              Office No. 22, DDA Market, Defence Enclave, Delhi – 110092 &bull; {FIRM.phoneDisplay}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Core Values (3x2 Flip Cards matching Brochure Pillars) */}
      <section className="bg-slate-50 py-16 px-6 md:px-14 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-navy">
              Our <span className="text-brand-goldDark">Core Values</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Six foundational principles guiding every return, audit opinion, valuation report, and client conversation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {CORE_VALUES.map((val, idx) => {
              const isFlipped = flippedValue === idx;
              return (
                <div
                  key={val.title}
                  onClick={() => setFlippedValue(isFlipped ? null : idx)}
                  className={`flip-card-group perspective-1000 min-h-[260px] h-64 cursor-pointer ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                >
                  <div className="flip-card-inner relative w-full h-full transition-transform duration-500 transform-style-3d">
                    <div className="flip-face-front absolute inset-0 rounded-xl bg-slate-700 text-white p-7 flex flex-col items-center justify-center text-center shadow-lg border border-slate-500/40 space-y-4">
                      <div className="w-12 h-12 rounded-full bg-brand-emerald/25 border border-brand-gold/50 text-brand-gold flex items-center justify-center">
                        <DynamicIcon name={val.icon} className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-base font-bold uppercase tracking-wide leading-snug">
                        {val.title}
                      </h3>
                    </div>

                    <div className="flip-face-back absolute inset-0 rounded-xl bg-brand-navy text-white p-7 flex flex-col items-center justify-center text-center shadow-xl border border-brand-gold/50 space-y-3">
                      <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                        Firm Commitment
                      </span>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CTA Banner 1 */}
      <TransformBusinessBanner />

      {/* 7. Meet Our Team Grid (4 Leaders) */}
      <section className="bg-white py-16 px-6 md:px-14 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-emerald">
              OUR TEAM
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-navy">
              Meet Our Leadership &amp; Specialists
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Chartered Accountants, tax leaders, and EXIM specialists dedicated to practical excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-xl border border-gray-200 shadow-md hover:shadow-xl overflow-hidden flex flex-col justify-between transition"
              >
                <div>
                  <div className={`h-20 bg-gradient-to-r ${member.bannerColor}`} />
                  <div className="px-5 pb-4 -mt-10 text-center space-y-2">
                    <div
                      className={`w-20 h-20 mx-auto rounded-full ${member.avatarBg} text-white font-display font-bold text-xl flex items-center justify-center border-4 border-white shadow-md`}
                    >
                      {member.initials}
                    </div>
                    <h3 className="font-display text-lg font-bold text-brand-navy pt-1">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-brand-emerald leading-snug">
                      {member.role}
                    </p>
                    <p className="text-xs text-slate-500">{member.subtitle}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 text-center border-t border-slate-100 pt-3">
                  <Link
                    to={`/team/${member.id}`}
                    className="text-xs font-bold uppercase tracking-wider text-brand-emerald hover:text-brand-goldDark underline underline-offset-4 transition"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA Banner 2 */}
      <ElevateBusinessBanner />
    </div>
  );
}
