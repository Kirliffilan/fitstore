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
          className="product-card__action product-card__action--details"
        >
          Подробнее
        </Link>

        <button
          onClick={() => addToCart(product)}
          className="product-card__action product-card__action--cart"
        >
          В корзину
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
