create extension if not exists pgcrypto;

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text not null default '',
  image text not null default '',
  alt text not null default '',
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Other',
  service_id uuid not null references public.services(id) on delete cascade,
  image text not null default '',
  alt text not null default '',
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists gallery_service_id_idx on public.gallery(service_id);
create index if not exists services_featured_idx on public.services(featured);
create index if not exists gallery_featured_idx on public.gallery(featured);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at
before update on public.services
for each row execute function public.set_updated_at();

drop trigger if exists gallery_set_updated_at on public.gallery;
create trigger gallery_set_updated_at
before update on public.gallery
for each row execute function public.set_updated_at();

alter table public.services enable row level security;
alter table public.gallery enable row level security;

drop policy if exists "Public can read services" on public.services;
create policy "Public can read services"
on public.services for select
using (true);

drop policy if exists "Authenticated users can manage services" on public.services;
create policy "Authenticated users can manage services"
on public.services for all
to authenticated
using (true)
with check (true);

drop policy if exists "Public can read gallery" on public.gallery;
create policy "Public can read gallery"
on public.gallery for select
using (true);

drop policy if exists "Authenticated users can manage gallery" on public.gallery;
create policy "Authenticated users can manage gallery"
on public.gallery for all
to authenticated
using (true)
with check (true);
