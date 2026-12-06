import { NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard,
  ShoppingBag,
  UtensilsCrossed,
  FolderKanban,
  Users,
  Truck,
  CreditCard,
  TicketPercent,
  Star,
  Boxes,
  BarChart3,
  Bell,
  Settings,
  UserCircle,
  LogOut,
  X,
} from "lucide-react";
import { useAdmin } from "../context/AdminContext";

export const ADMIN_NAV_ITEMS = [
  { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Orders", path: "/admin/orders", icon: ShoppingBag },
  { label: "Food Menu", path: "/admin/food", icon: UtensilsCrossed },
  { label: "Categories", path: "/admin/categories", icon: FolderKanban },
  { label: "Customers", path: "/admin/customers", icon: Users },
  { label: "Delivery Management", path: "/admin/delivery", icon: Truck },
  { label: "Payments", path: "/admin/payments", icon: CreditCard },
  { label: "Coupons & Offers", path: "/admin/coupons", icon: TicketPercent },
  { label: "Reviews & Ratings", path: "/admin/reviews", icon: Star },
  { label: "Inventory", path: "/admin/inventory", icon: Boxes },
  { label: "Analytics & Reports", path: "/admin/analytics", icon: BarChart3 },
  { label: "Notifications", path: "/admin/notifications", icon: Bell },
  { label: "Settings", path: "/admin/settings", icon: Settings },
  { label: "Admin Profile", path: "/admin/profile", icon: UserCircle },
];

function SidebarNavContent({
  collapsed,
  onNavigate,
  isMobile = false,
  onCloseMobile,
}) {
  const navigate = useNavigate();
  const { logoutAdmin, unreadNotificationsCount, settings } = useAdmin();

  const handleLogout = () => {
    logoutAdmin();
    navigate("/admin/login");
  };

  const brandName = settings?.restaurant?.name || "RESTAURA";

  return (
    <div
      className="flex h-full flex-col text-[#f5f1e8]"
      style={{ background: "var(--admin-sidebar)" }}
    >
      {/* Signature RESTAURA Brand Header matching Navbar height (76px) */}
      <div
        className={`flex h-[76px] shrink-0 items-center border-b border-[rgba(245,241,232,0.08)] px-4 ${
          collapsed && !isMobile ? "justify-center" : "justify-between"
        }`}
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="admin-logo-mark">
            <span>{brandName.slice(0, 1)}</span>
          </div>
          {(!collapsed || isMobile) && (
            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-[0.22em] text-[#f0ede5]">
                {brandName}
              </p>
              <p className="mt-1 truncate text-[8px] font-semibold uppercase tracking-[0.3em] text-[#daba7b]">
                Fine Dining · Admin
              </p>
            </div>
          )}
        </div>

        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="rounded-lg p-1.5 text-[rgba(245,241,232,0.6)] hover:bg-white/5 hover:text-[#d4af63]"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Section Label matching Menu.css */}
      {(!collapsed || isMobile) && (
        <div className="flex items-center gap-3 px-5 pt-5 pb-2">
          <span className="text-[8px] font-bold uppercase tracking-[0.38em] text-[rgba(245,241,232,0.38)] whitespace-nowrap">
            CONTROL PANEL
          </span>
          <div className="h-px flex-1 bg-[rgba(245,241,232,0.07)]" />
        </div>
      )}

      {/* Navigation Links */}
      <nav
        aria-label="Admin navigation"
        className="admin-scroll flex-1 space-y-1 overflow-y-auto px-3 py-3"
      >
        {ADMIN_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isNotif = item.path === "/admin/notifications";

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              title={collapsed && !isMobile ? item.label : undefined}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 rounded-[9px] border px-3 py-2.5 text-xs font-medium transition-all ${
                  collapsed && !isMobile ? "justify-center px-2" : ""
                } ${
                  isActive
                    ? "border-[rgba(212,175,99,0.22)] bg-gradient-to-r from-[rgba(212,175,99,0.12)] to-[rgba(212,175,99,0.02)] text-[#d4af63]"
                    : "border-transparent text-[rgba(245,241,232,0.58)] hover:bg-white/[0.03] hover:text-[#f5f1e8]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-[#d4af63] shadow-[0_0_12px_rgba(212,175,99,0.45)]" />
                  )}

                  <Icon
                    size={17}
                    className={`shrink-0 transition-colors ${
                      isActive
                        ? "text-[#d4af63]"
                        : "text-[rgba(245,241,232,0.5)] group-hover:text-[#d4af63]"
                    }`}
                  />

                  {(!collapsed || isMobile) && (
                    <span className="flex-1 truncate">{item.label}</span>
                  )}

                  {isNotif && unreadNotificationsCount > 0 && (
                    <span
                      className={`${
                        collapsed && !isMobile
                          ? "absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#d4af63]"
                          : "rounded-full bg-[#d4af63] px-1.5 py-0.5 text-[10px] font-bold text-[#080808]"
                      }`}
                    >
                      {collapsed && !isMobile ? "" : unreadNotificationsCount}
                    </span>
                  )}

                  {collapsed && !isMobile && (
                    <span className="pointer-events-none fixed left-20 z-50 hidden rounded-lg border border-[rgba(212,175,99,0.25)] bg-[#101010] px-2.5 py-1.5 text-xs font-medium text-[#f5f1e8] shadow-xl group-hover:block whitespace-nowrap">
                      {item.label}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Fixed Bottom Logout */}
      <div className="shrink-0 border-t border-[rgba(245,241,232,0.07)] p-3">
        <button
          type="button"
          onClick={handleLogout}
          title={collapsed && !isMobile ? "Logout" : undefined}
          className={`flex w-full items-center gap-3 rounded-[9px] border border-transparent px-3 py-2.5 text-xs font-medium text-[rgba(245,241,232,0.65)] transition-colors hover:border-rose-500/35 hover:bg-rose-500/10 hover:text-rose-400 ${
            collapsed && !isMobile ? "justify-center px-2" : ""
          }`}
        >
          <LogOut size={17} className="shrink-0" />
          {(!collapsed || isMobile) && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
}

function AdminSidebar({
  collapsed,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 76 : 264 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="hidden shrink-0 lg:block"
      >
        <div
          className="fixed inset-y-0 left-0 z-30 border-r border-[rgba(245,241,232,0.08)]"
          style={{ width: collapsed ? 76 : 264, transition: "width 0.25s ease" }}
        >
          <SidebarNavContent collapsed={collapsed} />
        </div>
      </motion.aside>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            />

            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed inset-y-0 left-0 z-10 w-68 border-r border-[rgba(245,241,232,0.08)] shadow-2xl"
            >
              <SidebarNavContent
                collapsed={false}
                isMobile
                onCloseMobile={onCloseMobile}
                onNavigate={onCloseMobile}
              />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default AdminSidebar;
