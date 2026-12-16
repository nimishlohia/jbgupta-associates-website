-- Optional seed data for public.job_postings in Supabase / PostgreSQL
insert into public.job_postings (slug, title, department, location, experience, employment_type, summary, requirements)
values
  (
    'pos-tax-gst-exec',
    'Executive / Semi-Qualified CA – Income Tax & GST',
    'Taxation & GST',
    'Defence Enclave, East Delhi',
    '1–4 Years Experience',
    'Full-Time',
    'Handle monthly GSTR-1/3B/2B reconciliations, quarterly TDS returns (24Q/26Q), individual & corporate ITR preparation, and GST/Tax notice workpapers.',
    '["CA Inter / B.Com / M.Com with hands-on GST & Income Tax portal experience", "Strong command of TallyPrime, Excel VLOOKUP/Pivot & GSTR-2B reconciliation", "Attention to detail and timely deadline ownership"]'::jsonb
  ),
  (
    'pos-audit-aca',
    'Qualified Chartered Accountant (ACA) – Audit & Direct Tax',
    'Audit & Assurance',
    'Defence Enclave, East Delhi',
    '0–3 Years Post-Qualification',
    'Full-Time',
    'Lead Statutory Audits, Tax Audits (Form 3CD), Internal Audits, and draft responses to Income Tax & GST scrutiny proceedings alongside the Managing Partner.',
    '["Qualified Chartered Accountant (ACA) registered with ICAI", "Strong grasp of Schedule III, CARO 2020, Income Tax Act, and GST laws", "Clear client communication and report-drafting fluency"]'::jsonb
  ),
  (
    'pos-articleship',
    'CA Article Assistant (Tax, GST, Audit & ROC Rotation)',
    'Articleship',
    'Office No. 22, Defence Enclave, Delhi',
    'CA Intermediate Both Groups Cleared',
    'ICAI Articleship',
    'Comprehensive 3-year ICAI articleship providing multi-domain practical exposure across Income Tax, GST, Statutory & Stock Audits, ROC filings, EXIM, and Valuations.',
    '["CA Intermediate Both Groups cleared with strong academic consistency", "Eagerness to learn practical accounting, portals, and client advisory", "Structured study-leave support provided for CA Final preparation"]'::jsonb
  )
on conflict (slug) do nothing;
