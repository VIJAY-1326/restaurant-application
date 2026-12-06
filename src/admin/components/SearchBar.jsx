import { Search, X } from "lucide-react";

function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
  ariaLabel = "Search",
}) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Search
        size={16}
        className="pointer-events-none absolute left-3.5 text-[var(--admin-text-muted)]"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] py-2.5 pl-10 pr-9 text-sm text-[var(--admin-text)] placeholder:text-[var(--admin-text-muted)] transition-colors focus:border-[#d4af63]/60"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-2.5 rounded-lg p-1 text-[var(--admin-text-muted)] hover:text-[#d4af63]"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
