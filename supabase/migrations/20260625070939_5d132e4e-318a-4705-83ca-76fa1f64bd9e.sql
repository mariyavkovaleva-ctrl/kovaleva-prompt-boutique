
-- Roles
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users see own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- Services
CREATE TABLE public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  tagline TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  price NUMERIC(10,2) NOT NULL DEFAULT 0,
  delivery_days INT NOT NULL DEFAULT 3,
  category TEXT NOT NULL DEFAULT 'general',
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  emoji TEXT NOT NULL DEFAULT '⚡',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.services TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.services TO authenticated;
GRANT ALL ON public.services TO service_role;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone reads active services" ON public.services FOR SELECT USING (is_active OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin manage services insert" ON public.services FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin manage services update" ON public.services FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin manage services delete" ON public.services FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Orders
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  contact TEXT NOT NULL,
  telegram TEXT NOT NULL DEFAULT '',
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  total NUMERIC(10,2) NOT NULL DEFAULT 0,
  comment TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.orders TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.orders TO authenticated;
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone can create order" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "admin reads orders" ON public.orders FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin updates orders" ON public.orders FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin deletes orders" ON public.orders FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- updated_at trigger
CREATE OR REPLACE FUNCTION public.touch_updated_at() RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;
CREATE TRIGGER services_touch BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- Seed services
INSERT INTO public.services (slug, title, tagline, description, price, delivery_days, category, emoji, features) VALUES
('chatgpt-starter', 'СТАРТЕР PROMPT', 'Один промпт — одна боль', 'Готовый кастомный промпт под одну задачу: пост, письмо, ответ клиенту, сценарий. Тестирую на 3 моделях, прикладываю инструкцию.', 2900, 1, 'prompts', '⚡', '["Кастомный промпт под задачу", "Тест на GPT-5, Claude, Gemini", "Инструкция как использовать", "1 итерация правок"]'::jsonb),
('prompt-pack', 'ПАК ИЗ 10 ПРОМПТОВ', 'Серия промптов под рутину', 'Системный набор промптов под повторяющиеся задачи — контент, поддержка, аналитика. Хранятся в Notion-базе, готовы к копипасту.', 12900, 3, 'prompts', '🔥', '["10 связанных промптов", "База в Notion", "Видео-разбор 15 мин", "2 итерации правок"]'::jsonb),
('gpt-assistant', 'КАСТОМНЫЙ GPT', 'Свой ассистент под бизнес', 'Соберу Custom GPT под ваш продукт: с базой знаний, тоном, ограничениями и сценариями ответа. С нуля до продакшена.', 39000, 7, 'agents', '🤖', '["Дизайн логики и тона", "Загрузка базы знаний", "Системные инструкции", "Тест-кейсы и хэндовер"]'::jsonb),
('ai-audit', 'AI-АУДИТ ПРОЦЕССОВ', 'Где AI реально съэкономит', 'Разбираю ваши процессы и показываю, где AI даст +х, а где это понты. Карта внедрения с приоритетами и оценкой.', 49000, 5, 'consulting', '🧠', '["Интервью 60 мин", "Карта процессов", "ТОП-5 точек внедрения", "Roadmap на квартал"]'::jsonb),
('content-engine', 'КОНТЕНТ-МАШИНА', 'Промпт-конвейер для соцсетей', 'Промпт-система, которая на входе берёт тему, на выходе даёт пост, рилс-сценарий и серию сторис. С тон-оф-войсом бренда.', 24900, 4, 'content', '✍️', '["Brand voice анализ", "3 промпта-конвейера", "Шаблоны под форматы", "Поддержка 14 дней"]'::jsonb),
('workshop', 'ВОРКШОП ДЛЯ КОМАНДЫ', '3 часа — и команда умеет', 'Живой воркшоп для вашей команды: как формулировать промпты, ловить галлюцинации, выжимать максимум из моделей.', 79000, 10, 'consulting', '🎯', '["3 часа онлайн/офлайн", "До 15 человек", "Воркбук в PDF", "Запись и материалы"]'::jsonb);
