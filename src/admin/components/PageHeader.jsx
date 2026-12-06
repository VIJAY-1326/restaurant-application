function PageHeader({ title, subtitle, eyebrow = "RESTAURA · ADMIN SUITE", actions }) {
  return (
    <div className="mb-7 flex flex-col gap-4 border-b border-[var(--admin-border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <span className="block text-[9px] font-bold uppercase tracking-[0.34em] text-[#d4af63]">
          {eyebrow}
        </span>
        <h1 className="admin-serif mt-2 text-3xl font-normal tracking-tight text-[var(--admin-text)] sm:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--admin-text-muted)] sm:text-sm">
            {subtitle}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {actions}
        </div>
      )}
    </div>
  );
}

export default PageHeader;
