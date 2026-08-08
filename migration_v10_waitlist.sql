-- ============================================================
-- Promozine — waitlist signups (landing page)
-- Safe to re-run.
-- ============================================================

create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  role text not null check (role in ('client', 'merchant')),
  country_code text not null default 'TG',
  created_at timestamptz not null default now(),
  constraint waitlist_signups_email_key unique (email)
);

create index if not exists idx_waitlist_signups_created_at
  on public.waitlist_signups (created_at desc);

alter table public.waitlist_signups enable row level security;

-- Public landing page uses the anon key to insert only.
drop policy if exists "anon can insert waitlist signups" on public.waitlist_signups;
create policy "anon can insert waitlist signups"
  on public.waitlist_signups
  for insert
  to anon, authenticated
  with check (true);

-- No public reads — keep the list private (service role / dashboard only).
drop policy if exists "no public select waitlist" on public.waitlist_signups;

grant insert on table public.waitlist_signups to anon, authenticated;
grant select, update, delete on table public.waitlist_signups to service_role;
