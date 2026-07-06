import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ServiceCard } from "@/components/ServiceCard";
import { CATEGORIES, type Service } from "@/lib/types";

export const Route = createFileRoute("/catalog")({
  head: () => ({
    meta: [
      { title: "Каталог услуг — PROMPT/SHOP" },
      { name: "description", content: "Промпты, кастомные GPT, AI-аудит и воркшопы. Все услуги в одном каталоге." },
    ],
  }),
  component: Catalog,
});

function Catalog() {
  const [cat, setCat] = useState<string>("all");
  const { data: services = [], isLoading } = useQuery({
    queryKey: ["services", "all"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("price", { ascending: true });
      if (error) throw error;
      return (data ?? []) as unknown as Service[];
    },
  });

  const cats = useMemo(() => {
    const set = new Set(services.map((s) => s.category));
    return ["all", ...Array.from(set)];
  }, [services]);

  const filtered = cat === "all" ? services : services.filter((s) => s.category === cat);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex items-center gap-3">
        <div className="h-4 w-4 bg-hot" />
        <span className="font-mono text-xs uppercase tracking-widest">/catalog</span>
      </div>
      <h1 className="mt-3 font-display text-5xl sm:text-7xl">КАТАЛОГ</h1>
      <p className="mt-3 max-w-2xl text-lg">Выберите категорию или скрольте всё — найдёте то, что нужно вашей задаче.</p>

      <div className="mt-8 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`brutal-border px-4 py-2 font-display text-sm tracking-wider transition-all ${
              cat === c ? "bg-ink text-paper brutal-shadow-acid" : "bg-paper hover:bg-acid"
            }`}
          >
            {c === "all" ? "ВСЁ" : (CATEGORIES[c] ?? c)}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="mt-12 font-display text-2xl">ЗАГРУЗКА...</div>
      ) : filtered.length === 0 ? (
        <div className="mt-12 brutal-card p-12 text-center">
          <div className="font-display text-3xl">ПУСТО</div>
          <p className="mt-2 opacity-70">В этой категории пока ничего.</p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s, i) => (
            <ServiceCard key={s.id} service={s} accent={i % 3 === 1 ? "hot" : i % 3 === 2 ? "paper" : "acid"} />
          ))}
        </div>
      )}
    </div>
  );
}
