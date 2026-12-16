export function LegalPage({ data }) {
  return (
    <div>
      {/* Slate-Gray Header Banner */}
      <section className="bg-slate-600 text-white py-16 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold">{data.title}</h1>
          <p className="text-slate-200 text-sm sm:text-base">{data.effectiveDate}</p>
        </div>
      </section>

      {/* Centered Legal Prose */}
      <section className="bg-white py-14 px-6 md:px-10">
        <div className="max-w-4xl mx-auto space-y-8 text-slate-700 leading-relaxed">
          {data.sections.map((sec) => (
            <div key={sec.heading} className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-brand-navy">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-sm sm:text-base text-slate-600">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-slate-600">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
