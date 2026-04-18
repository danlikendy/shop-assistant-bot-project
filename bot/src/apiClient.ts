export interface ApiProduct {
  id: string;
  sku: string;
  slug: string;
  name: string;
  brand: string;
  shortDescription: string;
  priceRub: number;
  oldPriceRub: number | null;
  sizes: string[];
  rating: number;
  reviewsCount: number;
  badges: string[];
  images: { url: string; alt: string }[];
  categoryId: string;
}

export interface ApiCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface ApiOrder {
  orderNumber: string;
  status: string;
  statusLabel: string;
  statusDetail: string;
  pickupPoint: string;
  items: { name: string; sku: string; qty: number; priceRub: number; size: string }[];
  totalRub: number;
  customerName: string;
  timeline: { date: string; status: string; detail: string }[];
  updatedAt: string;
}

export interface ApiStock {
  sku: string;
  quantity: number;
  warehouse: string;
}

export interface ApiKnowledgeSnippet {
  text: string;
}

export class ShopApi {
  constructor(private baseUrl: string) {}

  private async get<T>(path: string): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`);
    if (!res.ok) throw new Error(`API ${path} ${res.status}`);
    return res.json() as Promise<T>;
  }

  categories(): Promise<ApiCategory[]> {
    return this.get<ApiCategory[]>(`/api/catalog/categories`);
  }

  products(params: { category?: string; q?: string; limit?: number } = {}): Promise<ApiProduct[]> {
    const q = new URLSearchParams();
    if (params.category) q.set("category", params.category);
    if (params.q) q.set("q", params.q);
    const qs = q.toString();
    return this.get<ApiProduct[]>(`/api/catalog/products${qs ? `?${qs}` : ""}`);
  }

  productBySlug(slug: string): Promise<ApiProduct> {
    return this.get<ApiProduct>(`/api/catalog/products/${encodeURIComponent(slug)}`);
  }

  order(num: string): Promise<ApiOrder> {
    return this.get<ApiOrder>(`/api/orders/${encodeURIComponent(num)}`);
  }

  stock(sku: string): Promise<ApiStock> {
    return this.get<ApiStock>(`/api/stock/${encodeURIComponent(sku)}`);
  }

  popular(limit = 5): Promise<ApiProduct[]> {
    return this.get<ApiProduct[]>(`/api/recommendations/popular?limit=${limit}`);
  }

  newArrivals(limit = 5): Promise<ApiProduct[]> {
    return this.get<ApiProduct[]>(`/api/recommendations/new?limit=${limit}`);
  }

  knowledgeSnippet(q: string): Promise<ApiKnowledgeSnippet | null> {
    return this.get<ApiKnowledgeSnippet>(`/api/knowledge/snippet?q=${encodeURIComponent(q)}`).catch(
      () => null,
    );
  }
}
