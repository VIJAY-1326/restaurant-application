import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ImagePlus, Save } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import PageHeader from "../components/PageHeader";

function AddFoodForm({ dishId }) {
  const navigate = useNavigate();
  const { categories, products, addProduct, updateProduct } = useAdmin();

  const isEdit = Boolean(dishId);
  const existing = isEdit
    ? products.find((p) => String(p.id) === String(dishId))
    : null;

  const [form, setForm] = useState(() => ({
    name: existing?.name || "",
    description: existing?.description || "",
    image: existing?.image || "",
    category: existing?.category || categories[0]?.name || "Rice",
    price: existing ? String(existing.price ?? "") : "",
    discountPrice: existing?.discountPrice ? String(existing.discountPrice) : "",
    type: existing?.type || "VEG",
    stock: existing ? String(existing.stock ?? 0) : "25",
    featured: Boolean(existing?.featured),
    available: existing ? Boolean(existing.available) : true,
  }));

  const [errors, setErrors] = useState({});

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({ ...prev, image: reader.result }));
        setErrors((prev) => ({ ...prev, image: "" }));
      }
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Food name is required.";
    if (!form.description.trim() || form.description.trim().length < 10) {
      next.description = "Description must be at least 10 characters.";
    }
    if (!form.image.trim()) next.image = "Please upload an image or provide an image URL.";
    const priceNum = Number(form.price);
    if (!form.price || Number.isNaN(priceNum) || priceNum <= 0) {
      next.price = "Enter a valid positive price.";
    }
    if (form.discountPrice) {
      const discNum = Number(form.discountPrice);
      if (Number.isNaN(discNum) || discNum <= 0 || discNum >= priceNum) {
        next.discountPrice = "Discount price must be lower than regular price.";
      }
    }
    const stockNum = Number(form.stock);
    if (form.stock === "" || Number.isNaN(stockNum) || stockNum < 0) {
      next.stock = "Stock must be 0 or greater.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      image: form.image.trim(),
      category: form.category,
      price: Number(form.price),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
      type: form.type,
      stock: Number(form.stock),
      featured: form.featured,
      available: form.available,
    };

    if (isEdit && existing) {
      updateProduct(existing.id, payload);
    } else {
      addProduct(payload);
    }
    navigate("/admin/food");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={isEdit ? "Edit Food Item" : "Add New Food Item"}
        subtitle={
          isEdit
            ? `Updating menu configuration for "${existing?.name || "Dish"}"`
            : "Create a new dish with pricing, category, dietary type, and inventory."
        }
        actions={
          <Link
            to="/admin/food"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card)] px-4 py-2 text-xs font-semibold text-[var(--admin-text)] hover:bg-[var(--admin-card-subtle)]"
          >
            <ArrowLeft size={14} />
            Back to Menu
          </Link>
        }
      />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        <div className="space-y-5 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-6 shadow-xs lg:col-span-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="food-name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]"
              >
                Food Name *
              </label>
              <input
                id="food-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Hyderabadi Zafrani Biryani"
                className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="food-category"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]"
              >
                Category *
              </label>
              <select
                id="food-category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="food-type"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]"
              >
                Dietary Type *
              </label>
              <select
                id="food-type"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
              >
                <option value="VEG">Veg</option>
                <option value="NON_VEG">Non-Veg</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="food-price"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]"
              >
                Price (₹) *
              </label>
              <input
                id="food-price"
                type="number"
                min="1"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="320"
                className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
              />
              {errors.price && (
                <p className="mt-1 text-xs text-rose-600">{errors.price}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="food-discount"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]"
              >
                Discount Price (₹)
              </label>
              <input
                id="food-discount"
                type="number"
                min="1"
                value={form.discountPrice}
                onChange={(e) =>
                  setForm({ ...form, discountPrice: e.target.value })
                }
                placeholder="Optional"
                className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
              />
              {errors.discountPrice && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.discountPrice}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="food-stock"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]"
              >
                Stock Quantity *
              </label>
              <input
                id="food-stock"
                type="number"
                min="0"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
              />
              {errors.stock && (
                <p className="mt-1 text-xs text-rose-600">{errors.stock}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="food-desc"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]"
              >
                Description *
              </label>
              <textarea
                id="food-desc"
                rows={4}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Describe key ingredients, preparation style, and flavour profile..."
                className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
              />
              {errors.description && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.description}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-[var(--admin-border)] pt-4 sm:grid-cols-2">
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-4 py-3">
              <div>
                <p className="text-sm font-semibold">Featured Dish</p>
                <p className="text-xs text-[var(--admin-text-muted)]">
                  Highlight in chef recommendations
                </p>
              </div>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="h-4 w-4 accent-[#d4af63]"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-4 py-3">
              <div>
                <p className="text-sm font-semibold">Available for Order</p>
                <p className="text-xs text-[var(--admin-text-muted)]">
                  Show on live customer menu
                </p>
              </div>
              <input
                type="checkbox"
                checked={form.available}
                onChange={(e) =>
                  setForm({ ...form, available: e.target.checked })
                }
                className="h-4 w-4 accent-[#d4af63]"
              />
            </label>
          </div>
        </div>

        {/* Right: Image Upload + Submit */}
        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-6 shadow-xs">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]">
              Food Image Preview
            </h3>

            <div className="mt-3 flex h-52 items-center justify-center overflow-hidden rounded-xl border border-dashed border-[var(--admin-border)] bg-[var(--admin-card-subtle)]">
              {form.image ? (
                <img
                  src={form.image}
                  alt="Preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="text-center text-xs text-[var(--admin-text-muted)]">
                  <ImagePlus size={28} className="mx-auto mb-2 opacity-60" />
                  No image selected
                </div>
              )}
            </div>

            <div className="mt-4 space-y-3">
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-4 py-2.5 text-xs font-semibold text-[var(--admin-text)] hover:bg-[var(--admin-border)]/40">
                <ImagePlus size={15} />
                <span>Upload Image File</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>

              <div>
                <label
                  htmlFor="food-image-url"
                  className="mb-1 block text-[11px] font-semibold uppercase text-[var(--admin-text-muted)]"
                >
                  Or Paste Image URL
                </label>
                <input
                  id="food-image-url"
                  type="url"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3 py-2 text-xs text-[var(--admin-text)]"
                />
              </div>

              {errors.image && (
                <p className="text-xs text-rose-600">{errors.image}</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="admin-primary-btn flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold uppercase tracking-wider"
          >
            <Save size={16} />
            <span>{isEdit ? "Save Changes" : "Publish Food Item"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

function AddFood() {
  const { id } = useParams();
  return <AddFoodForm key={id || "add"} dishId={id} />;
}

export default AddFood;
