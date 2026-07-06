import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { Pencil, Plus, Trash2, LogOut, Upload, ImageOff } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { formatPrice, type Order, type Service } from "@/lib/types";
import { toast } from "sonner";

const STATUS_LABELS: Record<string, string> = {
  new: "НОВАЯ",
  in_progress: "В РАБОТЕ",
  done: "ВЫПОЛНЕНА",
  cancelled: "ОТМЕНА",
};
const STATUS_COLORS: Record<string, string> = {
  new: "bg-acid text-ink",
  in_progress: "bg-hot text-paper",
  done: "bg-ink text-acid",
  cancelled: "bg-paper text-ink opacity-60",
};

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Админка — PROMPT/SHOP" }] }),
  component: Admin,
});

type Tab = "orders" | "services";

function Admin() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("orders");

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth" });
  }, [user, loading, navigate]);

  if (loading) return <div className="p-12 font-display text-2xl">ЗАГРУЗКА...</div>;
  if (!user) return null;

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-5xl">НЕТ ДОСТУПА</h1>
        <p className="mt-3 opacity-70">Ваш ID: <code className="bg-acid px-1 font-mono">{user.id}</code></p>
        <p className="mt-2 opacity-70">Чтобы получить доступ — добавьте строку в таблицу <code className="bg-acid px-1 font-mono">user_roles</code> с вашим user_id и ролью <b>admin</b>.</p>
        <button onClick={() => { signOut(); navigate({ to: "/" }); }} className="mt-6 brutal-border bg-ink px-4 py-2 font-display text-paper brutal-shadow">
          ВЫЙТИ
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="font-mono text-xs uppercase tracking-widest">/admin</div>
          <h1 className="font-display text-5xl">ПАНЕЛЬ</h1>
        </div>
        <button onClick={() => { signOut(); navigate({ to: "/" }); }} className="brutal-border bg-paper p-2 hover:bg-hot hover:text-paper" title="Выйти">
          <LogOut className="h-5 w-5" strokeWidth={3} />
        </button>
      </div>

      <div className="mt-8 flex gap-2">
        {(["orders", "services"] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`brutal-border px-4 py-2 font-display ${tab === t ? "bg-ink text-paper" : "bg-paper hover:bg-acid"}`}>
            {t === "orders" ? "ЗАЯВКИ" : "УСЛУГИ"}
          </button>
        ))}
      </div>

      <div className="mt-8">{tab === "orders" ? <OrdersTab /> : <ServicesTab />}</div>
    </div>
  );
}


