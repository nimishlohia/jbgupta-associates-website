import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BarChart3, CheckCircle2 } from 'lucide-react';
import { INSIGHTS } from '../data/insights';
import { ElevateBusinessBanner } from '../components/CtaBanners';

export function InsightDetailPage() {
  const { id } = useParams();
  const numericId = Number(id);
  const article = INSIGHTS.find((p) => p.id === numericId) || INSIGHTS[0];

  return (
    <div>
      <section className="bg-slate-50 py-14 px-5 md:px-10">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-emerald hover:text-brand-navy mb-5 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Expert Insights</span>
          </Link>

          <article className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            {/* Top Header Block */}
            <div className="bg-slate-700 text-white py-12 px-6 sm:px-10 text-center space-y-3">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-brand-gold">
                {article.category} &bull; {article.date} &bull; {article.readTime}
              </span>
              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-snug">
                {article.title}
              </h1>
              <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto">
                {article.shortExcerpt}
              </p>
            </div>

            {/* Article Body */}
            <div className="p-6 sm:p-10 space-y-6 text-slate-700 leading-relaxed">
              <p className="text-base sm:text-lg text-slate-700 font-medium">
                {article.intro}
              </p>

              <div className="rounded-xl overflow-hidden border border-slate-200">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full max-h-80 object-cover"
                />
              </div>

              {article.sections.map((sec) => (
                <div key={sec.heading} className="space-y-2 pt-2">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-brand-navy">
                    {sec.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600">{sec.body}</p>
                </div>
              ))}

              {/* Key Takeaways with Green Check & Blue Chart icons */}
              <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 space-y-3 mt-6">
                <h3 className="font-display text-lg font-bold text-brand-navy">
                  Key Partner Takeaways
                </h3>
                <ul className="space-y-3">
                  {article.takeaways.map((item) => (
                    <li key={item.text} className="flex items-start gap-3 text-sm sm:text-base">
                      {item.type === 'chart' ? (
                        <BarChart3 className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      )}
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </section>

      <ElevateBusinessBanner />
    </div>
  );
}
