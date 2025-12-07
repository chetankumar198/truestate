export default function PaginationControls({ page, totalPages, nextPage, prevPage, goTo }) {
  
  const getPageNumbers = () => {
    let pages = [];

    // Always show first page
    if (page > 3) pages.push(1);

    // Show "..." before current group
    if (page > 4) pages.push("...");

    // Show pages around current page
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);

    for (let p = start; p <= end; p++) {
      pages.push(p);
    }

    // Show "..." after current group
    if (page < totalPages - 3) pages.push("...");

    // Always show last page
    if (page < totalPages - 2) pages.push(totalPages);

    return pages;
  };

  const pages = getPageNumbers();

  return (
    <div className="pagination">

      <button disabled={page === 1} onClick={prevPage}>Prev</button>

      {pages.map((num, i) =>
        num === "..."
          ? <span key={i} className="dots">...</span>
          : (
            <button
              key={i}
              className={page === num ? "active-page" : ""}
              onClick={() => goTo(num)}
            >
              {num}
            </button>
          )
      )}

      <button disabled={page === totalPages} onClick={nextPage}>Next</button>

      <input
        type="number"
        min="1"
        max={totalPages}
        placeholder="Go to"
        className="goto-input"
        onKeyDown={(e) => {
          if (e.key === "Enter") goTo(Number(e.target.value));
        }}
      />

    </div>
  );
}
