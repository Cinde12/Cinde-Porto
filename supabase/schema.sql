create extension if not exists pgcrypto;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category text not null default 'Other',
  tech text[] not null default '{}',
  image_url text,
  demo_url text,
  repo_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null default '',
  issued_at text not null default '',
  image_url text,
  credential_url text,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;
alter table public.certificates enable row level security;

drop policy if exists "Public can read projects" on public.projects;
create policy "Public can read projects" on public.projects for select using (true);
drop policy if exists "Authenticated users can manage projects" on public.projects;
create policy "Authenticated users can manage projects" on public.projects for all to authenticated using (true) with check (true);

drop policy if exists "Public can read certificates" on public.certificates;
create policy "Public can read certificates" on public.certificates for select using (true);
drop policy if exists "Authenticated users can manage certificates" on public.certificates;
create policy "Authenticated users can manage certificates" on public.certificates for all to authenticated using (true) with check (true);

insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do nothing;

drop policy if exists "Public can view portfolio assets" on storage.objects;
create policy "Public can view portfolio assets" on storage.objects for select using (bucket_id = 'portfolio-assets');
drop policy if exists "Authenticated users can upload portfolio assets" on storage.objects;
create policy "Authenticated users can upload portfolio assets" on storage.objects for insert to authenticated with check (bucket_id = 'portfolio-assets');
drop policy if exists "Authenticated users can update portfolio assets" on storage.objects;
create policy "Authenticated users can update portfolio assets" on storage.objects for update to authenticated using (bucket_id = 'portfolio-assets') with check (bucket_id = 'portfolio-assets');
drop policy if exists "Authenticated users can delete portfolio assets" on storage.objects;
create policy "Authenticated users can delete portfolio assets" on storage.objects for delete to authenticated using (bucket_id = 'portfolio-assets');
