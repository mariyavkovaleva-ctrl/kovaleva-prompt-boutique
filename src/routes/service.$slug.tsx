import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Check, ArrowLeft, ShoppingBag } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { CATEGORIES, formatPrice, type Service } from "@/lib/types";
import { useCart } from "@/hooks/useCart";
import { toast } from "sonner";

export const Route = createFileRoute("/service/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.slug} — PROMPT/SHOP` },
      { name: "description", content: "Карточка услуги." },
    ],
  }),
  component: ServicePage,
});

function ServicePage() {
  const { slug } = useParams({ from: "/service/$slug" });
  const { add } = useCart();

  const { data: service, isLoading } = useQuery({
    queryKey: ["service", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw error;
      return data as unknown as Service | null;
    },
  });

  if (isLoading) return <div className="mx-auto max-w-7xl p-12 font-display text-2xl">ЗАГРУЗКА...</div>;
  if (!service) return (
    <div className="mx-auto max-w-7xl p-12">
      <div className="font-display text-5xl">УСЛУГА НЕ НАЙДЕНА</div>
      <Link to="/catalog" className="mt-6 inline-block brutal-border bg-acid px-4 py-2 font-display brutal-shadow">← В каталог</Link>
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link to="/catalog" className="inline-flex items-center gap-2 font-display text-sm hover:text-hot">
        <ArrowLeft className="h-4 w-4" strokeWidth={3} /> К КАТАЛОГУ
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <div className="brutal-card overflow-hidden">
          <div className="flex items-start justify-between border-b-[3px] border-ink bg-acid p-6">
            <span className="font-mono text-xs uppercase tracking-widest">
              {CATEGORIES[service.category] ?? service.category}
            </span>
            <span className="text-6xl">{service.emoji}</span>
          </div>
          {service.image_url && (
            <img src={service.image_url} alt={service.title} className="block w-full max-h-[480px] object-cover border-b-[3px] border-ink" />
          )}
          <div className="p-6 sm:p-10">
            <h1 className="font-display text-4xl sm:text-6xl leading-[0.95]">{service.title}</h1>
            <p className="mt-3 font-display text-xl text-hot">{service.tagline}</p>
            <div className="mt-8 whitespace-pre-line text-base leading-relaxed">{service.description}</div>

            {service.features.length > 0 && (
              <div className="mt-10">
                <div className="font-display text-sm tracking-widest">ВХОДИТ В ПАКЕТ</div>
                <ul className="mt-4 space-y-3">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-ink text-acid">
                        <Check className="h-4 w-4" strokeWidth={3} />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <aside className="md:sticky md:top-24 self-start">
          <div className="brutal-card p-6">
            <div className="font-mono text-xs uppercase tracking-widest opacity-70">ЦЕНА</div>
            <div className="mt-1 font-display text-5xl">{formatPrice(service.price)}</div>
            <div className="mt-1 font-mono text-xs uppercase opacity-70">срок ~{service.delivery_days} дн.</div>

            <button
              onClick={() => { add(service); toast.success("В корзине"); }}
              className="mt-6 w-full brutal-border bg-ink py-4 font-display text-paper brutal-shadow-acid hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all inline-flex items-center justify-center gap-2"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={3} /> В КОРЗИНУ
            </button>
            <Link to="/cart" className="mt-3 block w-full text-center brutal-border bg-hot py-3 font-display text-paper hover:opacity-90">
              КУПИТЬ СРАЗУ
            </Link>

            <div className="mt-6 border-t-[3px] border-ink pt-4 text-sm opacity-80">
              <div>→ Оплата на расчётный счёт или картой</div>
              <div>→ Бесплатная итерация правок</div>
              <div>→ Отвечаю в течение 2 часов</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
