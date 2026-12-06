
-- FotoIndia booking enquiries
-- Run after 001_cms.sql and 002_admin_authorization.sql

BEGIN;

CREATE TABLE IF NOT EXISTS public.booking_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  full_name text NOT NULL
    CHECK (char_length(trim(full_name)) BETWEEN 2 AND 100),

  phone text NOT NULL
    CHECK (char_length(trim(phone)) BETWEEN 7 AND 20),

  email text
    CHECK (
      email IS NULL
      OR char_length(trim(email)) <= 254
    ),

  service_id uuid
    REFERENCES public.services(id) ON DELETE SET NULL,

  service_title text NOT NULL,

  event_type text
    CHECK (event_type IS NULL OR char_length(event_type) <= 100),

  event_date date,

  event_location text
    CHECK (event_location IS NULL OR char_length(event_location) <= 250),

  budget_range text
    CHECK (budget_range IS NULL OR char_length(budget_range) <= 50),

  message text
    CHECK (message IS NULL OR char_length(message) <= 3000),

  status text NOT NULL DEFAULT 'New'
    CHECK (
      status IN (
        'New',
        'Contacted',
        'Confirmed',
        'Completed',
        'Cancelled'
      )
    ),

  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS booking_inquiries_created_at_idx
  ON public.booking_inquiries(created_at DESC);

CREATE INDEX IF NOT EXISTS booking_inquiries_status_idx
  ON public.booking_inquiries(status);

ALTER TABLE public.booking_inquiries ENABLE ROW LEVEL SECURITY;

-- Public visitors can submit enquiries.
CREATE POLICY "fotoindia_public_submit_booking"
ON public.booking_inquiries
FOR INSERT
TO anon, authenticated
WITH CHECK (
  status = 'New'
  AND char_length(trim(full_name)) BETWEEN 2 AND 100
  AND char_length(trim(phone)) BETWEEN 7 AND 20
);

-- Only FotoIndia administrators can view enquiries.
CREATE POLICY "fotoindia_admin_read_bookings"
ON public.booking_inquiries
FOR SELECT
TO authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

-- Only administrators can update enquiry details or status.
CREATE POLICY "fotoindia_admin_update_bookings"
ON public.booking_inquiries
FOR UPDATE
TO authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
)
WITH CHECK (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

-- Only administrators can delete enquiries.
CREATE POLICY "fotoindia_admin_delete_bookings"
ON public.booking_inquiries
FOR DELETE
TO authenticated
USING (
  (auth.jwt() -> 'app_metadata' -> 'is_admin') = 'true'::jsonb
);

-- Explicit table permissions; RLS still controls which rows are accessible.
GRANT INSERT ON public.booking_inquiries TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.booking_inquiries TO authenticated;

COMMIT;
