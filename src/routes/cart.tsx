import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/types";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Корзина — PROMPT/SHOP" }] }),
  component: Cart,
});

const orderSchema = z.object({
  customer_name: z.string().trim().min(2, "Имя слишком короткое").max(80),
  contact: z.string().trim().min(5, "Укажите email или телефон").max(120),
  telegram: z.string().trim().max(80).optional().default(""),
  comment: z.string().trim().max(1000).optional().default(""),
});

function Cart() {
  const { items, remove, setQty, total, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ customer_name: "", contact: "", telegram: "", comment: "" });
  const [submitting, setSubmitting] = useState(false);

  const submit = async () => {
    if (items.length === 0) return;
    const parsed = orderSchema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("orders").insert({
      customer_name: parsed.data.customer_name,
      contact: parsed.data.contact,
      telegram: parsed.data.telegram,
      comment: parsed.data.comment,
      items: items as unknown as object,
      total,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Не удалось отправить заявку");
      return;
    }
    clear();
    toast.success("Заявка отправлена! Свяжусь в течение 2 часов.");
    navigate({ to: "/" });
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <ShoppingBag className="mx-auto h-16 w-16" strokeWidth={2} />
        <h1 className="mt-4 font-display text-5xl">КОРЗИНА ПУСТА</h1>
        <p className="mt-3 opacity-70">Зайдите в каталог и выберите услугу.</p>
        <Link to="/catalog" className="mt-8 inline-block brutal-border bg-acid px-6 py-4 font-display brutal-shadow">
          В КАТАЛОГ →
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-5xl sm:text-7xl">КОРЗИНА</h1>
      <p className="mt-2 opacity-70">{items.length} позиций. Оставьте контакт — свяжусь и оформим.</p>

      <div className="mt-10 grid gap-8 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4">
          {items.map((it) => (
            <div key={it.id} className="brutal-card flex items-center gap-4 p-4">
              <div className="text-4xl">{it.emoji}</div>
              <div className="flex-1">
                <Link to="/service/$slug" params={{ slug: it.slug }} className="font-display text-lg hover:text-hot">
                  {it.title}
                </Link>
                <div className="font-mono text-sm opacity-70">{formatPrice(it.price)} × {it.qty}</div>
              </div>
              <div className="flex items-center brutal-border">
                <button onClick={() => setQty(it.id, it.qty - 1)} className="px-2 py-1 hover:bg-acid"><Minus className="h-3 w-3" strokeWidth={3} /></button>
                <span className="px-3 font-display">{it.qty}</span>
                <button onClick={() => setQty(it.id, it.qty + 1)} className="px-2 py-1 hover:bg-acid"><Plus className="h-3 w-3" strokeWidth={3} /></button>
              </div>
              <div className="font-display text-lg w-24 text-right">{formatPrice(it.price * it.qty)}</div>
              <button onClick={() => remove(it.id)} className="brutal-border bg-paper p-2 hover:bg-destructive hover:text-paper">
                <Trash2 className="h-4 w-4" strokeWidth={3} />
              </button>
            </div>
          ))}
        </div>

        <aside className="md:sticky md:top-24 self-start">
          <div className="brutal-card p-6">
            <h2 className="font-display text-2xl">ОФОРМИТЬ ЗАЯВКУ</h2>
            <div className="mt-4 space-y-3">
              <Field label="ИМЯ *" value={form.customer_name} onChange={(v) => setForm({ ...form, customer_name: v })} />
              <Field label="EMAIL ИЛИ ТЕЛЕФОН *" value={form.contact} onChange={(v) => setForm({ ...form, contact: v })} />
              <Field label="TELEGRAM" value={form.telegram} onChange={(v) => setForm({ ...form, telegram: v })} placeholder="@username" />
              <div>
                <label className="font-mono text-xs uppercase tracking-widest">КОММЕНТАРИЙ</label>
                <textarea
                  value={form.comment}
                  onChange={(e) => setForm({ ...form, comment: e.target.value })}
                  rows={3}
                  className="mt-1 w-full brutal-border bg-paper p-3 outline-none focus:bg-acid/30"
                  placeholder="Опишите задачу, контекст, дедлайн..."
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t-[3px] border-ink pt-4">
              <span className="font-display">ИТОГО</span>
              <span className="font-display text-3xl">{formatPrice(total)}</span>
            </div>

            <button
              disabled={submitting}
              onClick={submit}
              className="mt-5 w-full brutal-border bg-hot py-4 font-display text-paper brutal-shadow disabled:opacity-60 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              {submitting ? "ОТПРАВЛЯЮ..." : "ОТПРАВИТЬ ЗАЯВКУ →"}
            </button>
            <p className="mt-3 text-xs opacity-60">
              Нажимая кнопку, вы соглашаетесь с{" "}
              <Link to="/offer" className="underline">офертой</Link> и{" "}
              <Link to="/privacy" className="underline">политикой</Link>.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <label className="font-mono text-xs uppercase tracking-widest">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full brutal-border bg-paper p-3 outline-none focus:bg-acid/30"
      />
    </div>
  );
}
