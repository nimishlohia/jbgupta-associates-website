import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, TrendingUp } from 'lucide-react';
import { INSIGHTS } from '../data/insights';
import { ElevateBusinessBanner } from '../components/CtaBanners';
import { FaqSection } from '../components/FaqSection';

export function BlogsPage() {
  const trending = INSIGHTS.find((p) => p.trending) || INSIGHTS[0];

  return (
    <div>
      {/* 1. Featured Hero Banner (Soft Cyan-to-White Gradient) */}
      <section className="bg-gradient-to-b from-cyan-50/80 via-sky-50/40 to-white py-16 px-6 md:px-14 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-navy">
              Read our latest Insights
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Stay ahead in statutory audit, Indian &amp; international taxation, and M&amp;A advisory with practical perspectives from our Chartered Accountants.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            {/* Left Trending Card */}
            <Link
              to={`/insight-overview/${trending.id}`}
              className="group block bg-white rounded-xl border border-gray-200 shadow-lg hover:shadow-xl p-7 sm:p-8 space-y-4 transition duration-300"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-3 py-1 rounded-full">
                <TrendingUp className="w-3.5 h-3.5" />
                Trending Post
              </span>
              <h3 className="font-display text-2xl font-bold text-brand-navy group-hover:text-brand-emerald transition">
                {trending.title}
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {trending.shortExcerpt}
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-brand-goldDark" />
                  {trending.date}
                </span>
                <span className="font-bold text-brand-emerald group-hover:underline">
                  Read Article &rarr;
                </span>
              </div>
            </Link>

            {/* Right Visual */}
            <div className="flex justify-center">
              <img
                src="/images/insight-ai.svg"
                alt="AI in Accounting and Audit"
                className="w-full max-w-lg rounded-2xl shadow-lg border border-slate-200"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. All Posts 3-Column Grid */}
      <section className="bg-white py-14 px-6 md:px-14 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-center text-brand-navy mb-12">
            All Posts
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {INSIGHTS.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Link
                  to={`/insight-overview/${post.id}`}
                  className="group flex flex-col justify-between h-full bg-white rounded-lg border border-gray-200 shadow-lg hover:shadow-xl overflow-hidden transition duration-300"
                >
                  <div>
                    <div className="h-44 overflow-hidden bg-brand-navy">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    </div>
                    <div className="p-6 space-y-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-brand-goldDark">
                        {post.category}
                      </span>
                      <h3 className="font-display text-lg font-bold text-brand-navy group-hover:text-brand-emerald transition">
                        {post.title}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                        {post.shortExcerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span>{post.date}</span>
                    <span className="font-bold text-brand-emerald">Read More</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Frequently Asked Questions */}
      <FaqSection />

      {/* 4. Ready to Elevate Your Business? */}
      <ElevateBusinessBanner />
    </div>
  );
}
