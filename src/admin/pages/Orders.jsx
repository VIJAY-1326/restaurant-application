import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, Eye, XCircle } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import { ORDER_STATUSES } from "../data/mockOrders";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import DataTable from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";

const STATUS_TABS = ["All Orders", ...ORDER_STATUSES];
const PAGE_SIZE = 6;

function Orders() {
  const { orders, updateOrderStatus } = useAdmin();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Orders");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [sortKey, setSortKey] = useState("orderDate");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders
      .filter((ord) => {
        if (statusFilter !== "All Orders" && ord.orderStatus !== statusFilter) {
          return false;
        }
        if (paymentFilter !== "All" && ord.paymentMethod !== paymentFilter) {
          return false;
        }
        if (dateFilter && !ord.orderDate.startsWith(dateFilter)) {
          return false;
        }
        if (!q) return true;
        return (
          ord.id.toLowerCase().includes(q) ||
          ord.customerName.toLowerCase().includes(q) ||
          ord.customerPhone.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        let valA = a[sortKey];
        let valB = b[sortKey];
        if (sortKey === "totalAmount") {
          valA = Number(valA);
          valB = Number(valB);
        }
        if (valA < valB) return sortDir === "asc" ? -1 : 1;
        if (valA > valB) return sortDir === "asc" ? 1 : -1;
        return 0;
      });
  }, [orders, search, statusFilter, paymentFilter, dateFilter, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedOrders = filteredOrders.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const isEligibleForCancel = (status) =>
    !["Delivered", "Cancelled"].includes(status);

  const columns = [
    {
      key: "id",
      label: "Order ID",
      sortable: true,
      render: (row) => (
        <Link
          to={`/admin/orders/${row.id}`}
          className="font-semibold text-[#d4af63] hover:underline"
        >
          {row.id}
        </Link>
      ),
    },
    {
      key: "customerName",
      label: "Customer",
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-medium text-[var(--admin-text)]">
            {row.customerName}
          </p>
          <p className="text-xs text-[var(--admin-text-muted)]">
            {row.customerPhone}
          </p>
        </div>
      ),
    },
    {
      key: "orderDate",
      label: "Order Date",
      sortable: true,
      render: (row) => (
        <span className="text-xs text-[var(--admin-text-muted)] whitespace-nowrap">
          {new Date(row.orderDate).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
          })}
        </span>
      ),
    },
    {
      key: "items",
      label: "Items",
      render: (row) => {
        const count = row.items.reduce((sum, i) => sum + i.quantity, 0);
        return (
          <span className="font-medium">
            {count} {count === 1 ? "item" : "items"}
          </span>
        );
      },
    },
    {
      key: "totalAmount",
      label: "Total",
      sortable: true,
      render: (row) => (
        <span className="font-semibold">
          ₹{Number(row.totalAmount).toLocaleString("en-IN")}
        </span>
      ),
    },
    {
      key: "paymentMethod",
      label: "Payment",
      render: (row) => (
        <div className="space-y-1">
          <p className="text-xs font-medium">{row.paymentMethod}</p>
          <StatusBadge status={row.paymentStatus} />
        </div>
      ),
    },
    {
      key: "orderStatus",
      label: "Order Status",
      render: (row) => (
        <div className="flex items-center gap-2">
          <StatusBadge status={row.orderStatus} />
        </div>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      align: "right",
      render: (row) => (
        <div className="inline-flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedOrder(row)}
            title="Quick view details"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--admin-border)] bg-[var(--admin-card)] px-2.5 py-1.5 text-xs font-medium text-[var(--admin-text)] hover:bg-[var(--admin-card-subtle)]"
          >
            <Eye size={13} />
            <span>Details</span>
          </button>

          {isEligibleForCancel(row.orderStatus) && (
            <button
              type="button"
              onClick={() => setCancelTarget(row)}
              title="Cancel order"
              className="inline-flex items-center justify-center rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
            >
              <XCircle size={14} />
            </button>
          )}
        </div>
      ),
    },
  ];

  const liveSelectedOrder = selectedOrder
    ? orders.find((o) => o.id === selectedOrder.id) || selectedOrder
    : null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Orders Management"
        subtitle="Track incoming restaurant orders, update kitchen stages, and review fulfillment details."
      />

      {/* Status Filter Pills */}
      <div className="admin-scroll flex items-center gap-2 overflow-x-auto pb-1">
        {STATUS_TABS.map((tab) => {
          const active = statusFilter === tab;
          const count =
            tab === "All Orders"
              ? orders.length
              : orders.filter((o) => o.orderStatus === tab).length;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setStatusFilter(tab);
                setPage(1);
              }}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "border-[#d4af63] bg-[#d4af63] text-[#080808]"
                  : "border-[var(--admin-border)] bg-[var(--admin-card)] text-[var(--admin-text)] hover:border-[#d4af63]/40"
              }`}
            >
              <span>{tab}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  active
                    ? "bg-white/20 text-inherit"
                    : "bg-[var(--admin-card-subtle)] text-[var(--admin-text-muted)]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filters Toolbar */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4 md:grid-cols-12">
        <div className="md:col-span-5">
          <SearchBar
            value={search}
            onChange={(val) => {
              setSearch(val);
              setPage(1);
            }}
            placeholder="Search by Order ID, customer name or phone..."
            ariaLabel="Search orders"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={paymentFilter}
            onChange={(e) => {
              setPaymentFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by payment method"
            className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
          >
            <option value="All">All Payment Methods</option>
            <option value="Online Payment">Online Payment</option>
            <option value="Cash on Delivery">Cash on Delivery</option>
          </select>
        </div>

        <div className="relative md:col-span-3">
          <Calendar
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--admin-text-muted)]"
          />
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => {
              setDateFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by order date"
            className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card)] py-2.5 pl-10 pr-3 text-sm text-[var(--admin-text)]"
          />
        </div>

        <div className="flex items-center md:col-span-1">
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setStatusFilter("All Orders");
              setPaymentFilter("All");
              setDateFilter("");
              setPage(1);
            }}
            className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3 py-2.5 text-xs font-semibold text-[var(--admin-text)] hover:bg-[var(--admin-border)]/40"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <DataTable
        columns={columns}
        data={paginatedOrders}
        sortKey={sortKey}
        sortDir={sortDir}
        onSort={handleSort}
        emptyTitle="No matching orders"
        emptyDescription="Try clearing your search or status filter."
        pagination={{
          currentPage: safePage,
          totalPages,
          totalItems: filteredOrders.length,
          pageSize: PAGE_SIZE,
          onPageChange: setPage,
        }}
      />

      {/* Order Details Modal */}
      <Modal
        isOpen={Boolean(liveSelectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={liveSelectedOrder ? `Order ${liveSelectedOrder.id}` : ""}
        subtitle={
          liveSelectedOrder
            ? `Placed on ${new Date(liveSelectedOrder.orderDate).toLocaleString("en-IN")}`
            : ""
        }
        size="lg"
        footer={
          liveSelectedOrder && (
            <>
              <Link
                to={`/admin/orders/${liveSelectedOrder.id}`}
                onClick={() => setSelectedOrder(null)}
                className="rounded-xl border border-[var(--admin-border)] px-4 py-2 text-xs font-semibold text-[var(--admin-text)] hover:bg-[var(--admin-card)]"
              >
                Open Full Page
              </Link>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="admin-primary-btn rounded-xl px-4 py-2 text-xs font-semibold"
              >
                Done
              </button>
            </>
          )
        }
      >
        {liveSelectedOrder && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]">
                  Customer Details
                </p>
                <p className="mt-2 font-semibold">{liveSelectedOrder.customerName}</p>
                <p className="text-xs text-[var(--admin-text-muted)]">
                  {liveSelectedOrder.customerPhone} · {liveSelectedOrder.customerEmail}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--admin-text)]">
                  {liveSelectedOrder.deliveryAddress}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]">
                  Order & Payment Control
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <StatusBadge status={liveSelectedOrder.orderStatus} />
                  <StatusBadge status={liveSelectedOrder.paymentStatus} />
                </div>
                <p className="mt-2 text-xs text-[var(--admin-text-muted)]">
                  Method: {liveSelectedOrder.paymentMethod}
                </p>

                <div className="mt-3">
                  <label className="mb-1 block text-[11px] font-semibold uppercase text-[var(--admin-text-muted)]">
                    Update Order Status
                  </label>
                  <select
                    value={liveSelectedOrder.orderStatus}
                    onChange={(e) =>
                      updateOrderStatus(liveSelectedOrder.id, e.target.value)
                    }
                    className="w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card)] px-3 py-2 text-xs font-medium text-[var(--admin-text)]"
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Ordered Items */}
            <div className="overflow-hidden rounded-xl border border-[var(--admin-border)]">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[var(--admin-card-subtle)] text-[11px] uppercase text-[var(--admin-text-muted)]">
                  <tr>
                    <th className="px-4 py-2.5">Item</th>
                    <th className="px-4 py-2.5 text-center">Qty</th>
                    <th className="px-4 py-2.5 text-right">Price</th>
                    <th className="px-4 py-2.5 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--admin-border)]">
                  {liveSelectedOrder.items.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-2.5 font-medium">{item.name}</td>
                      <td className="px-4 py-2.5 text-center">{item.quantity}</td>
                      <td className="px-4 py-2.5 text-right">₹{item.price}</td>
                      <td className="px-4 py-2.5 text-right font-semibold">
                        ₹{item.price * item.quantity}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="space-y-1 border-t border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-4 py-3 text-xs">
                <div className="flex justify-between text-[var(--admin-text-muted)]">
                  <span>Subtotal</span>
                  <span>₹{liveSelectedOrder.subtotal}</span>
                </div>
                <div className="flex justify-between text-[var(--admin-text-muted)]">
                  <span>Discount</span>
                  <span>- ₹{liveSelectedOrder.discount}</span>
                </div>
                <div className="flex justify-between text-[var(--admin-text-muted)]">
                  <span>Delivery Charge</span>
                  <span>
                    {liveSelectedOrder.deliveryCharge === 0
                      ? "Free"
                      : `₹${liveSelectedOrder.deliveryCharge}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[var(--admin-border)] pt-2 text-sm font-bold text-[var(--admin-text)]">
                  <span>Final Amount</span>
                  <span>₹{liveSelectedOrder.totalAmount}</span>
                </div>
              </div>
            </div>

            {/* Order Timeline */}
            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]">
                Order Timeline
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {liveSelectedOrder.timeline?.map((step, i) => (
                  <div
                    key={`${step.label}-${i}`}
                    className={`rounded-xl border px-3 py-2 text-xs ${
                      step.done
                        ? "border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                        : "border-[var(--admin-border)] bg-[var(--admin-card-subtle)] text-[var(--admin-text-muted)]"
                    }`}
                  >
                    <p className="font-semibold">{step.label}</p>
                    <p className="mt-0.5 text-[11px] opacity-80">{step.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        onConfirm={() => {
          if (cancelTarget) {
            updateOrderStatus(cancelTarget.id, "Cancelled");
          }
        }}
        title="Cancel Order"
        message={
          cancelTarget
            ? `Are you sure you want to cancel order ${cancelTarget.id} for ${cancelTarget.customerName}? Paid online orders will be marked Refunded.`
            : ""
        }
        confirmLabel="Yes, Cancel Order"
      />
    </div>
  );
}

export default Orders;
