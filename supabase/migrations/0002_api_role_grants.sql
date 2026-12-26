-- Fixes Supabase API role grants for projects/blog_posts and the updated_at
-- trigger function. Safe to run on an existing project after 0001_init.sql.

grant usage on schema public to anon, authenticated, service_role;
grant select on table public.projects, public.blog_posts to anon, authenticated;
grant select, insert, update, delete on table public.projects, public.blog_posts to service_role;
grant execute on function public.set_updated_at() to authenticated, service_role;

-- Ensure public/anon can only read published rows through RLS.
alter table public.projects enable row level security;
alter table public.blog_posts enable row level security;
