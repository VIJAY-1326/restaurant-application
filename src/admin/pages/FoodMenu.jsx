import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Edit3,
  Eye,
  LayoutGrid,
  List,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";

function FoodMenu() {
  const {
    products,
    categories,
    deleteProduct,
    toggleProductAvailability,
  } = useAdmin();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [viewItem, setViewItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((item) => {
      if (categoryFilter !== "All" && item.category !== categoryFilter) {
        return false;
      }
      if (typeFilter !== "All" && item.type !== typeFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [products, search, categoryFilter, typeFilter]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Food Menu Management"
        subtitle="Manage signature dishes, pricing, dietary tags, featured badges, and live availability."
        actions={
          <Link
            to="/admin/food/add"
            className="admin-primary-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider"
          >
            <Plus size={16} />
            Add Food Item
          </Link>
        }
      />

      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search dishes..."
            ariaLabel="Search food items"
          />

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
            className="rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by food type"
            className="rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
          >
            <option value="All">All Types (Veg & Non-Veg)</option>
            <option value="VEG">Veg Only</option>
            <option value="NON_VEG">Non-Veg Only</option>
          </select>
        </div>

        <div className="flex items-center justify-end gap-2">
          <div className="inline-flex rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-1">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={`rounded-lg p-2 transition-colors ${
                viewMode === "grid"
                  ? "bg-[#d4af63] text-[#080808]"
                  : "text-[var(--admin-text-muted)]"
              }`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              className={`rounded-lg p-2 transition-colors ${
                viewMode === "list"
                  ? "bg-[#d4af63] text-[#080808]"
                  : "text-[var(--admin-text-muted)]"
              }`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-12 text-center">
          <p className="text-base font-semibold text-[var(--admin-text)]">
            No dishes match your filters
          </p>
          <p className="mt-1 text-xs text-[var(--admin-text-muted)]">
            Try clearing your search or add a new dish to the menu.
          </p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {filteredProducts.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -3 }}
              className="flex flex-col overflow-hidden rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="relative h-44 w-full overflow-hidden bg-[var(--admin-card-subtle)]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-3 top-3 flex items-center gap-1.5">
                  <span className="rounded-lg bg-black/70 px-2 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                    {item.category}
                  </span>
                  {item.featured && (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#d4af63] px-2 py-1 text-[11px] font-bold text-[#080808]">
                      <Sparkles size={11} />
                      Featured
                    </span>
                  )}
                </div>

                <span
                  className={`absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-md border bg-white/95 ${
                    item.type === "VEG"
                      ? "border-emerald-600"
                      : "border-rose-600"
                  }`}
                  title={item.type === "VEG" ? "Vegetarian" : "Non-Vegetarian"}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      item.type === "VEG" ? "bg-emerald-600" : "bg-rose-600"
                    }`}
                  />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-[var(--admin-text)]">
                    {item.name}
                  </h3>
                  <StatusBadge
                    status={item.available ? "Available" : "Unavailable"}
                  />
                </div>

                <p className="mt-1.5 line-clamp-2 text-xs text-[var(--admin-text-muted)]">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--admin-border)] pt-3">
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-base font-bold text-[var(--admin-text)]">
                        ₹{item.discountPrice || item.price}
                      </span>
                      {item.discountPrice && (
                        <span className="text-xs text-[var(--admin-text-muted)] line-through">
                          ₹{item.price}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[var(--admin-text-muted)]">
                      Stock: {item.stock} units
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleProductAvailability(item.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                      item.available
                        ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {item.available ? "Active" : "Paused"}
                  </button>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewItem(item)}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-[var(--admin-border)] py-2 text-xs font-medium text-[var(--admin-text)] hover:bg-[var(--admin-card-subtle)]"
                  >
                    <Eye size={13} />
                    View
                  </button>
                  <Link
                    to={`/admin/food/edit/${item.id}`}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-[var(--admin-border)] py-2 text-xs font-medium text-[var(--admin-text)] hover:bg-[var(--admin-card-subtle)]"
                  >
                    <Edit3 size={13} />
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    aria-label={`Delete ${item.name}`}
                    className="inline-flex items-center justify-center rounded-xl border border-rose-200 bg-rose-50 p-2 text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] shadow-xs">
          <div className="admin-scroll overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--admin-border)] bg-[var(--admin-card-subtle)] text-xs uppercase text-[var(--admin-text-muted)]">
                <tr>
                  <th className="px-5 py-3.5">Dish</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Type</th>
                  <th className="px-5 py-3.5">Price</th>
                  <th className="px-5 py-3.5">Stock</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--admin-border)]">
                {filteredProducts.map((item) => (
                  <tr key={item.id} className="hover:bg-[var(--admin-card-subtle)]">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-11 w-11 rounded-xl object-cover"
                        />
                        <div>
                          <p className="font-semibold text-[var(--admin-text)]">
                            {item.name}
                          </p>
                          {item.featured && (
                            <span className="text-[11px] font-semibold text-[#d4af63]">
                              Featured Dish
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">{item.category}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`text-xs font-semibold ${
                          item.type === "VEG"
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-rose-600 dark:text-rose-400"
                        }`}
                      >
                        {item.type === "VEG" ? "Veg" : "Non-Veg"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-semibold">
                      ₹{item.discountPrice || item.price}
                      {item.discountPrice && (
                        <span className="ml-1.5 text-xs font-normal text-[var(--admin-text-muted)] line-through">
                          ₹{item.price}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5">{item.stock}</td>
                    <td className="px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => toggleProductAvailability(item.id)}
                      >
                        <StatusBadge
                          status={item.available ? "Available" : "Unavailable"}
                        />
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setViewItem(item)}
                          className="rounded-lg border border-[var(--admin-border)] p-1.5 hover:bg-[var(--admin-card-subtle)]"
                        >
                          <Eye size={14} />
                        </button>
                        <Link
                          to={`/admin/food/edit/${item.id}`}
                          className="rounded-lg border border-[var(--admin-border)] p-1.5 hover:bg-[var(--admin-card-subtle)]"
                        >
                          <Edit3 size={14} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View Food Modal */}
      <Modal
        isOpen={Boolean(viewItem)}
        onClose={() => setViewItem(null)}
        title={viewItem?.name || ""}
        subtitle={viewItem ? `${viewItem.category} · ${viewItem.type === "VEG" ? "Vegetarian" : "Non-Vegetarian"}` : ""}
      >
        {viewItem && (
          <div className="space-y-4">
            <img
              src={viewItem.image}
              alt={viewItem.name}
              className="h-56 w-full rounded-xl object-cover"
            />
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge
                status={viewItem.available ? "Available" : "Unavailable"}
              />
              {viewItem.featured && (
                <span className="rounded-full border border-[#d4af63]/30 bg-[#d4af63]/15 px-2.5 py-0.5 text-xs font-semibold text-[#d4af63]">
                  Featured Dish
                </span>
              )}
            </div>
            <p className="text-sm leading-relaxed text-[var(--admin-text-muted)]">
              {viewItem.description}
            </p>
            <div className="grid grid-cols-3 gap-3 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-3.5 text-center">
              <div>
                <p className="text-[11px] uppercase text-[var(--admin-text-muted)]">
                  Price
                </p>
                <p className="mt-1 font-bold">₹{viewItem.price}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase text-[var(--admin-text-muted)]">
                  Discount Price
                </p>
                <p className="mt-1 font-bold">
                  {viewItem.discountPrice ? `₹${viewItem.discountPrice}` : "—"}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase text-[var(--admin-text-muted)]">
                  Stock
                </p>
                <p className="mt-1 font-bold">{viewItem.stock}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteProduct(deleteTarget.id);
        }}
        title="Delete Food Item"
        message={
          deleteTarget
            ? `Remove "${deleteTarget.name}" from the restaurant menu? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Dish"
      />
    </div>
  );
}

export default FoodMenu;
