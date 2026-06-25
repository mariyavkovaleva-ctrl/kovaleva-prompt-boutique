
DROP POLICY IF EXISTS "anyone reads active services" ON public.services;
CREATE POLICY "public reads active services" ON public.services FOR SELECT TO anon, authenticated USING (is_active);
CREATE POLICY "admin reads all services" ON public.services FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));
