import { createContext, useContext, useEffect, useState } from "react";
import { mockCategories } from "../data/mockCategories";
import { mockProducts } from "../data/mockProducts";
import { mockCustomers } from "../data/mockCustomers";
import { mockOrders, ORDER_STATUSES } from "../data/mockOrders";
import { mockPayments } from "../data/mockPayments";
import {
  mockCoupons,
  mockReviews,
  mockNotifications,
  mockActivities,
  defaultSettings,
  defaultAdminProfile,
} from "../data/mockAdminData";

const AdminContext = createContext(null);

const STORAGE_KEYS = {
  auth: "restaura_admin_auth",
  profile: "restaura_admin_profile",
  categories: "restaura_admin_categories",
  products: "restaura_admin_products",
  customers: "restaura_admin_customers",
  orders: "restaura_admin_orders",
  payments: "restaura_admin_payments",
  coupons: "restaura_admin_coupons",
  reviews: "restaura_admin_reviews",
  notifications: "restaura_admin_notifications",
  activities: "restaura_admin_activities",
  settings: "restaura_admin_settings",
};

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

export function AdminProvider({ children }) {
  const [adminUser, setAdminUser] = useState(() =>
    loadState(STORAGE_KEYS.auth, null)
  );
  const [adminProfile, setAdminProfile] = useState(() =>
    loadState(STORAGE_KEYS.profile, defaultAdminProfile)
  );
  const [categories, setCategories] = useState(() =>
    loadState(STORAGE_KEYS.categories, mockCategories)
  );
  const [products, setProducts] = useState(() =>
    loadState(STORAGE_KEYS.products, mockProducts)
  );
  const [customers, setCustomers] = useState(() =>
    loadState(STORAGE_KEYS.customers, mockCustomers)
  );
  const [orders, setOrders] = useState(() =>
    loadState(STORAGE_KEYS.orders, mockOrders)
  );
  const [payments, setPayments] = useState(() =>
    loadState(STORAGE_KEYS.payments, mockPayments)
  );
  const [coupons, setCoupons] = useState(() =>
    loadState(STORAGE_KEYS.coupons, mockCoupons)
  );
  const [reviews, setReviews] = useState(() =>
    loadState(STORAGE_KEYS.reviews, mockReviews)
  );
  const [notifications, setNotifications] = useState(() =>
    loadState(STORAGE_KEYS.notifications, mockNotifications)
  );
  const [activities, setActivities] = useState(() =>
    loadState(STORAGE_KEYS.activities, mockActivities)
  );
  const [settings, setSettings] = useState(() =>
    loadState(STORAGE_KEYS.settings, defaultSettings)
  );
  const [toast, setToast] = useState(null);

  useEffect(() => saveState(STORAGE_KEYS.auth, adminUser), [adminUser]);
  useEffect(() => saveState(STORAGE_KEYS.profile, adminProfile), [adminProfile]);
  useEffect(() => saveState(STORAGE_KEYS.categories, categories), [categories]);
  useEffect(() => saveState(STORAGE_KEYS.products, products), [products]);
  useEffect(() => saveState(STORAGE_KEYS.customers, customers), [customers]);
  useEffect(() => saveState(STORAGE_KEYS.orders, orders), [orders]);
  useEffect(() => saveState(STORAGE_KEYS.payments, payments), [payments]);
  useEffect(() => saveState(STORAGE_KEYS.coupons, coupons), [coupons]);
  useEffect(() => saveState(STORAGE_KEYS.reviews, reviews), [reviews]);
  useEffect(() => saveState(STORAGE_KEYS.notifications, notifications), [notifications]);
  useEffect(() => saveState(STORAGE_KEYS.activities, activities), [activities]);
  useEffect(() => saveState(STORAGE_KEYS.settings, settings), [settings]);

  const showToast = (message, type = "success") => {
    setToast({ id: Date.now(), message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const logActivity = (action, actor = adminProfile.name) => {
    setActivities((prev) => [
      {
        id: `ACT-${Date.now()}`,
        action,
        actor,
        time: "Just now",
      },
      ...prev.slice(0, 14),
    ]);
  };

  // Mock Auth (Frontend Demo Only - JWT will be added in backend phase)
  const loginAdmin = ({ email, rememberMe }) => {
    const session = {
      id: adminProfile.id,
      name: adminProfile.name,
      email: email || adminProfile.email,
      role: adminProfile.role,
      rememberMe: Boolean(rememberMe),
      loggedInAt: new Date().toISOString(),
    };
    setAdminUser(session);
    logActivity("Admin signed into control panel", session.name);
    showToast("Welcome back to Restaura Admin");
    return session;
  };

  const logoutAdmin = () => {
    setAdminUser(null);
  };

  // Order Actions
  const updateOrderStatus = (orderId, nextStatus) => {
    const statusIndex = ORDER_STATUSES.indexOf(nextStatus);
    const nowTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;

        let nextTimeline = order.timeline;
        if (nextStatus === "Cancelled") {
          nextTimeline = [
            { label: "Order Placed", time: order.timeline?.[0]?.time || nowTime, done: true },
            { label: "Cancelled by Admin", time: nowTime, done: true },
          ];
        } else if (statusIndex >= 0) {
          const steps = [
            "Order Placed",
            "Confirmed",
            "Preparing in Kitchen",
            "Ready for Dispatch",
            "Out for Delivery",
            "Delivered",
          ];
          nextTimeline = steps.map((label, idx) => ({
            label,
            time: idx <= statusIndex ? (order.timeline?.[idx]?.done ? order.timeline[idx].time : nowTime) : "Pending",
            done: idx <= statusIndex,
          }));
        }

        const deliveryStatusMap = {
          Pending: "Unassigned",
          Confirmed: "Assigned",
          Preparing: "Assigned",
          "Ready for Dispatch": "Ready for Pickup",
          "Out for Delivery": "In Transit",
          Delivered: "Delivered",
          Cancelled: "Cancelled",
        };

        return {
          ...order,
          orderStatus: nextStatus,
          deliveryStatus: deliveryStatusMap[nextStatus] || order.deliveryStatus,
          estimatedDelivery:
            nextStatus === "Delivered"
              ? "Delivered"
              : nextStatus === "Cancelled"
              ? "Cancelled"
              : order.estimatedDelivery,
          paymentStatus:
            nextStatus === "Delivered" && order.paymentMethod === "Cash on Delivery"
              ? "Paid"
              : nextStatus === "Cancelled" && order.paymentStatus === "Paid"
              ? "Refunded"
              : order.paymentStatus,
          timeline: nextTimeline,
        };
      })
    );

    if (nextStatus === "Cancelled") {
      setPayments((prev) =>
        prev.map((p) =>
          p.orderId === orderId && p.status === "Successful"
            ? { ...p, status: "Refunded" }
            : p
        )
      );
    }

    logActivity(`Order #${orderId} status updated to ${nextStatus}`);
    showToast(`Order ${orderId} updated to ${nextStatus}`);
  };

  const updateDeliveryInfo = (orderId, updates) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const nextOrderStatus =
          updates.deliveryStatus === "Delivered"
            ? "Delivered"
            : updates.deliveryStatus === "In Transit"
            ? "Out for Delivery"
            : updates.deliveryStatus === "Ready for Pickup"
            ? "Ready for Dispatch"
            : order.orderStatus;

        return {
          ...order,
          ...updates,
          orderStatus: nextOrderStatus,
          estimatedDelivery:
            updates.deliveryStatus === "Delivered"
              ? "Delivered"
              : updates.estimatedDelivery ?? order.estimatedDelivery,
        };
      })
    );
    logActivity(`Delivery details updated for #${orderId}`);
    showToast(`Delivery updated for ${orderId}`);
  };

  // Food Menu Actions
  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: Date.now(),
      rating: 4.8,
      salesCount: 0,
      lastUpdated: new Date().toISOString(),
    };
    setProducts((prev) => [newProduct, ...prev]);
    logActivity(`Added dish "${newProduct.name}"`);
    showToast(`"${newProduct.name}" added to menu`);
    return newProduct;
  };

  const updateProduct = (id, updates) => {
    setProducts((prev) =>
      prev.map((item) =>
        String(item.id) === String(id)
          ? { ...item, ...updates, lastUpdated: new Date().toISOString() }
          : item
      )
    );
    logActivity(`Updated dish "${updates.name || id}"`);
    showToast("Food item updated");
  };

  const deleteProduct = (id) => {
    const target = products.find((p) => String(p.id) === String(id));
    setProducts((prev) => prev.filter((item) => String(item.id) !== String(id)));
    logActivity(`Deleted dish "${target?.name || id}"`);
    showToast("Food item deleted", "info");
  };

  const toggleProductAvailability = (id) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (String(item.id) !== String(id)) return item;
        const nextAvailable = !item.available;
        return {
          ...item,
          available: nextAvailable,
          lastUpdated: new Date().toISOString(),
        };
      })
    );
    showToast("Dish availability updated");
  };

  const updateStockQuantity = (id, stockQty) => {
    const qty = Math.max(0, Number(stockQty) || 0);
    setProducts((prev) =>
      prev.map((item) =>
        String(item.id) === String(id)
          ? {
              ...item,
              stock: qty,
              available: qty > 0 ? item.available : false,
              lastUpdated: new Date().toISOString(),
            }
          : item
      )
    );
    const target = products.find((p) => String(p.id) === String(id));
    logActivity(`Stock updated for "${target?.name || id}" (${qty} units)`);
    showToast(`Stock updated to ${qty}`);
  };

  // Category Actions
  const addCategory = (categoryData) => {
    const newCat = {
      ...categoryData,
      id: Date.now(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setCategories((prev) => [newCat, ...prev]);
    logActivity(`Created category "${newCat.name}"`);
    showToast(`Category "${newCat.name}" created`);
  };

  const updateCategory = (id, updates) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, ...updates } : cat))
    );
    logActivity(`Updated category "${updates.name || id}"`);
    showToast("Category updated");
  };

  const deleteCategory = (id) => {
    const target = categories.find((c) => c.id === id);
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
    logActivity(`Deleted category "${target?.name || id}"`);
    showToast("Category removed", "info");
  };

  // Customer Actions
  const toggleCustomerStatus = (customerId) => {
    setCustomers((prev) =>
      prev.map((cust) => {
        if (cust.id !== customerId) return cust;
        const nextStatus = cust.status === "Active" ? "Inactive" : "Active";
        logActivity(`Customer ${cust.name} set to ${nextStatus}`);
        showToast(`${cust.name} is now ${nextStatus}`);
        return { ...cust, status: nextStatus };
      })
    );
  };

  // Payment Actions
  const updatePaymentStatus = (paymentId, status) => {
    setPayments((prev) =>
      prev.map((p) => (p.id === paymentId ? { ...p, status } : p))
    );
    logActivity(`Payment ${paymentId} marked as ${status}`);
    showToast(`Payment ${paymentId} marked ${status}`);
  };

  // Coupon Actions
  const addCoupon = (couponData) => {
    const newCoupon = {
      ...couponData,
      id: `CPN-${Date.now()}`,
      usedCount: 0,
    };
    setCoupons((prev) => [newCoupon, ...prev]);
    logActivity(`Created coupon ${newCoupon.code}`);
    showToast(`Coupon ${newCoupon.code} created`);
  };

  const updateCoupon = (id, updates) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
    logActivity(`Updated coupon ${updates.code || id}`);
    showToast("Coupon updated");
  };

  const deleteCoupon = (id) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    logActivity(`Deleted coupon ${id}`);
    showToast("Coupon deleted", "info");
  };

  const toggleCouponStatus = (id) => {
    setCoupons((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "Active" ? "Inactive" : "Active" }
          : c
      )
    );
    showToast("Coupon status updated");
  };

  // Review Actions
  const updateReviewStatus = (id, status) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    logActivity(`Review ${id} marked as ${status}`);
    showToast(`Review ${status}`);
  };

  const deleteReview = (id) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    logActivity(`Deleted review ${id}`);
    showToast("Review deleted", "info");
  };

  // Notification Actions
  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast("All notifications marked as read");
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    showToast("Notification deleted", "info");
  };

  // Settings & Profile Actions
  const updateSettings = (section, data) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        ...data,
      },
    }));
    logActivity(`Updated ${section} settings`);
    showToast("Settings saved successfully");
  };

  const updateAdminProfile = (updates) => {
    setAdminProfile((prev) => ({ ...prev, ...updates }));
    setAdminUser((prev) => (prev ? { ...prev, ...updates } : prev));
    logActivity("Updated admin profile information");
    showToast("Profile updated successfully");
  };

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;
  const lowStockThreshold = settings?.notifications?.lowStockThreshold ?? 10;
  const lowStockItems = products.filter((p) => p.stock <= lowStockThreshold);

  return (
    <AdminContext.Provider
      value={{
        adminUser,
        isAdminAuthenticated: Boolean(adminUser),
        adminProfile,
        categories,
        products,
        customers,
        orders,
        payments,
        coupons,
        reviews,
        notifications,
        activities,
        settings,
        toast,
        unreadNotificationsCount,
        lowStockItems,
        lowStockThreshold,
        showToast,
        loginAdmin,
        logoutAdmin,
        updateOrderStatus,
        updateDeliveryInfo,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleProductAvailability,
        updateStockQuantity,
        addCategory,
        updateCategory,
        deleteCategory,
        toggleCustomerStatus,
        updatePaymentStatus,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        toggleCouponStatus,
        updateReviewStatus,
        deleteReview,
        markNotificationRead,
        markAllNotificationsRead,
        deleteNotification,
        updateSettings,
        updateAdminProfile,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdmin must be used inside AdminProvider");
  }
  return ctx;
}

export default AdminProvider;
