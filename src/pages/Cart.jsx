import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";
import "../styles/blocks/cart.css";

function Cart() {
  const { cart, removeFromCart, changeQuantity } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="cart">
      <div className="cart__heading">
        <h1 className="cart__title">Корзина</h1>
        {cart.length > 0 && (
          <p className="cart__heading-total">Итого: {total} ₽</p>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="cart__empty">
          <p className="cart__empty-title">Корзина пустая</p>
          <p className="cart__empty-text">
            Добавьте товары, чтобы оформить заказ.
          </p>
          <Link to="/catalog" className="cart__link">
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="cart__items">
          {cart.map((item) => (
            <div key={item.id} className="cart__item">
              <div>
                <img
                  className="cart__item-image"
                  src={item.image}
                  alt={item.name}
                />
                <h2 className="cart__item-name">{item.name}</h2>
                <p className="cart__item-price">{item.price} ₽</p>
              </div>

              <div className="cart__quantity">
                <button
                  onClick={() => changeQuantity(item.id, item.quantity - 1)}
                  className="cart__quantity-button"
                >
                  -
                </button>

                <span className="cart__quantity-value">{item.quantity}</span>

                <button
                  onClick={() => changeQuantity(item.id, item.quantity + 1)}
                  className="cart__quantity-button"
                >
                  +
                </button>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="cart__remove"
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}

          <div className="cart__total">
            <Link to="/order" className="cart__checkout">
              Оформить заказ
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}

export default Cart;
