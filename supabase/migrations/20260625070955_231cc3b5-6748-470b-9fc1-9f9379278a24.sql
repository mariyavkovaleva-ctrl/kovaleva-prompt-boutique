
ALTER FUNCTION public.touch_updated_at() SET search_path = public;
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) TO authenticated, service_role;

-- Tighten orders insert: require non-empty contact + name (deterministic, no privilege escalation)
DROP POLICY "anyone can create order" ON public.orders;
CREATE POLICY "anyone can create order" ON public.orders FOR INSERT WITH CHECK (length(customer_name) > 0 AND length(contact) > 0 AND length(items::text) > 2);
