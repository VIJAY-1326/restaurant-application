import { useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info } from "lucide-react";
import AdminSidebar from "../components/AdminSidebar";
import AdminNavbar from "../components/AdminNavbar";
import { useAdmin } from "../context/AdminContext";

function AdminLayout() {
  const { isAdminAuthenticated, settings, toast } = useAdmin();
  const location = useLocation();

  const [collapsed, setCollapsed] = useState(
    Boolean(settings?.appearance?.sidebarDefaultCollapsed)
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  const handleToggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setCollapsed((prev) => !prev);
    }
  };

  return (
    <div className="admin-theme-root admin-dark flex min-h-screen w-full">
      <AdminSidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminNavbar
          sidebarCollapsed={collapsed}
          onToggleSidebar={handleToggleSidebar}
        />

        <main className="flex-1 p-4 sm:p-7 lg:p-9">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mx-auto max-w-[1440px]"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>

      {/* Gold-accented Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-[#d4af63]/35 bg-[#101010] px-4 py-3 text-xs font-medium text-[#f5f1e8] shadow-2xl"
          >
            {toast.type === "info" ? (
              <Info size={16} className="text-[#d4af63]" />
            ) : (
              <CheckCircle2 size={16} className="text-[#d4af63]" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AdminLayout;
