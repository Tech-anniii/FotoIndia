
create table if not exists public.about_page_media (
  setting_key text primary key,
  image_url text not null default '',
  alt_text text not null default '',
  updated_at timestamptz not null default now(),

  constraint about_page_media_valid_key check (
    setting_key in (
      'intro',
      'hero_1',
      'hero_2',
      'hero_3',
      'hero_4',
      'hero_5'
    )
  )
);

alter table public.about_page_media
enable row level security;

grant select on public.about_page_media to anon, authenticated;
grant insert, update, delete on public.about_page_media to authenticated;

drop policy if exists "Public can read about page media"
on public.about_page_media;

create policy "Public can read about page media"
on public.about_page_media
for select
to anon, authenticated
using (true);

drop policy if exists "Admins can manage about page media"
on public.about_page_media;

create policy "Admins can manage about page media"
on public.about_page_media
for all
to authenticated
using (
  (auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true'
)
with check (
  (auth.jwt() -> 'app_metadata' ->> 'is_admin') = 'true'
);
