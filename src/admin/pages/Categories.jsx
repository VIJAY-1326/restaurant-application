import { useMemo, useState } from "react";
import { Edit3, ImagePlus, Plus, Trash2 } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";

const EMPTY_CATEGORY = {
  name: "",
  description: "",
  image: "",
  status: "Active",
};

function Categories() {
  const {
    categories,
    products,
    addCategory,
    updateCategory,
    deleteCategory,
  } = useAdmin();

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState(null);
  const [form, setForm] = useState(EMPTY_CATEGORY);
  const [errors, setErrors] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return categories.filter((c) => {
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
      );
    });
  }, [categories, search]);

  const openAdd = () => {
    setEditingCat(null);
    setForm(EMPTY_CATEGORY);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditingCat(cat);
    setForm({
      name: cat.name,
      description: cat.description,
      image: cat.image,
      status: cat.status,
    });
    setErrors({});
    setModalOpen(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({ ...prev, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Category name is required.";
    if (!form.description.trim()) next.description = "Description is required.";
    if (!form.image.trim()) next.image = "Category image is required.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      image: form.image.trim(),
      status: form.status,
    };

    if (editingCat) {
      updateCategory(editingCat.id, payload);
    } else {
      addCategory(payload);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Category Management"
        subtitle="Organize menu collections and control category visibility."
        actions={
          <button
            type="button"
            onClick={openAdd}
            className="admin-primary-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider"
          >
            <Plus size={16} />
            Add Category
          </button>
        }
      />

      <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search categories by name or description..."
          ariaLabel="Search categories"
          className="max-w-md"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-12 text-center">
          <p className="text-sm font-semibold">No categories found</p>
          <p className="mt-1 text-xs text-[var(--admin-text-muted)]">
            Try another search keyword or create a new category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cat) => {
            const itemCount = products.filter(
              (p) => p.category.toLowerCase() === cat.name.toLowerCase()
            ).length;

            return (
              <div
                key={cat.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] shadow-xs"
              >
                <div className="relative h-40 overflow-hidden bg-[var(--admin-card-subtle)]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute right-3 top-3">
                    <StatusBadge status={cat.status} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[var(--admin-text)]">
                      {cat.name}
                    </h3>
                    <span className="rounded-lg border border-[#d4af63]/30 bg-[#d4af63]/10 px-2.5 py-0.5 text-xs font-semibold text-[#d4af63]">
                      {itemCount} {itemCount === 1 ? "dish" : "dishes"}
                    </span>
                  </div>

                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--admin-text-muted)]">
                    {cat.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2 border-t border-[var(--admin-border)] pt-3">
                    <button
                      type="button"
                      onClick={() => openEdit(cat)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--admin-border)] py-2 text-xs font-semibold text-[var(--admin-text)] hover:bg-[var(--admin-card-subtle)]"
                    >
                      <Edit3 size={13} />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(cat)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
                    >
                      <Trash2 size={13} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add/Edit Category Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCat ? "Edit Category" : "Add New Category"}
        size="md"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label
              htmlFor="cat-name"
              className="mb-1.5 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]"
            >
              Category Name *
            </label>
            <input
              id="cat-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="cat-desc"
              className="mb-1.5 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]"
            >
              Description *
            </label>
            <textarea
              id="cat-desc"
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
            />
            {errors.description && (
              <p className="mt-1 text-xs text-rose-600">{errors.description}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
              Category Image *
            </label>
            <div className="flex items-center gap-3">
              <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)]">
                {form.image ? (
                  <img
                    src={form.image}
                    alt="Category preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-[var(--admin-text-muted)]">
                    <ImagePlus size={18} />
                  </div>
                )}
              </div>
              <div className="flex-1 space-y-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--admin-border)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--admin-card-subtle)]">
                  <ImagePlus size={13} />
                  Upload File
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
                <input
                  type="url"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="Or paste image URL"
                  className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3 py-1.5 text-xs text-[var(--admin-text)]"
                />
              </div>
            </div>
            {errors.image && (
              <p className="mt-1 text-xs text-rose-600">{errors.image}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="cat-status"
              className="mb-1.5 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]"
            >
              Status
            </label>
            <select
              id="cat-status"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-2">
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
              {editingCat ? "Update Category" : "Create Category"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteCategory(deleteTarget.id);
        }}
        title="Delete Category"
        message={
          deleteTarget
            ? `Delete category "${deleteTarget.name}"? Existing food items will remain accessible.`
            : ""
        }
        confirmLabel="Delete Category"
      />
    </div>
  );
}

export default Categories;
