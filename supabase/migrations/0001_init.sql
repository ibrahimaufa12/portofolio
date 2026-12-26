-- IBRAF portfolio admin schema (Supabase / Postgres)
-- Run this in the Supabase SQL editor or with `supabase db push`.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Shared content model for "My Work" and "Case Studies"
-- ---------------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer not null default 0,
  year text not null default '2026',
  visual text not null default 'business'
    check (visual in ('business', 'landing', 'commerce', 'corporate', 'portfolio', 'application')),
  live_url text,
  cover text not null default '/images/projects/business.jpg',
  desktop_image text,
  mobile_image text,
  technologies jsonb not null default '[]'::jsonb,

  title_en text not null,
  title_id text,
  category_en text not null,
  category_id text,
  summary_en text not null,
  summary_id text,
  description_en text not null default '',
  description_id text,
  duration_en text not null default '',
  duration_id text,
  project_type_en text not null default '',
  project_type_id text,
  industry_en text not null default '',
  industry_id text,
  role_en text not null default '',
  role_id text,
  overview_en text not null default '',
  overview_id text,
  problem_en text not null default '',
  problem_id text,
  goals_en jsonb not null default '[]'::jsonb,
  goals_id jsonb,
  strategy_en text not null default '',
  strategy_id text,
  design_direction_en text not null default '',
  design_direction_id text,
  development_en text not null default '',
  development_id text,
  solution_en text not null default '',
  solution_id text,
  deliverables_en jsonb not null default '[]'::jsonb,
  deliverables_id jsonb,
  results_en text,
  results_id text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Remove legacy sample/demo columns if this migration is re-run on an older table.
alter table public.projects drop column if exists is_sample;
alter table public.projects drop column if exists demo_brand;

create index if not exists projects_status_sort_idx on public.projects (status, sort_order, created_at);

-- ---------------------------------------------------------------------------
-- Blog posts
-- ---------------------------------------------------------------------------
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  cover text,
  tags jsonb not null default '[]'::jsonb,

  title_en text not null,
  title_id text,
  excerpt_en text not null default '',
  excerpt_id text,
  body_en text not null default '',
  body_id text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists blog_posts_status_published_idx on public.blog_posts (status, published_at desc);

-- ---------------------------------------------------------------------------
-- updated_at helper
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

drop trigger if exists set_blog_posts_updated_at on public.blog_posts;
create trigger set_blog_posts_updated_at
  before update on public.blog_posts
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Row level security: public reads only published rows.
-- The admin server actions use the service-role key, which bypasses RLS.
-- ---------------------------------------------------------------------------
alter table public.projects enable row level security;
alter table public.blog_posts enable row level security;

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects for select
  using (status = 'published');

drop policy if exists "Public can read published posts" on public.blog_posts;
create policy "Public can read published posts"
  on public.blog_posts for select
  using (status = 'published');

-- ---------------------------------------------------------------------------
-- Storage bucket for project covers, screenshots and blog covers
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can read portfolio media" on storage.objects;
create policy "Public can read portfolio media"
  on storage.objects for select
  using (bucket_id = 'portfolio-media');

-- ---------------------------------------------------------------------------
-- Table and function privileges
-- RLS policies alone are not enough: the API roles also need SQL grants.
-- ---------------------------------------------------------------------------
grant usage on schema public to anon, authenticated, service_role;
grant select on table public.projects, public.blog_posts to anon, authenticated;
grant select, insert, update, delete on table public.projects, public.blog_posts to service_role;
grant execute on function public.set_updated_at() to authenticated, service_role;
