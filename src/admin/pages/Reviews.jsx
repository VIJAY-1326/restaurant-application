import { useMemo, useState } from "react";
import { Check, Eye, EyeOff, Star, Trash2 } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import DataTable from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";

function RatingStars({ rating }) {
  return (
    <div className="inline-flex items-center gap-0.5 text-[#d4af63]">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={13}
          fill={star <= rating ? "currentColor" : "none"}
          className={star <= rating ? "text-[#d4af63]" : "text-slate-400/40"}
        />
      ))}
    </div>
  );
}

function Reviews() {
  const { reviews, updateReviewStatus, deleteReview } = useAdmin();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [viewing, setViewing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reviews.filter((r) => {
      if (statusFilter !== "All" && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.customerName.toLowerCase().includes(q) ||
        r.foodName.toLowerCase().includes(q) ||
        r.message.toLowerCase().includes(q)
      );
    });
  }, [reviews, search, statusFilter]);

  const columns = [
    {
      key: "customerName",
      label: "Customer",
      render: (row) => (
        <div className="flex items-center gap-3">
          <img
            src={row.customerImage}
            alt={row.customerName}
            className="h-9 w-9 rounded-full object-cover"
          />
          <span className="font-semibold">{row.customerName}</span>
        </div>
      ),
    },
    {
      key: "foodName",
      label: "Food Dish",
      render: (row) => <span className="font-medium">{row.foodName}</span>,
    },
    {
      key: "rating",
      label: "Rating",
      render: (row) => <RatingStars rating={row.rating} />,
    },
    {
      key: "message",
      label: "Review",
      render: (row) => (
        <p className="max-w-xs truncate text-xs text-[var(--admin-text-muted)]">
          {row.message}
        </p>
      ),
    },
    {
      key: "date",
      label: "Date",
      render: (row) => (
        <span className="text-xs text-[var(--admin-text-muted)]">
          {row.date}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "actions",
      label: "Actions",
      align: "right",
      render: (row) => (
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewing(row)}
            title="View review"
            className="rounded-lg border border-[var(--admin-border)] p-1.5 hover:bg-[var(--admin-card-subtle)]"
          >
            <Eye size={14} />
          </button>
          <button
            type="button"
            onClick={() => updateReviewStatus(row.id, "Approved")}
            title="Approve review"
            className="rounded-lg border border-emerald-200 bg-emerald-50 p-1.5 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
          >
            <Check size={14} />
          </button>
          <button
            type="button"
            onClick={() => updateReviewStatus(row.id, "Hidden")}
            title="Hide review"
            className="rounded-lg border border-[var(--admin-border)] p-1.5 hover:bg-[var(--admin-card-subtle)]"
          >
            <EyeOff size={14} />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            title="Delete review"
            className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reviews & Ratings"
        subtitle="Moderate customer feedback, approve verified dining reviews, or hide inappropriate remarks."
      />

      <div className="flex flex-col gap-3 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search customer, dish, or review text..."
          ariaLabel="Search reviews"
          className="sm:w-96"
        />

        <div className="flex items-center gap-2">
          {["All", "Approved", "Pending", "Hidden"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                statusFilter === st
                  ? "border-[#d4af63] bg-[#d4af63] text-[#080808]"
                  : "border-[var(--admin-border)] bg-[var(--admin-card)] text-[var(--admin-text)] hover:border-[#d4af63]/40"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <DataTable columns={columns} data={filtered} />

      <Modal
        isOpen={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title="Customer Review Details"
        size="md"
      >
        {viewing && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={viewing.customerImage}
                  alt={viewing.customerName}
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{viewing.customerName}</p>
                  <p className="text-xs text-[var(--admin-text-muted)]">
                    {viewing.foodName} · {viewing.date}
                  </p>
                </div>
              </div>
              <StatusBadge status={viewing.status} />
            </div>

            <div>
              <RatingStars rating={viewing.rating} />
              <p className="mt-2 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-4 text-sm leading-relaxed">
                &ldquo;{viewing.message}&rdquo;
              </p>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  updateReviewStatus(viewing.id, "Hidden");
                  setViewing(null);
                }}
                className="rounded-xl border border-[var(--admin-border)] px-4 py-2 text-xs font-semibold"
              >
                Hide Review
              </button>
              <button
                type="button"
                onClick={() => {
                  updateReviewStatus(viewing.id, "Approved");
                  setViewing(null);
                }}
                className="admin-primary-btn rounded-xl px-4 py-2 text-xs font-semibold"
              >
                Approve Review
              </button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteReview(deleteTarget.id);
        }}
        title="Delete Review"
        message={
          deleteTarget
            ? `Delete review by ${deleteTarget.customerName} for ${deleteTarget.foodName}?`
            : ""
        }
        confirmLabel="Delete Review"
      />
    </div>
  );
}

export default Reviews;
