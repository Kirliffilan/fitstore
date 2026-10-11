import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/useCart";
import "../styles/blocks/product-card.css";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const location = useLocation();

  return (
    <div className="product-card">
      <Link
        to={`/product/${product.id}`}
        state={{
          returnTo: {
            pathname: location.pathname,
            search: location.search,
            key: location.key,
          },
        }}
        onClick={() => {
          window.sessionStorage.setItem(
            `fitstore-scroll:${location.key}`,
            String(window.scrollY),
          );
        }}
        className="product-card__overlay"
        aria-label={`Открыть товар ${product.name}`}
      />

      <img
        className="product-card__image"
        src={product.image}
        alt={product.name}
      />

      <h2 className="product-card__title">{product.name}</h2>

      <p className="product-card__description">{product.description}</p>

      <p className="product-card__price">{product.price} ₽</p>

      <div className="product-card__actions">
        <Link
          to={`/product/${product.id}`}
          state={{
            returnTo: {
              pathname: location.pathname,
              search: location.search,
              key: location.key,
            },
          }}
          onClick={() => {
            window.sessionStorage.setItem(
              `fitstore-scroll:${location.key}`,
              String(window.scrollY),
            );
          }}
          className="product-card__action product-card-action--details product-card__action--details"
          title="Подробнее"
          aria-label={`Подробнее о товаре ${product.name}`}
        >
          <svg
            className="product-card__icon"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="product-card__text">Подробнее</span>
        </Link>

        <button
          onClick={() => addToCart(product)}
          className="product-card__action product-card__action--cart"
          title="В корзину"
          aria-label={`Добавить товар ${product.name} в корзину`}
        >
          <svg
            className="product-card__icon"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <span className="product-card__text">В корзину</span>
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
