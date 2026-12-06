import { useState } from "react";
import {
  Bell,
  CreditCard,
  Globe,
  ImagePlus,
  Palette,
  Percent,
  Phone,
  Save,
  Store,
  Truck,
} from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import PageHeader from "../components/PageHeader";

const SECTIONS = [
  { id: "general", label: "General Settings", icon: Globe },
  { id: "restaurant", label: "Restaurant Information", icon: Store },
  { id: "contact", label: "Contact Information", icon: Phone },
  { id: "delivery", label: "Delivery Settings", icon: Truck },
  { id: "payment", label: "Payment Settings", icon: CreditCard },
  { id: "tax", label: "Tax Settings", icon: Percent },
  { id: "notifications", label: "Notification Preferences", icon: Bell },
  { id: "appearance", label: "Appearance Settings", icon: Palette },
];

function Settings() {
  const { settings, updateSettings } = useAdmin();

  const [activeTab, setActiveTab] = useState("general");
  const [draft, setDraft] = useState(settings);

  const updateField = (section, field, value) => {
    setDraft((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateField("restaurant", "logo", reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveSection = (e) => {
    e.preventDefault();
    updateSettings(activeTab, draft[activeTab]);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Configure restaurant profile, delivery rules, payment channels, tax rates, and workspace preferences."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Section Nav */}
        <aside className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-3 shadow-xs lg:col-span-4 xl:col-span-3">
          <div className="space-y-1">
            {SECTIONS.map((sec) => {
              const Icon = sec.icon;
              const active = activeTab === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveTab(sec.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#d4af63] text-[#080808]"
                      : "text-[var(--admin-text)] hover:bg-[var(--admin-card-subtle)] hover:text-[#d4af63]"
                  }`}
                >
                  <Icon size={16} />
                  <span>{sec.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Section Form */}
        <form
          onSubmit={handleSaveSection}
          className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-6 shadow-xs lg:col-span-8 xl:col-span-9"
        >
          {activeTab === "general" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">General Settings</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    Timezone
                  </label>
                  <input
                    type="text"
                    value={draft.general.timezone}
                    onChange={(e) => updateField("general", "timezone", e.target.value)}
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    Currency
                  </label>
                  <input
                    type="text"
                    value={draft.general.currency}
                    onChange={(e) => updateField("general", "currency", e.target.value)}
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <label className="flex items-center justify-between rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-4">
                <div>
                  <p className="text-sm font-semibold">Auto-Confirm Online Orders</p>
                  <p className="text-xs text-[var(--admin-text-muted)]">
                    Move paid online orders directly to Confirmed queue
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draft.general.autoConfirmOrders}
                  onChange={(e) =>
                    updateField("general", "autoConfirmOrders", e.target.checked)
                  }
                  className="h-4 w-4 accent-[#d4af63]"
                />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-4">
                <div>
                  <p className="text-sm font-semibold">Maintenance Mode</p>
                  <p className="text-xs text-[var(--admin-text-muted)]">
                    Temporarily pause incoming orders during scheduled kitchen maintenance
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draft.general.maintenanceMode}
                  onChange={(e) =>
                    updateField("general", "maintenanceMode", e.target.checked)
                  }
                  className="h-4 w-4 accent-[#d4af63]"
                />
              </label>
            </div>
          )}

          {activeTab === "restaurant" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Restaurant Information</h2>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-[#d4af63]/40 bg-[#101010] text-lg font-bold text-[#d4af63]">
                  {draft.restaurant.logo ? (
                    <img
                      src={draft.restaurant.logo}
                      alt="Logo"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    draft.restaurant.name.slice(0, 1)
                  )}
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--admin-border)] px-3.5 py-2 text-xs font-semibold hover:bg-[var(--admin-card-subtle)]">
                  <ImagePlus size={14} />
                  Upload Restaurant Logo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    Restaurant Name
                  </label>
                  <input
                    type="text"
                    value={draft.restaurant.name}
                    onChange={(e) => updateField("restaurant", "name", e.target.value)}
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={draft.restaurant.tagline}
                    onChange={(e) => updateField("restaurant", "tagline", e.target.value)}
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    Opening Time
                  </label>
                  <input
                    type="time"
                    value={draft.restaurant.openingTime}
                    onChange={(e) =>
                      updateField("restaurant", "openingTime", e.target.value)
                    }
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    Closing Time
                  </label>
                  <input
                    type="time"
                    value={draft.restaurant.closingTime}
                    onChange={(e) =>
                      updateField("restaurant", "closingTime", e.target.value)
                    }
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={draft.restaurant.description}
                    onChange={(e) =>
                      updateField("restaurant", "description", e.target.value)
                    }
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "contact" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Contact Information</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={draft.contact.phone}
                    onChange={(e) => updateField("contact", "phone", e.target.value)}
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    Primary Email
                  </label>
                  <input
                    type="email"
                    value={draft.contact.email}
                    onChange={(e) => updateField("contact", "email", e.target.value)}
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    Restaurant Address
                  </label>
                  <input
                    type="text"
                    value={draft.contact.address}
                    onChange={(e) => updateField("contact", "address", e.target.value)}
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "delivery" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Delivery Settings</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    Standard Delivery Fee (₹)
                  </label>
                  <input
                    type="number"
                    value={draft.delivery.baseFee}
                    onChange={(e) =>
                      updateField("delivery", "baseFee", Number(e.target.value))
                    }
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    Free Delivery Minimum Order (₹)
                  </label>
                  <input
                    type="number"
                    value={draft.delivery.freeDeliveryThreshold}
                    onChange={(e) =>
                      updateField(
                        "delivery",
                        "freeDeliveryThreshold",
                        Number(e.target.value)
                      )
                    }
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    Estimated Delivery Time (mins)
                  </label>
                  <input
                    type="number"
                    value={draft.delivery.estimatedMinutes}
                    onChange={(e) =>
                      updateField(
                        "delivery",
                        "estimatedMinutes",
                        Number(e.target.value)
                      )
                    }
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    Service Radius (km)
                  </label>
                  <input
                    type="number"
                    value={draft.delivery.maxRadiusKm}
                    onChange={(e) =>
                      updateField("delivery", "maxRadiusKm", Number(e.target.value))
                    }
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "payment" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Payment Settings</h2>
              <label className="flex items-center justify-between rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-4">
                <div>
                  <p className="text-sm font-semibold">Accept Cash on Delivery</p>
                  <p className="text-xs text-[var(--admin-text-muted)]">
                    Allow diners to pay in cash upon doorstep arrival
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draft.payment.acceptCod}
                  onChange={(e) =>
                    updateField("payment", "acceptCod", e.target.checked)
                  }
                  className="h-4 w-4 accent-[#d4af63]"
                />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-4">
                <div>
                  <p className="text-sm font-semibold">
                    Accept Online Payments (Mock Gateway)
                  </p>
                  <p className="text-xs text-[var(--admin-text-muted)]">
                    Simulated gateway for frontend checkout flow
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draft.payment.acceptOnline}
                  onChange={(e) =>
                    updateField("payment", "acceptOnline", e.target.checked)
                  }
                  className="h-4 w-4 accent-[#d4af63]"
                />
              </label>
            </div>
          )}

          {activeTab === "tax" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Tax Settings</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    GST Rate (%)
                  </label>
                  <input
                    type="number"
                    value={draft.tax.gstPercentage}
                    onChange={(e) =>
                      updateField("tax", "gstPercentage", Number(e.target.value))
                    }
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                    GSTIN
                  </label>
                  <input
                    type="text"
                    value={draft.tax.gstin}
                    onChange={(e) => updateField("tax", "gstin", e.target.value)}
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Notification Preferences</h2>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                  Low Stock Alert Threshold (Units)
                </label>
                <input
                  type="number"
                  min="1"
                  value={draft.notifications.lowStockThreshold}
                  onChange={(e) =>
                    updateField(
                      "notifications",
                      "lowStockThreshold",
                      Number(e.target.value)
                    )
                  }
                  className="w-full max-w-xs rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <label className="flex items-center justify-between rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-4">
                <span className="text-sm font-semibold">
                  Order Cancellation Alerts
                </span>
                <input
                  type="checkbox"
                  checked={draft.notifications.cancellationAlerts}
                  onChange={(e) =>
                    updateField(
                      "notifications",
                      "cancellationAlerts",
                      e.target.checked
                    )
                  }
                  className="h-4 w-4 accent-[#d4af63]"
                />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-4">
                <span className="text-sm font-semibold">
                  Daily Email Revenue Summary
                </span>
                <input
                  type="checkbox"
                  checked={draft.notifications.emailDailySummary}
                  onChange={(e) =>
                    updateField(
                      "notifications",
                      "emailDailySummary",
                      e.target.checked
                    )
                  }
                  className="h-4 w-4 accent-[#d4af63]"
                />
              </label>
            </div>
          )}

          {activeTab === "appearance" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Appearance Settings</h2>
              <div className="rounded-xl border border-[#d4af63]/25 bg-[#d4af63]/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#d4af63]">
                  Active Design Theme
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--admin-text)]">
                  Restaura Obsidian &amp; Gold
                </p>
                <p className="mt-0.5 text-xs text-[var(--admin-text-muted)]">
                  Matched seamlessly with the customer fine-dining storefront.
                </p>
              </div>

              <label className="flex items-center justify-between rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-4">
                <div>
                  <p className="text-sm font-semibold">
                    Collapse Sidebar by Default
                  </p>
                  <p className="text-xs text-[var(--admin-text-muted)]">
                    Applies on next dashboard load
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draft.appearance.sidebarDefaultCollapsed}
                  onChange={(e) =>
                    updateField(
                      "appearance",
                      "sidebarDefaultCollapsed",
                      e.target.checked
                    )
                  }
                  className="h-4 w-4 accent-[#d4af63]"
                />
              </label>

              <label className="flex items-center justify-between rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-4">
                <div>
                  <p className="text-sm font-semibold">Compact Table Rows</p>
                  <p className="text-xs text-[var(--admin-text-muted)]">
                    Display higher row density across order and menu tables
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draft.appearance.compactTables}
                  onChange={(e) =>
                    updateField("appearance", "compactTables", e.target.checked)
                  }
                  className="h-4 w-4 accent-[#d4af63]"
                />
              </label>
            </div>
          )}

          <div className="mt-6 flex justify-end border-t border-[var(--admin-border)] pt-4">
            <button
              type="submit"
              className="admin-primary-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
            >
              <Save size={15} />
              Save Section
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Settings;
