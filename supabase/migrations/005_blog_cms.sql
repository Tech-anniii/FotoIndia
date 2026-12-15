
-- =========================================
-- FOTOINDIA BLOG CMS
-- =========================================

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),

  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content jsonb not null default '{"type":"doc","content":[]}'::jsonb,

  cover_image text not null default '',
  cover_image_path text not null default '',
  cover_alt text not null default '',

  category text not null default 'Photography',
  tags text[] not null default '{}',

  author text not null default 'FotoIndia',

  status text not null default 'draft'
    check (status in ('draft', 'published')),

  is_featured boolean not null default false,

  published_at timestamptz,

  seo_title text not null default '',
  seo_description text not null default '',

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint blog_posts_slug_format
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),

  constraint blog_posts_title_length
    check (char_length(trim(title)) between 2 and 200)
);

-- =========================================
-- INDEXES
-- =========================================

create index if not exists blog_posts_status_published_idx
on public.blog_posts (status, published_at desc);

create index if not exists blog_posts_featured_idx
on public.blog_posts (is_featured)
where status = 'published';

create index if not exists blog_posts_category_idx
on public.blog_posts (category);

-- =========================================
-- UPDATED AT TRIGGER
-- =========================================

create or replace function public.set_blog_posts_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists blog_posts_updated_at
on public.blog_posts;

create trigger blog_posts_updated_at
before update on public.blog_posts
for each row
execute function public.set_blog_posts_updated_at();

-- =========================================
-- ROW LEVEL SECURITY
-- =========================================

alter table public.blog_posts enable row level security;

-- Public visitors can read published articles.
create policy "Public can read published blog posts"
on public.blog_posts
for select
to anon, authenticated
using (
  status = 'published'
  and published_at is not null
  and published_at <= now()
);

-- Admins can read all articles, including drafts.
create policy "Admins can read all blog posts"
on public.blog_posts
for select
to authenticated
using (
  (auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true'
);

-- Only admins can create articles.
create policy "Admins can create blog posts"
on public.blog_posts
for insert
to authenticated
with check (
  (auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true'
);

-- Only admins can update articles.
create policy "Admins can update blog posts"
on public.blog_posts
for update
to authenticated
using (
  (auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true'
)
with check (
  (auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true'
);

-- Only admins can delete articles.
create policy "Admins can delete blog posts"
on public.blog_posts
for delete
to authenticated
using (
  (auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true'
);
