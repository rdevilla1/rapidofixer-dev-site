-- Grant explicit INSERT permission to anon role
GRANT INSERT ON public.contact_submissions TO anon;
GRANT INSERT ON public.contact_submissions TO authenticated;

-- Force recreate the RLS policy
DROP POLICY IF EXISTS "Allow anonymous contact submissions" ON public.contact_submissions;

CREATE POLICY "Allow anonymous contact submissions"
ON public.contact_submissions
FOR INSERT
TO anon, authenticated
WITH CHECK (true);
