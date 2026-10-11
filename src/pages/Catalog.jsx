import { useEffect, useLayoutEffect, useMemo, useState } from "react";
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
  const urlSearch = searchParams.get("search") || "";
  const [searchInput, setSearchInput] = useState(urlSearch);
  const [prevUrlSearch, setPrevUrlSearch] = useState(urlSearch);

  if (urlSearch !== prevUrlSearch) {
    setPrevUrlSearch(urlSearch);
    setSearchInput(urlSearch);
  }

  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [columns, setColumns] = useState(() => {
    const saved = localStorage.getItem("fitstore-catalog-columns");
    const isMobile = window.innerWidth < 768;
    if (["1", "2", "3", "4", "5"].includes(saved)) {
      if (isMobile && ["3", "4", "5"].includes(saved)) return "2";
      if (!isMobile && ["1", "2"].includes(saved)) return "3";
      return saved;
    }
    return isMobile ? "2" : "3";
  });

  // Обновляем дефолтную сетку при ресайзе/смене ориентации
  useEffect(() => {
    function handleResize() {
      const isMobile = window.innerWidth < 768;
      setColumns((prev) => {
        if (isMobile && ["3", "4", "5"].includes(prev)) {
          return "2";
        }
        if (!isMobile && ["1", "2"].includes(prev)) {
          return "3";
        }
        return prev;
      });
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    localStorage.setItem("fitstore-catalog-columns", columns);
  }, [columns]);

  const productsPerPage =
    columns === "5" ? 10 : columns === "4" ? 8 : columns === "3" ? 6 : 6;

  const requestedPage = Number(searchParams.get("page"));
  const page =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const requestedSort = searchParams.get("sort");
  const sort = ["default", "priceUp", "priceDown", "name"].includes(
    requestedSort,
  )
    ? requestedSort
    : "default";

  // Дебаунс обновления URL при вводе в поиск
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== urlSearch) {
        setSearchParams(
          (currentParams) => {
            const nextParams = new URLSearchParams(currentParams);

            if (searchInput.trim()) {
              nextParams.set("search", searchInput.trim());
            } else {
              nextParams.delete("search");
            }

            nextParams.delete("page");
            return nextParams;
          },
          { replace: true },
        );
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchInput, urlSearch, setSearchParams]);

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

  const categories = useMemo(
    () => [
      "Все",
      ...new Set(products.flatMap((product) => product.categories)),
    ],
    [],
  );

  const filteredProducts = useMemo(() => {
    let result =
      category === "Все"
        ? products
        : products.filter((product) => product.categories.includes(category));

    if (urlSearch.trim()) {
      const query = urlSearch.toLowerCase();
      result = result.filter((product) =>
        product.name.toLowerCase().includes(query),
      );
    }

    if (sort === "priceUp") {
      return [...result].sort((a, b) => a.price - b.price);
    }

    if (sort === "priceDown") {
      return [...result].sort((a, b) => b.price - a.price);
    }

    if (sort === "name") {
      return [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [category, urlSearch, sort]);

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
    setIsCategoriesOpen(false);
    if (item === "Все") {
      navigate("/catalog");
    } else {
      navigate(`/catalog/${encodeURIComponent(item)}`);
    }
  }

  function changeColumns(value) {
    setColumns(value);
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
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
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

        <div className="catalog__grid-toggle">
          <span className="catalog__grid-toggle-label">Сетка:</span>
          {/* Мобильный выбор: 1 или 2 */}
          <div className="catalog__grid-options catalog__grid-options--mobile">
            {["1", "2"].map((col) => (
              <button
                key={col}
                type="button"
                onClick={() => changeColumns(col)}
                className={`catalog__grid-btn ${columns === col ? "catalog__grid-btn--active" : ""}`}
              >
                {col}
              </button>
            ))}
          </div>

          {/* Десктоп выбор: от 3 до 5 */}
          <div className="catalog__grid-options catalog__grid-options--desktop">
            {["3", "4", "5"].map((col) => (
              <button
                key={col}
                type="button"
                onClick={() => changeColumns(col)}
                className={`catalog__grid-btn ${columns === col ? "catalog__grid-btn--active" : ""}`}
              >
                {col}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="catalog__categories-wrapper">
        <button
          type="button"
          onClick={() => setIsCategoriesOpen((prev) => !prev)}
          className="catalog__categories-toggle"
          aria-expanded={isCategoriesOpen}
        >
          <span>Категории ({category})</span>
          <span>{isCategoriesOpen ? "▲" : "▼"}</span>
        </button>

        <div
          className={`catalog__categories ${
            isCategoriesOpen ? "catalog__categories--open" : ""
          }`}
        >
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => changeCategory(item)}
              className={`catalog__category ${
                category === item ? "catalog__category--active" : ""
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <Pagination
        page={visiblePage}
        totalPages={totalPages}
        onChange={changePage}
      />

      <div className={`catalog__grid catalog__grid--cols-${columns}`}>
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
