import { useMemo, useState } from "react";
import { Edit3, Minus, Plus } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import DataTable from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";

function Inventory() {
  const { products, lowStockThreshold, updateStockQuantity } = useAdmin();

  const [search, setSearch] = useState("");
  const [stockFilter, setStockFilter] = useState("All");
  const [editItem, setEditItem] = useState(null);
  const [qtyInput, setQtyInput] = useState("0");

  const getStockStatus = (stock) => {
    if (stock === 0) return "Out of Stock";
    if (stock <= lowStockThreshold) return "Low Stock";
    return "In Stock";
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((item) => {
      const st =
        item.stock === 0
          ? "Out of Stock"
          : item.stock <= lowStockThreshold
          ? "Low Stock"
          : "In Stock";
      if (stockFilter !== "All" && st !== stockFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [products, search, stockFilter, lowStockThreshold]);

  const counts = useMemo(() => {
    const inStock = products.filter((p) => p.stock > lowStockThreshold).length;
    const lowStock = products.filter(
      (p) => p.stock > 0 && p.stock <= lowStockThreshold
    ).length;
    const outStock = products.filter((p) => p.stock === 0).length;
    return { inStock, lowStock, outStock };
  }, [products, lowStockThreshold]);

  const openStockModal = (item) => {
    setEditItem(item);
    setQtyInput(String(item.stock));
  };

  const handleSaveStock = (e) => {
    e.preventDefault();
    if (!editItem) return;
    updateStockQuantity(editItem.id, Math.max(0, Number(qtyInput) || 0));
    setEditItem(null);
  };

  const columns = [
    {
      key: "name",
      label: "Food Item",
      render: (row) => (
        <div className="flex items-center gap-3">
          <img
            src={row.image}
            alt={row.name}
            className="h-10 w-10 rounded-xl object-cover"
          />
          <span className="font-semibold">{row.name}</span>
        </div>
      ),
    },
    { key: "category", label: "Category" },
    {
      key: "stock",
      label: "Available Quantity",
      render: (row) => (
        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            onClick={() => updateStockQuantity(row.id, Math.max(0, row.stock - 1))}
            aria-label={`Decrease stock for ${row.name}`}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--admin-border)] hover:bg-[var(--admin-card-subtle)]"
          >
            <Minus size={13} />
          </button>
          <span className="min-w-[32px] text-center font-bold">{row.stock}</span>
          <button
            type="button"
            onClick={() => updateStockQuantity(row.id, row.stock + 1)}
            aria-label={`Increase stock for ${row.name}`}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--admin-border)] hover:bg-[var(--admin-card-subtle)]"
          >
            <Plus size={13} />
          </button>
        </div>
      ),
    },
    {
      key: "status",
      label: "Stock Status",
      render: (row) => <StatusBadge status={getStockStatus(row.stock)} />,
    },
    {
      key: "lastUpdated",
      label: "Last Updated",
      render: (row) => (
        <span className="text-xs text-[var(--admin-text-muted)] whitespace-nowrap">
          {new Date(row.lastUpdated).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
          })}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Adjust",
      align: "right",
      render: (row) => (
        <button
          type="button"
          onClick={() => openStockModal(row)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--admin-border)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--admin-card-subtle)]"
        >
          <Edit3 size={13} />
          Set Stock
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Inventory Management"
        subtitle={`Monitor dish availability and restock low kitchen quantities (alert threshold: ≤ ${lowStockThreshold} units).`}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4">
          <p className="text-xs font-medium uppercase text-[var(--admin-text-muted)]">
            In Stock
          </p>
          <p className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {counts.inStock}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4">
          <p className="text-xs font-medium uppercase text-[var(--admin-text-muted)]">
            Low Stock Warnings
          </p>
          <p className="mt-1 text-2xl font-bold text-amber-600 dark:text-amber-400">
            {counts.lowStock}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4">
          <p className="text-xs font-medium uppercase text-[var(--admin-text-muted)]">
            Out of Stock
          </p>
          <p className="mt-1 text-2xl font-bold text-rose-600 dark:text-rose-400">
            {counts.outStock}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search dish or category..."
          ariaLabel="Search inventory"
          className="sm:w-96"
        />

        <div className="flex flex-wrap items-center gap-2">
          {["All", "In Stock", "Low Stock", "Out of Stock"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStockFilter(st)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                stockFilter === st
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
        isOpen={Boolean(editItem)}
        onClose={() => setEditItem(null)}
        title={editItem ? `Update Stock — ${editItem.name}` : ""}
        size="sm"
      >
        <form onSubmit={handleSaveStock} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
              Available Quantity
            </label>
            <input
              type="number"
              min="0"
              value={qtyInput}
              onChange={(e) => setQtyInput(e.target.value)}
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditItem(null)}
              className="rounded-xl border border-[var(--admin-border)] px-4 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="admin-primary-btn rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Save Quantity
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default Inventory;
