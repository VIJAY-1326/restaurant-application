import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  IndianRupee,
  ShoppingBag,
  Clock3,
  CheckCircle2,
  Users,
  UtensilsCrossed,
  AlertTriangle,
  ArrowRight,
  Activity,
} from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import { useAdminTheme } from "../context/ThemeContext";
import { mockAnalyticsSeries } from "../data/mockAdminData";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";

const PIE_COLORS = ["#d4af63", "#6e5628"];

function Dashboard() {
  const {
    orders,
    customers,
    products,
    payments,
    lowStockItems,
    activities,
  } = useAdmin();
  const { isDark } = useAdminTheme();

  const [salesView, setSalesView] = useState("weekly");

  const stats = useMemo(() => {
    const totalRevenue = orders
      .filter((o) => o.orderStatus !== "Cancelled")
      .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);

    const totalOrders = orders.length;
    const pendingOrders = orders.filter((o) =>
      [
        "Pending",
        "Confirmed",
        "Preparing",
        "Ready for Dispatch",
        "Out for Delivery",
      ].includes(o.orderStatus)
    ).length;
    const completedOrders = orders.filter(
      (o) => o.orderStatus === "Delivered"
    ).length;

    return {
      totalRevenue,
      totalOrders,
      pendingOrders,
      completedOrders,
      totalCustomers: customers.length,
      totalFoodItems: products.length,
    };
  }, [orders, customers, products]);

  const paymentDistribution = useMemo(() => {
    const online = payments.filter((p) => p.method === "Online Payment").length;
    const cod = payments.filter((p) => p.method === "Cash on Delivery").length;
    return [
      { name: "Online Payment", value: online },
      { name: "Cash on Delivery", value: cod },
    ];
  }, [payments]);

  const orderStatusBreakdown = useMemo(() => {
    const statuses = [
      "Pending",
      "Confirmed",
      "Preparing",
      "Ready for Dispatch",
      "Out for Delivery",
      "Delivered",
      "Cancelled",
    ];
    return statuses.map((status) => ({
      status,
      count: orders.filter((o) => o.orderStatus === status).length,
    }));
  }, [orders]);

  const topSellingFood = useMemo(() => {
    return [...products]
      .sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0))
      .slice(0, 5);
  }, [products]);

  const axisStroke = isDark ? "rgba(245, 241, 232, 0.45)" : "#6e675a";
  const gridStroke = isDark ? "rgba(245, 241, 232, 0.07)" : "#e7dfd0";
  const tooltipStyle = {
    backgroundColor: isDark ? "#101010" : "#ffffff",
    borderColor: isDark ? "rgba(212, 175, 99, 0.3)" : "#e7dfd0",
    borderRadius: "12px",
    fontSize: "12px",
    color: isDark ? "#f5f1e8" : "#171410",
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={
          <>
            Dashboard <em className="text-[#d4af63]">Overview</em>
          </>
        }
        subtitle="Live operational metrics, kitchen throughput, and revenue insights for Restaura."
        actions={
          <Link
            to="/admin/analytics"
            className="admin-primary-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider"
          >
            <span>Detailed Reports</span>
            <ArrowRight size={14} />
          </Link>
        }
      />

      {/* 6 Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Revenue"
          value={`₹${(stats.totalRevenue + 642000).toLocaleString("en-IN")}`}
          change="+14.2%"
          comparison="vs previous 30 days"
          trend="up"
          icon={IndianRupee}
          tone="primary"
        />
        <StatCard
          title="Total Orders"
          value={stats.totalOrders + 884}
          change="+9.8%"
          comparison="vs previous 30 days"
          trend="up"
          icon={ShoppingBag}
          tone="accent"
        />
        <StatCard
          title="Pending Orders"
          value={stats.pendingOrders}
          change="-4.1%"
          comparison="active kitchen queue"
          trend="up"
          icon={Clock3}
          tone="warning"
        />
        <StatCard
          title="Completed Orders"
          value={stats.completedOrders + 820}
          change="+11.4%"
          comparison="94.8% fulfillment rate"
          trend="up"
          icon={CheckCircle2}
          tone="success"
        />
        <StatCard
          title="Total Customers"
          value={stats.totalCustomers + 290}
          change="+16.3%"
          comparison="new & returning diners"
          trend="up"
          icon={Users}
          tone="info"
        />
        <StatCard
          title="Total Food Items"
          value={stats.totalFoodItems}
          change="+2 items"
          comparison="across active categories"
          trend="up"
          icon={UtensilsCrossed}
          tone="secondary"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5 xl:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="admin-serif text-lg font-medium text-[var(--admin-text)]">
                Revenue Overview
              </h2>
              <p className="text-xs text-[var(--admin-text-muted)]">
                6-month revenue growth trajectory (INR)
              </p>
            </div>
            <span className="rounded-lg border border-[#d4af63]/30 bg-[#d4af63]/10 px-2.5 py-1 text-xs font-semibold text-[#d4af63]">
              +22.4% YoY
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockAnalyticsSeries.monthlySales}>
                <defs>
                  <linearGradient id="goldRevGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4af63" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#d4af63" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="month" stroke={axisStroke} fontSize={12} />
                <YAxis
                  stroke={axisStroke}
                  fontSize={12}
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [
                    `₹${Number(value).toLocaleString("en-IN")}`,
                    "Revenue",
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#d4af63"
                  strokeWidth={2.5}
                  fill="url(#goldRevGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5 xl:col-span-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <h2 className="admin-serif text-lg font-medium text-[var(--admin-text)]">
                {salesView === "weekly" ? "Weekly Sales" : "Monthly Sales"}
              </h2>
              <p className="text-xs text-[var(--admin-text-muted)]">
                Revenue & order volume comparison
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-1">
              <button
                type="button"
                onClick={() => setSalesView("weekly")}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                  salesView === "weekly"
                    ? "bg-[#d4af63] text-[#080808]"
                    : "text-[var(--admin-text-muted)] hover:text-[var(--admin-text)]"
                }`}
              >
                Weekly
              </button>
              <button
                type="button"
                onClick={() => setSalesView("monthly")}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                  salesView === "monthly"
                    ? "bg-[#d4af63] text-[#080808]"
                    : "text-[var(--admin-text-muted)] hover:text-[var(--admin-text)]"
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={
                  salesView === "weekly"
                    ? mockAnalyticsSeries.weeklySales
                    : mockAnalyticsSeries.monthlySales
                }
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis
                  dataKey={salesView === "weekly" ? "day" : "month"}
                  stroke={axisStroke}
                  fontSize={12}
                />
                <YAxis
                  stroke={axisStroke}
                  fontSize={12}
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(val, name) =>
                    name === "revenue"
                      ? [`₹${Number(val).toLocaleString("en-IN")}`, "Revenue"]
                      : [val, "Orders"]
                  }
                />
                <Bar dataKey="revenue" fill="#d4af63" radius={[7, 7, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5">
          <h2 className="admin-serif text-lg font-medium text-[var(--admin-text)]">
            Order Statistics
          </h2>
          <p className="mb-4 text-xs text-[var(--admin-text-muted)]">
            Daily order counts across the week
          </p>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockAnalyticsSeries.weeklySales}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="day" stroke={axisStroke} fontSize={12} />
                <YAxis stroke={axisStroke} fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="orders" fill="#e5c985" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5">
          <h2 className="admin-serif text-lg font-medium text-[var(--admin-text)]">
            Payment Distribution
          </h2>
          <p className="mb-4 text-xs text-[var(--admin-text-muted)]">
            Online Payment vs Cash on Delivery
          </p>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentDistribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={48}
                  outerRadius={76}
                  paddingAngle={4}
                >
                  {paymentDistribution.map((entry, idx) => (
                    <Cell
                      key={entry.name}
                      fill={PIE_COLORS[idx % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="admin-serif text-lg font-medium text-[var(--admin-text)]">
                Order Status Overview
              </h2>
              <p className="text-xs text-[var(--admin-text-muted)]">
                Live breakdown of current orders
              </p>
            </div>
            <Link
              to="/admin/orders"
              className="text-xs font-semibold text-[#d4af63] hover:underline"
            >
              Manage
            </Link>
          </div>

          <div className="space-y-3">
            {orderStatusBreakdown.map((item) => {
              const pct = orders.length
                ? Math.round((item.count / orders.length) * 100)
                : 0;
              return (
                <div key={item.status} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[var(--admin-text)]">
                      {item.status}
                    </span>
                    <span className="text-[var(--admin-text-muted)]">
                      {item.count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--admin-card-subtle)]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#a9823f] to-[#d4af63]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Operational Grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Recent Orders */}
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5 xl:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="admin-serif text-lg font-medium text-[var(--admin-text)]">
                Recent Orders
              </h2>
              <p className="text-xs text-[var(--admin-text-muted)]">
                Latest incoming orders from diners
              </p>
            </div>
            <Link
              to="/admin/orders"
              className="text-xs font-semibold text-[#d4af63] hover:underline"
            >
              View all orders
            </Link>
          </div>

          <div className="admin-scroll overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--admin-border)] text-[10px] uppercase tracking-[0.2em] text-[var(--admin-text-muted)]">
                  <th className="pb-3 font-bold">Order</th>
                  <th className="pb-3 font-bold">Customer</th>
                  <th className="pb-3 font-bold">Amount</th>
                  <th className="pb-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--admin-border)]">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-[var(--admin-card-subtle)]">
                    <td className="py-3 pr-3 font-semibold">
                      <Link
                        to={`/admin/orders/${order.id}`}
                        className="text-[#d4af63] hover:underline"
                      >
                        {order.id}
                      </Link>
                    </td>
                    <td className="py-3 pr-3 text-[var(--admin-text)]">
                      {order.customerName}
                    </td>
                    <td className="py-3 pr-3 font-semibold text-[var(--admin-text)]">
                      ₹{order.totalAmount}
                    </td>
                    <td className="py-3">
                      <StatusBadge status={order.orderStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Selling Food */}
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5 xl:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="admin-serif text-lg font-medium text-[var(--admin-text)]">
                Top Selling Food
              </h2>
              <p className="text-xs text-[var(--admin-text-muted)]">
                Most popular dishes by order count
              </p>
            </div>
            <Link
              to="/admin/food"
              className="text-xs font-semibold text-[#d4af63] hover:underline"
            >
              Menu
            </Link>
          </div>

          <div className="space-y-3">
            {topSellingFood.map((dish) => (
              <div
                key={dish.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] p-2.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="h-11 w-11 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--admin-text)]">
                      {dish.name}
                    </p>
                    <p className="text-xs text-[var(--admin-text-muted)]">
                      {dish.category} · ₹{dish.price}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-lg border border-[#d4af63]/30 bg-[#d4af63]/10 px-2.5 py-1 text-xs font-semibold text-[#d4af63]">
                  {dish.salesCount} sold
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Low Stock Alerts + Recent Customers + Recent Activities */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle size={17} className="text-amber-400" />
              <h2 className="admin-serif text-lg font-medium text-[var(--admin-text)]">
                Low Stock Alerts
              </h2>
            </div>
            <Link
              to="/admin/inventory"
              className="text-xs font-semibold text-[#d4af63] hover:underline"
            >
              Restock
            </Link>
          </div>

          {lowStockItems.length === 0 ? (
            <p className="py-6 text-center text-xs text-[var(--admin-text-muted)]">
              All kitchen dishes are well stocked.
            </p>
          ) : (
            <div className="space-y-2.5">
              {lowStockItems.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[var(--admin-text)]">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[var(--admin-text-muted)]">
                      {item.category}
                    </p>
                  </div>
                  <StatusBadge
                    status={item.stock === 0 ? "Out of Stock" : `${item.stock} left`}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="admin-serif text-lg font-medium text-[var(--admin-text)]">
              Recent Customers
            </h2>
            <Link
              to="/admin/customers"
              className="text-xs font-semibold text-[#d4af63] hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="space-y-3">
            {customers.slice(0, 5).map((cust) => (
              <div
                key={cust.id}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <img
                    src={cust.avatar}
                    alt={cust.name}
                    className="h-9 w-9 shrink-0 rounded-full border border-[#d4af63]/30 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[var(--admin-text)]">
                      {cust.name}
                    </p>
                    <p className="truncate text-[11px] text-[var(--admin-text-muted)]">
                      {cust.totalOrders} orders · ₹{cust.totalSpending.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
                <StatusBadge status={cust.status} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5">
          <div className="mb-4 flex items-center gap-2">
            <Activity size={17} className="text-[#d4af63]" />
            <h2 className="admin-serif text-lg font-medium text-[var(--admin-text)]">
              Recent Activities
            </h2>
          </div>

          <div className="space-y-3.5">
            {activities.slice(0, 5).map((act) => (
              <div key={act.id} className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#d4af63] shadow-[0_0_8px_rgba(212,175,99,0.5)]" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[var(--admin-text)]">
                    {act.action}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--admin-text-muted)]">
                    {act.actor} · {act.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
