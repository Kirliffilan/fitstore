import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";

import categories from "../data/categories";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "../styles/blocks/home.css";

function Home() {
  const popularProducts = products.slice(0, 6);

  return (
    <main className="home">
      <section className="home__hero">
        <div className="home__hero-inner">
          <div className="home__hero-card">
            <p className="home__eyebrow">FitStore</p>
            <h1 className="home__hero-title">Всё для спорта и тренировок</h1>

            <p className="home__hero-description">
              Оборудование для фитнеса, кроссфита, пауэрлифтинга и силовых
              тренировок
            </p>

            <div className="home__hero-actions">
              <Link
                to="/catalog"
                className="home__hero-action home__hero-action--primary"
              >
                Перейти в каталог
              </Link>

              <Link
                to="/cart"
                className="home__hero-action home__hero-action--secondary"
              >
                Корзина
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home__benefits">
        <div className="home__benefit-grid">
          {[
            {
              title: "Доставка по городу",
              text: "Быстро и удобно по вашему адресу",
            },
            {
              title: "Гарантия качества",
              text: "Только проверенное оборудование",
            },
            { title: "Поддержка 24/7", text: "Поможем с выбором и заказом" },
          ].map((item) => (
            <div key={item.title} className="home__benefit">
              <h3 className="home__benefit-title">{item.title}</h3>
              <p className="home__benefit-text">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home__categories">
        <h2 className="home__section-title">Категории</h2>

        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          loop={true}
          speed={900}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          spaceBetween={24}
          slidesPerView={2}
          breakpoints={{
            768: {
              slidesPerView: 3,
            },
            1280: {
              slidesPerView: 5,
            },
          }}
          className="home__category-slider"
        >
          {categories.map((category) => (
            <SwiperSlide key={category.name}>
              <Link
                to={`/catalog/${encodeURIComponent(category.name)}`}
                className="home__category-card"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="home__category-image"
                />

                <div className="home__category-name">{category.name}</div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="home__popular">
        <div className="home__section-header">
          <h2 className="home__section-title">Популярные товары</h2>

          <Link to="/catalog" className="home__section-action">
            Смотреть все
          </Link>
        </div>

        <div className="home__product-grid">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
