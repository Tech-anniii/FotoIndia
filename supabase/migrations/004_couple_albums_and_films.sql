
-- FotoIndia: Couple Albums and Wedding Films
-- Run after migrations 001, 002 and 003.

BEGIN;

-- =====================================================
-- 1. COUPLE ALBUMS
-- =====================================================

CREATE TABLE IF NOT EXISTS public.couple_albums (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  couple_names text NOT NULL
    CHECK (char_length(trim(couple_names)) BETWEEN 2 AND 150),

  slug text NOT NULL UNIQUE
    CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),

  description text NOT NULL DEFAULT '',

  cover_image text NOT NULL DEFAULT '',
  cover_image_path text NOT NULL DEFAULT '',
  cover_alt text NOT NULL DEFAULT '',

  wedding_date date,
  location text,

  is_published boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0
    CHECK (sort_order >= 0),

  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS couple_albums_published_order_idx
  ON public.couple_albums(is_published, sort_order);


-- =====================================================
-- 2. INDIVIDUAL PHOTOS INSIDE EACH COUPLE ALBUM
-- =====================================================

CREATE TABLE IF NOT EXISTS public.couple_album_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  album_id uuid NOT NULL
    REFERENCES public.couple_albums(id)
    ON DELETE CASCADE,

  image_url text NOT NULL,
  storage_path text NOT NULL UNIQUE,

  alt text NOT NULL DEFAULT '',

  sort_order integer NOT NULL DEFAULT 0
    CHECK (sort_order >= 0),

  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS couple_album_images_album_order_idx
  ON public.couple_album_images(album_id, sort_order);


-- =====================================================
-- 3. WEDDING FILMS
-- =====================================================

CREATE TABLE IF NOT EXISTS public.films (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  title text NOT NULL
    CHECK (char_length(trim(title)) BETWEEN 2 AND 150),

  description text NOT NULL DEFAULT '',

  youtube_url text NOT NULL,
  youtube_video_id text NOT NULL
    CHECK (youtube_video_id ~ '^[A-Za-z0-9_-]{11}$'),

  thumbnail_url text NOT NULL DEFAULT '',

  is_published boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0
    CHECK (sort_order >= 0),

  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS films_published_order_idx
  ON public.films(is_published, sort_order);


-- =====================================================
-- 4. UPDATED_AT TRIGGERS
-- Reuse existing function from migration 001.
-- =====================================================

DROP TRIGGER IF EXISTS couple_albums_set_updated_at
  ON public.couple_albums;

CREATE TRIGGER couple_albums_set_updated_at
BEFORE UPDATE ON public.couple_albums
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();


DROP TRIGGER IF EXISTS films_set_updated_at
  ON public.films;

CREATE TRIGGER films_set_updated_at
BEFORE UPDATE ON public.films
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();


-- =====================================================
-- 5. ENABLE ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE public.couple_albums ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.couple_album_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.films ENABLE ROW LEVEL SECURITY;


-- =====================================================
-- 6. PUBLIC READ POLICIES
-- Only published content is visible publicly.
-- =====================================================

DROP POLICY IF EXISTS "fotoindia_public_read_couple_albums"
  ON public.couple_albums;

CREATE POLICY "fotoindia_public_read_couple_albums"
ON public.couple_albums
FOR SELECT
TO anon, authenticated
USING (is_published = true);


DROP POLICY IF EXISTS "fotoindia_public_read_couple_album_images"
  ON public.couple_album_images;

CREATE POLICY "fotoindia_public_read_couple_album_images"
ON public.couple_album_images
FOR SELECT
TO anon, authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.couple_albums
    WHERE couple_albums.id = couple_album_images.album_id
      AND couple_albums.is_published = true
  )
);


DROP POLICY IF EXISTS "fotoindia_public_read_films"
  ON public.films;

CREATE POLICY "fotoindia_public_read_films"
ON public.films
FOR SELECT
TO anon, authenticated
USING (is_published = true);


