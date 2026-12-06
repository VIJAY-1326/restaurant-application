import { useState } from "react";
import { Edit3, Plus, Power, Trash2 } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import PageHeader from "../components/PageHeader";
import DataTable from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";

const EMPTY_COUPON = {
  code: "",
  discountType: "Percentage",
  discountValue: "",
  minOrderAmount: "",
  maxDiscount: "",
  startDate: "2026-12-01",
  expiryDate: "2026-12-31",
  usageLimit: "200",
  status: "Active",
};

function Coupons() {
  const {
    coupons,
    addCoupon,
    updateCoupon,
    deleteCoupon,
    toggleCouponStatus,
  } = useAdmin();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_COUPON);
  const [errors, setErrors] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_COUPON);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (coupon) => {
    setEditing(coupon);
    setForm({
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: String(coupon.discountValue),
      minOrderAmount: String(coupon.minOrderAmount),
      maxDiscount: String(coupon.maxDiscount),
      startDate: coupon.startDate,
      expiryDate: coupon.expiryDate,
      usageLimit: String(coupon.usageLimit),
      status: coupon.status,
    });
    setErrors({});
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.code.trim()) next.code = "Coupon code is required.";
    if (!form.discountValue || Number(form.discountValue) <= 0) {
      next.discountValue = "Enter a valid discount value.";
    }
    if (
      form.discountType === "Percentage" &&
      Number(form.discountValue) > 90
    ) {
      next.discountValue = "Percentage discount cannot exceed 90%.";
    }
    if (!form.minOrderAmount || Number(form.minOrderAmount) < 0) {
      next.minOrderAmount = "Enter valid minimum order amount.";
    }
    if (!form.usageLimit || Number(form.usageLimit) < 1) {
      next.usageLimit = "Usage limit must be at least 1.";
    }
    if (form.expiryDate < form.startDate) {
      next.expiryDate = "Expiry date must be after start date.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = {
      code: form.code.trim().toUpperCase(),
      discountType: form.discountType,
      discountValue: Number(form.discountValue),
      minOrderAmount: Number(form.minOrderAmount),
      maxDiscount: Number(form.maxDiscount || form.discountValue),
      startDate: form.startDate,
      expiryDate: form.expiryDate,
      usageLimit: Number(form.usageLimit),
      status: form.status,
    };

    if (editing) {
      updateCoupon(editing.id, payload);
    } else {
      addCoupon(payload);
    }
    setModalOpen(false);
  };

  const columns = [
    {
      key: "code",
      label: "Coupon Code",
      render: (row) => (
        <span className="rounded-lg border border-dashed border-[#d4af63]/60 bg-[#d4af63]/10 px-2.5 py-1 font-mono text-xs font-bold text-[#d4af63]">
          {row.code}
        </span>
      ),
    },
    {
      key: "discountValue",
      label: "Discount",
      render: (row) => (
        <span className="font-semibold">
          {row.discountType === "Percentage"
            ? `${row.discountValue}%`
            : `₹${row.discountValue}`}
        </span>
      ),
    },
    {
      key: "minOrderAmount",
      label: "Min Order",
      render: (row) => <span>₹{row.minOrderAmount}</span>,
    },
    {
      key: "maxDiscount",
      label: "Max Cap",
      render: (row) => <span>₹{row.maxDiscount}</span>,
    },
    {
      key: "validity",
      label: "Validity Window",
      render: (row) => (
        <span className="text-xs text-[var(--admin-text-muted)] whitespace-nowrap">
          {row.startDate} → {row.expiryDate}
        </span>
      ),
    },
    {
      key: "usageLimit",
      label: "Usage",
      render: (row) => (
        <span className="text-xs font-medium">
          {row.usedCount} / {row.usageLimit}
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
            onClick={() => toggleCouponStatus(row.id)}
            title={row.status === "Active" ? "Deactivate" : "Activate"}
            className="rounded-lg border border-[var(--admin-border)] p-1.5 hover:bg-[var(--admin-card-subtle)]"
          >
            <Power size={14} />
          </button>
          <button
            type="button"
            onClick={() => openEdit(row)}
            title="Edit coupon"
            className="rounded-lg border border-[var(--admin-border)] p-1.5 hover:bg-[var(--admin-card-subtle)]"
          >
            <Edit3 size={14} />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            title="Delete coupon"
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
        title="Coupons & Offers"
        subtitle="Create promotional discount codes, manage redemption caps, and toggle campaign status."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="admin-primary-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider"
          >
            <Plus size={16} />
            Create Coupon
          </button>
        }
      />

      <DataTable columns={columns} data={coupons} />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit Coupon — ${editing.code}` : "Create New Coupon"}
        size="md"
      >
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
              Coupon Code *
            </label>
            <input
              type="text"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              placeholder="e.g., ROYAL25"
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm uppercase"
            />
            {errors.code && (
              <p className="mt-1 text-xs text-rose-600">{errors.code}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
              Discount Type
            </label>
            <select
              value={form.discountType}
              onChange={(e) => setForm({ ...form, discountType: e.target.value })}
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
            >
              <option value="Percentage">Percentage (%)</option>
              <option value="Flat">Flat (₹)</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
              Discount Value *
            </label>
            <input
              type="number"
              value={form.discountValue}
              onChange={(e) =>
                setForm({ ...form, discountValue: e.target.value })
              }
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
            />
            {errors.discountValue && (
              <p className="mt-1 text-xs text-rose-600">{errors.discountValue}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
              Min Order Amount (₹) *
            </label>
            <input
              type="number"
              value={form.minOrderAmount}
              onChange={(e) =>
                setForm({ ...form, minOrderAmount: e.target.value })
              }
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
            />
            {errors.minOrderAmount && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.minOrderAmount}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
              Max Discount Cap (₹)
            </label>
            <input
              type="number"
              value={form.maxDiscount}
              onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })}
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
              Start Date
            </label>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
              Expiry Date
            </label>
            <input
              type="date"
              value={form.expiryDate}
              onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
            />
            {errors.expiryDate && (
              <p className="mt-1 text-xs text-rose-600">{errors.expiryDate}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
              Usage Limit *
            </label>
            <input
              type="number"
              value={form.usageLimit}
              onChange={(e) => setForm({ ...form, usageLimit: e.target.value })}
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
            />
            {errors.usageLimit && (
              <p className="mt-1 text-xs text-rose-600">{errors.usageLimit}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
              Status
            </label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-2 sm:col-span-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-[var(--admin-border)] px-4 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="admin-primary-btn rounded-xl px-4 py-2 text-xs font-semibold"
            >
              {editing ? "Save Changes" : "Create Coupon"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteCoupon(deleteTarget.id);
        }}
        title="Delete Coupon"
        message={
          deleteTarget
            ? `Permanently delete coupon "${deleteTarget.code}"?`
            : ""
        }
        confirmLabel="Delete Coupon"
      />
    </div>
  );
}

export default Coupons;
