-- Fix call_back_requests policies: Convert from RESTRICTIVE to PERMISSIVE
-- This ensures policies are the sole gatekeepers for access control

-- Drop existing RESTRICTIVE policies
DROP POLICY IF EXISTS "Admins can view all call back requests" ON public.call_back_requests;
DROP POLICY IF EXISTS "Admins can update call back requests" ON public.call_back_requests;
DROP POLICY IF EXISTS "Anyone can submit call back requests" ON public.call_back_requests;

-- Create PERMISSIVE policies (default type)
CREATE POLICY "Admins can view all call back requests"
ON public.call_back_requests
FOR SELECT
TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Admins can update call back requests"
ON public.call_back_requests
FOR UPDATE
TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Anyone can submit call back requests"
ON public.call_back_requests
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Fix user_roles policies: Convert from RESTRICTIVE to PERMISSIVE
-- This prevents privilege escalation if additional policies are added

DROP POLICY IF EXISTS "Only authenticated admins can view user roles" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can insert user roles" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can delete user roles" ON public.user_roles;

CREATE POLICY "Only authenticated admins can view user roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Admins can insert user roles"
ON public.user_roles
FOR INSERT
TO authenticated
WITH CHECK (is_admin(auth.uid()));

CREATE POLICY "Admins can delete user roles"
ON public.user_roles
FOR DELETE
TO authenticated
USING (is_admin(auth.uid()));