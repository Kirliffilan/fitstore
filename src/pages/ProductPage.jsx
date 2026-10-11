import { useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../context/useCart";
import products from "../data/products";
import "../styles/blocks/product-page.css";

function ProductPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const returnTo = location.state?.returnTo;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  const product = products.find((item) => item.id === Number(id));

  function handleBack() {
    if (returnTo?.pathname) {
      navigate(`${returnTo.pathname}${returnTo.search || ""}`);
    } else {
      navigate(-1);
    }
  }

  if (!product) {
    return (
      <section className="product-page">
        <h1 className="product-page__title">Товар не найден</h1>

        <Link to="/catalog" className="product-page__back">
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  return (
    <section className="product-page">
      <div className="product-page__top-bar">
        <div className="product-page__breadcrumbs">
          <Link to="/" className="product-page__breadcrumb">
            Главная
          </Link>

          <span>/</span>

          <Link to="/catalog" className="product-page__breadcrumb">
            Каталог
          </Link>

          <span>/</span>

          <Link
            to={`/catalog/${encodeURIComponent(product.mainCategory)}`}
            className="product-page__breadcrumb"
          >
            {product.mainCategory}
          </Link>

          <span>/</span>

          <span className="product-page__breadcrumb--current">
            {product.name}
          </span>
        </div>

        <button
          type="button"
          onClick={handleBack}
          className="product-page__back"
        >
          Назад
        </button>
      </div>

      <div className="product-page__card">
        <div className="product-page__grid">
          <div className="product-page__media">
            <img
              className="product-page__image"
              src={product.image}
              alt={product.name}
            />
          </div>

          <div className="product-page__details">
            <h1 className="product-page__title">{product.name}</h1>

            <p className="product-page__description">{product.description}</p>

            <div className="product-page__group">
              <h2 className="product-page__group-title">Направления</h2>

              <div className="product-page__tags">
                {product.categories.map((category) => (
                  <Link
                    key={category}
                    to={`/catalog/${encodeURIComponent(category)}`}
                    className="product-page__tag"
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </div>

            <div className="product-page__group">
              <h2 className="product-page__group-title">Характеристики</h2>

              <ul className="product-page__specs">
                {product.specifications.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <p className="product-page__price">{product.price} ₽</p>

            <button
              onClick={() => addToCart(product)}
              className="product-page__action"
            >
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductPage;
