-- Make storage buckets public for service request files
UPDATE storage.buckets 
SET public = true 
WHERE id IN ('service-request-images', 'service-request-videos');

-- Add RLS policies for service request images bucket
CREATE POLICY "Anyone can upload service request images"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'service-request-images');

CREATE POLICY "Anyone can view service request images"
ON storage.objects
FOR SELECT
USING (bucket_id = 'service-request-images');

CREATE POLICY "Admins can delete service request images"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'service-request-images' AND is_admin(auth.uid()));

-- Add RLS policies for service request videos bucket
CREATE POLICY "Anyone can upload service request videos"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'service-request-videos');

CREATE POLICY "Anyone can view service request videos"
ON storage.objects
FOR SELECT
USING (bucket_id = 'service-request-videos');

CREATE POLICY "Admins can delete service request videos"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'service-request-videos' AND is_admin(auth.uid()));