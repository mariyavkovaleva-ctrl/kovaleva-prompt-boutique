import { createFileRoute } from "@tanstack/react-router";
import { Clock, FileText, RefreshCw, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/delivery")({
  head: () => ({
    meta: [
      { title: "Условия выполнения — PROMPT/SHOP" },
      { name: "description", content: "Сроки, формат сдачи, правки и гарантии по услугам." },
    ],
  }),
  component: Delivery,
});

function Delivery() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="font-mono text-xs uppercase tracking-widest">/delivery</div>
      <h1 className="mt-2 font-display text-5xl sm:text-7xl">УСЛОВИЯ <span className="bg-acid px-2">ВЫПОЛНЕНИЯ</span></h1>
      <p className="mt-4 text-lg">Все услуги — цифровые. Никаких курьеров и почты. Вот как и в какой форме вы получаете результат.</p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {[
          { i: Clock, t: "СРОКИ", d: "От 1 до 10 дней — указано в каждой карточке. Старт — после согласования брифа. Срочные заказы — +30% и обсуждаем индивидуально." },
          { i: FileText, t: "ФОРМАТ СДАЧИ", d: "Notion-страница, PDF, Google Docs или Figma — выбираете удобный. Промпты приходят с инструкцией: где применять, как настраивать, какие модели поддерживаются." },
          { i: RefreshCw, t: "ПРАВКИ", d: "1–2 итерации правок входят в стоимость (зависит от пакета). Концептуальные изменения после сдачи — отдельный заказ." },
          { i: ShieldCheck, t: "ГАРАНТИИ", d: "Если результат не работает на ваших задачах — переделываем или возвращаем оплату в течение 7 дней после сдачи." },
        ].map(({ i: Icon, t, d }) => (
          <div key={t} className="brutal-card p-6">
            <div className="flex h-12 w-12 items-center justify-center bg-ink text-acid"><Icon strokeWidth={3} /></div>
            <h2 className="mt-3 font-display text-2xl">{t}</h2>
            <p className="mt-2 opacity-80">{d}</p>
          </div>
        ))}
      </div>

      <section className="mt-12 brutal-card bg-ink p-8 text-paper">
        <h2 className="font-display text-3xl text-acid">КАК ПРОХОДИТ ЗАКАЗ</h2>
        <ol className="mt-6 space-y-4">
          {[
            "Вы оформляете заявку через корзину — без регистрации.",
            "Я связываюсь в течение 2 часов в рабочее время (10:00–20:00 МСК), уточняю задачу и контекст.",
            "Согласовываем бриф и финальную стоимость (если нужно дополнить пакет).",
            "Вы оплачиваете 100% / 50% — зависит от объёма.",
            "Работаю в указанные в карточке сроки. Промежуточные результаты показываю.",
            "Сдаю результат + инструкцию. Делаем правки.",
          ].map((s, i) => (
            <li key={i} className="flex gap-4">
              <span className="font-display text-2xl text-hot">{String(i + 1).padStart(2, "0")}</span>
              <span className="opacity-90">{s}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-8 brutal-card p-6">
        <h2 className="font-display text-2xl">ОПЛАТА</h2>
        <p className="mt-2 opacity-80">
          Принимаю оплату на расчётный счёт ИП (для юрлиц — с актами) или банковской картой.
          Для заказов от 50 000 ₽ возможна оплата по этапам.
        </p>
      </section>
    </div>
  );
}