-- =====================================================
-- 7. ADMIN MANAGEMENT POLICIES
-- Uses the existing is_admin JWT claim.
-- =====================================================

CREATE POLICY "fotoindia_admin_manage_couple_albums"
ON public.couple_albums
FOR ALL
TO authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
)
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);


CREATE POLICY "fotoindia_admin_manage_couple_album_images"
ON public.couple_album_images
FOR ALL
TO authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
)
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);


CREATE POLICY "fotoindia_admin_manage_films"
ON public.films
FOR ALL
TO authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
)
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);


-- =====================================================
-- 8. RESTRICTIVE ADMIN WRITE GUARDS
-- Prevent non-admin writes even if another permissive
-- policy is added later.
-- =====================================================

CREATE POLICY "fotoindia_couple_albums_insert_guard"
ON public.couple_albums
AS RESTRICTIVE FOR INSERT
TO anon, authenticated
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

CREATE POLICY "fotoindia_couple_albums_update_guard"
ON public.couple_albums
AS RESTRICTIVE FOR UPDATE
TO anon, authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
)
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

CREATE POLICY "fotoindia_couple_albums_delete_guard"
ON public.couple_albums
AS RESTRICTIVE FOR DELETE
TO anon, authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);


CREATE POLICY "fotoindia_album_images_insert_guard"
ON public.couple_album_images
AS RESTRICTIVE FOR INSERT
TO anon, authenticated
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

CREATE POLICY "fotoindia_album_images_update_guard"
ON public.couple_album_images
AS RESTRICTIVE FOR UPDATE
TO anon, authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
)
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

CREATE POLICY "fotoindia_album_images_delete_guard"
ON public.couple_album_images
AS RESTRICTIVE FOR DELETE
TO anon, authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);


CREATE POLICY "fotoindia_films_insert_guard"
ON public.films
AS RESTRICTIVE FOR INSERT
TO anon, authenticated
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

CREATE POLICY "fotoindia_films_update_guard"
ON public.films
AS RESTRICTIVE FOR UPDATE
TO anon, authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
)
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

CREATE POLICY "fotoindia_films_delete_guard"
ON public.films
AS RESTRICTIVE FOR DELETE
TO anon, authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);


-- =====================================================
-- 9. TABLE PERMISSIONS
-- RLS remains responsible for row-level access.
-- =====================================================

GRANT SELECT ON public.couple_albums TO anon, authenticated;
GRANT SELECT ON public.couple_album_images TO anon, authenticated;
GRANT SELECT ON public.films TO anon, authenticated;

GRANT INSERT, UPDATE, DELETE
ON public.couple_albums TO authenticated;

GRANT INSERT, UPDATE, DELETE
ON public.couple_album_images TO authenticated;

GRANT INSERT, UPDATE, DELETE
ON public.films TO authenticated;


-- =====================================================
-- 10. EXTEND EXISTING STORAGE POLICIES
-- Keep existing services/ and gallery/ permissions.
-- Add albums/ for album covers and individual photos.
-- =====================================================

DROP POLICY IF EXISTS "fotoindia_admin_list_media"
  ON storage.objects;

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
  )
  AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);


DROP POLICY IF EXISTS "fotoindia_admin_manage_media"
  ON storage.objects;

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
  )
  AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
)
WITH CHECK (
  bucket_id = 'mg-entertainment-media'
  AND (
    name LIKE 'services/%'
    OR name LIKE 'gallery/%'
    OR name LIKE 'albums/%'
  )
  AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);


-- Replace the existing restrictive storage guards so the
-- new albums/ folder is permitted for administrators.

DROP POLICY IF EXISTS "fotoindia_media_admin_insert_guard"
  ON storage.objects;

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
    )
    AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
  )
);


DROP POLICY IF EXISTS "fotoindia_media_admin_update_guard"
  ON storage.objects;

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
    )
    AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
  )
);


DROP POLICY IF EXISTS "fotoindia_media_admin_delete_guard"
  ON storage.objects;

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
    )
    AND (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
  )
);

COMMIT;
