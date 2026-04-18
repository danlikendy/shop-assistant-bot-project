import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../.env") });
dotenv.config({ path: path.resolve(__dirname, "../.env") });

import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import {
  getBanners,
  getCategories,
  getCategoryBySlug,
  getKnowledge,
  getNewArrivals,
  getOnSale,
  getOrder,
  getPopular,
  getProductBySlug,
  getProducts,
  getRecentOrders,
  getReviewsByProduct,
  getSimilar,
  getStock,
  getStockByProductId,
  getTestimonials,
  recordProductView,
  searchKnowledgeSnippet,
} from "./store.js";
import type { ProductBadge } from "./types.js";

const app = express();
const port = Number(process.env.PORT) || 4000;

app.use(express.json({ limit: "64kb" }));

const corsOrigins = process.env.CORS_ORIGIN?.split(",").map((s) => s.trim()) ?? [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];

app.use(cors({ origin: corsOrigins, credentials: true }));

const limiter = rateLimit({
  windowMs: 60_000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api/", limiter);

// ── Health ──────────────────────────────────────────────────────────
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "shop-ssk-api", time: new Date().toISOString() });
});

// ── Storefront data ─────────────────────────────────────────────────
app.get("/api/storefront/home", (_req, res) => {
  res.json({
    banners: getBanners(),
    popular: getPopular(8),
    newArrivals: getNewArrivals(8),
    onSale: getOnSale(8),
    testimonials: getTestimonials(),
    categories: getCategories(),
  });
});

// ── Catalog ─────────────────────────────────────────────────────────
app.get("/api/catalog/categories", (_req, res) => {
  res.json(getCategories());
});

app.get("/api/catalog/categories/:slug", (req, res) => {
  const c = getCategoryBySlug(req.params.slug);
  if (!c) { res.status(404).json({ error: "not_found" }); return; }
  res.json(c);
});

app.get("/api/catalog/products", (req, res) => {
  const { category, q, minPrice, maxPrice, sort, badge } = req.query;
  res.json(
    getProducts({
      categorySlug: typeof category === "string" ? category : undefined,
      q: typeof q === "string" ? q : undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      sort: typeof sort === "string" ? (sort as "popular" | "price-asc" | "price-desc" | "rating" | "new") : undefined,
      badge: typeof badge === "string" ? (badge as ProductBadge) : undefined,
    }),
  );
});

app.get("/api/catalog/products/:slug", (req, res) => {
  const p = getProductBySlug(req.params.slug);
  if (!p) { res.status(404).json({ error: "not_found" }); return; }
  const sessionId = typeof req.query.sessionId === "string" ? req.query.sessionId : undefined;
  recordProductView(sessionId, p.id);
  res.json(p);
});

app.get("/api/catalog/products/:slug/similar", (req, res) => {
  const p = getProductBySlug(req.params.slug);
  if (!p) { res.status(404).json({ error: "not_found" }); return; }
  const limit = Math.min(12, Math.max(1, Number(req.query.limit) || 6));
  res.json(getSimilar(p.id, limit));
});

app.get("/api/catalog/products/:slug/reviews", (req, res) => {
  const p = getProductBySlug(req.params.slug);
  if (!p) { res.status(404).json({ error: "not_found" }); return; }
  res.json(getReviewsByProduct(p.id));
});

// ── Recommendations ─────────────────────────────────────────────────
app.get("/api/recommendations/popular", (req, res) => {
  const limit = Math.min(20, Math.max(1, Number(req.query.limit) || 8));
  res.json(getPopular(limit));
});

app.get("/api/recommendations/new", (req, res) => {
  const limit = Math.min(20, Math.max(1, Number(req.query.limit) || 8));
  res.json(getNewArrivals(limit));
});

app.get("/api/recommendations/sale", (req, res) => {
  const limit = Math.min(20, Math.max(1, Number(req.query.limit) || 8));
  res.json(getOnSale(limit));
});

// ── Events ──────────────────────────────────────────────────────────
app.post("/api/events/product-view", (req, res) => {
  const productId = typeof req.body?.productId === "string" ? req.body.productId : "";
  const sessionId = typeof req.body?.sessionId === "string" ? req.body.sessionId : undefined;
  if (!productId) { res.status(400).json({ error: "productId_required" }); return; }
  recordProductView(sessionId, productId);
  res.json({ ok: true });
});

// ── Orders ──────────────────────────────────────────────────────────
app.get("/api/orders/:orderNumber", (req, res) => {
  const o = getOrder(req.params.orderNumber);
  if (!o) {
    res.status(404).json({ error: "order_not_found", hint: "Пример: SSK-2026-1042" });
    return;
  }
  res.json(o);
});

app.get("/api/orders", (req, res) => {
  const limit = Math.min(20, Math.max(1, Number(req.query.limit) || 4));
  res.json(getRecentOrders(limit));
});

// ── Stock ───────────────────────────────────────────────────────────
app.get("/api/stock/:sku", (req, res) => {
  const s = getStock(req.params.sku);
  if (!s) { res.status(404).json({ error: "sku_not_found" }); return; }
  res.json(s);
});

app.get("/api/stock/by-product/:productId", (req, res) => {
  const s = getStockByProductId(req.params.productId);
  if (!s) { res.status(404).json({ error: "not_found" }); return; }
  res.json(s);
});

// ── Knowledge ───────────────────────────────────────────────────────
app.get("/api/knowledge", (req, res) => {
  const topic = typeof req.query.topic === "string" ? req.query.topic : undefined;
  res.json(getKnowledge(topic));
});

app.get("/api/knowledge/snippet", (req, res) => {
  const q = typeof req.query.q === "string" ? req.query.q : "";
  const text = searchKnowledgeSnippet(q);
  if (!text) { res.status(404).json({ error: "no_match" }); return; }
  res.json({ text });
});

// ── Public config ───────────────────────────────────────────────────
app.get("/api/config/public", (_req, res) => {
  res.json({
    shopName: "Интернет-магазин ССК",
    telegramBotUsername: process.env.TELEGRAM_BOT_USERNAME ?? null,
    supportEmail: process.env.SUPPORT_EMAIL ?? "shop@ssk.finuniversity.ru",
    phone: process.env.SUPPORT_PHONE ?? "+7 (495) 000-00-00",
    pickupAddress: "Москва, Ленинградский просп., 49, спортблок главного корпуса",
    workingHours: "вт–пт 12:00–19:00",
  });
});

app.listen(port, () => {
  console.log(`✓ API listening on http://localhost:${port}`);
});
