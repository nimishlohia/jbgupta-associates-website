import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FIRM } from '../data/brand';
import { CULTURE_MOMENTS } from '../data/teamAndCareers';
import { AmbientMotionBackdrop } from '../components/AmbientMotionBackdrop';
import { BiggerCareersBanner } from '../components/CtaBanners';
import { DynamicIcon } from '../components/IconMap';
import { TypewriterHeading } from '../components/TypewriterHeading';

export function CulturePage() {
  return (
    <div>
      {/* 1. Video Hero with Typewriter H1 + JOIN US button */}
      <AmbientMotionBackdrop showToggle={false} variant="careers" className="py-20 md:py-24 px-6 md:px-14">
        <div className="max-w-4xl mx-auto text-center text-white space-y-6">
          <TypewriterHeading
            text="Great People. Great Culture. Greater Success"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold min-h-[3.5rem]"
          />
          <p className="text-slate-200 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            At {FIRM.fullName}, technical excellence thrives alongside mutual respect, celebratory milestones, and supportive mentorship that stays with you throughout your career.
          </p>
          <div className="pt-2">
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center w-48 h-12 rounded-md bg-brand-emerald hover:bg-brand-gold text-white hover:text-brand-navy font-bold tracking-wider shadow-lg transition"
            >
              CONNECT WITH US
            </Link>
          </div>
        </div>
      </AmbientMotionBackdrop>

      {/* 2. Beyond Work: Creating Unforgettable Moments */}
      <section className="bg-white py-14 md:py-16 px-5 sm:px-8 md:px-10 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy">
              Beyond Work: Creating Unforgettable Moments
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Shared meals, Friday knowledge discussions, and milestone celebrations turning colleagues into lifelong allies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CULTURE_MOMENTS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="rounded-xl border border-gray-200 bg-white p-6 shadow-md hover:shadow-lg transition space-y-3"
              >
                <div className="w-11 h-11 rounded-lg bg-brand-emerald/10 text-brand-emerald flex items-center justify-center">
                  <DynamicIcon name={item.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-display text-base font-bold text-brand-navy">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WE ARE A FAMILY Banner (Demo videos & Life-at photos + Show More cleanly removed) */}
      <section className="relative py-20 px-6 md:px-14 overflow-hidden bg-brand-navy text-white text-center">
        <img
          src="/images/culture-team.svg"
          alt="Firm family culture"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-wide text-brand-gold">
            WE ARE A FAMILY
          </h2>
          <p className="text-slate-100 text-sm sm:text-base md:text-lg leading-relaxed">
            From supporting CA candidates through final exams to standing together during peak statutory deadlines, camaraderie defines who we are.
          </p>
        </div>
      </section>

      {/* 4. Be Part of Something Bigger */}
      <BiggerCareersBanner />
    </div>
  );
}
