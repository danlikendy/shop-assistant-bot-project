import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api, Category, Product, ProductBadge } from "../api";
import ProductCard from "../components/ProductCard";
import { declension } from "../visual";

type Sort = "popular" | "price-asc" | "price-desc" | "rating" | "new";

export default function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "";
  const q = params.get("q") ?? "";
  const sort = (params.get("sort") as Sort) || "popular";
  const badge = (params.get("badge") as ProductBadge | null) || null;

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(q);

  useEffect(() => {
    api.categories().then(setCategories).catch(() => null);
  }, []);

  useEffect(() => { setSearch(q); }, [q]);

  useEffect(() => {
    setLoading(true);
    api
      .products({
        category: category || undefined,
        q: q || undefined,
        sort,
        badge: badge || undefined,
      })
      .then((d) => { setProducts(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, [category, q, sort, badge]);

  useEffect(() => {
    const t = setTimeout(() => {
      const next = new URLSearchParams(params);
      if (search.trim()) next.set("q", search.trim());
      else next.delete("q");
      if (next.toString() !== params.toString()) setParams(next, { replace: true });
    }, 350);
    return () => clearTimeout(t);
     
  }, [search]);

  const title = useMemo(() => {
    const cat = categories.find((c) => c.slug === category);
    if (cat) return cat.name;
    if (q) return `Поиск: ${q}`;
    return "Весь каталог";
  }, [category, categories, q]);

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  };

  return (
    <div className="container">
      <div className="crumbs">
        <Link to="/">Главная</Link>
        <span>/</span>
        <span>{title}</span>
      </div>

      <h1 className="section-title" style={{ marginBottom: 20 }}>{title}</h1>

      <div className="catalog-layout">
        <aside className="filters-panel">
          <div className="filter-group">
            <p className="filter-title">Категории</p>
            <div className="filter-list">
              <button
                type="button"
                className={`filter-row ${!category ? "active" : ""}`}
                onClick={() => setParam("category", null)}
              >
                <span>Все товары</span>
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`filter-row ${category === c.slug ? "active" : ""}`}
                  onClick={() => setParam("category", c.slug)}
                >
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <p className="filter-title">Бейджи</p>
            <div className="filter-list">
              {(["NEW", "HIT", "SALE", "LIMITED"] as ProductBadge[]).map((b) => (
                <button
                  key={b}
                  type="button"
                  className={`filter-row ${badge === b ? "active" : ""}`}
                  onClick={() => setParam("badge", badge === b ? null : b)}
                >
                  <span>
                    {b === "NEW" && "Новинки"}
                    {b === "HIT" && "Хиты"}
                    {b === "SALE" && "Со скидкой"}
                    {b === "LIMITED" && "Ограниченно"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <p className="filter-title">Помощь</p>
            <p style={{ fontSize: 13, color: "var(--ink-3)", lineHeight: 1.6 }}>
              Нужен подбор по параметрам? Напишите в Telegram-бот — поможем с размером и составом формы.
            </p>
            <a href="/orders" className="btn btn-secondary btn-block" style={{ marginTop: 10, height: 40 }}>
              Проверить заказ
            </a>
          </div>
        </aside>

        <div>
          <div className="catalog-toolbar">
            <div className="catalog-search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input
                type="search"
                placeholder="Поиск по каталогу…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="sort-select"
              value={sort}
              onChange={(e) => setParam("sort", e.target.value)}
            >
              <option value="popular">Популярные</option>
              <option value="new">Новинки</option>
              <option value="rating">По рейтингу</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
            </select>
          </div>

          {!loading && (
            <div className="results-count" style={{ marginBottom: 16 }}>
              Найдено {products.length} {declension(products.length, ["товар", "товара", "товаров"])}
            </div>
          )}

          {loading ? (
            <div className="product-grid three">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i}>
                  <div className="skeleton skeleton-card" />
                  <div className="skeleton skeleton-line w-40" />
                  <div className="skeleton skeleton-line w-70" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <div className="empty-state-title">Ничего не найдено</div>
              <div className="empty-state-sub">Попробуйте изменить фильтры или сбросить поиск.</div>
              <Link to="/catalog" className="btn btn-primary">Сбросить фильтры</Link>
            </div>
          ) : (
            <div className="product-grid three">
              {products.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
