-- Drop the existing admin SELECT policy for service_requests
DROP POLICY IF EXISTS "Admins can view all service requests" ON public.service_requests;

-- Create a more explicit and secure SELECT policy that ensures:
-- 1. User must be authenticated (auth.uid() IS NOT NULL)
-- 2. User must have admin role
-- This prevents any edge cases with NULL handling
CREATE POLICY "Only authenticated admins can view service requests"
ON public.service_requests
FOR SELECT
TO authenticated
USING (
  auth.uid() IS NOT NULL 
  AND public.is_admin(auth.uid())
);

-- Also ensure we have a similar protection for user_roles table
-- Drop existing policy
DROP POLICY IF EXISTS "Admins can view all user roles" ON public.user_roles;

-- Create more explicit policy for user_roles
CREATE POLICY "Only authenticated admins can view user roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (
  auth.uid() IS NOT NULL 
  AND public.is_admin(auth.uid())
);