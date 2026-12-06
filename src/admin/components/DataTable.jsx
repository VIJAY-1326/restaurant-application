import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import Pagination from "./Pagination";

function DataTable({
  columns,
  data,
  emptyTitle = "No records found",
  emptyDescription = "Try adjusting your search or filter criteria.",
  sortKey,
  sortDir,
  onSort,
  pagination,
  rowKey = (row) => row.id,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)]">
      <div className="admin-scroll overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--admin-border)] bg-[var(--admin-card-subtle)]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--admin-text-muted)] whitespace-nowrap ${
                    col.align === "right" ? "text-right" : ""
                  }`}
                >
                  {col.sortable && onSort ? (
                    <button
                      type="button"
                      onClick={() => onSort(col.key)}
                      className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.2em] hover:text-[#d4af63]"
                    >
                      <span>{col.label}</span>
                      {sortKey === col.key ? (
                        sortDir === "asc" ? (
                          <ArrowUp size={13} className="text-[#d4af63]" />
                        ) : (
                          <ArrowDown size={13} className="text-[#d4af63]" />
                        )
                      ) : (
                        <ArrowUpDown size={13} className="opacity-45" />
                      )}
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--admin-border)]">
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-14 text-center">
                  <p className="admin-serif text-base font-medium text-[var(--admin-text)]">
                    {emptyTitle}
                  </p>
                  <p className="mt-1 text-xs text-[var(--admin-text-muted)]">
                    {emptyDescription}
                  </p>
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr
                  key={rowKey(row)}
                  className="transition-colors hover:bg-[var(--admin-card-subtle)]"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-5 py-3.5 text-[var(--admin-text)] ${
                        col.align === "right" ? "text-right" : ""
                      } ${col.cellClassName || ""}`}
                    >
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {pagination && <Pagination {...pagination} />}
    </div>
  );
}

export default DataTable;
