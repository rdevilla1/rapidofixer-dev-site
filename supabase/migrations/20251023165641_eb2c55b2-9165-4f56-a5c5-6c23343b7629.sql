-- Drop the function and all dependent triggers with CASCADE
DROP FUNCTION IF EXISTS public.check_submission_rate() CASCADE;

-- Note: Rate limiting is already handled client-side with useRateLimit hook
-- This removes the database-level trigger that was causing RLS conflicts