function OrdersTab() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState<string>("all");
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as unknown as Order[];
    },
  });

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Статус обновлён");
    qc.invalidateQueries({ queryKey: ["orders"] });
  };

  const del = async (id: string) => {
    if (!confirm("Удалить заявку?")) return;
    const { error } = await supabase.from("orders").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Удалено");
    qc.invalidateQueries({ queryKey: ["orders"] });
  };

  if (isLoading) return <div>Загрузка...</div>;

  const counts: Record<string, number> = { all: orders.length };
  for (const o of orders) counts[o.status] = (counts[o.status] ?? 0) + 1;
  const visible = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {(["all", "new", "in_progress", "done", "cancelled"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`brutal-border px-3 py-1 font-mono text-xs uppercase ${filter === s ? "bg-ink text-paper" : "bg-paper hover:bg-acid"}`}
          >
            {s === "all" ? "ВСЕ" : STATUS_LABELS[s]} <span className="opacity-60">· {counts[s] ?? 0}</span>
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="brutal-card p-10 text-center font-display text-2xl">ЗАЯВОК НЕТ</div>
      ) : (
        <div className="space-y-4">
          {visible.map((o) => (
            <div key={o.id} className="brutal-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`brutal-border px-2 py-0.5 font-mono text-[10px] ${STATUS_COLORS[o.status] ?? "bg-paper"}`}>
                      {STATUS_LABELS[o.status] ?? o.status}
                    </span>
                    <div className="font-display text-xl">{o.customer_name}</div>
                  </div>
                  <div className="mt-1 font-mono text-sm opacity-70">{o.contact}{o.telegram && ` · ${o.telegram}`}</div>
                  <div className="font-mono text-xs opacity-50">{new Date(o.created_at).toLocaleString("ru-RU")}</div>
                </div>
                <div className="text-right">
                  <div className="font-display text-2xl">{formatPrice(o.total)}</div>
                  <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)} className="mt-1 brutal-border bg-paper p-1 font-mono text-xs">
                    {Object.keys(STATUS_LABELS).map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
                  </select>
                </div>
              </div>
              <div className="mt-3 border-t-[3px] border-ink pt-3">
                <div className="font-mono text-xs uppercase opacity-70">ПОЗИЦИИ</div>
                <ul className="mt-1 space-y-1 text-sm">
                  {o.items.map((it) => (
                    <li key={it.id}>{it.emoji} {it.title} — {it.qty} × {formatPrice(it.price)}</li>
                  ))}
                </ul>
              </div>
              {o.comment && (
                <div className="mt-3 brutal-border bg-acid/30 p-3 text-sm"><b>Комментарий:</b> {o.comment}</div>
              )}
              <button onClick={() => del(o.id)} className="mt-3 inline-flex items-center gap-1 text-sm text-destructive hover:underline">
                <Trash2 className="h-3 w-3" /> удалить
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const empty: Partial<Service> = {
  slug: "", title: "", tagline: "", description: "", price: 0, delivery_days: 3,
  category: "prompts", emoji: "⚡", features: [], is_active: true, image_url: "",
};

function ServicesTab() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Partial<Service> | null>(null);

  const { data: services = [] } = useQuery({
    queryKey: ["admin-services"],
    queryFn: async () => {
      const { data, error } = await supabase.from("services").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as unknown as Service[];
    },
  });

  const save = async () => {
    if (!editing) return;
    const payload = {
      slug: editing.slug,
      title: editing.title,
      tagline: editing.tagline,
      description: editing.description,
      price: Number(editing.price),
      delivery_days: Number(editing.delivery_days),
      category: editing.category,
      emoji: editing.emoji,
      features: editing.features ?? [],
      is_active: editing.is_active ?? true,
      image_url: editing.image_url ?? "",
    };
    const { error } = editing.id
      ? await supabase.from("services").update(payload).eq("id", editing.id)
      : await supabase.from("services").insert(payload as never);
    if (error) return toast.error(error.message);
    toast.success("Сохранено");
    setEditing(null);
    qc.invalidateQueries({ queryKey: ["admin-services"] });
    qc.invalidateQueries({ queryKey: ["services", "featured"] });
    qc.invalidateQueries({ queryKey: ["services", "all"] });
  };

  const del = async (id: string) => {
    if (!confirm("Удалить услугу?")) return;
    const { error } = await supabase.from("services").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Удалено");
    qc.invalidateQueries({ queryKey: ["admin-services"] });
  };

  return (
    <div>
      <button onClick={() => setEditing(empty)} className="mb-6 inline-flex items-center gap-2 brutal-border bg-acid px-4 py-2 font-display brutal-shadow">
        <Plus strokeWidth={3} className="h-4 w-4" /> ДОБАВИТЬ УСЛУГУ
      </button>

      <div className="grid gap-4 md:grid-cols-2">
        {services.map((s) => (
          <div key={s.id} className="brutal-card p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-display text-lg">{s.emoji} {s.title}</div>
                <div className="font-mono text-xs opacity-70">/{s.slug} · {formatPrice(s.price)} · {s.delivery_days} дн.</div>
                <div className="mt-1 text-sm opacity-80">{s.tagline}</div>
                {!s.is_active && <span className="mt-2 inline-block bg-hot px-2 text-xs text-paper">СКРЫТО</span>}
              </div>
              <div className="flex gap-1">
                <button onClick={() => setEditing(s)} className="brutal-border bg-paper p-2 hover:bg-acid"><Pencil className="h-4 w-4" strokeWidth={3} /></button>
                <button onClick={() => del(s.id)} className="brutal-border bg-paper p-2 hover:bg-destructive hover:text-paper"><Trash2 className="h-4 w-4" strokeWidth={3} /></button>
              </div>
            </div>
            <Link to="/service/$slug" params={{ slug: s.slug }} className="mt-2 inline-block text-xs underline">посмотреть карточку →</Link>
          </div>
        ))}
      </div>

      {editing && <Editor value={editing} onChange={setEditing} onSave={save} onCancel={() => setEditing(null)} />}
    </div>
  );
}

function Editor({ value, onChange, onSave, onCancel }: { value: Partial<Service>; onChange: (v: Partial<Service>) => void; onSave: () => void; onCancel: () => void }) {
  const set = <K extends keyof Service>(k: K, v: Service[K] | unknown) => onChange({ ...value, [k]: v as Service[K] });
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const uploadImage = async (file: File) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return toast.error("Файл больше 5 МБ");
    setUploading(true);
    try {
      const ext = file.name.split(".").pop() || "jpg";
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await supabase.storage.from("service-images").upload(path, file, {
        contentType: file.type, upsert: false,
      });
      if (upErr) throw upErr;
      const { data, error: sErr } = await supabase.storage.from("service-images").createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
      if (sErr) throw sErr;
      set("image_url", data.signedUrl);
      toast.success("Фото загружено");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Ошибка загрузки");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-auto bg-ink/70 p-4 sm:p-10">
      <div className="w-full max-w-2xl brutal-card p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl">{value.id ? "РЕДАКТИРОВАТЬ" : "НОВАЯ УСЛУГА"}</h3>
          <button onClick={onCancel} className="brutal-border bg-paper px-2 py-1 font-display">✕</button>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Inp label="EMOJI" value={value.emoji ?? ""} onChange={(v) => set("emoji", v)} />
          <Inp label="SLUG" value={value.slug ?? ""} onChange={(v) => set("slug", v)} />
          <div className="sm:col-span-2">
            <label className="font-mono text-xs uppercase tracking-widest">ФОТО УСЛУГИ</label>
            <div className="mt-1 flex items-start gap-3">
              <div className="brutal-border h-28 w-28 shrink-0 overflow-hidden bg-paper flex items-center justify-center">
                {value.image_url
                  ? <img src={value.image_url} alt="" className="h-full w-full object-cover" />
                  : <ImageOff className="h-8 w-8 opacity-40" />}
              </div>
              <div className="flex flex-col gap-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) void uploadImage(f); }}
                  className="hidden"
                />
                <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className="brutal-border bg-acid px-3 py-2 font-display text-sm brutal-shadow inline-flex items-center gap-2 disabled:opacity-50">
                  <Upload className="h-4 w-4" strokeWidth={3} /> {uploading ? "ЗАГРУЗКА..." : "ЗАГРУЗИТЬ С КОМПЬЮТЕРА"}
                </button>
                {value.image_url && (
                  <button type="button" onClick={() => set("image_url", "")} className="text-xs underline text-destructive self-start">убрать фото</button>
                )}
                <div className="font-mono text-[10px] opacity-60">JPG / PNG / WebP, до 5 МБ</div>
              </div>
            </div>
          </div>
          <Inp label="НАЗВАНИЕ" value={value.title ?? ""} onChange={(v) => set("title", v)} cls="sm:col-span-2" />
          <Inp label="СЛОГАН" value={value.tagline ?? ""} onChange={(v) => set("tagline", v)} cls="sm:col-span-2" />
          <Inp label="ЦЕНА" type="number" value={String(value.price ?? 0)} onChange={(v) => set("price", Number(v))} />
          <Inp label="ДНЕЙ" type="number" value={String(value.delivery_days ?? 0)} onChange={(v) => set("delivery_days", Number(v))} />
          <div className="sm:col-span-2">
            <label className="font-mono text-xs uppercase tracking-widest">КАТЕГОРИЯ</label>
            <select value={value.category ?? "prompts"} onChange={(e) => set("category", e.target.value)} className="mt-1 w-full brutal-border bg-paper p-3">
              {["prompts", "agents", "consulting", "content", "general"].map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="font-mono text-xs uppercase tracking-widest">ОПИСАНИЕ</label>
            <textarea value={value.description ?? ""} onChange={(e) => set("description", e.target.value)} rows={4} className="mt-1 w-full brutal-border bg-paper p-3" />
          </div>
          <div className="sm:col-span-2">
            <label className="font-mono text-xs uppercase tracking-widest">ФИЧИ (по одной в строке)</label>
            <textarea
              value={(value.features ?? []).join("\n")}
              onChange={(e) => set("features", e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))}
              rows={4}
              className="mt-1 w-full brutal-border bg-paper p-3"
            />
          </div>
          <label className="flex items-center gap-2 sm:col-span-2">
            <input type="checkbox" checked={value.is_active ?? true} onChange={(e) => set("is_active", e.target.checked)} />
            <span className="font-mono text-xs uppercase">АКТИВНА (показывать на сайте)</span>
          </label>
        </div>
        <div className="mt-6 flex gap-3">
          <button onClick={onSave} className="brutal-border bg-ink px-6 py-3 font-display text-paper brutal-shadow-acid">СОХРАНИТЬ</button>
          <button onClick={onCancel} className="brutal-border bg-paper px-6 py-3 font-display">ОТМЕНА</button>
        </div>
      </div>
    </div>
  );
}

function Inp({ label, value, onChange, type = "text", cls = "" }: { label: string; value: string; onChange: (v: string) => void; type?: string; cls?: string }) {
  return (
    <div className={cls}>
      <label className="font-mono text-xs uppercase tracking-widest">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full brutal-border bg-paper p-3 outline-none focus:bg-acid/30" />
    </div>
  );
}
