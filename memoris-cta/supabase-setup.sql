-- Run this once in your Supabase project → SQL Editor
-- Creates the waitlist_signups table with sources array and RLS

CREATE TABLE IF NOT EXISTS waitlist_signups (
  id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  email       text NOT NULL,
  sources     text[] NOT NULL DEFAULT '{}',
  created_at  timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT waitlist_signups_email_unique UNIQUE (email)
);

-- Row Level Security: no client-side access at all.
-- Only the service-role key (used server-side in /api/waitlist) can touch this table.
ALTER TABLE waitlist_signups ENABLE ROW LEVEL SECURITY;

-- RPC function used by the API route to upsert with source accumulation.
-- ON CONFLICT: appends the new source to the sources array, but only if not already present.
CREATE OR REPLACE FUNCTION upsert_waitlist(p_email text, p_source text)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_already_registered boolean := false;
BEGIN
  -- Check if email already exists
  SELECT EXISTS (
    SELECT 1 FROM waitlist_signups WHERE email = p_email
  ) INTO v_already_registered;

  -- Upsert: insert new row, or append source to existing row if not already present
  INSERT INTO waitlist_signups (email, sources)
  VALUES (p_email, ARRAY[p_source])
  ON CONFLICT (email)
  DO UPDATE SET
    sources = CASE
      WHEN NOT (waitlist_signups.sources @> ARRAY[p_source])
      THEN array_append(waitlist_signups.sources, p_source)
      ELSE waitlist_signups.sources
    END;

  RETURN json_build_object('already_registered', v_already_registered);
END;
$$;

-- Grant execute permission to service role (which bypasses RLS anyway,
-- but explicit grants are good practice)
GRANT EXECUTE ON FUNCTION upsert_waitlist(text, text) TO service_role;
