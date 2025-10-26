-- Add DELETE policy to protect customer contact requests
-- Only authenticated admins can delete call back requests

CREATE POLICY "Admins can delete call back requests"
ON public.call_back_requests
FOR DELETE
TO authenticated
USING (is_admin(auth.uid()));