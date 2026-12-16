BEGIN;

-- The About admin uses team_image, but migration 006 originally allowed
-- only intro and hero image keys.
ALTER TABLE public.about_page_media
  DROP CONSTRAINT IF EXISTS about_page_media_valid_key;

ALTER TABLE public.about_page_media
  ADD CONSTRAINT about_page_media_valid_key
  CHECK (
    setting_key IN (
      'intro',
      'hero_1',
      'hero_2',
      'hero_3',
      'hero_4',
      'hero_5',
      'team_image'
    )
  );

CREATE TABLE IF NOT EXISTS public.about_team_members (
  member_key text PRIMARY KEY
    CHECK (member_key IN ('member_1', 'member_2', 'member_3')),
  name text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  alt_text text NOT NULL DEFAULT '',
  introduction text NOT NULL DEFAULT '',
  portfolio_url text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.about_team_members ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.about_team_members TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.about_team_members TO authenticated;

DROP POLICY IF EXISTS "Public can read about team members"
  ON public.about_team_members;
CREATE POLICY "Public can read about team members"
  ON public.about_team_members
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins can manage about team members"
  ON public.about_team_members;
CREATE POLICY "Admins can manage about team members"
  ON public.about_team_members
  FOR ALL
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb)
  WITH CHECK ((auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb);

-- About images are uploaded under about/ by the existing admin manager.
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
      )
      AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
    )
  );

COMMIT;
