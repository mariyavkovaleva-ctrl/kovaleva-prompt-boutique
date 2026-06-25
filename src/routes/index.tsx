import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Sparkles, Bot, Zap, Brain, Target } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Service } from "@/lib/types";
import { ServiceCard } from "@/components/ServiceCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PROMPT/SHOP — магазин промптов и AI-услуг" },
      { name: "description", content: "Кастомные промпты, Custom GPT, AI-аудит. Дерзко, по делу, с результатом." },
    ],
  }),
  component: Index,
});

const MARQUEE = ["PROMPT ENGINEERING", "★", "CUSTOM GPT", "★", "AI AUDIT", "★", "CONTENT ENGINE", "★", "WORKSHOPS", "★"];

function Index() {
  const { data: services = [] } = useQuery({
    queryKey: ["services", "featured"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("price", { ascending: true })
        .limit(6);
      if (error) throw error;
      return (data ?? []) as unknown as Service[];
    },
  });

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b-[3px] border-ink bg-paper">
        <div className="absolute -right-10 top-10 hidden h-72 w-72 rotate-12 bg-acid md:block" />
        <div className="absolute -left-20 bottom-0 hidden h-60 w-60 -rotate-6 bg-hot md:block" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="inline-block brutal-border bg-ink px-3 py-1 font-mono text-xs uppercase tracking-widest text-acid">
            v.2026 / промпт-инженерия
          </div>
          <h1 className="mt-6 font-display text-5xl leading-[0.9] sm:text-7xl md:text-[8rem]">
            ПРОМПТЫ,<br />
            <span className="bg-acid px-2">КОТОРЫЕ</span><br />
            <span className="text-hot">РАБОТАЮТ.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg sm:text-xl">
            Не курсы. Не «секреты ChatGPT». Готовые промпты, кастомные GPT и AI-аудиты
            под вашу задачу. С тестами, инструкцией и правками.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/catalog" className="brutal-border bg-ink px-6 py-4 font-display text-paper brutal-shadow-lg hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all inline-flex items-center gap-2">
              СМОТРЕТЬ КАТАЛОГ <ArrowRight strokeWidth={3} />
            </Link>
            <Link to="/cart" className="brutal-border bg-acid px-6 py-4 font-display brutal-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
              КОРЗИНА
            </Link>
          </div>
        </div>

        {/* Marquee */}
        <div className="border-y-[3px] border-ink bg-hot py-3 overflow-hidden">
          <div className="marquee-track flex gap-8 whitespace-nowrap font-display text-2xl text-paper">
            {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl sm:text-5xl">ЧТО ПОЛУЧАЕТЕ</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { i: Zap, t: "БЫСТРО", d: "От 1 до 10 дней. Не неделями, не «когда-нибудь»." },
            { i: Target, t: "ПОД ЗАДАЧУ", d: "Никаких шаблонов. Каждый промпт — под ваш контекст." },
            { i: Brain, t: "С МОЗГАМИ", d: "Тесты на 3 моделях, разбор ошибок, инструкция." },
          ].map(({ i: Icon, t, d }) => (
            <div key={t} className="brutal-card p-6">
              <div className="flex h-12 w-12 items-center justify-center bg-ink text-acid"><Icon strokeWidth={3} /></div>
              <h3 className="mt-4 font-display text-2xl">{t}</h3>
              <p className="mt-2 text-sm opacity-80">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATALOG PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl sm:text-5xl">КАТАЛОГ</h2>
          <Link to="/catalog" className="font-display text-sm underline decoration-hot decoration-[3px] underline-offset-4 hover:text-hot">ВСЕ УСЛУГИ →</Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} accent={i % 3 === 1 ? "hot" : i % 3 === 2 ? "paper" : "acid"} />
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-y-[3px] border-ink bg-ink py-16 text-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-3xl text-acid sm:text-5xl">КАК ЭТО РАБОТАЕТ</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {[
              ["01", "ВЫБИРАЕТЕ", "Берёте услугу из каталога. Кладёте в корзину."],
              ["02", "ОФОРМЛЯЕТЕ", "Оставляете контакт и комментарий. Без регистрации."],
              ["03", "ОБСУЖДАЕМ", "Пишу в течение 2 часов, уточняю контекст."],
              ["04", "ОТДАЮ", "Промпт/GPT/документ с инструкцией. Правки в подарок."],
            ].map(([n, t, d]) => (
              <div key={n} className="brutal-border bg-paper p-5 text-ink">
                <div className="font-display text-4xl text-hot">{n}</div>
                <div className="mt-2 font-display">{t}</div>
                <p className="mt-1 text-sm opacity-70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
        <Sparkles className="mx-auto h-10 w-10" strokeWidth={3} />
        <h2 className="mt-4 font-display text-4xl sm:text-6xl">
          ХВАТИТ <span className="bg-hot text-paper px-2">ГУГЛИТЬ</span> ПРОМПТЫ.
        </h2>
        <p className="mx-auto mt-4 max-w-xl">Закажите готовое решение под вашу задачу — и работайте, а не подбирайте формулировки.</p>
        <Link to="/catalog" className="mt-8 inline-flex items-center gap-2 brutal-border bg-acid px-8 py-4 font-display text-lg brutal-shadow-lg hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0_0_var(--ink)] transition-all">
          ВЫБРАТЬ УСЛУГУ <Bot strokeWidth={3} />
        </Link>
      </section>
    </div>
  );
}
