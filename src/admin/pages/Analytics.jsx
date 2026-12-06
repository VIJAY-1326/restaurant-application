import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { Calendar, Download, TrendingDown, TrendingUp } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import { useAdminTheme } from "../context/ThemeContext";
import { mockAnalyticsSeries } from "../data/mockAdminData";
import PageHeader from "../components/PageHeader";

const PIE_COLORS = ["#d4af63", "#6e5628"];

function Analytics() {
  const { orders, products, payments, showToast } = useAdmin();
  const { isDark } = useAdminTheme();

  const [period, setPeriod] = useState("monthly");
  const [startDate, setStartDate] = useState("2026-07-01");
  const [endDate, setEndDate] = useState("2026-12-06");

  const metrics = useMemo(() => {
    const validOrders = orders.filter((o) => o.orderStatus !== "Cancelled");
    const revenue = validOrders.reduce((s, o) => s + Number(o.totalAmount || 0), 0);
    const totalOrders = orders.length + 884;
    const avgOrderValue = validOrders.length
      ? Math.round(revenue / validOrders.length)
      : 720;
    const cancelledOrders = orders.filter(
      (o) => o.orderStatus === "Cancelled"
    ).length;

    return {
      dailyRevenue: 67000,
      weeklyRevenue: 203700,
      monthlyRevenue: 642000 + revenue,
      yearlyRevenue: 7140000,
      totalOrders,
      avgOrderValue,
      cancelledOrders: cancelledOrders + 70,
    };
  }, [orders]);

  const bestSelling = useMemo(
    () => [...products].sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0)).slice(0, 5),
    [products]
  );

  const leastSelling = useMemo(
    () => [...products].sort((a, b) => (a.salesCount || 0) - (b.salesCount || 0)).slice(0, 5),
    [products]
  );

  const paymentDist = useMemo(() => {
    const online = payments.filter((p) => p.method === "Online Payment").length;
    const cod = payments.filter((p) => p.method === "Cash on Delivery").length;
    return [
      { name: "Online Payment", value: online },
      { name: "Cash on Delivery", value: cod },
    ];
  }, [payments]);

  const activeSeries = useMemo(() => {
    if (period === "daily") {
      return { data: mockAnalyticsSeries.dailyRevenue, xKey: "hour", label: "Daily Revenue (Hourly)" };
    }
    if (period === "weekly") {
      return { data: mockAnalyticsSeries.weeklySales, xKey: "day", label: "Weekly Revenue" };
    }
    if (period === "yearly") {
      return { data: mockAnalyticsSeries.yearlyRevenue, xKey: "year", label: "Yearly Revenue" };
    }
    return { data: mockAnalyticsSeries.monthlySales, xKey: "month", label: "Monthly Revenue" };
  }, [period]);

  const handleExportCSV = () => {
    const rows = [
      ["Metric", "Value", "Date Range"],
      ["Daily Revenue", `INR ${metrics.dailyRevenue}`, `${startDate} to ${endDate}`],
      ["Weekly Revenue", `INR ${metrics.weeklyRevenue}`, `${startDate} to ${endDate}`],
      ["Monthly Revenue", `INR ${metrics.monthlyRevenue}`, `${startDate} to ${endDate}`],
      ["Yearly Revenue", `INR ${metrics.yearlyRevenue}`, `${startDate} to ${endDate}`],
      ["Total Orders", metrics.totalOrders, `${startDate} to ${endDate}`],
      ["Average Order Value", `INR ${metrics.avgOrderValue}`, `${startDate} to ${endDate}`],
      ["Cancelled Orders", metrics.cancelledOrders, `${startDate} to ${endDate}`],
    ];
    const csvContent = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `restaura-analytics-${period}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("Analytics CSV report exported");
  };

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
            Analytics &amp; <em className="text-[#d4af63]">Reports</em>
          </>
        }
        subtitle="Revenue performance across daily, weekly, monthly, and yearly horizons with product velocity."
        actions={
          <button
            type="button"
            onClick={handleExportCSV}
            className="admin-primary-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider"
          >
            <Download size={15} />
            Export CSV Report
          </button>
        }
      />

      {/* Date Range + Granularity Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "daily", label: "Daily" },
            { id: "weekly", label: "Weekly" },
            { id: "monthly", label: "Monthly" },
            { id: "yearly", label: "Yearly" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPeriod(tab.id)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                period === tab.id
                  ? "border-[#d4af63] bg-[#d4af63] text-[#080808]"
                  : "border-[var(--admin-border)] bg-[var(--admin-card-subtle)] text-[var(--admin-text)] hover:border-[#d4af63]/40"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <Calendar size={15} className="text-[#d4af63]" />
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            aria-label="Start date"
            className="rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3 py-2 text-xs"
          />
          <span className="text-[var(--admin-text-muted)]">to</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            aria-label="End date"
            className="rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3 py-2 text-xs"
          />
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--admin-text-muted)]">
            Daily / Weekly Revenue
          </p>
          <p className="admin-serif mt-2 text-xl font-medium">
            ₹{metrics.dailyRevenue.toLocaleString("en-IN")} / ₹
            {metrics.weeklyRevenue.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--admin-text-muted)]">
            Monthly / Yearly Revenue
          </p>
          <p className="admin-serif mt-2 text-xl font-medium">
            ₹{metrics.monthlyRevenue.toLocaleString("en-IN")} / ₹
            {(metrics.yearlyRevenue / 100000).toFixed(1)}L
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--admin-text-muted)]">
            Total Orders &amp; Avg Value
          </p>
          <p className="admin-serif mt-2 text-xl font-medium">
            {metrics.totalOrders} · ₹{metrics.avgOrderValue}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--admin-text-muted)]">
            Cancelled Orders
          </p>
          <p className="admin-serif mt-2 text-xl font-medium text-rose-400">
            {metrics.cancelledOrders} (7.8%)
          </p>
        </div>
      </div>

      {/* Revenue & Customer Growth Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5 xl:col-span-7">
          <h2 className="admin-serif mb-1 text-lg font-medium">{activeSeries.label}</h2>
          <p className="mb-4 text-xs text-[var(--admin-text-muted)]">
            Selected window: {startDate} to {endDate}
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activeSeries.data}>
                <defs>
                  <linearGradient id="analyticsGoldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4af63" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#d4af63" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey={activeSeries.xKey} stroke={axisStroke} fontSize={12} />
                <YAxis
                  stroke={axisStroke}
                  fontSize={12}
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(v) => [`₹${Number(v).toLocaleString("en-IN")}`, "Revenue"]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#d4af63"
                  fill="url(#analyticsGoldGrad)"
                  strokeWidth={2.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5 xl:col-span-5">
          <h2 className="admin-serif mb-1 text-lg font-medium">Customer Growth</h2>
          <p className="mb-4 text-xs text-[var(--admin-text-muted)]">
            Monthly active customer acquisition
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockAnalyticsSeries.monthlySales}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="month" stroke={axisStroke} fontSize={12} />
                <YAxis stroke={axisStroke} fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="customers"
                  stroke="#d4af63"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#d4af63" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Payment Distribution & Cancelled Order Stats */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5">
          <h2 className="admin-serif mb-1 text-lg font-medium">
            Payment Method Distribution
          </h2>
          <p className="mb-4 text-xs text-[var(--admin-text-muted)]">
            Share between Online Payment &amp; Cash on Delivery
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentDist}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                >
                  {paymentDist.map((entry, idx) => (
                    <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5">
          <h2 className="admin-serif mb-1 text-lg font-medium">
            Cancelled vs Completed Orders
          </h2>
          <p className="mb-4 text-xs text-[var(--admin-text-muted)]">
            Monthly cancellation trend
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockAnalyticsSeries.cancellationStats}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="month" stroke={axisStroke} fontSize={12} />
                <YAxis stroke={axisStroke} fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar dataKey="completed" name="Completed" fill="#d4af63" radius={[4, 4, 0, 0]} />
                <Bar dataKey="cancelled" name="Cancelled" fill="#e11d48" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Best vs Least Selling Products */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-emerald-400" />
            <h2 className="admin-serif text-lg font-medium">Best-Selling Products</h2>
          </div>
          <div className="space-y-3">
            {bestSelling.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-4 py-2.5 text-xs"
              >
                <span className="font-semibold">{item.name}</span>
                <span className="font-bold text-emerald-400">
                  {item.salesCount} orders
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5">
          <div className="mb-4 flex items-center gap-2">
            <TrendingDown size={18} className="text-amber-400" />
            <h2 className="admin-serif text-lg font-medium">Least-Selling Products</h2>
          </div>
          <div className="space-y-3">
            {leastSelling.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-4 py-2.5 text-xs"
              >
                <span className="font-semibold">{item.name}</span>
                <span className="font-bold text-[#d4af63]">
                  {item.salesCount} orders
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
