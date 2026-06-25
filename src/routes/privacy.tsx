import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Политика конфиденциальности — PROMPT/SHOP" }] }),
  component: Privacy,
});

function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="font-mono text-xs uppercase tracking-widest">/privacy</div>
      <h1 className="mt-2 font-display text-5xl">ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ</h1>
      <p className="mt-2 text-sm opacity-60">Редакция от {new Date().toLocaleDateString("ru-RU")}</p>

      <div className="prose mt-8 space-y-6 text-base leading-relaxed">
        <Block title="1. ОБЩЕЕ">
          Эта политика описывает, как PROMPT/SHOP (далее — «мы») обрабатывает персональные данные пользователей сайта.
          Используя сайт, вы соглашаетесь с условиями политики. Если не согласны — пожалуйста, не отправляйте заявку.
        </Block>
        <Block title="2. КАКИЕ ДАННЫЕ СОБИРАЕМ">
          <ul className="list-disc pl-6 space-y-1">
            <li>Имя, e-mail и/или телефон, Telegram-ник — из формы заказа.</li>
            <li>Текст комментария к заказу.</li>
            <li>Технические данные браузера (cookies, IP) — для аналитики и работы сайта.</li>
          </ul>
        </Block>
        <Block title="3. ЗАЧЕМ">
          <ul className="list-disc pl-6 space-y-1">
            <li>Связаться с вами по заявке и оказать услугу.</li>
            <li>Прислать чек, договор или акт, если потребуется.</li>
            <li>Улучшать сайт и услуги — обезличенно.</li>
          </ul>
        </Block>
        <Block title="4. КОМУ ПЕРЕДАЁМ">
          Никому, кроме случаев, прямо предусмотренных законом. Данные хранятся на серверах Lovable Cloud (Supabase, ЕС/США).
        </Block>
        <Block title="5. СРОК ХРАНЕНИЯ">
          Данные заявок храним до 3 лет после последней коммуникации. По запросу удалим в течение 7 дней.
        </Block>
        <Block title="6. ВАШИ ПРАВА">
          Вы можете запросить копию своих данных, их исправление или удаление. Напишите на hi@prompt.shop.
        </Block>
        <Block title="7. КОНТАКТЫ">
          По вопросам обработки данных — hi@prompt.shop.
        </Block>
      </div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="brutal-border bg-paper p-6">
      <h2 className="font-display text-xl">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
