import { useLayoutEffect } from "react";
import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import "../styles/blocks/catalog.css";

function Catalog() {
  const navigate = useNavigate();
  const location = useLocation();
  const { category: urlCategory } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const category = urlCategory || "Все";
  const search = searchParams.get("search") || "";
  const requestedPage = Number(searchParams.get("page"));
  const page =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const requestedSort = searchParams.get("sort");
  const sort = ["default", "priceUp", "priceDown", "name"].includes(
    requestedSort,
  )
    ? requestedSort
    : "default";

  const productsPerPage = 6;

  useLayoutEffect(() => {
    const storageKey = `fitstore-scroll:${location.key}`;
    const savedScroll = window.sessionStorage.getItem(storageKey);

    if (savedScroll !== null) {
      const scrollPosition = Number(savedScroll);

      if (Number.isFinite(scrollPosition)) {
        window.scrollTo({ top: scrollPosition, behavior: "instant" });
      }

      window.sessionStorage.removeItem(storageKey);
    }
  }, [location.key]);

  const categories = [
    "Все",
    ...new Set(products.flatMap((product) => product.categories)),
  ];

  let filteredProducts =
    category === "Все"
      ? products
      : products.filter((product) => product.categories.includes(category));

  filteredProducts = filteredProducts.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

  if (sort === "priceUp") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "priceDown") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "name") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / productsPerPage),
  );

  const visiblePage = Math.min(page, totalPages);

  const currentProducts = filteredProducts.slice(
    (visiblePage - 1) * productsPerPage,
    visiblePage * productsPerPage,
  );

  function changeCategory(item) {
    if (item === "Все") {
      navigate("/catalog");
    } else {
      navigate(`/catalog/${encodeURIComponent(item)}`);
    }
  }

  function changePage(number) {
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);

      if (number === 1) {
        nextParams.delete("page");
      } else {
        nextParams.set("page", String(number));
      }

      return nextParams;
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <section className="catalog">
      <h1 className="catalog__title">
        {category === "Все" ? "Каталог товаров" : category}
      </h1>

      <div className="catalog__controls">
        <input
          value={search}
          onChange={(e) => {
            const value = e.target.value;
            setSearchParams(
              (currentParams) => {
                const nextParams = new URLSearchParams(currentParams);

                if (value.trim()) {
                  nextParams.set("search", value);
                } else {
                  nextParams.delete("search");
                }

                nextParams.delete("page");
                return nextParams;
              },
              { replace: true },
            );
          }}
          placeholder="Поиск товара..."
          className="catalog__input"
        />

        <select
          value={sort}
          onChange={(e) => {
            setSearchParams((currentParams) => {
              const nextParams = new URLSearchParams(currentParams);
              const nextSort = e.target.value;

              if (nextSort === "default") {
                nextParams.delete("sort");
              } else {
                nextParams.set("sort", nextSort);
              }

              nextParams.delete("page");
              return nextParams;
            });
          }}
          className="catalog__select"
        >
          <option value="default">Без сортировки</option>

          <option value="priceUp">Цена: по возрастанию</option>

          <option value="priceDown">Цена: по убыванию</option>

          <option value="name">По названию</option>
        </select>
      </div>

      <div className="catalog__categories">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => changeCategory(item)}
            className={`catalog__category ${category === item ? "catalog__category--active" : ""}`}
          >
            {item}
          </button>
        ))}
      </div>

      <Pagination
        page={visiblePage}
        totalPages={totalPages}
        onChange={changePage}
      />

      <div className="catalog__grid">
        {currentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Pagination
        page={visiblePage}
        totalPages={totalPages}
        onChange={changePage}
      />
    </section>
  );
}

export default Catalog;
