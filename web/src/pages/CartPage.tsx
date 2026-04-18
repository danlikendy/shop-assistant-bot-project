import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CartItem,
  cartTotal,
  clearCart,
  getCart,
  removeFromCart,
  updateQty,
} from "../cart";
import { formatPrice } from "../visual";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>(getCart());
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [pickup, setPickup] = useState<"pickup" | "delivery">("pickup");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const refresh = () => setItems(getCart());
    window.addEventListener("cart:changed", refresh);
    return () => window.removeEventListener("cart:changed", refresh);
  }, []);

  const total = cartTotal();

  if (submitted) {
    return (
      <div className="container">
        <div className="lookup-card" style={{ marginTop: 32 }}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--brand-success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", margin: "0 auto 16px" }}>
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
          <h2 style={{ textAlign: "center", margin: "0 0 10px" }}>Заявка принята</h2>
          <p style={{ textAlign: "center", color: "var(--ink-3)", marginBottom: 20 }}>
            Ваш заказ зафиксирован. Номер и статус придут на <b>{email}</b> и в Telegram-бот.
            Это демо-режим: реальная оплата не выполнялась.
          </p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
            <Link to="/" className="btn btn-primary">На главную</Link>
            <Link to="/orders" className="btn btn-secondary">Проверить статус</Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="crumbs">
          <Link to="/">Главная</Link>
          <span>/</span>
          <span>Корзина</span>
        </div>
        <div className="empty-state" style={{ marginTop: 20 }}>
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <div className="empty-state-title">Корзина пуста</div>
          <div className="empty-state-sub">Добавьте товары из каталога — и они появятся здесь.</div>
          <Link to="/catalog" className="btn btn-primary">Перейти в каталог</Link>
        </div>
      </div>
    );
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  return (
    <div className="container">
      <div className="crumbs">
        <Link to="/">Главная</Link>
        <span>/</span>
        <span>Корзина</span>
      </div>
      <h1 className="section-title" style={{ marginBottom: 24 }}>
        Корзина · {items.length}
      </h1>

      <div className="cart-layout">
        <div>
          <div className="cart-list">
            {items.map((it) => (
              <div key={`${it.sku}-${it.size}`} className="cart-item">
                <img src={it.imageUrl} alt={it.name} />
                <div>
                  <h3 className="cart-item-name">{it.name}</h3>
                  <p className="cart-item-meta">Размер: {it.size} · Артикул {it.sku}</p>
                  <div style={{ marginTop: 10, display: "flex", gap: 12, alignItems: "center" }}>
                    <div className="qty-ctrl">
                      <button className="qty-btn" onClick={() => updateQty(it.sku, it.size, Math.max(0, it.qty - 1))}>−</button>
                      <span className="qty-val">{it.qty}</span>
                      <button className="qty-btn" onClick={() => updateQty(it.sku, it.size, it.qty + 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(it.sku, it.size)}>Удалить</button>
                  </div>
                </div>
                <div>
                  <div className="cart-item-price">{formatPrice(it.priceRub * it.qty)}</div>
                  {it.qty > 1 && (
                    <div style={{ fontSize: 12, color: "var(--ink-4)", textAlign: "right" }}>
                      {formatPrice(it.priceRub)} × {it.qty}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <form className="checkout-form" onSubmit={onSubmit}>
            <h3 style={{ margin: "0 0 18px" }}>Оформление</h3>

            <div className="form-field">
              <label>Способ получения</label>
              <div className="radio-group">
                <label className={`radio-option ${pickup === "pickup" ? "active" : ""}`}>
                  <input type="radio" name="pickup" checked={pickup === "pickup"} onChange={() => setPickup("pickup")} style={{ display: "none" }} />
                  <div className="radio-option-title">Самовывоз</div>
                  <div className="radio-option-sub">Спортблок, вт–пт 12:00–19:00</div>
                </label>
                <label className={`radio-option ${pickup === "delivery" ? "active" : ""}`}>
                  <input type="radio" name="pickup" checked={pickup === "delivery"} onChange={() => setPickup("delivery")} style={{ display: "none" }} />
                  <div className="radio-option-title">Доставка по кампусу</div>
                  <div className="radio-option-sub">Для крупногабаритных заказов</div>
                </label>
              </div>
            </div>

            <div className="form-field">
              <label>Имя</label>
              <input type="text" required placeholder="Иван Петров" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="form-field">
              <label>E-mail</label>
              <input type="email" required placeholder="ivan@edu.ru" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="form-field">
              <label>Комментарий (необязательно)</label>
              <textarea rows={3} placeholder="Например, нужен размер на замену при отсутствии" value={comment} onChange={(e) => setComment(e.target.value)} />
            </div>

            <button type="submit" className="btn btn-accent btn-lg btn-block" style={{ marginTop: 8 }}>
              Подтвердить заказ
            </button>
            <p style={{ fontSize: 12, color: "var(--ink-4)", marginTop: 10, textAlign: "center" }}>
              Нажимая «Подтвердить», вы соглашаетесь с условиями возврата и обработкой персональных данных.
            </p>
          </form>
        </div>

        <aside className="cart-summary">
          <h3 className="cart-summary-title">Сводка заказа</h3>
          <div className="cart-summary-row">
            <span>Товары ({items.length})</span>
            <span>{formatPrice(total)}</span>
          </div>
          <div className="cart-summary-row">
            <span>{pickup === "pickup" ? "Самовывоз" : "Доставка"}</span>
            <span style={{ color: "var(--brand-success)" }}>
              {pickup === "pickup" ? "Бесплатно" : "По согласованию"}
            </span>
          </div>
          <div className="cart-summary-row total">
            <span>К оплате</span>
            <span>{formatPrice(total)}</span>
          </div>
          <div className="notice notice-info" style={{ marginTop: 16, fontSize: 12.5 }}>
            Это демонстрационный чекаут. Реальные платежи в тестовом окружении не проводятся.
          </div>
        </aside>
      </div>
    </div>
  );
}
