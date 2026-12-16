-- =============================================================================
-- JB Gupta & Associates | Chartered Accountants
-- Production PostgreSQL / Supabase Database Schema
-- =============================================================================

-- 1. Contact & Consultation Inquiries (used by Footer quick form & /contact-us)
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  company_name text not null,
  role_title text,
  message text,
  source_page text not null default 'contact_page',
  status text not null default 'new' check (status in ('new', 'assigned', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_inquiries_status_created
  on public.contact_inquiries (status, created_at desc);

-- 2. Open Job Postings (used by /positions — replaces broken private-IP endpoint)
create table if not exists public.job_postings (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  department text not null,
  location text not null,
  experience text not null,
  employment_type text not null default 'Full-Time',
  summary text not null,
  requirements jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_job_postings_active_dept
  on public.job_postings (is_active, department);

-- 3. Candidate Job Applications (submitted from /positions Apply drawer)
create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.job_postings (id) on delete set null,
  job_title text not null,
  applicant_name text not null,
  email text not null,
  phone text not null,
  qualification text not null,
  experience_years text,
  portfolio_or_linkedin text,
  cover_note text,
  status text not null default 'received' check (status in ('received', 'shortlisted', 'interviewing', 'offered', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists idx_job_applications_job_id
  on public.job_applications (job_id, created_at desc);

-- 4. Expert Insights / CA Articles CMS (powers /blogs and /insight-overview/:id)
create table if not exists public.insight_posts (
  id bigint generated always as identity primary key,
  slug text not null unique,
  title text not null,
  category text not null,
  short_excerpt text not null,
  intro text not null,
  sections jsonb not null default '[]'::jsonb,
  takeaways jsonb not null default '[]'::jsonb,
  cover_image_url text,
  is_trending boolean not null default false,
  published_at date not null default current_date,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_insight_posts_published
  on public.insight_posts (is_published, published_at desc);

-- =============================================================================
-- Row-Level Security (RLS)
-- =============================================================================
alter table public.contact_inquiries enable row level security;
alter table public.job_postings enable row level security;
alter table public.job_applications enable row level security;
alter table public.insight_posts enable row level security;

-- Public visitors can submit leads/applications, but CANNOT read other clients' PII
drop policy if exists "Anyone can submit contact inquiry" on public.contact_inquiries;
create policy "Anyone can submit contact inquiry"
  on public.contact_inquiries for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Staff can view and manage inquiries" on public.contact_inquiries;
create policy "Staff can view and manage inquiries"
  on public.contact_inquiries for select
  to authenticated
  using ((select auth.role()) = 'authenticated');

drop policy if exists "Public can read active jobs" on public.job_postings;
create policy "Public can read active jobs"
  on public.job_postings for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Anyone can submit job application" on public.job_applications;
create policy "Anyone can submit job application"
  on public.job_applications for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Staff can review applications" on public.job_applications;
create policy "Staff can review applications"
  on public.job_applications for select
  to authenticated
  using ((select auth.role()) = 'authenticated');

drop policy if exists "Public can read published insights" on public.insight_posts;
create policy "Public can read published insights"
  on public.insight_posts for select
  to anon, authenticated
  using (is_published = true);
