export type ProductBadge = "NEW" | "HIT" | "SALE" | "LIMITED";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  heroImage: string;
}

export interface ProductImage {
  url: string;
  alt: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  brand: string;
  shortDescription: string;
  description: string;
  specs: { label: string; value: string }[];
  categoryId: string;
  priceRub: number;
  oldPriceRub: number | null;
  sizes: string[];
  colors: { name: string; hex: string }[];
  images: ProductImage[];
  rating: number;
  reviewsCount: number;
  badges: ProductBadge[];
  relatedIds: string[];
  tags: string[];
}

export interface Review {
  id: string;
  author: string;
  authorInitials: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
}

export interface OrderItem {
  name: string;
  sku: string;
  imageUrl: string;
  qty: number;
  priceRub: number;
  size: string;
}

export interface OrderTimelineEntry {
  date: string;
  status: string;
  detail: string;
}

export interface Order {
  orderNumber: string;
  status: "created" | "processing" | "ready" | "completed" | "cancelled";
  statusLabel: string;
  statusDetail: string;
  pickupPoint: string;
  items: OrderItem[];
  totalRub: number;
  customerName: string;
  timeline: OrderTimelineEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  imageUrl: string;
  accentColor: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  avatarUrl: string;
  body: string;
  rating: number;
}

export interface StockItem {
  sku: string;
  productId: string;
  quantity: number;
  warehouse: string;
}

export interface PublicConfig {
  shopName: string;
  telegramBotUsername: string | null;
  supportEmail: string;
  phone: string;
  pickupAddress: string;
  workingHours: string;
}

export interface HomePayload {
  banners: Banner[];
  popular: Product[];
  newArrivals: Product[];
  onSale: Product[];
  testimonials: Testimonial[];
  categories: Category[];
}

const BASE = "/api";

async function get<T>(url: string): Promise<T> {
  const res = await fetch(BASE + url, { credentials: "include" });
  if (!res.ok) throw new Error(`GET ${url} ${res.status}`);
  return res.json();
}

async function post<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(BASE + url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    credentials: "include",
  });
  if (!res.ok) throw new Error(`POST ${url} ${res.status}`);
  return res.json();
}

export const api = {
  home: () => get<HomePayload>("/storefront/home"),
  categories: () => get<Category[]>("/catalog/categories"),
  products: (params: {
    category?: string;
    q?: string;
    minPrice?: number;
    maxPrice?: number;
    sort?: "popular" | "price-asc" | "price-desc" | "rating" | "new";
    badge?: ProductBadge;
  }) => {
    const q = new URLSearchParams();
    if (params.category) q.set("category", params.category);
    if (params.q) q.set("q", params.q);
    if (typeof params.minPrice === "number") q.set("minPrice", String(params.minPrice));
    if (typeof params.maxPrice === "number") q.set("maxPrice", String(params.maxPrice));
    if (params.sort) q.set("sort", params.sort);
    if (params.badge) q.set("badge", params.badge);
    const qs = q.toString();
    return get<Product[]>(`/catalog/products${qs ? `?${qs}` : ""}`);
  },
  product: (slug: string, sessionId?: string) => {
    const qs = sessionId ? `?sessionId=${encodeURIComponent(sessionId)}` : "";
    return get<Product>(`/catalog/products/${encodeURIComponent(slug)}${qs}`);
  },
  similar: (slug: string, limit = 6) =>
    get<Product[]>(`/catalog/products/${encodeURIComponent(slug)}/similar?limit=${limit}`),
  reviews: (slug: string) =>
    get<Review[]>(`/catalog/products/${encodeURIComponent(slug)}/reviews`),
  popular: (limit = 8) => get<Product[]>(`/recommendations/popular?limit=${limit}`),
  newArrivals: (limit = 8) => get<Product[]>(`/recommendations/new?limit=${limit}`),
  onSale: (limit = 8) => get<Product[]>(`/recommendations/sale?limit=${limit}`),
  order: (orderNumber: string) => get<Order>(`/orders/${encodeURIComponent(orderNumber)}`),
  recentOrders: () => get<Order[]>(`/orders`),
  stock: (sku: string) => get<StockItem>(`/stock/${encodeURIComponent(sku)}`),
  stockByProductId: (productId: string) =>
    get<StockItem>(`/stock/by-product/${encodeURIComponent(productId)}`),
  trackView: (productId: string, sessionId: string) =>
    post<{ ok: true }>(`/events/product-view`, { productId, sessionId }),
  config: () => get<PublicConfig>(`/config/public`),
};
