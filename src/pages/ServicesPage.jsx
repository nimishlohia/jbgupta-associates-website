import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { OUR_APPROACH, WHY_CHOOSE_US } from '../data/brand';
import { AmbientMotionBackdrop } from '../components/AmbientMotionBackdrop';
import { CapabilitiesGrid } from '../components/CapabilitiesGrid';
import { TransformBusinessBanner } from '../components/CtaBanners';

export function ServicesPage() {
  return (
    <div>
      {/* 1. Video Hero Banner with Play/Pause toggle */}
      <AmbientMotionBackdrop showToggle className="py-20 md:py-24 px-6 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto text-center text-white space-y-5">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold">
            OUR CAPABILITIES
          </h2>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Trusted Advice, Stronger Finances, Brighter Future
          </h1>
          <p className="text-slate-200 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Our Chartered Accountancy practice provides Audit &amp; Assurance, Accounting Advisory, Taxation, GST, ROC Compliances, Bookkeeping, Valuation, EXIM, Loan Assistance, and Certification services with integrity and accuracy.
          </p>
          <div className="pt-3">
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-brand-emerald hover:bg-brand-gold text-white hover:text-brand-navy font-semibold shadow-lg transition duration-200"
            >
              <span>Get started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </AmbientMotionBackdrop>

      {/* 2. Our Capabilities Grid */}
      <CapabilitiesGrid variant="services" />

      {/* 3. Why Choose Us Split Section */}
      <section className="bg-slate-50 py-14 md:py-16 px-5 sm:px-8 md:px-10 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-navy underline decoration-brand-gold decoration-4 underline-offset-8 mb-10">
            Why Choose Us
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
            >
              <img
                src="/images/office-collab.svg"
                alt="Why choose JB Gupta & Associates"
                className="w-full rounded-xl shadow-lg border border-slate-200"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              className="space-y-6"
            >
              <h4 className="font-display text-lg sm:text-xl font-semibold text-brand-navy leading-snug">
                Trusted Chartered Accountants across assurance, taxation, valuation, ROC, and financial consultancy delivering practical clarity.
              </h4>
              <ul className="space-y-4">
                {WHY_CHOOSE_US.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <ShieldCheck className="w-6 h-6 text-brand-emerald shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm sm:text-base">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Our Approach Split Section */}
      <section className="bg-white py-14 md:py-16 px-5 sm:px-8 md:px-10 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-navy underline decoration-brand-emerald decoration-4 underline-offset-8 mb-10">
            Our Approach
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              className="space-y-6 order-2 lg:order-1"
            >
              <h4 className="font-display text-lg sm:text-xl font-semibold text-brand-navy leading-snug">
                Empowering growth-stage and enterprise clients through analytical rigour, proactive compliance planning, and partner-led accountability.
              </h4>
              <ul className="space-y-4">
                {OUR_APPROACH.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <ShieldCheck className="w-6 h-6 text-brand-emerald shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm sm:text-base">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              className="order-1 lg:order-2"
            >
              <img
                src="/images/about-boardroom.svg"
                alt="Our advisory approach"
                className="w-full rounded-xl shadow-lg border border-slate-200"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. CTA Banner */}
      <TransformBusinessBanner />
    </div>
  );
}
