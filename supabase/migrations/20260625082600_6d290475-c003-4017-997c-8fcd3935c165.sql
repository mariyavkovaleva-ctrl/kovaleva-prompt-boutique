
CREATE POLICY "admin upload service images" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'service-images' AND public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "admin update service images" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'service-images' AND public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "admin delete service images" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'service-images' AND public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "anyone read service images" ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'service-images');
