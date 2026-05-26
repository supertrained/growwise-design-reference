
-- Create the plant-images storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('plant-images', 'plant-images', true);

-- Create policy to allow public read access
CREATE POLICY "Public read access for plant images" ON storage.objects
FOR SELECT USING (bucket_id = 'plant-images');

-- Create policy to allow authenticated users to upload images
CREATE POLICY "Authenticated users can upload plant images" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'plant-images' AND auth.role() = 'authenticated');

-- Create policy to allow authenticated users to update their images
CREATE POLICY "Authenticated users can update plant images" ON storage.objects
FOR UPDATE USING (bucket_id = 'plant-images' AND auth.role() = 'authenticated');

-- Create policy to allow authenticated users to delete their images
CREATE POLICY "Authenticated users can delete plant images" ON storage.objects
FOR DELETE USING (bucket_id = 'plant-images' AND auth.role() = 'authenticated');
