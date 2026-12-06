import { ChevronLeft, ChevronRight } from "lucide-react";

function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}) {
  if (totalItems === 0) return null;

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  const pages = [];
  for (let i = 1; i <= totalPages; i += 1) {
    pages.push(i);
  }

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-[var(--admin-border)] px-5 py-3.5 sm:flex-row">
      <p className="text-xs text-[var(--admin-text-muted)]">
        Showing <span className="font-semibold text-[var(--admin-text)]">{start}</span> to{" "}
        <span className="font-semibold text-[var(--admin-text)]">{end}</span> of{" "}
        <span className="font-semibold text-[var(--admin-text)]">{totalItems}</span> results
      </p>

      {totalPages > 1 && (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Previous page"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--admin-border)] bg-[var(--admin-card)] text-[var(--admin-text)] transition-colors hover:border-[#d4af63]/40 hover:text-[#d4af63] disabled:opacity-40"
          >
            <ChevronLeft size={15} />
          </button>

          {pages.map((page) => {
            const active = page === currentPage;
            return (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                className={`inline-flex h-8 min-w-[32px] items-center justify-center rounded-lg px-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#d4af63] text-[#080808]"
                    : "border border-[var(--admin-border)] bg-[var(--admin-card)] text-[var(--admin-text)] hover:border-[#d4af63]/40 hover:text-[#d4af63]"
                }`}
              >
                {page}
              </button>
            );
          })}

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Next page"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--admin-border)] bg-[var(--admin-card)] text-[var(--admin-text)] transition-colors hover:border-[#d4af63]/40 hover:text-[#d4af63] disabled:opacity-40"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}

export default Pagination;
