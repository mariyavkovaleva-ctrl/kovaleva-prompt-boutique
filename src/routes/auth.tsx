import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Вход — PROMPT/SHOP" }] }),
  component: Auth,
});

function Auth() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate({ to: "/admin" });
  }, [user, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("С возвращением");
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
        toast.success("Аккаунт создан. Заходите.");
      }
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Ошибка");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-16 sm:px-6">
      <div className="font-mono text-xs uppercase tracking-widest">/auth</div>
      <h1 className="mt-2 font-display text-5xl">{mode === "login" ? "ВХОД" : "РЕГИСТРАЦИЯ"}</h1>
      <p className="mt-2 opacity-70">Доступ к панели администратора.</p>

      <form onSubmit={submit} className="mt-8 brutal-card space-y-4 p-6">
        <div>
          <label className="font-mono text-xs uppercase tracking-widest">EMAIL</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full brutal-border bg-paper p-3 outline-none focus:bg-acid/30" />
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-widest">ПАРОЛЬ</label>
          <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full brutal-border bg-paper p-3 outline-none focus:bg-acid/30" />
        </div>
        <button disabled={busy} className="w-full brutal-border bg-ink py-3 font-display text-paper brutal-shadow-acid disabled:opacity-60">
          {busy ? "..." : mode === "login" ? "ВОЙТИ" : "СОЗДАТЬ АККАУНТ"}
        </button>
        <button type="button" onClick={() => setMode(mode === "login" ? "signup" : "login")} className="block w-full text-center text-sm underline decoration-hot underline-offset-4">
          {mode === "login" ? "Нет аккаунта? Регистрация" : "Уже есть аккаунт? Войти"}
        </button>
      </form>
    </div>
  );
}
