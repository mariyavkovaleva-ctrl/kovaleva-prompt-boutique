import { Link } from "@tanstack/react-router";
import { ShoppingBag, Menu, X, Zap } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";

const NAV = [
  { to: "/", label: "ГЛАВНАЯ" },
  { to: "/catalog", label: "КАТАЛОГ" },
  { to: "/delivery", label: "ДОСТАВКА" },
  { to: "/offer", label: "ОФЕРТА" },
];

export function Header() {
  const { count } = useCart();
  const { isAdmin } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-paper">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-display text-xl sm:text-2xl">
          <span className="flex h-9 w-9 items-center justify-center bg-ink text-acid">
            <Zap className="h-5 w-5" strokeWidth={3} />
          </span>
          PROMPT/SHOP
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="px-3 py-2 font-display text-sm tracking-wider hover:bg-acid"
              activeProps={{ className: "px-3 py-2 font-display text-sm tracking-wider bg-ink text-paper" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              to="/admin"
              className="px-3 py-2 font-display text-sm tracking-wider bg-hot text-paper hover:opacity-90"
            >
              АДМИН
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            className="relative flex items-center gap-2 brutal-border bg-acid px-3 py-2 font-display text-sm brutal-shadow hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={3} />
            <span className="hidden sm:inline">КОРЗИНА</span>
            {count > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center bg-ink px-1 text-xs text-paper">
                {count}
              </span>
            )}
          </Link>
          <button
            className="brutal-border bg-paper p-2 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Меню"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t-[3px] border-ink bg-paper md:hidden">
          <div className="flex flex-col p-2">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-3 py-3 font-display text-sm tracking-wider border-b-2 border-ink/10 hover:bg-acid"
              >
                {n.label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="px-3 py-3 font-display text-sm tracking-wider bg-hot text-paper"
              >
                АДМИНКА
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
