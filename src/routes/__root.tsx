import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CartProvider } from "../hooks/useCart";
import { AuthProvider } from "../hooks/useAuth";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-4">
      <div className="font-display text-[10rem] leading-none">404</div>
      <p className="mt-2 font-display text-xl">ПРОМПТА НЕ НАЙДЕНО</p>
      <Link to="/" className="mt-6 brutal-border bg-acid px-6 py-3 font-display brutal-shadow">НА ГЛАВНУЮ</Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-4 text-center">
      <div className="font-display text-5xl text-hot">ОЙ.</div>
      <p className="mt-3 max-w-md">Что-то сломалось. Попробуйте ещё раз.</p>
      <button
        onClick={() => { router.invalidate(); reset(); }}
        className="mt-6 brutal-border bg-ink px-6 py-3 font-display text-paper brutal-shadow"
      >
        ПЕРЕЗАГРУЗИТЬ
      </button>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "PROMPT/SHOP — магазин промптов и AI-услуг" },
      { name: "description", content: "Кастомные промпты, Custom GPT, AI-аудит и воркшопы. Без воды. С результатом." },
      { property: "og:title", content: "PROMPT/SHOP — магазин промптов и AI-услуг" },
      { property: "og:description", content: "Кастомные промпты, Custom GPT, AI-аудит и воркшопы. Без воды. С результатом." },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "PROMPT/SHOP — магазин промптов и AI-услуг" },
      { name: "twitter:description", content: "Кастомные промпты, Custom GPT, AI-аудит и воркшопы. Без воды. С результатом." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/48e0c66a-32a8-4521-a6a1-be4895d54052/id-preview-83f24ed9--120ee197-4e57-4a94-a980-a5c82671dde6.lovable.app-1782371791641.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/48e0c66a-32a8-4521-a6a1-be4895d54052/id-preview-83f24ed9--120ee197-4e57-4a94-a980-a5c82671dde6.lovable.app-1782371791641.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Hind:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <div className="flex min-h-screen flex-col bg-paper">
            <Header />
            <main className="flex-1"><Outlet /></main>
            <Footer />
          </div>
          <Toaster position="top-center" toastOptions={{ className: "brutal-border bg-paper font-display" }} />
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
