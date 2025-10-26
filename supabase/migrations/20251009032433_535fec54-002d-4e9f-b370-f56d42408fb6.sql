-- Create storage buckets for service request files
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES 
  ('service-request-images', 'service-request-images', false, 2097152, ARRAY['image/jpeg', 'image/png', 'application/pdf']),
  ('service-request-videos', 'service-request-videos', false, 4194304, ARRAY['video/mp4', 'video/quicktime']);

-- Add columns to service_requests table for file URLs
ALTER TABLE public.service_requests
ADD COLUMN IF NOT EXISTS image_urls TEXT[],
ADD COLUMN IF NOT EXISTS video_urls TEXT[];

-- RLS policies for service-request-images bucket
CREATE POLICY "Anyone can upload images to service requests"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'service-request-images');

CREATE POLICY "Anyone can view their uploaded images"
ON storage.objects FOR SELECT
USING (bucket_id = 'service-request-images');

-- RLS policies for service-request-videos bucket
CREATE POLICY "Anyone can upload videos to service requests"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'service-request-videos');

CREATE POLICY "Anyone can view their uploaded videos"
ON storage.objects FOR SELECT
USING (bucket_id = 'service-request-videos');