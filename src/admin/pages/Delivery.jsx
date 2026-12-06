import { useMemo, useState } from "react";
import { Clock, MapPin, Truck } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import { DELIVERY_PARTNERS } from "../data/mockOrders";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import DataTable from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";

const DELIVERY_STATUSES = [
  "Unassigned",
  "Assigned",
  "Ready for Pickup",
  "In Transit",
  "Delivered",
  "Cancelled",
];

function Delivery() {
  const { orders, updateDeliveryInfo } = useAdmin();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editingOrder, setEditingOrder] = useState(null);
  const [form, setForm] = useState({
    deliveryPerson: "Unassigned",
    deliveryStatus: "Unassigned",
    estimatedDelivery: "30 mins",
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== "All" && o.deliveryStatus !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.deliveryAddress.toLowerCase().includes(q) ||
        o.deliveryPerson.toLowerCase().includes(q)
      );
    });
  }, [orders, search, statusFilter]);

  const openManage = (order) => {
    setEditingOrder(order);
    setForm({
      deliveryPerson: order.deliveryPerson || "Unassigned",
      deliveryStatus: order.deliveryStatus || "Unassigned",
      estimatedDelivery: order.estimatedDelivery || "30 mins",
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!editingOrder) return;
    updateDeliveryInfo(editingOrder.id, form);
    setEditingOrder(null);
  };

  const columns = [
    {
      key: "id",
      label: "Order ID",
      render: (row) => <span className="font-semibold">{row.id}</span>,
    },
    {
      key: "customerName",
      label: "Customer",
      render: (row) => (
        <div>
          <p className="font-medium">{row.customerName}</p>
          <p className="text-xs text-[var(--admin-text-muted)]">
            {row.customerPhone}
          </p>
        </div>
      ),
    },
    {
      key: "deliveryAddress",
      label: "Delivery Address",
      render: (row) => (
        <div className="flex max-w-xs items-start gap-1.5 text-xs text-[var(--admin-text-muted)]">
          <MapPin size={13} className="mt-0.5 shrink-0 text-[#d4af63]" />
          <span className="line-clamp-2">{row.deliveryAddress}</span>
        </div>
      ),
    },
    {
      key: "totalAmount",
      label: "Amount",
      render: (row) => (
        <span className="font-semibold">₹{row.totalAmount}</span>
      ),
    },
    {
      key: "deliveryPerson",
      label: "Assigned Partner",
      render: (row) => (
        <span
          className={`text-xs font-medium ${
            row.deliveryPerson === "Unassigned"
              ? "text-[var(--admin-text-muted)]"
              : "text-[var(--admin-text)]"
          }`}
        >
          {row.deliveryPerson}
        </span>
      ),
    },
    {
      key: "deliveryStatus",
      label: "Delivery Status",
      render: (row) => <StatusBadge status={row.deliveryStatus} />,
    },
    {
      key: "estimatedDelivery",
      label: "ETA",
      render: (row) => (
        <span className="inline-flex items-center gap-1 text-xs text-[var(--admin-text-muted)]">
          <Clock size={12} />
          {row.estimatedDelivery}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      align: "right",
      render: (row) => (
        <button
          type="button"
          onClick={() => openManage(row)}
          className="admin-primary-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold"
        >
          <Truck size={13} />
          Update
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Delivery Management"
        subtitle="Assign delivery riders, monitor dispatch statuses, and adjust estimated arrival times directly from admin."
      />

      <div className="flex flex-col gap-3 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search order ID, customer, address, or rider..."
          ariaLabel="Search deliveries"
          className="sm:w-96"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by delivery status"
          className="rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
        >
          <option value="All">All Delivery Statuses</option>
          {DELIVERY_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      <DataTable columns={columns} data={filtered} />

      <Modal
        isOpen={Boolean(editingOrder)}
        onClose={() => setEditingOrder(null)}
        title={editingOrder ? `Dispatch Control — ${editingOrder.id}` : ""}
        subtitle={
          editingOrder
            ? `${editingOrder.customerName} · ${editingOrder.deliveryAddress}`
            : ""
        }
        size="sm"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
              Assigned Delivery Person
            </label>
            <select
              value={form.deliveryPerson}
              onChange={(e) =>
                setForm({ ...form, deliveryPerson: e.target.value })
              }
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
            >
              {DELIVERY_PARTNERS.map((partner) => (
                <option key={partner} value={partner}>
                  {partner}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
              Delivery Status
            </label>
            <select
              value={form.deliveryStatus}
              onChange={(e) =>
                setForm({ ...form, deliveryStatus: e.target.value })
              }
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
            >
              {DELIVERY_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
              Estimated Delivery Time
            </label>
            <input
              type="text"
              value={form.estimatedDelivery}
              onChange={(e) =>
                setForm({ ...form, estimatedDelivery: e.target.value })
              }
              placeholder="e.g., 20 mins"
              className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditingOrder(null)}
              className="rounded-xl border border-[var(--admin-border)] px-4 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="admin-primary-btn rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Save Dispatch Info
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default Delivery;
