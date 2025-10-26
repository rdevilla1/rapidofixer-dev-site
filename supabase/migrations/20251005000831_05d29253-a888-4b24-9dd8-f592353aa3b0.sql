-- Convert all call_back_requests policies from RESTRICTIVE to PERMISSIVE
-- RESTRICTIVE policies without PERMISSIVE policies don't provide proper protection

-- First, drop all existing policies
DROP POLICY IF EXISTS "Admins can view all call back requests" ON public.call_back_requests;
DROP POLICY IF EXISTS "Admins can update call back requests" ON public.call_back_requests;
DROP POLICY IF EXISTS "Admins can delete call back requests" ON public.call_back_requests;
DROP POLICY IF EXISTS "Anyone can submit call back requests" ON public.call_back_requests;

-- Now create PERMISSIVE policies that will be the primary gatekeepers
CREATE POLICY "Admins can view all call back requests"
ON public.call_back_requests
AS PERMISSIVE
FOR SELECT
TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Admins can update call back requests"
ON public.call_back_requests
AS PERMISSIVE
FOR UPDATE
TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Admins can delete call back requests"
ON public.call_back_requests
AS PERMISSIVE
FOR DELETE
TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Anyone can submit call back requests"
ON public.call_back_requests
AS PERMISSIVE
FOR INSERT
TO anon, authenticated
WITH CHECK (true);