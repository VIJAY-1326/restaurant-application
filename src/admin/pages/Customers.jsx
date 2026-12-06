import { useMemo, useState } from "react";
import { Eye, UserCheck, UserX } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import DataTable from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";

const PAGE_SIZE = 6;

function Customers() {
  const { customers, orders, toggleCustomerStatus } = useAdmin();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      if (statusFilter !== "All" && c.status !== statusFilter) return false;
      if (!q) return true;
      return (
        c.id.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q)
      );
    });
  }, [customers, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const customerOrders = selectedCustomer
    ? orders.filter(
        (o) =>
          o.customerId === selectedCustomer.id ||
          o.customerEmail === selectedCustomer.email
      )
    : [];

  const columns = [
    {
      key: "id",
      label: "Customer ID",
      render: (row) => (
        <span className="font-mono text-xs font-semibold">{row.id}</span>
      ),
    },
    {
      key: "name",
      label: "Customer",
      render: (row) => (
        <div className="flex items-center gap-3">
          <img
            src={row.avatar}
            alt={row.name}
            className="h-9 w-9 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-[var(--admin-text)]">{row.name}</p>
            <p className="text-xs text-[var(--admin-text-muted)]">{row.email}</p>
          </div>
        </div>
      ),
    },
    { key: "phone", label: "Phone" },
    {
      key: "registeredAt",
      label: "Registered",
      render: (row) => (
        <span className="text-xs text-[var(--admin-text-muted)]">
          {row.registeredAt}
        </span>
      ),
    },
    {
      key: "totalOrders",
      label: "Orders",
      render: (row) => <span className="font-semibold">{row.totalOrders}</span>,
    },
    {
      key: "totalSpending",
      label: "Total Spending",
      render: (row) => (
        <span className="font-semibold">
          ₹{row.totalSpending.toLocaleString("en-IN")}
        </span>
      ),
    },
    {
      key: "status",
      label: "Account Status",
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
            onClick={() => setSelectedCustomer(row)}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--admin-border)] px-2.5 py-1.5 text-xs font-medium hover:bg-[var(--admin-card-subtle)]"
          >
            <Eye size={13} />
            Details
          </button>
          <button
            type="button"
            onClick={() => toggleCustomerStatus(row.id)}
            title={
              row.status === "Active" ? "Deactivate account" : "Activate account"
            }
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
              row.status === "Active"
                ? "border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
                : "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
            }`}
          >
            {row.status === "Active" ? (
              <>
                <UserX size={13} />
                Deactivate
              </>
            ) : (
              <>
                <UserCheck size={13} />
                Activate
              </>
            )}
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Management"
        subtitle="Review customer profiles, lifetime spending, order history, and account status."
      />

      <div className="flex flex-col gap-3 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="Search by customer ID, name, email, or phone..."
          ariaLabel="Search customers"
          className="sm:w-96"
        />

        <div className="flex items-center gap-2">
          {["All", "Active", "Inactive"].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => {
                setStatusFilter(status);
                setPage(1);
              }}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                statusFilter === status
                  ? "border-[#d4af63] bg-[#d4af63] text-[#080808]"
                  : "border-[var(--admin-border)] bg-[var(--admin-card)] text-[var(--admin-text)] hover:border-[#d4af63]/40"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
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

      {/* Customer Details & Order History Modal */}
      <Modal
        isOpen={Boolean(selectedCustomer)}
        onClose={() => setSelectedCustomer(null)}
        title="Customer Profile & Order History"
        size="lg"
      >
        {selectedCustomer && (
          <div className="space-y-5">
            <div className="flex flex-col gap-4 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <img
                  src={selectedCustomer.avatar}
                  alt={selectedCustomer.name}
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-base font-bold">{selectedCustomer.name}</h4>
                  <p className="text-xs text-[var(--admin-text-muted)]">
                    {selectedCustomer.email} · {selectedCustomer.phone}
                  </p>
                  <p className="mt-1 text-xs text-[var(--admin-text-muted)]">
                    {selectedCustomer.address}
                  </p>
                </div>
              </div>
              <StatusBadge status={selectedCustomer.status} />
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-[var(--admin-border)] p-3">
                <p className="text-xs text-[var(--admin-text-muted)]">
                  Total Orders
                </p>
                <p className="mt-1 text-lg font-bold">
                  {selectedCustomer.totalOrders}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--admin-border)] p-3">
                <p className="text-xs text-[var(--admin-text-muted)]">
                  Lifetime Spend
                </p>
                <p className="mt-1 text-lg font-bold">
                  ₹{selectedCustomer.totalSpending.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--admin-border)] p-3">
                <p className="text-xs text-[var(--admin-text-muted)]">
                  Joined
                </p>
                <p className="mt-1 text-sm font-bold">
                  {selectedCustomer.registeredAt}
                </p>
              </div>
            </div>

            <div>
              <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]">
                Recent Orders ({customerOrders.length})
              </h4>

              {customerOrders.length === 0 ? (
                <p className="rounded-xl border border-[var(--admin-border)] p-4 text-center text-xs text-[var(--admin-text-muted)]">
                  No recent orders recorded in current queue.
                </p>
              ) : (
                <div className="divide-y divide-[var(--admin-border)] rounded-xl border border-[var(--admin-border)]">
                  {customerOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="flex items-center justify-between px-4 py-3 text-xs"
                    >
                      <div>
                        <span className="font-semibold">{ord.id}</span>
                        <span className="ml-2 text-[var(--admin-text-muted)]">
                          {new Date(ord.orderDate).toLocaleDateString("en-IN")}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold">₹{ord.totalAmount}</span>
                        <StatusBadge status={ord.orderStatus} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Customers;
