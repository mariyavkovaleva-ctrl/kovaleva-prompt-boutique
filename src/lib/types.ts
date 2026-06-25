export type Service = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  price: number;
  delivery_days: number;
  category: string;
  features: string[];
  emoji: string;
  is_active: boolean;
  image_url: string;
  created_at: string;
  updated_at: string;
};

export type CartItem = {
  id: string;
  slug: string;
  title: string;
  emoji: string;
  price: number;
  qty: number;
};

export type Order = {
  id: string;
  customer_name: string;
  contact: string;
  telegram: string;
  items: CartItem[];
  total: number;
  comment: string;
  status: string;
  created_at: string;
};

export const CATEGORIES: Record<string, string> = {
  prompts: "ПРОМПТЫ",
  agents: "АГЕНТЫ",
  consulting: "КОНСАЛТ",
  content: "КОНТЕНТ",
  general: "ВСЁ ОСТАЛЬНОЕ",
};

export function formatPrice(v: number): string {
  return new Intl.NumberFormat("ru-RU").format(Math.round(v)) + " ₽";
}
