-- Add DELETE policies for admins on service_requests, contact_submissions, and reviews tables

-- Allow admins to delete service requests
CREATE POLICY "Admins can delete service requests"
ON public.service_requests
FOR DELETE
TO authenticated
USING (is_admin(auth.uid()));

-- Allow admins to delete contact submissions  
CREATE POLICY "Admins can delete contact submissions"
ON public.contact_submissions
FOR DELETE
TO authenticated
USING (is_admin(auth.uid()));

-- Allow admins to delete reviews
CREATE POLICY "Admins can delete reviews"
ON public.reviews
FOR DELETE
TO authenticated
USING (is_admin(auth.uid()));