-- Rulează acest script în Supabase → SQL Editor → New query → Run

create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 80),
  phone       text not null check (char_length(phone) between 8 and 16),
  comment     text not null check (char_length(comment) between 10 and 2000),
  interest    text check (interest in ('analysis', 'launch', 'support', 'unsure')),
  status      text not null default 'new' check (status in ('new', 'in_progress', 'closed'))
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);

-- RLS pornit și FĂRĂ politici: nimeni cu cheia publică (anon) nu poate citi
-- sau scrie. Site-ul lucrează doar de pe server, cu service_role key.
alter table public.leads enable row level security;

-- Proiectele Supabase noi nu dau drepturi automat pe tabelele noi.
-- Serverul site-ului (service_role) are nevoie să citească, să adauge și să schimbe statusul.
grant select, insert, update on public.leads to service_role;
