-- Ensure vendor_applications has proper admin-only access policies

-- Drop existing SELECT policy if it exists and recreate it
DROP POLICY IF EXISTS "Admins can view all vendor applications" ON public.vendor_applications;
DROP POLICY IF EXISTS "Only admins can view vendor applications" ON public.vendor_applications;

-- Create explicit SELECT policy restricted to admins only
CREATE POLICY "Only admins can view vendor applications"
ON public.vendor_applications
FOR SELECT
TO authenticated
USING (is_admin(auth.uid()));

-- Add DELETE policy restricted to admins (currently missing)
CREATE POLICY "Only admins can delete vendor applications"
ON public.vendor_applications
FOR DELETE
TO authenticated
USING (is_admin(auth.uid()));