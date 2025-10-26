-- Fix RLS policies for contact_submissions
DROP POLICY IF EXISTS "Anyone can submit contact forms" ON public.contact_submissions;

CREATE POLICY "Anyone can submit contact forms"
ON public.contact_submissions
FOR INSERT
TO public
WITH CHECK (true);

-- Fix RLS policies for call_back_requests
DROP POLICY IF EXISTS "Allow anonymous call back request submissions" ON public.call_back_requests;

CREATE POLICY "Allow anonymous call back request submissions"
ON public.call_back_requests
FOR INSERT
TO public
WITH CHECK (true);

-- Fix RLS policies for service_requests
DROP POLICY IF EXISTS "Anyone can submit service requests" ON public.service_requests;

CREATE POLICY "Anyone can submit service requests"
ON public.service_requests
FOR INSERT
TO public
WITH CHECK (true);