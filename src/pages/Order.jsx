import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/useCart";
import "../styles/blocks/order.css";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  city: "",
  address: "",
  payment: "card",
  comment: "",
};

function formatPhone(value) {
  let digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.startsWith("8")) {
    digits = `7${digits.slice(1)}`;
  } else if (digits && !digits.startsWith("7")) {
    digits = `7${digits}`.slice(0, 11);
  }

  let formatted = "+7";

  if (digits.length > 1) {
    formatted += ` (${digits.slice(1, 4)}`;
  }

  if (digits.length >= 4) {
    formatted += ")";
  }

  if (digits.length > 4) {
    formatted += ` ${digits.slice(4, 7)}`;
  }

  if (digits.length > 7) {
    formatted += `-${digits.slice(7, 9)}`;
  }

  if (digits.length > 9) {
    formatted += `-${digits.slice(9, 11)}`;
  }

  return digits ? formatted : "";
}

function getCaretAfterDigits(value, digitsCount) {
  if (digitsCount <= 0) {
    return 0;
  }

  let digits = 0;

  for (let index = 0; index < value.length; index += 1) {
    if (/\d/.test(value[index])) {
      digits += 1;
      if (digits === digitsCount) {
        return index + 1;
      }
    }
  }

  return value.length;
}

function Order() {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "phone" ? formatPhone(value) : value,
    }));
  }

  function handlePhoneKeyDown(event) {
    if (event.key !== "Backspace") {
      return;
    }

    const input = event.currentTarget;
    const caret = input.selectionStart;

    if (caret === null || caret !== input.selectionEnd || caret === 0) {
      return;
    }

    let digitIndex = caret - 1;

    while (digitIndex >= 0 && !/\d/.test(input.value[digitIndex])) {
      digitIndex -= 1;
    }

    if (digitIndex < 0) {
      return;
    }

    event.preventDefault();

    const digitsBeforeDeleted = input.value
      .slice(0, digitIndex)
      .replace(/\D/g, "").length;
    const nextValue = formatPhone(
      input.value.slice(0, digitIndex) + input.value.slice(digitIndex + 1),
    );

    setForm((prev) => ({ ...prev, phone: nextValue }));

    requestAnimationFrame(() => {
      if (document.activeElement === input) {
        const nextCaret = getCaretAfterDigits(nextValue, digitsBeforeDeleted);
        input.setSelectionRange(nextCaret, nextCaret);
      }
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (cart.length === 0) {
      return;
    }

    const orderData = {
      ...form,
      orderDate: new Date().toISOString(),
      items: cart,
      total,
    };

    localStorage.setItem("lastOrder", JSON.stringify(orderData));
    cart.forEach((item) => removeFromCart(item.id));
    setForm(initialForm);
    setIsSubmitted(true);
  }

  if (cart.length === 0 && !isSubmitted) {
    return (
      <section className="order order--empty">
        <h1 className="order__title order__title--empty">Оформление заказа</h1>
        <div className="order__empty">
          <p className="order__message">Ваша корзина пуста.</p>
          <Link to="/catalog" className="order__back">
            Вернуться в каталог
          </Link>
        </div>
      </section>
    );
  }

  if (isSubmitted) {
    return (
      <section className="order order--submitted">
        <div className="order__success">
          <h1 className="order__success-title">Заказ оформлен!</h1>
          <p className="order__message">
            Спасибо за покупку. Наш менеджер свяжется с вами в ближайшее время.
          </p>
          <button
            type="button"
            onClick={() => {
              setIsSubmitted(false);
              navigate("/catalog");
            }}
            className="order__back order__back--success"
          >
            Вернуться в каталог
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="order">
      <h1 className="order__title">Оформление заказа</h1>

      <div className="order__layout">
        <form
          id="checkout-form"
          onSubmit={handleSubmit}
          className="order__form"
        >
          <div className="order__fields">
            <label className="order__field">
              Имя
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                className="order__input"
                placeholder="Иван"
              />
            </label>

            <label className="order__field">
              Телефон
              <input
                required
                type="tel"
                inputMode="numeric"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                onKeyDown={handlePhoneKeyDown}
                pattern="\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}"
                maxLength={18}
                className="order__input"
                placeholder="+7 (999) 123-45-67"
              />
            </label>

            <label className="order__field order__field--wide">
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="order__input"
                placeholder="mail@example.com"
              />
            </label>

            <label className="order__field">
              Город
              <input
                required
                name="city"
                value={form.city}
                onChange={handleChange}
                className="order__input"
                placeholder="Москва"
              />
            </label>

            <label className="order__field">
              Адрес доставки
              <input
                required
                name="address"
                value={form.address}
                onChange={handleChange}
                className="order__input"
                placeholder="ул. Ленина, 10"
              />
            </label>
          </div>

          <div className="order__payment">
            <p className="order__payment-title">Способ оплаты</p>
            <div className="order__payment-options">
              {[
                { value: "card", label: "Картой онлайн" },
                { value: "cash", label: "Наличными" },
                { value: "receipt", label: "При получении" },
              ].map((option) => (
                <label key={option.value} className="order__payment-option">
                  <input
                    type="radio"
                    name="payment"
                    value={option.value}
                    checked={form.payment === option.value}
                    onChange={handleChange}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <label className="order__field order__comment">
            Комментарий
            <textarea
              name="comment"
              value={form.comment}
              onChange={handleChange}
              rows="4"
              className="order__textarea"
              placeholder="Дополнительная информация"
            />
          </label>
        </form>

        <div className="order__summary">
          <h2 className="order__summary-title">Ваш заказ</h2>

          <div className="order__summary-items">
            {cart.map((item) => (
              <div key={item.id} className="order__summary-item">
                <div>
                  <p className="order__summary-name">{item.name}</p>
                  <p className="order__summary-quantity">{item.quantity} шт.</p>
                </div>
                <p className="order__summary-price">
                  {item.price * item.quantity} ₽
                </p>
              </div>
            ))}
          </div>

          <div className="order__summary-total">
            <div className="order__summary-total-row">
              <span>Итого</span>
              <span>{total} ₽</span>
            </div>
          </div>

          <button type="submit" form="checkout-form" className="order__submit">
            Подтвердить заказ · {total} ₽
          </button>
        </div>
      </div>
    </section>
  );
}

export default Order;
