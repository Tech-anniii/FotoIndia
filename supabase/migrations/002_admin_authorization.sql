
-- ==========================================================
-- FotoIndia CMS - Administrator Authorization
-- Migration: 002_admin_authorization.sql
-- Run after 001_cms.sql
-- ==========================================================

BEGIN;

-- 1. Ensure RLS is enabled.
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;

-- 2. Remove all known broad service write policies.
DROP POLICY IF EXISTS "Authenticated users can manage services"
  ON public.services;
DROP POLICY IF EXISTS "Authenticated users can insert services"
  ON public.services;
DROP POLICY IF EXISTS "Authenticated users can update services"
  ON public.services;
DROP POLICY IF EXISTS "Authenticated users can delete services"
  ON public.services;

-- 3. Remove all known broad gallery write policies.
DROP POLICY IF EXISTS "Authenticated users can manage gallery"
  ON public.gallery;
DROP POLICY IF EXISTS "Authenticated users can insert gallery"
  ON public.gallery;
DROP POLICY IF EXISTS "Authenticated users can update gallery"
  ON public.gallery;
DROP POLICY IF EXISTS "Authenticated users can delete gallery"
  ON public.gallery;

-- 4. Remove previous FotoIndia policies if present.
DROP POLICY IF EXISTS "fotoindia_admin_manage_services" ON public.services;
DROP POLICY IF EXISTS "fotoindia_admin_manage_gallery" ON public.gallery;

DROP POLICY IF EXISTS "fotoindia_services_admin_insert_guard" ON public.services;
DROP POLICY IF EXISTS "fotoindia_services_admin_update_guard" ON public.services;
DROP POLICY IF EXISTS "fotoindia_services_admin_delete_guard" ON public.services;

DROP POLICY IF EXISTS "fotoindia_gallery_admin_insert_guard" ON public.gallery;
DROP POLICY IF EXISTS "fotoindia_gallery_admin_update_guard" ON public.gallery;
DROP POLICY IF EXISTS "fotoindia_gallery_admin_delete_guard" ON public.gallery;

DROP POLICY IF EXISTS "fotoindia_admin_manage_media" ON storage.objects;
DROP POLICY IF EXISTS "fotoindia_admin_list_media" ON storage.objects;
DROP POLICY IF EXISTS "fotoindia_media_admin_insert_guard" ON storage.objects;
DROP POLICY IF EXISTS "fotoindia_media_admin_update_guard" ON storage.objects;
DROP POLICY IF EXISTS "fotoindia_media_admin_delete_guard" ON storage.objects;

-- 5. Services: administrator-only management.
CREATE POLICY "fotoindia_admin_manage_services"
ON public.services
FOR ALL
TO authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
)
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

-- 6. Gallery: administrator-only management.
CREATE POLICY "fotoindia_admin_manage_gallery"
ON public.gallery
FOR ALL
TO authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
)
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

-- 7. Restrictive guards for services.
CREATE POLICY "fotoindia_services_admin_insert_guard"
ON public.services
AS RESTRICTIVE
FOR INSERT
TO anon, authenticated
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

CREATE POLICY "fotoindia_services_admin_update_guard"
ON public.services
AS RESTRICTIVE
FOR UPDATE
TO anon, authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
)
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

CREATE POLICY "fotoindia_services_admin_delete_guard"
ON public.services
AS RESTRICTIVE
FOR DELETE
TO anon, authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

-- 8. Restrictive guards for gallery.
CREATE POLICY "fotoindia_gallery_admin_insert_guard"
ON public.gallery
AS RESTRICTIVE
FOR INSERT
TO anon, authenticated
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

CREATE POLICY "fotoindia_gallery_admin_update_guard"
ON public.gallery
AS RESTRICTIVE
FOR UPDATE
TO anon, authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
)
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

CREATE POLICY "fotoindia_gallery_admin_delete_guard"
ON public.gallery
AS RESTRICTIVE
FOR DELETE
TO anon, authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

-- 9. Remove broad Storage write policies.
DROP POLICY IF EXISTS "Authenticated users can upload MG media"
  ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update MG media"
  ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete MG media"
  ON storage.objects;

-- Restrict Storage listing to administrators.
DROP POLICY IF EXISTS "Authenticated users can list MG media"
  ON storage.objects;

-- 10. Administrators can list media in approved folders.
CREATE POLICY "fotoindia_admin_list_media"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'mg-entertainment-media'
  AND (
    name LIKE 'services/%'
    OR name LIKE 'gallery/%'
  )
  AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

-- 11. Administrators can manage media in approved folders.
CREATE POLICY "fotoindia_admin_manage_media"
ON storage.objects
FOR ALL
TO authenticated
USING (
  bucket_id = 'mg-entertainment-media'
  AND (
    name LIKE 'services/%'
    OR name LIKE 'gallery/%'
  )
  AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
)
WITH CHECK (
  bucket_id = 'mg-entertainment-media'
  AND (
    name LIKE 'services/%'
    OR name LIKE 'gallery/%'
  )
  AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

-- 12. Restrictive Storage INSERT guard.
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
    )
    AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
  )
);

-- 13. Restrictive Storage UPDATE guard.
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
    )
    AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
  )
);

-- 14. Restrictive Storage DELETE guard.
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
    )
    AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
  )
);

COMMIT;
