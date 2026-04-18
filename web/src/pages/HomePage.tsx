import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { api, HomePayload } from "../api";
import ProductCard from "../components/ProductCard";
import Stars from "../components/Stars";

function HeroCarousel({ banners }: { banners: HomePayload["banners"] }) {
  const [idx, setIdx] = useState(0);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    timer.current = window.setInterval(
      () => setIdx((i) => (i + 1) % Math.max(banners.length, 1)),
      6000,
    );
    return () => { if (timer.current) window.clearInterval(timer.current); };
  }, [banners.length]);

  const go = (n: number) => {
    if (timer.current) window.clearInterval(timer.current);
    setIdx((n + banners.length) % banners.length);
    timer.current = window.setInterval(
      () => setIdx((i) => (i + 1) % banners.length),
      6000,
    );
  };

  if (!banners.length) return null;

  return (
    <div className="hero">
      <div
        className="hero-slides"
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {banners.map((b) => (
          <div key={b.id} className="hero-slide">
            <div className="hero-slide-img" style={{ backgroundImage: `url(${b.imageUrl})` }} />
            <div className="hero-slide-body">
              <div className="hero-eyebrow">
                <span className="dot" /> Сезон 2026 · ССК Финуниверситета
              </div>
              <h1 className="hero-title">{b.title}</h1>
              <p className="hero-subtitle">{b.subtitle}</p>
              <div className="hero-ctas">
                <Link to={b.ctaHref} className="btn btn-accent btn-lg">
                  {b.ctaLabel}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </Link>
                <Link to="/catalog" className="btn btn-secondary btn-lg" style={{ background: "rgba(255,255,255,0.14)", color: "#fff", borderColor: "rgba(255,255,255,0.25)" }}>Весь каталог</Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hero-dots">
        {banners.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === idx ? "active" : ""}`}
            onClick={() => go(i)}
            aria-label={`Слайд ${i + 1}`}
          />
        ))}
      </div>
      <div className="hero-arrows">
        <button className="hero-arrow" onClick={() => go(idx - 1)} aria-label="Назад">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <button className="hero-arrow" onClick={() => go(idx + 1)} aria-label="Вперёд">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
    </div>
  );
}

function TrustStrip() {
  const items = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      ),
      title: "Самовывоз 1–2 дня",
      sub: "Стойка в спортблоке",
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7h-7"/><path d="M14 17H4"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/></svg>
      ),
      title: "Возврат 14 дней",
      sub: "Без лишних вопросов",
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      ),
      title: "Поддержка 24/7",
      sub: "Telegram-бот и оператор",
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z"/><path d="m9 12 2 2 4-4"/></svg>
      ),
      title: "Гарантия производителя",
      sub: "До 24 месяцев",
    },
  ];
  return (
    <div className="trust-strip">
      {items.map((i) => (
        <div className="trust-item" key={i.title}>
          <div className="trust-icon">{i.icon}</div>
          <div>
            <p className="trust-title">{i.title}</p>
            <p className="trust-sub">{i.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  const [data, setData] = useState<HomePayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.home()
      .then((d) => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="container">
      {data && <HeroCarousel banners={data.banners} />}
      <TrustStrip />

      {/* Categories */}
      <section className="section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Категории</h2>
            <p className="section-subtitle">Форма, инвентарь и аксессуары — всё для секций клуба.</p>
          </div>
          <Link to="/catalog" className="section-link">
            Весь каталог
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </Link>
        </div>
        <div className="category-grid">
          {data?.categories.map((c) => (
            <Link key={c.id} to={`/catalog?category=${c.slug}`} className="category-card">
              <img src={c.heroImage} alt={c.name} />
              <div className="category-card-body">
                <h3 className="category-card-name">{c.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular */}
      <section className="section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Хиты продаж</h2>
            <p className="section-subtitle">Что покупают в клубе чаще всего</p>
          </div>
          <Link to="/catalog?sort=popular" className="section-link">
            Смотреть все
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </Link>
        </div>
        {loading ? (
          <div className="product-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i}>
                <div className="skeleton skeleton-card" />
                <div className="skeleton skeleton-line w-40" />
                <div className="skeleton skeleton-line w-70" />
              </div>
            ))}
          </div>
        ) : (
          <div className="product-grid">
            {data?.popular.slice(0, 8).map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        )}
      </section>

      {/* Sale */}
      {data && data.onSale.length > 0 && (
        <section className="section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Сезонная распродажа</h2>
              <p className="section-subtitle">Позиции прошлого сезона и остатки коллекций</p>
            </div>
            <Link to="/catalog?badge=SALE" className="section-link">
              Все со скидкой
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
          </div>
          <div className="product-grid">
            {data.onSale.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </section>
      )}

      {/* Testimonials */}
      {data && data.testimonials.length > 0 && (
        <section className="section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Что говорят в клубе</h2>
              <p className="section-subtitle">Отзывы спортсменов и тренеров ССК</p>
            </div>
          </div>
          <div className="testimonials">
            {data.testimonials.map((t) => (
              <div key={t.id} className="testimonial">
                <div className="testimonial-stars">
                  <Stars value={t.rating} size={16} />
                </div>
                <p className="testimonial-body">«{t.body}»</p>
                <div className="testimonial-author">
                  <img src={t.avatarUrl} alt={t.author} />
                  <div>
                    <div className="testimonial-name">{t.author}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA bot */}
      <section className="section">
        <div className="cta-bot">
          <div className="cta-bot-pattern" />
          <div>
            <div className="hero-eyebrow" style={{ background: "rgba(255,255,255,0.12)", color: "#fff" }}>
              <span className="dot" /> Новый сервис
            </div>
            <h2 className="cta-title">Telegram-бот магазина клуба</h2>
            <p className="cta-sub">
              Отвечает мгновенно 24/7: проверит остатки по размеру, покажет статус заказа,
              подберёт форму к секции и передаст сложный кейс оператору без потери контекста.
            </p>
            <ul className="cta-features">
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                Статус заказа по номеру SSK-2026-XXXX
              </li>
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                Наличие конкретного SKU и размера
              </li>
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                Поиск по каталогу в чате, персональные подборки
              </li>
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                Ответы на вопросы о доставке, возврате и гарантии
              </li>
            </ul>
            <a
              href="https://t.me/ssk_shop_demo_bot"
              target="_blank"
              rel="noreferrer"
              className="btn btn-accent btn-lg"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 2 11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Открыть в Telegram
            </a>
          </div>
          <div className="chat-mockup">
            <div className="chat-msg out">SSK-2026-1042</div>
            <div className="chat-msg in">
              Заказ SSK-2026-1042 готов к выдаче. Стойка ССК, вт–пт 12:00–19:00.
              В заказе 2 позиции на 2 480 ₽.
              <div className="chat-msg-sub">3 секунды назад · Бот</div>
            </div>
            <div className="chat-msg out">А футболка белая M есть?</div>
            <div className="chat-msg in">
              Футболка ССК, белая, M — 12 шт. на складе. Цена 1 890 ₽.
              Добавить в корзину?
              <div className="chat-msg-sub">1 секунду назад · Бот</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
