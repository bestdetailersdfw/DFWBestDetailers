-- DFW Best Details — quote_requests table (Supabase).
-- Run this once in the Supabase SQL editor, then set these Vercel
-- environment variables: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY,
-- RESEND_API_KEY (and RESEND_FROM once the sender domain is verified).
-- The website's serverless function writes with the service_role key, so
-- row level security stays on with no public policies: nobody can read or
-- write this table from the browser.

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text,
  service text not null,
  request_type text not null default 'quote',
  vehicle text,
  address text,
  preferred_date text,
  preferred_time text,
  message text,
  status text not null default 'new'
);

alter table public.quote_requests enable row level security;
