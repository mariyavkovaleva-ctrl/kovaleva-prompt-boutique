import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/offer")({
  head: () => ({ meta: [{ title: "Публичная оферта — PROMPT/SHOP" }] }),
  component: Offer,
});

function Offer() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="font-mono text-xs uppercase tracking-widest">/offer</div>
      <h1 className="mt-2 font-display text-5xl">ПУБЛИЧНАЯ ОФЕРТА</h1>
      <p className="mt-2 text-sm opacity-60">Редакция от {new Date().toLocaleDateString("ru-RU")}</p>

      <div className="mt-8 space-y-6">
        <Block title="1. ПРЕДМЕТ">
          Исполнитель оказывает Заказчику услуги в области промпт-инженерии и AI-консалтинга в соответствии с описанием в карточке услуги на сайте prompt.shop. Заказчик оплачивает услуги.
        </Block>
        <Block title="2. АКЦЕПТ">
          Акцептом оферты является оформление заявки через корзину и оплата выставленного счёта. С этого момента Договор считается заключённым.
        </Block>
        <Block title="3. СТОИМОСТЬ И ПОРЯДОК ОПЛАТЫ">
          Стоимость указана в карточке услуги. Оплата — в течение 3 рабочих дней после согласования брифа. Для услуг от 50 000 ₽ возможна поэтапная оплата.
        </Block>
        <Block title="4. СРОКИ">
          Срок выполнения указан в карточке услуги и отсчитывается с момента поступления оплаты и согласования брифа.
        </Block>
        <Block title="5. ПРИЁМКА И ПРАВКИ">
          Заказчик принимает результат в течение 3 рабочих дней. Если в этот срок мотивированный отказ не направлен — услуга считается оказанной. В стоимость входит 1–2 итерации правок (зависит от пакета).
        </Block>
        <Block title="6. ОТВЕТСТВЕННОСТЬ">
          Исполнитель не несёт ответственности за решения Заказчика, принятые на основе результата. Ответственность Исполнителя ограничена стоимостью услуги.
        </Block>
        <Block title="7. ВОЗВРАТ">
          Если результат не соответствует описанию услуги — Исполнитель дорабатывает или возвращает оплату в течение 7 дней после сдачи.
        </Block>
        <Block title="8. ИНТЕЛЛЕКТУАЛЬНАЯ СОБСТВЕННОСТЬ">
          После полной оплаты исключительное право на результат (промпты, документы) переходит к Заказчику. Исполнитель вправе использовать обезличенные кейсы в портфолио.
        </Block>
        <Block title="9. КОНТАКТЫ">
          hi@prompt.shop · Telegram @prompt_shop
        </Block>
      </div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="brutal-border bg-paper p-6">
      <h2 className="font-display text-xl">{title}</h2>
      <div className="mt-3 leading-relaxed">{children}</div>
    </section>
  );
}
