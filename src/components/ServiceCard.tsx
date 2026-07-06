import { Link } from "@tanstack/react-router";
import { ArrowRight, Plus } from "lucide-react";
import type { Service } from "@/lib/types";
import { CATEGORIES, formatPrice } from "@/lib/types";
import { useCart } from "@/hooks/useCart";
import { toast } from "sonner";

export function ServiceCard({ service, accent = "acid" }: { service: Service; accent?: "acid" | "hot" | "paper" }) {
  const { add } = useCart();
  const bg = accent === "hot" ? "bg-hot text-paper" : accent === "paper" ? "bg-paper" : "bg-acid";

  return (
    <article className={`group relative flex flex-col brutal-border ${bg} brutal-shadow transition-all hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_var(--ink)]`}>
      <div className="flex items-start justify-between border-b-[3px] border-ink p-4">
        <span className="font-mono text-[10px] uppercase tracking-widest">
          {CATEGORIES[service.category] ?? service.category}
        </span>
        <span className="text-3xl leading-none">{service.emoji}</span>
      </div>
      {service.image_url && (
        <Link to="/service/$slug" params={{ slug: service.slug }} className="block border-b-[3px] border-ink">
          <img src={service.image_url} alt={service.title} className="h-44 w-full object-cover" loading="lazy" />
        </Link>
      )}

      <div className="flex-1 p-5">
        <Link to="/service/$slug" params={{ slug: service.slug }} className="block">
          <h3 className="font-display text-xl leading-tight glitch">{service.title}</h3>
        </Link>
        <p className="mt-2 text-sm opacity-80">{service.tagline}</p>
      </div>

      <div className="flex items-center justify-between border-t-[3px] border-ink bg-paper p-4 text-ink">
        <div>
          <div className="font-display text-2xl">{formatPrice(service.price)}</div>
          <div className="font-mono text-[10px] uppercase">~{service.delivery_days} дн.</div>
        </div>
        <div className="flex gap-2">
          <Link
            to="/service/$slug"
            params={{ slug: service.slug }}
            className="brutal-border bg-paper p-2 hover:bg-acid"
            aria-label="Подробнее"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={3} />
          </Link>
          <button
            onClick={() => {
              add(service);
              toast.success(`${service.title} в корзине`);
            }}
            className="brutal-border bg-ink p-2 text-paper hover:bg-hot"
            aria-label="В корзину"
          >
            <Plus className="h-4 w-4" strokeWidth={3} />
          </button>
        </div>
      </div>
    </article>
  );
}
