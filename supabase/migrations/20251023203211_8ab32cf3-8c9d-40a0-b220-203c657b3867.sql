-- Drop and recreate the policy as PERMISSIVE
DROP POLICY IF EXISTS "Allow anonymous contact submissions" ON public.contact_submissions;

CREATE POLICY "Allow anonymous contact submissions"
ON public.contact_submissions
AS PERMISSIVE
FOR INSERT
TO anon, authenticated
WITH CHECK (true);
