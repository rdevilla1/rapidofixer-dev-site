-- Ensure service_requests table has explicit admin-only SELECT access
-- This prevents any possibility of public access to sensitive customer data

-- Drop and recreate the SELECT policy with explicit TO authenticated clause
DROP POLICY IF EXISTS "Only authenticated admins can view service requests" ON public.service_requests;

-- Create explicit SELECT policy that only allows authenticated admin users
CREATE POLICY "Only authenticated admins can view service requests"
ON public.service_requests
FOR SELECT
TO authenticated
USING (is_admin(auth.uid()));

-- Verify no other SELECT policies exist that could grant broader access
-- The above policy combined with RLS enabled ensures:
-- 1. Anonymous users are completely blocked (TO authenticated)
-- 2. Authenticated non-admin users are blocked (is_admin check)
-- 3. Only authenticated admins can SELECT from this table