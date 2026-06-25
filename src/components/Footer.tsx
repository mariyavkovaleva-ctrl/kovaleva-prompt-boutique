import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-24 border-t-[3px] border-ink bg-ink text-paper">
      <div className="tape h-3" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="font-display text-2xl text-acid">PROMPT/SHOP</div>
          <p className="mt-3 text-sm text-paper/70">
            Магазин промптов и AI-услуг. Без вебинаров. Без воды. С результатом за пару дней.
          </p>
        </div>
        <div>
          <div className="font-display text-sm tracking-wider text-acid">НАВИГАЦИЯ</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/catalog" className="hover:text-acid">Каталог</Link></li>
            <li><Link to="/cart" className="hover:text-acid">Корзина</Link></li>
            <li><Link to="/delivery" className="hover:text-acid">Условия выполнения</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-display text-sm tracking-wider text-acid">ДОКУМЕНТЫ</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/offer" className="hover:text-acid">Публичная оферта</Link></li>
            <li><Link to="/privacy" className="hover:text-acid">Политика конфиденциальности</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-display text-sm tracking-wider text-acid">СВЯЗАТЬСЯ</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="https://t.me/" className="hover:text-acid">Telegram</a></li>
            <li><a href="mailto:hi@prompt.shop" className="hover:text-acid">hi@prompt.shop</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10 px-4 py-4 text-center text-xs text-paper/50 sm:px-6">
        © {new Date().getFullYear()} PROMPT/SHOP. Все промпты защищены здравым смыслом.
      </div>
    </footer>
  );
}
