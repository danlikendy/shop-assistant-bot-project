import {
  banners,
  categories,
  knowledge,
  orders,
  products,
  reviews,
  stock,
  testimonials,
} from "./seed.js";
import type { ProductFilters } from "./types.js";

const viewCounts = new Map<string, number>();
const sessionRecent = new Map<string, string[]>();

function bumpView(productId: string): void {
  viewCounts.set(productId, (viewCounts.get(productId) ?? 0) + 1);
}

export function recordProductView(sessionId: string | undefined, productId: string): void {
  bumpView(productId);
  if (!sessionId) return;
  const prev = sessionRecent.get(sessionId) ?? [];
  const next = [productId, ...prev.filter((id) => id !== productId)].slice(0, 12);
  sessionRecent.set(sessionId, next);
}

export function getCategories() {
  return categories;
}

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getBanners() {
  return banners;
}

export function getTestimonials() {
  return testimonials;
}

export function getProducts(filters: ProductFilters) {
  let list = [...products];

  if (filters.categorySlug) {
    const cat = categories.find((c) => c.slug === filters.categorySlug);
    if (cat) list = list.filter((p) => p.categoryId === cat.id);
  }

  if (filters.q?.trim()) {
    const qq = filters.q.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(qq) ||
        p.shortDescription.toLowerCase().includes(qq) ||
        p.sku.toLowerCase().includes(qq) ||
        p.tags.some((t) => t.toLowerCase().includes(qq)) ||
        p.brand.toLowerCase().includes(qq),
    );
  }

  if (typeof filters.minPrice === "number") {
    list = list.filter((p) => p.priceRub >= filters.minPrice!);
  }
  if (typeof filters.maxPrice === "number") {
    list = list.filter((p) => p.priceRub <= filters.maxPrice!);
  }
  if (filters.badge) {
    list = list.filter((p) => p.badges.includes(filters.badge!));
  }

  switch (filters.sort) {
    case "price-asc":
      list.sort((a, b) => a.priceRub - b.priceRub);
      break;
    case "price-desc":
      list.sort((a, b) => b.priceRub - a.priceRub);
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
      break;
    case "new":
      list.sort((a, b) => (b.badges.includes("NEW") ? 1 : 0) - (a.badges.includes("NEW") ? 1 : 0));
      break;
    case "popular":
    default:
      list.sort(
        (a, b) =>
          (viewCounts.get(b.id) ?? 0) - (viewCounts.get(a.id) ?? 0) ||
          b.reviewsCount - a.reviewsCount,
      );
  }

  return list;
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function getSimilar(productId: string, limit = 6) {
  const base = getProductById(productId);
  if (!base) return [];

  const byRelated = base.relatedIds
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const sameCat = products.filter(
    (p) => p.categoryId === base.categoryId && p.id !== base.id && !base.relatedIds.includes(p.id),
  );

  const scored = sameCat
    .map((p) => ({ p, score: viewCounts.get(p.id) ?? 0 }))
    .sort((a, b) => b.score - a.score || b.p.rating - a.p.rating);

  const merged = [...byRelated];
  for (const { p } of scored) {
    if (merged.length >= limit) break;
    if (!merged.find((x) => x.id === p.id)) merged.push(p);
  }
  for (const p of products) {
    if (merged.length >= limit) break;
    if (p.id !== base.id && !merged.find((x) => x.id === p.id)) merged.push(p);
  }

  return merged.slice(0, limit);
}

export function getPopular(limit = 8) {
  return [...products]
    .map((p) => ({ p, n: (viewCounts.get(p.id) ?? 0) * 5 + p.reviewsCount }))
    .sort((a, b) => b.n - a.n)
    .slice(0, limit)
    .map(({ p }) => p);
}

export function getNewArrivals(limit = 4) {
  return products.filter((p) => p.badges.includes("NEW")).slice(0, limit);
}

export function getOnSale(limit = 4) {
  return products.filter((p) => p.oldPriceRub !== null || p.badges.includes("SALE")).slice(0, limit);
}

export function getStock(sku: string) {
  return stock.find((s) => s.sku.toLowerCase() === sku.trim().toLowerCase());
}

export function getStockByProductId(productId: string) {
  const p = getProductById(productId);
  if (!p) return undefined;
  return getStock(p.sku);
}

export function getOrder(orderNumber: string) {
  const norm = orderNumber.trim().toUpperCase();
  return orders.find((o) => o.orderNumber.toUpperCase() === norm);
}

export function getRecentOrders(limit = 4) {
  return [...orders]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, limit);
}

export function getReviewsByProduct(productId: string) {
  return reviews[productId] ?? [];
}

export function getKnowledge(topic?: string) {
  if (!topic) return knowledge;
  return knowledge.filter((k) => k.topic === topic || k.id.includes(topic));
}

export function searchKnowledgeSnippet(query: string): string | null {
  const q = query.toLowerCase();
  if (q.includes("достав") || q.includes("самовывоз") || q.includes("получен")) {
    const k = knowledge.find((e) => e.topic === "delivery");
    if (k) return `${k.title}\n\n${k.body}`;
  }
  if (q.includes("возврат") || q.includes("обмен") || q.includes("вернуть")) {
    const k = knowledge.find((e) => e.topic === "returns");
    if (k) return `${k.title}\n\n${k.body}`;
  }
  if (q.includes("оплат") || q.includes("карт") || q.includes("чек")) {
    const k = knowledge.find((e) => e.topic === "payment");
    if (k) return `${k.title}\n\n${k.body}`;
  }
  if (q.includes("гаранти") || q.includes("брак") || q.includes("сервис")) {
    const k = knowledge.find((e) => e.topic === "warranty");
    if (k) return `${k.title}\n\n${k.body}`;
  }
  if (q.includes("размер") || q.includes("подобрат")) {
    const k = knowledge.find((e) => e.topic === "size");
    if (k) return `${k.title}\n\n${k.body}`;
  }
  if (q.includes("контакт") || q.includes("поддержк") || q.includes("оператор")) {
    const k = knowledge.find((e) => e.topic === "general");
    if (k) return `${k.title}\n\n${k.body}`;
  }
  return null;
}
