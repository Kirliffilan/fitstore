import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/useCart";
import "../styles/blocks/header.css";

function Header() {
  const { pathname } = useLocation();
  const { cart } = useCart();
  const homeActive = pathname === "/";
  const cartCount = cart.reduce(
    (total, item) => total + (Number(item.quantity) || 0),
    0,
  );
  const catalogActive =
    pathname === "/catalog" ||
    pathname.startsWith("/catalog/") ||
    pathname.startsWith("/product/");

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <Link
            className={`site-header__brand ${homeActive ? "site-header__brand--active" : ""}`}
            aria-current={homeActive ? "page" : undefined}
            to="/"
          >
            FitStore
          </Link>

          <nav
            className="site-header__nav site-header__nav--desktop"
            aria-label="Основная навигация"
          >
            <Link
              className={`site-header__link ${catalogActive ? "site-header__link--active" : ""}`}
              aria-current={catalogActive ? "page" : undefined}
              to="/catalog"
            >
              Каталог
            </Link>
            <Link
              className={`site-header__link ${pathname === "/cart" ? "site-header__link--active" : ""}`}
              aria-current={pathname === "/cart" ? "page" : undefined}
              aria-label={`Корзина, товаров: ${cartCount}`}
              to="/cart"
            >
              Корзина
              <span className="site-header__cart-count" aria-hidden="true">
                {cartCount}
              </span>
            </Link>
          </nav>
        </div>
      </header>

      <nav
        className="site-header__nav site-header__nav--mobile"
        aria-label="Мобильная навигация"
      >
        <Link
          className={`site-header__link ${catalogActive ? "site-header__link--active" : ""}`}
          aria-current={catalogActive ? "page" : undefined}
          to="/catalog"
        >
          Каталог
        </Link>
        <Link
          className={`site-header__link ${pathname === "/cart" ? "site-header__link--active" : ""}`}
          aria-current={pathname === "/cart" ? "page" : undefined}
          aria-label={`Корзина, товаров: ${cartCount}`}
          to="/cart"
        >
          Корзина
          <span className="site-header__cart-count" aria-hidden="true">
            {cartCount}
          </span>
        </Link>
      </nav>
    </>
  );
}

export default Header;
