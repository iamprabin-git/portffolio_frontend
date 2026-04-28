-- Run in Supabase SQL Editor once, or: npm run db:migrate (from repo root)
-- Tables are accessed only from Next.js server routes using DATABASE_URL (not exposed to the browser).

create table if not exists public.site_content (
  id text primary key,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid (),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);
