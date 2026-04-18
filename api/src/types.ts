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

export interface StockItem {
  sku: string;
  productId: string;
  quantity: number;
  warehouse: string;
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

export interface KnowledgeEntry {
  id: string;
  title: string;
  topic: string;
  body: string;
  anchor: string;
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

export interface ProductFilters {
  categorySlug?: string;
  q?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: "popular" | "price-asc" | "price-desc" | "rating" | "new";
  badge?: ProductBadge;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  avatarUrl: string;
  body: string;
  rating: number;
}
