import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Bell,
  CheckCheck,
  CreditCard,
  ShoppingBag,
  Star,
  Trash2,
  XCircle,
} from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import PageHeader from "../components/PageHeader";

const TYPE_META = {
  order: { icon: ShoppingBag, label: "Order", tone: "bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-300" },
  payment: { icon: CreditCard, label: "Payment", tone: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300" },
  stock: { icon: AlertTriangle, label: "Low Stock", tone: "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300" },
  cancellation: { icon: XCircle, label: "Cancellation", tone: "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300" },
  review: { icon: Star, label: "Review", tone: "bg-[#d4af63]/15 text-[#d4af63]" },
};

function Notifications() {
  const {
    notifications,
    unreadNotificationsCount,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
  } = useAdmin();

  const [filterType, setFilterType] = useState("all");

  const filtered = useMemo(() => {
    return notifications.filter((n) => {
      if (filterType === "unread") return !n.read;
      if (filterType !== "all") return n.type === filterType;
      return true;
    });
  }, [notifications, filterType]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications Center"
        subtitle={`${unreadNotificationsCount} unread alerts across orders, payments, inventory, and reviews.`}
        actions={
          <button
            type="button"
            onClick={markAllNotificationsRead}
            disabled={unreadNotificationsCount === 0}
            className="admin-primary-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider disabled:opacity-45"
          >
            <CheckCheck size={15} />
            Mark All as Read
          </button>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: "all", label: "All" },
          { id: "unread", label: "Unread" },
          { id: "order", label: "New Orders" },
          { id: "payment", label: "Payments" },
          { id: "stock", label: "Low Stock" },
          { id: "cancellation", label: "Cancellations" },
          { id: "review", label: "Reviews" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterType(tab.id)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
              filterType === tab.id
                ? "border-[#d4af63] bg-[#d4af63] text-[#080808]"
                : "border-[var(--admin-border)] bg-[var(--admin-card)] text-[var(--admin-text)] hover:border-[#d4af63]/40"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] shadow-xs">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <Bell size={28} className="mx-auto mb-2 text-[var(--admin-text-muted)]" />
            <p className="text-sm font-semibold">No notifications in this filter</p>
            <p className="mt-1 text-xs text-[var(--admin-text-muted)]">
              You&apos;re all caught up.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--admin-border)]">
            {filtered.map((item) => {
              const meta = TYPE_META[item.type] || TYPE_META.order;
              const Icon = meta.icon;
              return (
                <div
                  key={item.id}
                  className={`flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between ${
                    !item.read ? "bg-[#d4af63]/[0.05]" : ""
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${meta.tone}`}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-[var(--admin-text)]">
                          {item.title}
                        </p>
                        {!item.read && (
                          <span className="h-2 w-2 rounded-full bg-[#d4af63]" />
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--admin-text-muted)]">
                        {item.message}
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--admin-text-muted)]">
                        {meta.label} · {item.time}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:shrink-0">
                    {!item.read && (
                      <button
                        type="button"
                        onClick={() => markNotificationRead(item.id)}
                        className="rounded-xl border border-[var(--admin-border)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--admin-card-subtle)]"
                      >
                        Mark as Read
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteNotification(item.id)}
                      aria-label="Delete notification"
                      className="rounded-xl border border-rose-200 bg-rose-50 p-2 text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;
