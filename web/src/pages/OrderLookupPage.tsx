import { useState } from "react";
import { Link } from "react-router-dom";
import { api, Order } from "../api";
import { formatDateTime, formatPrice, orderStatusClass } from "../visual";

const DEMO = ["SSK-2026-1042", "SSK-2026-1043", "SSK-2026-1044", "SSK-2026-1045"];

export default function OrderLookupPage() {
  const [number, setNumber] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const lookup = async (n: string) => {
    setError(null);
    setLoading(true);
    setOrder(null);
    try {
      const data = await api.order(n);
      setOrder(data);
    } catch {
      setError("Заказ не найден. Проверьте номер или попробуйте один из демо-примеров.");
    } finally {
      setLoading(false);
    }
  };

  const stepOrder = ["Оформлен", "Оплачен", "В обработке", "Готов к выдаче", "Выдан"];
  const currentStatusIndex = order
    ? Math.max(
        0,
        ...order.timeline.map((t) => stepOrder.indexOf(t.status)).filter((x) => x >= 0),
      )
    : -1;

  return (
    <div className="container">
      <div className="crumbs">
        <Link to="/">Главная</Link>
        <span>/</span>
        <span>Статус заказа</span>
      </div>

      <div className="lookup-card" style={{ marginTop: 12 }}>
        <h1 style={{ margin: 0, fontSize: 28, letterSpacing: "-0.02em" }}>Статус заказа</h1>
        <p style={{ color: "var(--ink-3)", margin: "8px 0 18px" }}>
          Введите номер заказа (формат SSK-2026-XXXX) — покажем статус, состав и точку выдачи.
          Интеграция с Telegram-ботом присылает обновления автоматически.
        </p>
        <form
          className="lookup-form"
          onSubmit={(e) => { e.preventDefault(); if (number.trim()) lookup(number.trim()); }}
        >
          <input
            type="text"
            value={number}
            placeholder="SSK-2026-1042"
            onChange={(e) => setNumber(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" disabled={loading || !number.trim()}>
            {loading ? "Ищем…" : "Найти"}
          </button>
        </form>
        <div className="demo-orders">
          <span style={{ fontSize: 12.5, color: "var(--ink-3)", alignSelf: "center" }}>Демо-заказы:</span>
          {DEMO.map((n) => (
            <button key={n} type="button" className="demo-order-pill" onClick={() => { setNumber(n); lookup(n); }}>
              {n}
            </button>
          ))}
        </div>
        {error && <div className="notice notice-warn" style={{ marginTop: 16 }}>{error}</div>}
      </div>

      {order && (
        <div className="lookup-card" style={{ marginTop: 24, maxWidth: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ fontSize: 12.5, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 700 }}>Заказ</div>
              <h2 style={{ margin: "6px 0 4px", fontSize: 26 }}>{order.orderNumber}</h2>
              <div style={{ color: "var(--ink-3)", fontSize: 13.5 }}>Клиент: {order.customerName}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <span className={orderStatusClass(order.status)}>{order.statusLabel}</span>
              <div style={{ marginTop: 8, fontSize: 13, color: "var(--ink-3)" }}>
                Обновлено: {formatDateTime(order.updatedAt)}
              </div>
            </div>
          </div>

          <div className="notice notice-info" style={{ marginTop: 16 }}>{order.statusDetail}</div>

          <div className="order-timeline">
            {stepOrder.map((step, i) => {
              const entry = order.timeline.find((t) => t.status === step);
              if (!entry && i > currentStatusIndex) return (
                <div key={step} className="timeline-step">
                  <div className="timeline-status" style={{ color: "var(--ink-4)" }}>{step}</div>
                  <div className="timeline-detail">Ожидается</div>
                </div>
              );
              if (!entry) return null;
              const cls = i < currentStatusIndex ? "done" : i === currentStatusIndex ? "current" : "";
              return (
                <div key={step} className={`timeline-step ${cls}`}>
                  <div className="timeline-status">{entry.status}</div>
                  <div className="timeline-detail">{entry.detail}</div>
                  <div className="timeline-date">{formatDateTime(entry.date)}</div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 24 }}>
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Состав заказа</h3>
            <div className="order-items">
              {order.items.map((it) => (
                <div key={it.sku} className="order-item-row">
                  <img src={it.imageUrl} alt={it.name} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{it.name}</div>
                    <div style={{ fontSize: 12.5, color: "var(--ink-3)" }}>Размер {it.size} · {it.qty} шт. · Арт. {it.sku}</div>
                  </div>
                  <div style={{ fontWeight: 700 }}>{formatPrice(it.priceRub * it.qty)}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 800, paddingTop: 16, borderTop: "1px solid var(--line)", marginTop: 14 }}>
              <span>Итого</span>
              <span>{formatPrice(order.totalRub)}</span>
            </div>
          </div>

          <div style={{ marginTop: 18, fontSize: 13, color: "var(--ink-3)" }}>
            <b>Пункт выдачи:</b> {order.pickupPoint}
          </div>
        </div>
      )}
    </div>
  );
}
