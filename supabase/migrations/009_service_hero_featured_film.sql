
-- Add an independent featured-film flag for service page heroes.
ALTER TABLE public.films
ADD COLUMN IF NOT EXISTS is_featured_service_hero BOOLEAN NOT NULL DEFAULT FALSE;

-- Ensure only one film can be selected for the service hero.
CREATE UNIQUE INDEX IF NOT EXISTS films_single_service_hero_idx
ON public.films (is_featured_service_hero)
WHERE is_featured_service_hero = TRUE;

-- Select one published film as the service hero.
CREATE OR REPLACE FUNCTION public.set_featured_service_hero_film(
  p_film_id UUID
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF (auth.jwt() -> 'app_metadata' ->> 'is_admin') IS DISTINCT FROM 'true' THEN
    RAISE EXCEPTION 'Admin access required';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.films
    WHERE id = p_film_id
      AND is_published = TRUE
  ) THEN
    RAISE EXCEPTION 'Please select a published film';
  END IF;

  UPDATE public.films
  SET is_featured_service_hero = FALSE
  WHERE is_featured_service_hero = TRUE;

  UPDATE public.films
  SET is_featured_service_hero = TRUE
  WHERE id = p_film_id;
END;
$$;

REVOKE ALL ON FUNCTION public.set_featured_service_hero_film(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.set_featured_service_hero_film(UUID) TO authenticated;
