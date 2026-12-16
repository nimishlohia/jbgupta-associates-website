import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AmbientMotionBackdrop } from './AmbientMotionBackdrop';

export function TransformBusinessBanner() {
  return (
    <section className="bg-slate-100 py-14 px-5 sm:px-6 md:px-12 border-y border-slate-200/80">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.4 }}
        className="max-w-4xl mx-auto text-center space-y-5"
      >
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy">
          Ready to Transform Your Business?
        </h2>
        <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
          Partner with JB Gupta &amp; Associates for Income Tax, GST, Audit &amp; Assurance, ROC compliance, and financial strategies built on integrity.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 pt-2">
          <Link
            to="/contact-us"
            className="w-full max-w-[260px] h-12 bg-brand-emerald hover:bg-brand-emeraldDark text-white font-semibold rounded-md shadow-md flex items-center justify-center transition duration-200 active:scale-[0.98] touch-manipulation"
          >
            Contact Us
          </Link>
          <Link
            to="/services"
            className="w-full max-w-[260px] h-12 bg-brand-navy hover:bg-brand-navyLight text-white font-semibold rounded-md shadow-md flex items-center justify-center transition duration-200 active:scale-[0.98] touch-manipulation"
          >
            Our Capabilities
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

export function ElevateBusinessBanner() {
  return (
    <section className="bg-slate-100 py-14 px-5 sm:px-6 md:px-12 border-y border-slate-200/80">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.4 }}
        className="max-w-4xl mx-auto text-center space-y-5"
      >
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy">
          Ready to Elevate Your Business?
        </h2>
        <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
          Unlock compliant, tax-efficient growth with practical guidance in Income Tax, GST, Audit, Valuation, EXIM, and Loan Syndication.
        </p>
        <div className="pt-2 flex justify-center">
          <Link
            to="/contact-us"
            className="w-full max-w-[260px] h-12 bg-brand-emerald hover:bg-brand-emeraldDark text-white font-semibold rounded-md shadow-md flex items-center justify-center transition duration-200 active:scale-[0.98] touch-manipulation"
          >
            Schedule a Consultation
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

export function BiggerCareersBanner() {
  return (
    <AmbientMotionBackdrop showToggle={false} variant="careers" className="py-16 px-5 sm:px-6 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.4 }}
        className="max-w-3xl mx-auto text-center text-white space-y-5"
      >
        <h2 className="font-display text-3xl sm:text-4xl font-bold">
          Be Part of Something Bigger
        </h2>
        <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto">
          Grow your Chartered Accountancy career alongside supportive partners across Direct Tax, GST, Audit, ROC, and Valuation engagements.
        </p>
        <div className="pt-2 flex justify-center">
          <Link
            to="/contact-us"
            className="w-full max-w-[224px] h-12 bg-brand-emerald hover:bg-brand-gold text-white hover:text-brand-navy font-semibold rounded-md shadow-lg flex items-center justify-center transition duration-200 active:scale-[0.98] touch-manipulation"
          >
            Connect With Us
          </Link>
        </div>
      </motion.div>
    </AmbientMotionBackdrop>
  );
}
