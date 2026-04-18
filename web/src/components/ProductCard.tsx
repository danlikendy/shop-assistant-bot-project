import { Link } from "react-router-dom";
import type { Product } from "../api";
import { badgeClass, badgeLabel, formatPrice, formatRating } from "../visual";
import Stars from "./Stars";

export default function ProductCard({ p }: { p: Product }) {
  const main = p.images[0]?.url ?? "";
  return (
    <Link to={`/catalog/${p.slug}`} className="product-card">
      <div className="product-media">
        {p.badges.length > 0 && (
          <div className="product-badges">
            {p.badges.map((b) => (
              <span key={b} className={badgeClass(b)}>{badgeLabel(b)}</span>
            ))}
          </div>
        )}
        <button
          className="product-fav"
          type="button"
          onClick={(e) => { e.preventDefault(); }}
          aria-label="В избранное"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        {main && <img src={main} alt={p.name} loading="lazy" />}
      </div>
      <div className="product-body">
        <div className="product-brand">{p.brand}</div>
        <h3 className="product-name">{p.name}</h3>
        <div className="product-rating">
          <Stars value={p.rating} />
          <span className="product-rating-value">{formatRating(p.rating)}</span>
          <span>· {p.reviewsCount}</span>
        </div>
        <div className="product-price-row">
          <span className="product-price">{formatPrice(p.priceRub)}</span>
          {p.oldPriceRub && <span className="product-price-old">{formatPrice(p.oldPriceRub)}</span>}
        </div>
      </div>
    </Link>
  );
}
