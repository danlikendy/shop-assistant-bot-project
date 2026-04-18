import { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import OrderLookupPage from "./pages/OrderLookupPage";
import { cartCount } from "./cart";
import { api, PublicConfig } from "./api";

function Logo() {
  return (
    <Link to="/" className="logo">
      <div className="logo-mark">ССК</div>
      <div>
        <div className="logo-name">Спортклуб</div>
        <div className="logo-tag">Финуниверситет</div>
      </div>
    </Link>
  );
}

function Header({ cartItemCount, config }: { cartItemCount: number; config: PublicConfig | null }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [q, setQ] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQ(params.get("q") ?? "");
  }, [location.search]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    navigate(`/catalog${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <header className="app-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>{config?.pickupAddress ?? "Москва, Ленинградский просп., 49"}</span>
          <span style={{ display: "flex", gap: 18 }}>
            <span>{config?.workingHours ?? "вт–пт 12:00–19:00"}</span>
            <a href={`mailto:${config?.supportEmail ?? "shop@ssk.finuniversity.ru"}`}>
              {config?.supportEmail ?? "shop@ssk.finuniversity.ru"}
            </a>
          </span>
        </div>
      </div>

      <div className="container header-inner">
        <Logo />
        <nav className="nav">
          <NavLink to="/" end>Главная</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/orders">Статус заказа</NavLink>
        </nav>

        <form className="header-search" onSubmit={submitSearch}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input
            type="search"
            placeholder="Найти товар, бренд, артикул…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </form>

        <div className="header-actions">
          <Link to="/orders" className="btn btn-ghost" title="Статус заказа">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          </Link>
          <Link to="/cart" className="btn btn-primary btn-icon" title="Корзина">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            {cartItemCount > 0 && <span className="cart-bubble">{cartItemCount}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}

function Footer({ config }: { config: PublicConfig | null }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Logo />
          <p className="footer-about">
            Официальный интернет-магазин Студенческого спортивного клуба Финансового университета.
            Форма, инвентарь и аксессуары для секций, тренировок и мероприятий.
          </p>
        </div>
        <div>
          <h4>Магазин</h4>
          <ul>
            <li><Link to="/catalog">Каталог</Link></li>
            <li><Link to="/catalog?category=odezhda">Одежда</Link></li>
            <li><Link to="/catalog?category=inventar">Инвентарь</Link></li>
            <li><Link to="/catalog?category=aksessuary">Аксессуары</Link></li>
          </ul>
        </div>
        <div>
          <h4>Сервис</h4>
          <ul>
            <li><Link to="/orders">Статус заказа</Link></li>
            <li><a href="#dostavka">Доставка</a></li>
            <li><a href="#vozvrat">Возвраты</a></li>
            <li><a href="#oplata">Оплата</a></li>
          </ul>
        </div>
        <div>
          <h4>Контакты</h4>
          <ul>
            <li>{config?.phone ?? "+7 (495) 000-00-00"}</li>
            <li><a href={`mailto:${config?.supportEmail ?? "shop@ssk.finuniversity.ru"}`}>{config?.supportEmail ?? "shop@ssk.finuniversity.ru"}</a></li>
            <li>{config?.pickupAddress ?? "Москва, Ленинградский просп., 49"}</li>
            {config?.telegramBotUsername && (
              <li><a href={`https://t.me/${config.telegramBotUsername}`} target="_blank" rel="noreferrer">Telegram-бот</a></li>
            )}
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} ССК Финуниверситета. Демонстрационная версия магазина.</span>
        <span>Сделано в России</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [count, setCount] = useState(0);
  const [config, setConfig] = useState<PublicConfig | null>(null);

  useEffect(() => {
    setCount(cartCount());
    const onChange = () => setCount(cartCount());
    window.addEventListener("cart:changed", onChange);
    return () => window.removeEventListener("cart:changed", onChange);
  }, []);

  useEffect(() => {
    api.config().then(setConfig).catch(() => null);
  }, []);

  const appConfig = useMemo(() => config, [config]);

  return (
    <BrowserRouter>
      <Header cartItemCount={count} config={appConfig} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/catalog/:slug" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/orders" element={<OrderLookupPage />} />
        </Routes>
      </main>
      <Footer config={appConfig} />
    </BrowserRouter>
  );
}
