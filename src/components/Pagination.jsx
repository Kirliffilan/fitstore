import "../styles/blocks/pagination.css";

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) {
    return null;
  }

  function getPages() {
    if (totalPages <= 3) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    const visiblePages = new Set([1, totalPages, page]);

    if (page > 1) {
      visiblePages.add(page - 1);
    }

    if (page < totalPages) {
      visiblePages.add(page + 1);
    }

    if (page > 2) {
      visiblePages.add(2);
    }

    if (page < totalPages - 1) {
      visiblePages.add(totalPages - 1);
    }

    const sortedPages = [...visiblePages]
      .filter((item) => item >= 1 && item <= totalPages)
      .sort((a, b) => a - b);

    const pages = [];

    for (let i = 0; i < sortedPages.length; i++) {
      const current = sortedPages[i];
      const previous = sortedPages[i - 1];

      if (previous && current - previous > 1) {
        pages.push("...");
      }

      pages.push(current);
    }

    return pages;
  }

  return (
    <div className="pagination">
      <button
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className={`pagination__button ${page === 1 ? "pagination__button--disabled" : ""}`}
      >
        ←
      </button>

      {getPages().map((item, index) =>
        item === "..." ? (
          <span key={`ellipsis-${index}`} className="pagination__ellipsis">
            ...
          </span>
        ) : (
          <button
            key={`page-${item}`}
            onClick={() => onChange(item)}
            className={`pagination__button ${page === item ? "pagination__button--active" : ""}`}
          >
            {item}
          </button>
        ),
      )}

      <button
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        className={`pagination__button ${page === totalPages ? "pagination__button--disabled" : ""}`}
      >
        →
      </button>
    </div>
  );
}

export default Pagination;
