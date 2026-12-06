import { useMemo, useState } from "react";
import { Eye, Info } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import DataTable from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";

const PAYMENT_STATUS_FILTERS = [
  "All",
  "Successful",
  "Pending",
  "Failed",
  "Refunded",
];

const PAGE_SIZE = 7;

function Payments() {
  const { payments, updatePaymentStatus } = useAdmin();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return payments.filter((p) => {
      if (statusFilter !== "All" && p.status !== statusFilter) return false;
      if (methodFilter !== "All" && p.method !== methodFilter) return false;
      if (!q) return true;
      return (
        p.id.toLowerCase().includes(q) ||
        p.orderId.toLowerCase().includes(q) ||
        p.customerName.toLowerCase().includes(q) ||
        p.transactionId.toLowerCase().includes(q)
      );
    });
  }, [payments, search, statusFilter, methodFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const liveSelected = selectedPayment
    ? payments.find((p) => p.id === selectedPayment.id) || selectedPayment
    : null;

  const columns = [
    {
      key: "id",
      label: "Payment ID",
      render: (row) => <span className="font-mono text-xs font-semibold">{row.id}</span>,
    },
    {
      key: "orderId",
      label: "Order ID",
      render: (row) => <span className="font-semibold">{row.orderId}</span>,
    },
    { key: "customerName", label: "Customer" },
    {
      key: "method",
      label: "Payment Method",
      render: (row) => (
        <span className="text-xs font-medium">{row.method}</span>
      ),
    },
    {
      key: "transactionId",
      label: "Transaction ID",
      render: (row) => (
        <span className="font-mono text-xs text-[var(--admin-text-muted)]">
          {row.transactionId}
        </span>
      ),
    },
    {
      key: "amount",
      label: "Amount",
      render: (row) => (
        <span className="font-semibold">
          ₹{Number(row.amount).toLocaleString("en-IN")}
        </span>
      ),
    },
    {
      key: "date",
      label: "Payment Date",
      render: (row) => (
        <span className="text-xs text-[var(--admin-text-muted)] whitespace-nowrap">
          {new Date(row.date).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
          })}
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
      label: "Details",
      align: "right",
      render: (row) => (
        <button
          type="button"
          onClick={() => setSelectedPayment(row)}
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--admin-border)] px-2.5 py-1.5 text-xs font-medium hover:bg-[var(--admin-card-subtle)]"
        >
          <Eye size={13} />
          View
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payment Management"
        subtitle="Track Cash on Delivery collections and simulated Online Payment records."
      />

      <div className="flex items-start gap-2.5 rounded-2xl border border-[#d4af63]/30 bg-[#d4af63]/10 px-4 py-3 text-xs text-[var(--admin-text)]">
        <Info size={16} className="mt-0.5 shrink-0 text-[#d4af63]" />
        <span>
          <strong>Mock Payment Notice:</strong> All online transaction IDs shown
          here are simulated demo records for frontend preview and do not
          represent real payment gateway settlements.
        </span>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {PAYMENT_STATUS_FILTERS.map((st) => {
          const active = statusFilter === st;
          return (
            <button
              key={st}
              type="button"
              onClick={() => {
                setStatusFilter(st);
                setPage(1);
              }}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "border-[#d4af63] bg-[#d4af63] text-[#080808]"
                  : "border-[var(--admin-border)] bg-[var(--admin-card)] text-[var(--admin-text)] hover:border-[#d4af63]/40"
              }`}
            >
              {st}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="Search Payment ID, Order ID, customer, or transaction..."
          ariaLabel="Search payments"
          className="sm:w-96"
        />

        <select
          value={methodFilter}
          onChange={(e) => {
            setMethodFilter(e.target.value);
            setPage(1);
          }}
          aria-label="Filter by payment method"
          className="rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card)] px-3.5 py-2.5 text-sm text-[var(--admin-text)]"
        >
          <option value="All">All Methods</option>
          <option value="Online Payment">Online Payment</option>
          <option value="Cash on Delivery">Cash on Delivery</option>
        </select>
      </div>

      <DataTable
        columns={columns}
        data={paginated}
        pagination={{
          currentPage: safePage,
          totalPages,
          totalItems: filtered.length,
          pageSize: PAGE_SIZE,
          onPageChange: setPage,
        }}
      />

      {/* Payment Details Modal */}
      <Modal
        isOpen={Boolean(liveSelected)}
        onClose={() => setSelectedPayment(null)}
        title={liveSelected ? `Payment ${liveSelected.id}` : ""}
        subtitle="Simulated payment record details"
        size="md"
      >
        {liveSelected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-4 text-xs">
              <div>
                <p className="text-[var(--admin-text-muted)]">Order Reference</p>
                <p className="mt-1 font-semibold">{liveSelected.orderId}</p>
              </div>
              <div>
                <p className="text-[var(--admin-text-muted)]">Customer</p>
                <p className="mt-1 font-semibold">{liveSelected.customerName}</p>
              </div>
              <div>
                <p className="text-[var(--admin-text-muted)]">Method</p>
                <p className="mt-1 font-semibold">{liveSelected.method}</p>
              </div>
              <div>
                <p className="text-[var(--admin-text-muted)]">Channel (Demo)</p>
                <p className="mt-1 font-semibold">{liveSelected.provider}</p>
              </div>
              <div>
                <p className="text-[var(--admin-text-muted)]">Transaction ID</p>
                <p className="mt-1 font-mono font-semibold">
                  {liveSelected.transactionId}
                </p>
              </div>
              <div>
                <p className="text-[var(--admin-text-muted)]">Amount</p>
                <p className="mt-1 text-base font-bold">₹{liveSelected.amount}</p>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[var(--admin-border)] p-4">
              <div>
                <p className="text-xs font-semibold uppercase text-[var(--admin-text-muted)]">
                  Current Status
                </p>
                <div className="mt-1.5">
                  <StatusBadge status={liveSelected.status} />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase text-[var(--admin-text-muted)]">
                  Update Status
                </label>
                <select
                  value={liveSelected.status}
                  onChange={(e) =>
                    updatePaymentStatus(liveSelected.id, e.target.value)
                  }
                  className="rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card)] px-3 py-2 text-xs font-medium"
                >
                  {["Successful", "Pending", "Failed", "Refunded"].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Payments;
