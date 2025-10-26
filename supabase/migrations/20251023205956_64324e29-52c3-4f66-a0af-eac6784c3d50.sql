-- Fix contact_submissions table permissions
-- Step 1: Ensure proper table ownership
ALTER TABLE public.contact_submissions OWNER TO postgres;

-- Step 2: Grant schema usage
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Step 3: Grant explicit table permissions
GRANT INSERT, SELECT ON TABLE public.contact_submissions TO anon;
GRANT ALL ON TABLE public.contact_submissions TO authenticated;

-- Step 4: Grant sequence permissions for auto-incrementing IDs
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

-- Step 5: Set default privileges for future tables
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT INSERT, SELECT ON TABLES TO anon;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO authenticated;