import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api, Product, Review, StockItem } from "../api";
import ProductCard from "../components/ProductCard";
import Stars from "../components/Stars";
import { addToCart } from "../cart";
import { getSessionId } from "../session";
import { badgeClass, badgeLabel, formatDate, formatPrice, formatRating } from "../visual";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [similar, setSimilar] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stock, setStock] = useState<StockItem | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [mainIdx, setMainIdx] = useState(0);
  const [added, setAdded] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setProduct(null);
    setNotFound(false);
    setMainIdx(0);
    const sid = getSessionId();
    api
      .product(slug, sid)
      .then((p) => {
        setProduct(p);
        setSelectedSize(p.sizes[0] ?? "");
        setSelectedColor(p.colors[0]?.name ?? "");
        api.stockByProductId(p.id).then(setStock).catch(() => setStock(null));
        api.trackView(p.id, sid).catch(() => null);
      })
      .catch(() => setNotFound(true));

    api.similar(slug).then(setSimilar).catch(() => setSimilar([]));
    api.reviews(slug).then(setReviews).catch(() => setReviews([]));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  const stockState = useMemo(() => {
    if (!stock) return { label: "Уточните наличие", cls: "out" };
    if (stock.quantity === 0) return { label: "Нет в наличии", cls: "out" };
    if (stock.quantity < 10) return { label: `Заканчивается — ${stock.quantity} шт.`, cls: "low" };
    return { label: `В наличии — ${stock.quantity} шт.`, cls: "" };
  }, [stock]);

  if (notFound) {
    return (
      <div className="container">
        <div className="empty-state" style={{ marginTop: 40 }}>
          <div className="empty-state-title">Товар не найден</div>
          <div className="empty-state-sub">Возможно, позиция снята с продажи или ссылка устарела.</div>
          <Link to="/catalog" className="btn btn-primary">Вернуться в каталог</Link>
        </div>
      </div>
    );
  }
  if (!product) return <div className="container"><div style={{ padding: 80 }}>Загрузка…</div></div>;

  const addHandler = () => {
    addToCart({
      productId: product.id,
      sku: product.sku,
      slug: product.slug,
      name: product.name,
      imageUrl: product.images[0]?.url ?? "",
      priceRub: product.priceRub,
      size: selectedSize || product.sizes[0] || "универсал",
      qty: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const buyNowHandler = () => {
    addHandler();
    navigate("/cart");
  };

  const discount = product.oldPriceRub
    ? Math.round((1 - product.priceRub / product.oldPriceRub) * 100)
    : 0;

  return (
    <div className="container">
      <div className="crumbs">
        <Link to="/">Главная</Link>
        <span>/</span>
        <Link to="/catalog">Каталог</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <div className="product-page">
        <div className="gallery">
          <div className="gallery-thumbs">
            {product.images.map((img, i) => (
              <button
                key={i}
                type="button"
                className={`gallery-thumb ${mainIdx === i ? "active" : ""}`}
                onClick={() => setMainIdx(i)}
                aria-label={`Изображение ${i + 1}`}
              >
                <img src={img.url} alt={img.alt} />
              </button>
            ))}
          </div>
          <div className="gallery-main">
            {product.images[mainIdx] && (
              <img src={product.images[mainIdx].url} alt={product.images[mainIdx].alt} />
            )}
          </div>
        </div>

        <div>
          <div className="p-brand">{product.brand}</div>
          <h1 className="p-title">{product.name}</h1>

          <div className="p-meta">
            <span className="p-meta-sku">Артикул: {product.sku}</span>
            <span>·</span>
            <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
              <Stars value={product.rating} size={15} />
              <b style={{ color: "var(--ink)" }}>{formatRating(product.rating)}</b>
              <span>({product.reviewsCount} отзывов)</span>
            </span>
          </div>

          {product.badges.length > 0 && (
            <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
              {product.badges.map((b) => (
                <span key={b} className={badgeClass(b)}>{badgeLabel(b)}</span>
              ))}
            </div>
          )}

          <div className="p-price-block">
            <span className="p-price">{formatPrice(product.priceRub)}</span>
            {product.oldPriceRub && (
              <>
                <span className="p-price-old">{formatPrice(product.oldPriceRub)}</span>
                <span className="p-discount">−{discount}%</span>
              </>
            )}
          </div>

          <div className={`stock-row ${stockState.cls}`}>
            <span className="dot" />
            {stockState.label}
          </div>

          <p className="p-desc">{product.shortDescription}</p>

          {product.colors.length > 1 && (
            <>
              <div className="p-option-title">Цвет: <span style={{ textTransform: "none", color: "var(--ink)", fontWeight: 500 }}>{selectedColor}</span></div>
              <div className="color-group">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    className={`color-swatch ${selectedColor === c.name ? "active" : ""}`}
                    style={{ background: c.hex }}
                    onClick={() => setSelectedColor(c.name)}
                    aria-label={c.name}
                  />
                ))}
              </div>
            </>
          )}

          {product.sizes.length > 1 && (
            <>
              <div className="p-option-title">Размер</div>
              <div className="size-group">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    className={`size-btn ${selectedSize === s ? "active" : ""}`}
                    onClick={() => setSelectedSize(s)}
                  >{s}</button>
                ))}
              </div>
            </>
          )}

          <div className="actions">
            <button className="btn btn-primary btn-lg" onClick={addHandler}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              {added ? "Добавлено ✓" : "В корзину"}
            </button>
            <button className="btn btn-accent btn-lg" onClick={buyNowHandler}>
              Купить сейчас
            </button>
          </div>

          <div className="feature-icons">
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              Готов к выдаче за 1–2 дня
            </div>
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z"/><path d="m9 12 2 2 4-4"/></svg>
              Гарантия производителя
            </div>
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 10 2 8h14l2-8"/><path d="M12 3v7"/><path d="m8 7 4-4 4 4"/></svg>
              Возврат 14 дней
            </div>
          </div>

          <div className="specs">
            {product.specs.map((s) => (
              <div key={s.label} className="spec-row">
                <div className="spec-label">{s.label}</div>
                <div className="spec-value">{s.value}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 24 }}>
            <h3 className="section-title" style={{ fontSize: 20, marginBottom: 10 }}>Описание</h3>
            <p style={{ color: "var(--ink-2)", lineHeight: 1.7 }}>{product.description}</p>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">Отзывы</h2>
            <p className="section-subtitle">{product.reviewsCount} отзывов от спортсменов клуба</p>
          </div>
        </div>
        <div className="reviews-wrap">
          <div className="reviews-summary">
            <div className="reviews-score">{formatRating(product.rating)}</div>
            <Stars value={product.rating} size={18} />
            <div className="reviews-score-sub">На основе {product.reviewsCount} отзывов</div>
          </div>
          <div className="reviews-list">
            {reviews.length === 0 && (
              <div className="empty-state" style={{ padding: 40 }}>
                <div className="empty-state-title">Пока нет отзывов</div>
                <div className="empty-state-sub">Будьте первым — напишите впечатление после покупки.</div>
              </div>
            )}
            {reviews.map((r) => (
              <article key={r.id} className="review-card">
                <div className="review-head">
                  <div className="review-avatar">{r.authorInitials}</div>
                  <div>
                    <div>
                      <span className="review-author">{r.author}</span>
                      {r.verified && (
                        <span className="review-verified">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 6.3 9 17.6l-5.3-5.3 1.4-1.4L9 14.8l9.9-9.9z"/></svg>
                          подтверждённая покупка
                        </span>
                      )}
                    </div>
                    <div className="review-date">{formatDate(r.date)}</div>
                  </div>
                  <div style={{ marginLeft: "auto" }}>
                    <Stars value={r.rating} size={14} />
                  </div>
                </div>
                {r.title && <div className="review-title">{r.title}</div>}
                <div className="review-body">{r.body}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Similar */}
      {similar.length > 0 && (
        <section className="section" style={{ paddingTop: 20 }}>
          <div className="section-header">
            <div>
              <h2 className="section-title">С этим товаром покупают</h2>
            </div>
          </div>
          <div className="product-grid">
            {similar.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
