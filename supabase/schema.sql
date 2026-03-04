-- Enable extensions
create extension if not exists pgcrypto;

create table if not exists public.conferences (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('public','private')),
  group_level text null check (group_level in ('Aprendiz','Compañeros','Maestros')),
  conference_no int null,
  title_es_mx text not null,
  title_pt_br text null,
  title_en_us text null,
  title_fr_fr text null,
  speaker text not null,
  date date null,
  url text null,
  status text not null check (status in ('available','recovering','missing','scheduled')),
  created_at timestamptz not null default now(),
  search_tsv tsvector generated always as (
    setweight(to_tsvector('spanish', coalesce(title_es_mx,'')), 'A') ||
    setweight(to_tsvector('spanish', coalesce(speaker,'')), 'B') ||
    setweight(to_tsvector('simple', coalesce(conference_no::text,'')), 'C')
  ) stored
);

create index if not exists conferences_no_idx on public.conferences (conference_no);
create index if not exists conferences_type_idx on public.conferences (type);
create index if not exists conferences_group_idx on public.conferences (group_level);
create index if not exists conferences_status_idx on public.conferences (status);
create index if not exists conferences_search_tsv_idx on public.conferences using gin (search_tsv);

-- RLS (optional). Since you chose Mode 1, portal can be fully public.
-- You can still enable RLS later if desired.
