BEGIN;

-- Blog editors upload both cover images and inline article images under blog/.
-- Keep the existing administrator claim and bucket/path restrictions intact.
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
      OR name LIKE 'blog/%'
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
      OR name LIKE 'blog/%'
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
      OR name LIKE 'blog/%'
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
        OR name LIKE 'blog/%'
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
        OR name LIKE 'blog/%'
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
        OR name LIKE 'blog/%'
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
        OR name LIKE 'blog/%'
        OR name LIKE 'homepage-hero/%'
      )
      AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
    )
  );

COMMIT;
