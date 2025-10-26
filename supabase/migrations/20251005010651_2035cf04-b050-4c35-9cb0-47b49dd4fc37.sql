-- Ensure RLS is enabled on call_back_requests table
ALTER TABLE public.call_back_requests ENABLE ROW LEVEL SECURITY;

-- Drop existing SELECT policy if it exists (to recreate with proper configuration)
DROP POLICY IF EXISTS "Admins can view all call back requests" ON public.call_back_requests;

-- Create a strict SELECT policy that ONLY allows admins to view call back requests
CREATE POLICY "Only admins can view call back requests"
ON public.call_back_requests
FOR SELECT
USING (
  auth.uid() IS NOT NULL 
  AND is_admin(auth.uid())
);

-- Ensure the existing INSERT policy allows anonymous submissions
-- (This should already exist, but let's make it explicit)
DROP POLICY IF EXISTS "Anyone can submit call back requests" ON public.call_back_requests;

CREATE POLICY "Allow anonymous call back request submissions"
ON public.call_back_requests
FOR INSERT
WITH CHECK (true);

-- Add a comment to document the security model
COMMENT ON TABLE public.call_back_requests IS 
'Contains sensitive customer PII. SELECT access restricted to admins only via RLS. Anonymous INSERT allowed for public submissions.';
