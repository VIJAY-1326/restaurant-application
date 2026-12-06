import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LogOut,
  Menu,
  Search,
  Settings,
  UserCircle,
} from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import { ADMIN_NAV_ITEMS } from "./AdminSidebar";

const BREADCRUMB_LABELS = {
  admin: "Admin",
  dashboard: "Dashboard",
  orders: "Orders",
  food: "Food Menu",
  add: "Add Food",
  edit: "Edit Food",
  categories: "Categories",
  customers: "Customers",
  delivery: "Delivery Management",
  payments: "Payments",
  coupons: "Coupons & Offers",
  reviews: "Reviews & Ratings",
  inventory: "Inventory",
  analytics: "Analytics & Reports",
  notifications: "Notifications",
  settings: "Settings",
  profile: "Admin Profile",
};

function AdminNavbar({ sidebarCollapsed, onToggleSidebar }) {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    adminProfile,
    logoutAdmin,
    notifications,
    unreadNotificationsCount,
    markNotificationRead,
    orders,
    products,
    customers,
  } = useAdmin();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const breadcrumbs = useMemo(() => {
    const parts = location.pathname.split("/").filter(Boolean);
    return parts.map((seg, idx) => {
      const to = "/" + parts.slice(0, idx + 1).join("/");
      const label =
        BREADCRUMB_LABELS[seg] ||
        (seg.startsWith("ORD-") ? seg : decodeURIComponent(seg));
      return { label, to, isLast: idx === parts.length - 1 };
    });
  }, [location.pathname]);

  const currentPageLabel =
    breadcrumbs[breadcrumbs.length - 1]?.label || "Dashboard";

  const quickResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results = [];

    ADMIN_NAV_ITEMS.forEach((nav) => {
      if (nav.label.toLowerCase().includes(q)) {
        results.push({ type: "Page", label: nav.label, path: nav.path });
      }
    });

    orders.forEach((ord) => {
      if (
        ord.id.toLowerCase().includes(q) ||
        ord.customerName.toLowerCase().includes(q)
      ) {
        results.push({
          type: "Order",
          label: `${ord.id} — ${ord.customerName}`,
          path: `/admin/orders/${ord.id}`,
        });
      }
    });

    products.forEach((prod) => {
      if (prod.name.toLowerCase().includes(q)) {
        results.push({
          type: "Dish",
          label: prod.name,
          path: `/admin/food/edit/${prod.id}`,
        });
      }
    });

    customers.forEach((cust) => {
      if (
        cust.name.toLowerCase().includes(q) ||
        cust.email.toLowerCase().includes(q)
      ) {
        results.push({
          type: "Customer",
          label: cust.name,
          path: "/admin/customers",
        });
      }
    });

    return results.slice(0, 7);
  }, [searchQuery, orders, products, customers]);

  const handleLogout = () => {
    setProfileOpen(false);
    logoutAdmin();
    navigate("/admin/login");
  };

  return (
    <header
      className="sticky top-0 z-20 flex h-[76px] shrink-0 items-center justify-between gap-4 border-b border-white/[0.06] pl-0 pr-4 shadow-[0_10px_35px_rgba(0,0,0,0.22)] backdrop-blur-2xl sm:pr-6"
      style={{ background: "var(--admin-navbar)" }}
    >
      {/* Top gold hairline shimmer matching user Navbar.css */}
      <div className="pointer-events-none absolute inset-x-[8%] top-0 h-px bg-gradient-to-r from-transparent via-[rgba(221,190,128,0.2)] to-transparent" />

      {/* Left: Docked Sidebar Toggle touching sidebar border + Breadcrumb */}
      <div className="flex min-w-0 items-center gap-4">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="group inline-flex h-11 w-9 shrink-0 items-center justify-center rounded-r-xl border-y border-r border-l-0 border-[rgba(218,186,123,0.28)] bg-[#0c0c0b] text-[#daba7b] shadow-[4px_0_18px_rgba(0,0,0,0.28)] transition-all hover:w-10 hover:border-[#d4af63]/60 hover:bg-[#141310] hover:text-[#f5f1e8]"
        >
          <span className="hidden lg:inline-flex">
            {sidebarCollapsed ? (
              <ChevronRight size={16} />
            ) : (
              <ChevronLeft size={16} />
            )}
          </span>
          <span className="inline-flex lg:hidden">
            <Menu size={16} />
          </span>
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            
            <nav
              aria-label="Breadcrumb"
              className="hidden min-w-0 items-center gap-1.5 text-[11px] sm:flex"
            >
              {breadcrumbs.map((crumb, idx) => (
                <div key={crumb.to} className="flex min-w-0 items-center gap-1.5">
                  {idx > 0 && (
                    <ChevronRight
                      size={12}
                      className="shrink-0 text-[rgba(245,241,232,0.32)]"
                    />
                  )}
                  {crumb.isLast ? (
                    <span className="truncate font-semibold text-[#f5f1e8]">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link
                      to={crumb.to === "/admin" ? "/admin/dashboard" : crumb.to}
                      className="truncate text-[rgba(245,241,232,0.48)] transition-colors hover:text-[#d4af63]"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
            <span className="truncate text-sm font-semibold text-[#f5f1e8] sm:hidden">
              {currentPageLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Right Navigation Utilities */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Global Quick Search */}
        <div ref={searchRef} className="relative hidden md:block">
          <div className="relative flex items-center">
            <Search
              size={14}
              className="pointer-events-none absolute left-3.5 text-[rgba(245,241,232,0.42)]"
            />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Search orders, dishes, pages..."
              aria-label="Global admin search"
              className="h-10 w-56 rounded-[9px] border border-[rgba(245,241,232,0.09)] bg-white/[0.02] pl-9 pr-3 text-xs text-[#f5f1e8] placeholder:text-[rgba(245,241,232,0.36)] transition-all focus:w-72 focus:border-[rgba(212,175,99,0.45)] focus:bg-[rgba(212,175,99,0.03)]"
            />
          </div>

          <AnimatePresence>
            {searchFocused && searchQuery.trim() && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-[rgba(245,241,232,0.1)] bg-[#101010] shadow-2xl"
              >
                {quickResults.length === 0 ? (
                  <div className="px-4 py-5 text-center text-xs text-[var(--admin-text-muted)]">
                    No matching records for &ldquo;{searchQuery}&rdquo;
                  </div>
                ) : (
                  <div className="divide-y divide-[var(--admin-border)]">
                    {quickResults.map((res, i) => (
                      <button
                        key={`${res.path}-${i}`}
                        type="button"
                        onClick={() => {
                          navigate(res.path);
                          setSearchQuery("");
                          setSearchFocused(false);
                        }}
                        className="flex w-full items-center justify-between px-4 py-2.5 text-left text-xs transition-colors hover:bg-white/[0.03]"
                      >
                        <span className="truncate font-medium text-[#f5f1e8]">
                          {res.label}
                        </span>
                        <span className="ml-2 shrink-0 rounded-md border border-[#d4af63]/30 bg-[#d4af63]/10 px-2 py-0.5 text-[10px] font-semibold text-[#d4af63]">
                          {res.type}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Storefront Link */}
        <Link
          to="/"
          target="_blank"
          rel="noreferrer"
          title="Open Customer Storefront"
          className="hidden h-10 items-center gap-1.5 rounded-[9px] border border-[rgba(245,241,232,0.09)] bg-white/[0.02] px-3.5 text-xs font-medium text-[rgba(245,241,232,0.72)] transition-all hover:border-[rgba(212,175,99,0.4)] hover:bg-[rgba(212,175,99,0.06)] hover:text-[#d4af63] xl:inline-flex"
        >
          <span>Storefront</span>
          <ExternalLink size={13} />
        </Link>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            aria-label="Notifications"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-[9px] border border-[rgba(245,241,232,0.09)] bg-white/[0.02] text-[rgba(245,241,232,0.78)] transition-all hover:border-[rgba(212,175,99,0.4)] hover:bg-[rgba(212,175,99,0.06)] hover:text-[#d4af63]"
          >
            <Bell size={16} />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#d4af63] px-1 text-[10px] font-bold text-[#080808] shadow-[0_0_10px_rgba(212,175,99,0.45)]">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-[rgba(245,241,232,0.1)] bg-[#101010] shadow-2xl sm:w-96"
              >
                <div className="flex items-center justify-between border-b border-[var(--admin-border)] px-4 py-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5f1e8]">
                    Notifications ({unreadNotificationsCount} unread)
                  </span>
                  <Link
                    to="/admin/notifications"
                    onClick={() => setNotifOpen(false)}
                    className="text-xs font-semibold text-[#d4af63] hover:underline"
                  >
                    View all
                  </Link>
                </div>

                <div className="admin-scroll max-h-72 divide-y divide-[var(--admin-border)] overflow-y-auto">
                  {notifications.slice(0, 5).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        markNotificationRead(item.id);
                        setNotifOpen(false);
                        navigate("/admin/notifications");
                      }}
                      className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-white/[0.03] ${
                        !item.read ? "bg-[#d4af63]/[0.05]" : ""
                      }`}
                    >
                      <span
                        className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                          item.read ? "bg-transparent" : "bg-[#d4af63]"
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-[#f5f1e8]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs text-[var(--admin-text-muted)]">
                          {item.message}
                        </p>
                        <p className="mt-1 text-[10px] text-[var(--admin-text-muted)]">
                          {item.time}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="hidden h-6 w-px bg-[rgba(245,241,232,0.09)] sm:block" />

        {/* Profile Pill */}
        <div ref={profileRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            className="flex h-10 items-center gap-2.5 rounded-[9px] border border-[rgba(245,241,232,0.09)] bg-white/[0.02] pl-1.5 pr-3 transition-all hover:border-[rgba(212,175,99,0.4)] hover:bg-[rgba(212,175,99,0.05)]"
          >
            <img
              src={adminProfile.avatar}
              alt={adminProfile.name}
              className="h-7 w-7 rounded-full border border-[#d4af63]/55 object-cover"
            />
            <div className="hidden text-left sm:block">
              <p className="text-xs font-semibold leading-tight text-[#f5f1e8]">
                {adminProfile.name}
              </p>
              <p className="text-[9px] font-semibold uppercase tracking-wider leading-tight text-[#d4af63]">
                {adminProfile.role}
              </p>
            </div>
            <ChevronDown size={13} className="text-[rgba(245,241,232,0.5)]" />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="absolute right-0 mt-2 w-52 overflow-hidden rounded-2xl border border-[rgba(245,241,232,0.1)] bg-[#101010] py-1.5 shadow-2xl"
              >
                <div className="border-b border-[var(--admin-border)] px-4 py-2.5 sm:hidden">
                  <p className="text-xs font-semibold text-[#f5f1e8]">
                    {adminProfile.name}
                  </p>
                  <p className="text-[10px] text-[#d4af63]">
                    {adminProfile.role}
                  </p>
                </div>

                <Link
                  to="/admin/profile"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-[#f5f1e8] hover:bg-white/[0.04] hover:text-[#d4af63]"
                >
                  <UserCircle size={15} />
                  <span>Admin Profile</span>
                </Link>

                <Link
                  to="/admin/settings"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-[#f5f1e8] hover:bg-white/[0.04] hover:text-[#d4af63]"
                >
                  <Settings size={15} />
                  <span>Settings</span>
                </Link>

                <div className="my-1 border-t border-[var(--admin-border)]" />

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-xs font-medium text-rose-400 hover:bg-rose-500/10"
                >
                  <LogOut size={15} />
                  <span>Logout</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

export default AdminNavbar;
