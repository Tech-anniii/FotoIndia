BEGIN;

CREATE TABLE IF NOT EXISTS public.homepage_hero_slides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL,
  image_path text NOT NULL UNIQUE,
  alt text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  is_published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS homepage_hero_slides_published_order_idx
  ON public.homepage_hero_slides (sort_order, created_at, id)
  WHERE is_published = true;

DROP TRIGGER IF EXISTS homepage_hero_slides_set_updated_at
  ON public.homepage_hero_slides;
CREATE TRIGGER homepage_hero_slides_set_updated_at
  BEFORE UPDATE ON public.homepage_hero_slides
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.homepage_hero_slides ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.homepage_hero_slides TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE
  ON public.homepage_hero_slides TO authenticated;

DROP POLICY IF EXISTS "Public can read published homepage hero slides"
  ON public.homepage_hero_slides;
CREATE POLICY "Public can read published homepage hero slides"
  ON public.homepage_hero_slides
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins can manage homepage hero slides"
  ON public.homepage_hero_slides;
CREATE POLICY "Admins can manage homepage hero slides"
  ON public.homepage_hero_slides
  FOR ALL
  TO authenticated
  USING (
    (SELECT auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
  )
  WITH CHECK (
    (SELECT auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
  );

DROP POLICY IF EXISTS "fotoindia_admin_list_media" ON storage.objects;
CREATE POLICY "fotoindia_admin_list_media"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'mg-entertainment-media'
    AND (
      name LIKE 'services/%'
      OR name LIKE 'gallery/%'
      OR name LIKE 'albums/%'
      OR name LIKE 'about/%'
      OR name LIKE 'homepage-hero/%'
    )
    AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
  );

DROP POLICY IF EXISTS "fotoindia_admin_manage_media" ON storage.objects;
CREATE POLICY "fotoindia_admin_manage_media"
  ON storage.objects
  FOR ALL
  TO authenticated
  USING (
    bucket_id = 'mg-entertainment-media'
    AND (
      name LIKE 'services/%'
      OR name LIKE 'gallery/%'
      OR name LIKE 'albums/%'
      OR name LIKE 'about/%'
      OR name LIKE 'homepage-hero/%'
    )
    AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
  )
  WITH CHECK (
    bucket_id = 'mg-entertainment-media'
    AND (
      name LIKE 'services/%'
      OR name LIKE 'gallery/%'
      OR name LIKE 'albums/%'
      OR name LIKE 'about/%'
      OR name LIKE 'homepage-hero/%'
    )
    AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
  );

DROP POLICY IF EXISTS "fotoindia_media_admin_insert_guard" ON storage.objects;
CREATE POLICY "fotoindia_media_admin_insert_guard"
  ON storage.objects
  AS RESTRICTIVE
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    bucket_id <> 'mg-entertainment-media'
    OR (
      (
        name LIKE 'services/%'
        OR name LIKE 'gallery/%'
        OR name LIKE 'albums/%'
        OR name LIKE 'about/%'
        OR name LIKE 'homepage-hero/%'
      )
      AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
    )
  );

DROP POLICY IF EXISTS "fotoindia_media_admin_update_guard" ON storage.objects;
CREATE POLICY "fotoindia_media_admin_update_guard"
  ON storage.objects
  AS RESTRICTIVE
  FOR UPDATE
  TO anon, authenticated
  USING (
    bucket_id <> 'mg-entertainment-media'
    OR (
      (
        name LIKE 'services/%'
        OR name LIKE 'gallery/%'
        OR name LIKE 'albums/%'
        OR name LIKE 'about/%'
        OR name LIKE 'homepage-hero/%'
      )
      AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
    )
  )
  WITH CHECK (
    bucket_id <> 'mg-entertainment-media'
    OR (
      (
        name LIKE 'services/%'
        OR name LIKE 'gallery/%'
        OR name LIKE 'albums/%'
        OR name LIKE 'about/%'
        OR name LIKE 'homepage-hero/%'
      )
      AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
    )
  );

DROP POLICY IF EXISTS "fotoindia_media_admin_delete_guard" ON storage.objects;
CREATE POLICY "fotoindia_media_admin_delete_guard"
  ON storage.objects
  AS RESTRICTIVE
  FOR DELETE
  TO anon, authenticated
  USING (
    bucket_id <> 'mg-entertainment-media'
    OR (
      (
        name LIKE 'services/%'
        OR name LIKE 'gallery/%'
        OR name LIKE 'albums/%'
        OR name LIKE 'about/%'
        OR name LIKE 'homepage-hero/%'
      )
      AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
    )
  );

COMMIT;
